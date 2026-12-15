package config

import (
	"bufio"
	"os"
	"strings"
	"time"
)

// Config holds the centralized application configuration.
type Config struct {
	Server   ServerConfig
	Database DatabaseConfig
	Auth     AuthConfig
	Admin    AdminConfig
}

type ServerConfig struct {
	Port    string
	GinMode string
}

type DatabaseConfig struct {
	Path string
}

type AuthConfig struct {
	SessionTTL time.Duration
	CookieName string
}

type AdminConfig struct {
	Name     string
	Email    string
	Password string
}

// LoadConfig loads .env (if present) and consolidates all environment variables.
func LoadConfig() *Config {
	loadDotEnv(".env")

	return &Config{
		Server: ServerConfig{
			Port:    getEnvWithDefault("PORT", "8080"),
			GinMode: getEnvWithDefault("GIN_MODE", "release"),
		},
		Database: DatabaseConfig{
			Path: getEnvWithDefault("DB_PATH", "centaccess.db"),
		},
		Auth: AuthConfig{
			SessionTTL: 7 * 24 * time.Hour,
			CookieName: "cent_session",
		},
		Admin: AdminConfig{
			Name:     getEnvWithDefault("ADMIN_NAME", "CENT Admin"),
			Email:    strings.TrimSpace(os.Getenv("ADMIN_EMAIL")),
			Password: strings.TrimSpace(os.Getenv("ADMIN_PASSWORD")),
		},
	}
}

func getEnvWithDefault(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

func loadDotEnv(filepath string) {
	f, err := os.Open(filepath)
	if err != nil {
		return
	}
	defer f.Close()

	scanner := bufio.NewScanner(f)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		k, v, ok := strings.Cut(line, "=")
		if !ok {
			continue
		}
		k = strings.TrimSpace(k)
		v = strings.Trim(strings.TrimSpace(v), `"'`)
		if k != "" && os.Getenv(k) == "" {
			_ = os.Setenv(k, v)
		}
	}
}
