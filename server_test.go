package webpage

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"
	"time"

	"centaccess-web/internal/config"
	"centaccess-web/internal/core/repository"
	"centaccess-web/internal/core/service"
	"centaccess-web/internal/database"
	httpiface "centaccess-web/internal/interface/http"
	"centaccess-web/internal/interface/http/handler"
	"github.com/gin-gonic/gin"
)

func setupTestRouter(t *testing.T) *gin.Engine {
	t.Helper()

	cfg := &config.Config{
		Server:   config.ServerConfig{Port: "8080", GinMode: gin.TestMode},
		Database: config.DatabaseConfig{Path: filepath.Join(t.TempDir(), "test.db")},
		Auth:     config.AuthConfig{SessionTTL: 24 * time.Hour, CookieName: "cent_session"},
		Admin: config.AdminConfig{
			Name:     "CENT Admin",
			Email:    "admin@centaccess.com",
			Password: "AdminPassword123!",
		},
	}

	sqlDB, err := database.NewSQLiteDB(cfg.Database)
	if err != nil {
		t.Fatalf("open sqlite: %v", err)
	}
	t.Cleanup(func() { _ = sqlDB.Close() })

	if err := database.AutoMigrate(sqlDB); err != nil {
		t.Fatalf("migrate sqlite: %v", err)
	}

	userRepo := repository.NewUserRepository(sqlDB)
	inquiryRepo := repository.NewInquiryRepository(sqlDB)
	downloadRepo := repository.NewDownloadRepository(sqlDB)

	authSvc := service.NewAuthService(userRepo, cfg.Auth)
	if err := authSvc.SeedAdmin(cfg.Admin); err != nil {
		t.Fatalf("seed admin: %v", err)
	}
	inquirySvc := service.NewInquiryService(inquiryRepo)
	downloadSvc := service.NewDownloadService(downloadRepo)
	adminSvc := service.NewAdminService(userRepo, inquiryRepo, downloadRepo)

	authHandler := handler.NewAuthHandler(authSvc, cfg.Auth.CookieName)
	inquiryHandler := handler.NewInquiryHandler(inquirySvc)
	downloadHandler := handler.NewDownloadHandler(downloadSvc, authSvc, cfg.Auth.CookieName)
	adminHandler := handler.NewAdminHandler(adminSvc)

	r, err := httpiface.NewRouter(
		cfg,
		sqlDB,
		authSvc,
		authHandler,
		downloadHandler,
		inquiryHandler,
		adminHandler,
		DistFS,
	)
	if err != nil {
		t.Fatalf("new router: %v", err)
	}
	return r
}

func TestEndpointsAndEmbed(t *testing.T) {
	r := setupTestRouter(t)

	// 1. Health check
	w := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/api/health", nil)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 for /api/health, got %d: %s", w.Code, w.Body.String())
	}

	// 2. Demo request
	demoBody, _ := json.Marshal(map[string]string{
		"name":         "สมชาย วิศวกรรม",
		"organization": "CENT Corp",
		"email":        "somchai@centaccess.com",
		"deploy_mode":  "onprem",
	})
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodPost, "/api/demo-requests", bytes.NewReader(demoBody))
	req.Header.Set("Content-Type", "application/json")
	r.ServeHTTP(w, req)
	if w.Code != http.StatusCreated {
		t.Fatalf("expected 201 for /api/demo-requests, got %d: %s", w.Code, w.Body.String())
	}

	// 3. Support ticket
	supBody, _ := json.Marshal(map[string]string{
		"name":   "วิศวกร ไซต์งาน",
		"email":  "eng@centaccess.com",
		"topic":  "gateway",
		"detail": "ต้องการคู่มือ VLAN",
	})
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodPost, "/api/support-tickets", bytes.NewReader(supBody))
	req.Header.Set("Content-Type", "application/json")
	r.ServeHTTP(w, req)
	if w.Code != http.StatusCreated {
		t.Fatalf("expected 201 for /api/support-tickets, got %d: %s", w.Code, w.Body.String())
	}

	// 4. Public download log
	dlBody, _ := json.Marshal(map[string]string{
		"resource_id": "gateway-v2.4.2",
		"filename":    "cent-gateway-v2.4.2-win-amd64.zip",
	})
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodPost, "/api/downloads", bytes.NewReader(dlBody))
	req.Header.Set("Content-Type", "application/json")
	r.ServeHTTP(w, req)
	if w.Code != http.StatusCreated {
		t.Fatalf("expected 201 for /api/downloads, got %d: %s", w.Code, w.Body.String())
	}

	// 5. Embedded SPA root & SPA fallback route
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodGet, "/", nil)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK || !bytes.Contains(w.Body.Bytes(), []byte("CENT ACCESS")) {
		t.Fatalf("expected 200 with CENT ACCESS HTML, got %d", w.Code)
	}

	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodGet, "/admin", nil)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK || !bytes.Contains(w.Body.Bytes(), []byte("CENT ACCESS")) {
		t.Fatalf("expected 200 for SPA fallback /admin, got %d", w.Code)
	}
}

