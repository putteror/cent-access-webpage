package repository

import (
	"database/sql"
	"errors"
	"strings"
	"time"

	"centaccess-web/internal/core/model"
	"centaccess-web/internal/core/schema"
)

var (
	ErrEmailExists    = errors.New("email already registered")
	ErrUserNotFound   = errors.New("user not found")
	ErrSessionInvalid = errors.New("session invalid or expired")
)

type UserRepository struct {
	db *sql.DB
}

func NewUserRepository(db *sql.DB) *UserRepository {
	return &UserRepository{db: db}
}

func (r *UserRepository) CreateUser(name, email, org, passwordHash, role, status string) (model.User, error) {
	now := time.Now().UTC().Format(time.RFC3339)
	res, err := r.db.Exec(
		`INSERT INTO users (name, email, organization, password_hash, role, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`,
		name, email, org, passwordHash, role, status, now,
	)
	if err != nil {
		if strings.Contains(strings.ToLower(err.Error()), "unique") {
			return model.User{}, ErrEmailExists
		}
		return model.User{}, err
	}
	id, _ := res.LastInsertId()
	return model.User{
		ID:           id,
		Name:         name,
		Email:        email,
		Organization: org,
		PasswordHash: passwordHash,
		Role:         role,
		Status:       status,
		CreatedAt:    now,
	}, nil
}

func (r *UserRepository) EnsureAdmin(name, email, passwordHash string) error {
	_, err := r.FindByEmail(email)
	if errors.Is(err, ErrUserNotFound) {
		_, err = r.CreateUser(name, email, "CENT ACCESS", passwordHash, "admin", "active")
		return err
	}
	if err != nil {
		return err
	}
	_, err = r.db.Exec(`UPDATE users SET role = 'admin', status = 'active' WHERE email = ?`, email)
	return err
}

func (r *UserRepository) FindByEmail(email string) (model.User, error) {
	var u model.User
	err := r.db.QueryRow(
		`SELECT id, name, email, organization, role, status, password_hash, created_at FROM users WHERE email = ?`,
		email,
	).Scan(&u.ID, &u.Name, &u.Email, &u.Organization, &u.Role, &u.Status, &u.PasswordHash, &u.CreatedAt)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return model.User{}, ErrUserNotFound
		}
		return model.User{}, err
	}
	return u, nil
}

func (r *UserRepository) CreateSession(token string, userID int64, expiresAt time.Time) error {
	now := time.Now().UTC().Format(time.RFC3339)
	_, err := r.db.Exec(
		`INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)`,
		token, userID, expiresAt.Format(time.RFC3339), now,
	)
	return err
}

func (r *UserRepository) FindUserBySession(token string) (model.User, time.Time, error) {
	var u model.User
	var expiresRaw string
	err := r.db.QueryRow(
		`SELECT u.id, u.name, u.email, u.organization, u.role, u.status, u.created_at, s.expires_at
		 FROM sessions s
		 JOIN users u ON u.id = s.user_id
		 WHERE s.token = ?`,
		token,
	).Scan(&u.ID, &u.Name, &u.Email, &u.Organization, &u.Role, &u.Status, &u.CreatedAt, &expiresRaw)
	if err != nil {
		return model.User{}, time.Time{}, ErrSessionInvalid
	}
	expiresAt, err := time.Parse(time.RFC3339, expiresRaw)
	if err != nil {
		return model.User{}, time.Time{}, ErrSessionInvalid
	}
	return u, expiresAt, nil
}

func (r *UserRepository) DeleteSession(token string) error {
	if token == "" {
		return nil
	}
	_, err := r.db.Exec(`DELETE FROM sessions WHERE token = ?`, token)
	return err
}

func (r *UserRepository) ListUsers() ([]model.User, error) {
	rows, err := r.db.Query(
		`SELECT id, name, email, organization, role, status, created_at FROM users ORDER BY id DESC`,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	users := make([]model.User, 0)
	for rows.Next() {
		var u model.User
		if err := rows.Scan(&u.ID, &u.Name, &u.Email, &u.Organization, &u.Role, &u.Status, &u.CreatedAt); err != nil {
			return nil, err
		}
		users = append(users, u)
	}
	return users, rows.Err()
}

func (r *UserRepository) UpdateUserStatus(id int64, status string) error {
	res, err := r.db.Exec(`UPDATE users SET status = ? WHERE id = ?`, status, id)
	if err != nil {
		return err
	}
	if n, _ := res.RowsAffected(); n == 0 {
		return ErrUserNotFound
	}
	return nil
}

func (r *UserRepository) UpdateUserRole(id int64, role string) error {
	res, err := r.db.Exec(`UPDATE users SET role = ? WHERE id = ?`, role, id)
	if err != nil {
		return err
	}
	if n, _ := res.RowsAffected(); n == 0 {
		return ErrUserNotFound
	}
	return nil
}

func (r *UserRepository) GetSummary() (schema.AdminSummary, error) {
	var s schema.AdminSummary
	_ = r.db.QueryRow(`SELECT COUNT(*) FROM users`).Scan(&s.TotalUsers)
	_ = r.db.QueryRow(`SELECT COUNT(*) FROM users WHERE status = 'active'`).Scan(&s.ActiveUsers)
	_ = r.db.QueryRow(`SELECT COUNT(*) FROM users WHERE status = 'pending'`).Scan(&s.PendingUsers)
	_ = r.db.QueryRow(`SELECT COUNT(*) FROM users WHERE status = 'suspended'`).Scan(&s.SuspendedUsers)
	_ = r.db.QueryRow(`SELECT COUNT(*) FROM demo_requests`).Scan(&s.TotalDemos)
	_ = r.db.QueryRow(`SELECT COUNT(*) FROM support_tickets`).Scan(&s.TotalTickets)
	_ = r.db.QueryRow(`SELECT COUNT(*) FROM download_logs`).Scan(&s.TotalDownloads)
	return s, nil
}
