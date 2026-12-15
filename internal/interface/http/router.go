package http

import (
	"database/sql"
	"io/fs"
	"net/http"
	"path"
	"strings"

	"centaccess-web/internal/config"
	"centaccess-web/internal/core/common"
	"centaccess-web/internal/core/service"
	"centaccess-web/internal/interface/http/handler"
	"centaccess-web/internal/interface/http/middleware"
	"github.com/gin-gonic/gin"
)

// NewRouter initializes Gin, registers /api routes, and serves the embedded React SPA.
func NewRouter(
	cfg *config.Config,
	sqlDB *sql.DB,
	authSvc *service.AuthService,
	authHandler *handler.AuthHandler,
	downloadHandler *handler.DownloadHandler,
	inquiryHandler *handler.InquiryHandler,
	adminHandler *handler.AdminHandler,
	distFS fs.FS,
) (*gin.Engine, error) {
	gin.SetMode(cfg.Server.GinMode)

	r := gin.New()
	r.Use(gin.Logger(), gin.Recovery())

	api := r.Group("/api")
	{
		api.GET("/health", func(c *gin.Context) {
			if err := sqlDB.Ping(); err != nil {
				common.ErrorResponse(c, http.StatusServiceUnavailable, err.Error())
				return
			}
			common.OK(c, "ok", gin.H{"status": "ok", "db": "sqlite"})
		})

		auth := api.Group("/auth")
		{
			auth.POST("/register", authHandler.Register)
			auth.POST("/login", authHandler.Login)
			auth.POST("/logout", authHandler.Logout)
			auth.GET("/me", authHandler.Me)
		}

		api.POST("/demo-requests", inquiryHandler.CreateDemoRequest)
		api.POST("/support-tickets", inquiryHandler.CreateSupportTicket)
		api.POST("/downloads", downloadHandler.LogPublicDownload)
		api.GET("/downloads/counts", downloadHandler.Counts)

		protected := api.Group("")
		protected.Use(middleware.AuthMiddleware(authSvc, cfg.Auth.CookieName))
		{
			protected.POST("/docs/download", downloadHandler.ProtectedDocDownload)
		}

		admin := api.Group("/admin")
		admin.Use(
			middleware.AuthMiddleware(authSvc, cfg.Auth.CookieName),
			middleware.AdminMiddleware(),
		)
		{
			admin.GET("/summary", adminHandler.Summary)
			admin.GET("/users", adminHandler.ListUsers)
			admin.PATCH("/users/:id/status", adminHandler.UpdateUserStatus)
			admin.PATCH("/users/:id/role", adminHandler.UpdateUserRole)
			admin.GET("/demos", adminHandler.ListDemos)
			admin.PATCH("/demos/:id/status", adminHandler.UpdateDemoStatus)
			admin.GET("/tickets", adminHandler.ListTickets)
			admin.PATCH("/tickets/:id/status", adminHandler.UpdateTicketStatus)
			admin.GET("/downloads", adminHandler.ListDownloads)
		}
	}

	subFS, err := fs.Sub(distFS, "frontend/dist")
	if err != nil {
		return nil, err
	}
	fileServer := http.FileServer(http.FS(subFS))

	r.NoRoute(func(c *gin.Context) {
		reqPath := c.Request.URL.Path
		if strings.HasPrefix(reqPath, "/api/") || reqPath == "/api" {
			common.ErrorResponse(c, http.StatusNotFound, "api endpoint not found")
			return
		}

		cleanPath := strings.TrimPrefix(path.Clean(reqPath), "/")
		if cleanPath == "" || cleanPath == "." {
			cleanPath = "index.html"
		}

		if info, err := fs.Stat(subFS, cleanPath); err == nil && !info.IsDir() {
			fileServer.ServeHTTP(c.Writer, c.Request)
			return
		}

		c.Request.URL.Path = "/"
		fileServer.ServeHTTP(c.Writer, c.Request)
	})

	return r, nil
}