func TestPendingApprovalAndAdminFlow(t *testing.T) {
	r := setupTestRouter(t)

	docBody, _ := json.Marshal(map[string]string{
		"resource_id": "api-openapi",
		"filename":    "centaccess-openapi-v2.4.0.json",
	})

	// 1. Unauthenticated protected download returns 401
	w := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodPost, "/api/docs/download", bytes.NewReader(docBody))
	req.Header.Set("Content-Type", "application/json")
	r.ServeHTTP(w, req)
	if w.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 when unauthenticated, got %d", w.Code)
	}

	// 2. Register member -> starts as pending
	regBody, _ := json.Marshal(map[string]string{
		"name":         "Member Test",
		"organization": "CENT Dev",
		"email":        "member@centaccess.com",
		"password":     "Password123!",
	})
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodPost, "/api/auth/register", bytes.NewReader(regBody))
	req.Header.Set("Content-Type", "application/json")
	r.ServeHTTP(w, req)
	if w.Code != http.StatusCreated {
		t.Fatalf("expected 201 for register, got %d: %s", w.Code, w.Body.String())
	}
	memberCookie := w.Result().Cookies()[0]

	var regResp struct {
		Data struct {
			User struct {
				ID     int64  `json:"id"`
				Status string `json:"status"`
			} `json:"user"`
		} `json:"data"`
	}
	_ = json.Unmarshal(w.Body.Bytes(), &regResp)
	if regResp.Data.User.Status != "pending" {
		t.Fatalf("expected new signup status=pending, got %q", regResp.Data.User.Status)
	}

	// 3. Pending member cannot download docs (403) and cannot access /api/admin/summary (403)
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodPost, "/api/docs/download", bytes.NewReader(docBody))
	req.Header.Set("Content-Type", "application/json")
	req.AddCookie(memberCookie)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusForbidden {
		t.Fatalf("expected 403 for pending member download, got %d", w.Code)
	}

	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodGet, "/api/admin/summary", nil)
	req.AddCookie(memberCookie)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusForbidden {
		t.Fatalf("expected 403 for member hitting admin endpoint, got %d", w.Code)
	}

	// 4. Admin logs in using seeded credentials
	adminLoginBody, _ := json.Marshal(map[string]string{
		"email":    "admin@centaccess.com",
		"password": "AdminPassword123!",
	})
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodPost, "/api/auth/login", bytes.NewReader(adminLoginBody))
	req.Header.Set("Content-Type", "application/json")
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 for admin login, got %d: %s", w.Code, w.Body.String())
	}
	adminCookie := w.Result().Cookies()[0]

	// 5. Admin approves the pending member
	approveBody, _ := json.Marshal(map[string]string{"status": "active"})
	w = httptest.NewRecorder()
	req = httptest.NewRequest(
		http.MethodPatch,
		"/api/admin/users/"+jsonNumber(regResp.Data.User.ID)+"/status",
		bytes.NewReader(approveBody),
	)
	req.Header.Set("Content-Type", "application/json")
	req.AddCookie(adminCookie)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 for admin approve, got %d: %s", w.Code, w.Body.String())
	}

	// 6. Approved member can now download protected docs (200)
	w = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodPost, "/api/docs/download", bytes.NewReader(docBody))
	req.Header.Set("Content-Type", "application/json")
	req.AddCookie(memberCookie)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 for approved member download, got %d: %s", w.Code, w.Body.String())
	}
}

func jsonNumber(id int64) string {
	b, _ := json.Marshal(id)
	return string(b)
}
