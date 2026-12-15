package database

import (
	"database/sql"
	"fmt"

	"centaccess-web/internal/config"
	_ "modernc.org/sqlite"
)

// NewSQLiteDB opens a SQLite connection configured with WAL mode and pragmas.
func NewSQLiteDB(cfg config.DatabaseConfig) (*sql.DB, error) {
	sqlDB, err := sql.Open("sqlite", cfg.Path)
	if err != nil {
		return nil, fmt.Errorf("open sqlite: %w", err)
	}

	// Single writer connection avoids SQLITE_BUSY under concurrent requests.
	sqlDB.SetMaxOpenConns(1)

	pragmas := []string{
		"PRAGMA journal_mode=WAL;",
		"PRAGMA synchronous=NORMAL;",
		"PRAGMA foreign_keys=ON;",
		"PRAGMA busy_timeout=5000;",
	}
	for _, p := range pragmas {
		if _, err := sqlDB.Exec(p); err != nil {
			_ = sqlDB.Close()
			return nil, fmt.Errorf("apply pragma %q: %w", p, err)
		}
	}

	return sqlDB, nil
}
