package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	webpage "centaccess-web"
	"centaccess-web/internal/config"
	"centaccess-web/internal/core/repository"
	"centaccess-web/internal/core/service"
	"centaccess-web/internal/database"
	httpiface "centaccess-web/internal/interface/http"
	"centaccess-web/internal/interface/http/handler"
)

func main() {
	cfg := config.LoadConfig()

	sqlDB, err := database.NewSQLiteDB(cfg.Database)
	if err != nil {
		log.Fatalf("failed to initialize sqlite (%s): %v", cfg.Database.Path, err)
	}
	defer sqlDB.Close()

	if err := database.AutoMigrate(sqlDB); err != nil {
		log.Fatalf("failed to migrate sqlite: %v", err)
	}

	// Dependency Injection: Repository -> Service -> Handler
	userRepo := repository.NewUserRepository(sqlDB)
	inquiryRepo := repository.NewInquiryRepository(sqlDB)
	downloadRepo := repository.NewDownloadRepository(sqlDB)

	authSvc := service.NewAuthService(userRepo, cfg.Auth)
	if err := authSvc.SeedAdmin(cfg.Admin); err != nil {
		log.Fatalf("failed to seed initial admin: %v", err)
	}

	inquirySvc := service.NewInquiryService(inquiryRepo)
	downloadSvc := service.NewDownloadService(downloadRepo)
	adminSvc := service.NewAdminService(userRepo, inquiryRepo, downloadRepo)

	authHandler := handler.NewAuthHandler(authSvc, cfg.Auth.CookieName)
	inquiryHandler := handler.NewInquiryHandler(inquirySvc)
	downloadHandler := handler.NewDownloadHandler(downloadSvc, authSvc, cfg.Auth.CookieName)
	adminHandler := handler.NewAdminHandler(adminSvc)

	router, err := httpiface.NewRouter(
		cfg,
		sqlDB,
		authSvc,
		authHandler,
		downloadHandler,
		inquiryHandler,
		adminHandler,
		webpage.DistFS,
	)
	if err != nil {
		log.Fatalf("failed to initialize router: %v", err)
	}

	srv := &http.Server{
		Addr:    ":" + cfg.Server.Port,
		Handler: router,
	}

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	go func() {
		log.Printf("CENT ACCESS server listening on http://localhost:%s (db: %s)", cfg.Server.Port, cfg.Database.Path)
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Fatalf("server error: %v", err)
		}
	}()

	<-ctx.Done()
	log.Println("shutting down server gracefully...")

	shutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := srv.Shutdown(shutdownCtx); err != nil {
		log.Printf("forced shutdown: %v", err)
	}
}
