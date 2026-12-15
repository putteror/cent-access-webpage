package repository

import (
	"database/sql"
	"time"

	"centaccess-web/internal/core/model"
)

type DownloadRepository struct {
	db *sql.DB
}

func NewDownloadRepository(db *sql.DB) *DownloadRepository {
	return &DownloadRepository{db: db}
}

func (r *DownloadRepository) LogAndCount(resourceID, filename string, userID *int64, userAgent string) (int64, error) {
	now := time.Now().UTC().Format(time.RFC3339)
	_, err := r.db.Exec(
		`INSERT INTO download_logs (resource_id, filename, user_id, user_agent, created_at) VALUES (?, ?, ?, ?, ?)`,
		resourceID, filename, userID, userAgent, now,
	)
	if err != nil {
		return 0, err
	}
	var count int64
	err = r.db.QueryRow(`SELECT COUNT(*) FROM download_logs WHERE resource_id = ?`, resourceID).Scan(&count)
	return count, err
}

func (r *DownloadRepository) CountsByResource() (map[string]int64, error) {
	rows, err := r.db.Query(`SELECT resource_id, COUNT(*) FROM download_logs GROUP BY resource_id`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	counts := make(map[string]int64)
	for rows.Next() {
		var id string
		var cnt int64
		if err := rows.Scan(&id, &cnt); err != nil {
			return nil, err
		}
		counts[id] = cnt
	}
	return counts, rows.Err()
}

func (r *DownloadRepository) ListRecentLogs(limit int) ([]model.DownloadLog, error) {
	if limit <= 0 {
		limit = 100
	}
	rows, err := r.db.Query(
		`SELECT d.id, d.resource_id, d.filename, d.user_id, COALESCE(u.name, ''), COALESCE(u.email, ''), d.created_at
		 FROM download_logs d
		 LEFT JOIN users u ON u.id = d.user_id
		 ORDER BY d.id DESC
		 LIMIT ?`,
		limit,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	logs := make([]model.DownloadLog, 0)
	for rows.Next() {
		var l model.DownloadLog
		var uid sql.NullInt64
		if err := rows.Scan(&l.ID, &l.ResourceID, &l.Filename, &uid, &l.UserName, &l.UserEmail, &l.CreatedAt); err != nil {
			return nil, err
		}
		if uid.Valid {
			val := uid.Int64
			l.UserID = &val
		}
		logs = append(logs, l)
	}
	return logs, rows.Err()
}
