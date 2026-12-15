package repository

import (
	"database/sql"
	"errors"
	"time"

	"centaccess-web/internal/core/model"
)

var ErrRecordNotFound = errors.New("record not found")

type InquiryRepository struct {
	db *sql.DB
}

func NewInquiryRepository(db *sql.DB) *InquiryRepository {
	return &InquiryRepository{db: db}
}

func (r *InquiryRepository) CreateDemoRequest(name, org, email, deployMode string) (model.DemoRequest, error) {
	now := time.Now().UTC().Format(time.RFC3339)
	res, err := r.db.Exec(
		`INSERT INTO demo_requests (name, organization, email, deploy_mode, status, created_at) VALUES (?, ?, ?, ?, 'new', ?)`,
		name, org, email, deployMode, now,
	)
	if err != nil {
		return model.DemoRequest{}, err
	}
	id, _ := res.LastInsertId()
	return model.DemoRequest{
		ID:           id,
		Name:         name,
		Organization: org,
		Email:        email,
		DeployMode:   deployMode,
		Status:       "new",
		CreatedAt:    now,
	}, nil
}

func (r *InquiryRepository) ListDemoRequests() ([]model.DemoRequest, error) {
	rows, err := r.db.Query(
		`SELECT id, name, organization, email, deploy_mode, status, created_at FROM demo_requests ORDER BY id DESC`,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	items := make([]model.DemoRequest, 0)
	for rows.Next() {
		var d model.DemoRequest
		if err := rows.Scan(&d.ID, &d.Name, &d.Organization, &d.Email, &d.DeployMode, &d.Status, &d.CreatedAt); err != nil {
			return nil, err
		}
		items = append(items, d)
	}
	return items, rows.Err()
}

func (r *InquiryRepository) UpdateDemoStatus(id int64, status string) error {
	res, err := r.db.Exec(`UPDATE demo_requests SET status = ? WHERE id = ?`, status, id)
	if err != nil {
		return err
	}
	if n, _ := res.RowsAffected(); n == 0 {
		return ErrRecordNotFound
	}
	return nil
}

func (r *InquiryRepository) CreateSupportTicket(name, email, topic, detail string) (model.SupportTicket, error) {
	now := time.Now().UTC().Format(time.RFC3339)
	res, err := r.db.Exec(
		`INSERT INTO support_tickets (name, email, topic, detail, status, created_at) VALUES (?, ?, ?, ?, 'open', ?)`,
		name, email, topic, detail, now,
	)
	if err != nil {
		return model.SupportTicket{}, err
	}
	id, _ := res.LastInsertId()
	return model.SupportTicket{
		ID:        id,
		Name:      name,
		Email:     email,
		Topic:     topic,
		Detail:    detail,
		Status:    "open",
		CreatedAt: now,
	}, nil
}

func (r *InquiryRepository) ListSupportTickets() ([]model.SupportTicket, error) {
	rows, err := r.db.Query(
		`SELECT id, name, email, topic, detail, status, created_at FROM support_tickets ORDER BY id DESC`,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	items := make([]model.SupportTicket, 0)
	for rows.Next() {
		var t model.SupportTicket
		if err := rows.Scan(&t.ID, &t.Name, &t.Email, &t.Topic, &t.Detail, &t.Status, &t.CreatedAt); err != nil {
			return nil, err
		}
		items = append(items, t)
	}
	return items, rows.Err()
}

func (r *InquiryRepository) UpdateTicketStatus(id int64, status string) error {
	res, err := r.db.Exec(`UPDATE support_tickets SET status = ? WHERE id = ?`, status, id)
	if err != nil {
		return err
	}
	if n, _ := res.RowsAffected(); n == 0 {
		return ErrRecordNotFound
	}
	return nil
}
