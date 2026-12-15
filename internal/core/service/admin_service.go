package service

import (
	"centaccess-web/internal/core/repository"
	"centaccess-web/internal/core/schema"
)

type AdminService struct {
	userRepo     *repository.UserRepository
	inquiryRepo  *repository.InquiryRepository
	downloadRepo *repository.DownloadRepository
}

func NewAdminService(
	userRepo *repository.UserRepository,
	inquiryRepo *repository.InquiryRepository,
	downloadRepo *repository.DownloadRepository,
) *AdminService {
	return &AdminService{
		userRepo:     userRepo,
		inquiryRepo:  inquiryRepo,
		downloadRepo: downloadRepo,
	}
}

func (s *AdminService) GetSummary() (schema.AdminSummary, error) {
	return s.userRepo.GetSummary()
}

func (s *AdminService) ListUsers() ([]schema.UserData, error) {
	users, err := s.userRepo.ListUsers()
	if err != nil {
		return nil, err
	}
	out := make([]schema.UserData, 0, len(users))
	for _, u := range users {
		out = append(out, toUserData(u))
	}
	return out, nil
}

func (s *AdminService) UpdateUserStatus(id int64, status string) error {
	return s.userRepo.UpdateUserStatus(id, status)
}

func (s *AdminService) UpdateUserRole(id int64, role string) error {
	return s.userRepo.UpdateUserRole(id, role)
}

func (s *AdminService) ListDemos() ([]schema.DemoRequestResponse, error) {
	demos, err := s.inquiryRepo.ListDemoRequests()
	if err != nil {
		return nil, err
	}
	out := make([]schema.DemoRequestResponse, 0, len(demos))
	for _, d := range demos {
		out = append(out, schema.DemoRequestResponse{
			ID:           d.ID,
			Name:         d.Name,
			Organization: d.Organization,
			Email:        d.Email,
			DeployMode:   d.DeployMode,
			Status:       d.Status,
			CreatedAt:    d.CreatedAt,
		})
	}
	return out, nil
}

func (s *AdminService) UpdateDemoStatus(id int64, status string) error {
	return s.inquiryRepo.UpdateDemoStatus(id, status)
}

func (s *AdminService) ListTickets() ([]schema.SupportTicketResponse, error) {
	tickets, err := s.inquiryRepo.ListSupportTickets()
	if err != nil {
		return nil, err
	}
	out := make([]schema.SupportTicketResponse, 0, len(tickets))
	for _, t := range tickets {
		out = append(out, schema.SupportTicketResponse{
			ID:        t.ID,
			Name:      t.Name,
			Email:     t.Email,
			Topic:     t.Topic,
			Detail:    t.Detail,
			Status:    t.Status,
			CreatedAt: t.CreatedAt,
		})
	}
	return out, nil
}

func (s *AdminService) UpdateTicketStatus(id int64, status string) error {
	return s.inquiryRepo.UpdateTicketStatus(id, status)
}

func (s *AdminService) ListDownloads() ([]schema.AdminDownloadLogResponse, error) {
	logs, err := s.downloadRepo.ListRecentLogs(100)
	if err != nil {
		return nil, err
	}
	out := make([]schema.AdminDownloadLogResponse, 0, len(logs))
	for _, l := range logs {
		out = append(out, schema.AdminDownloadLogResponse{
			ID:         l.ID,
			ResourceID: l.ResourceID,
			Filename:   l.Filename,
			UserID:     l.UserID,
			UserName:   l.UserName,
			UserEmail:  l.UserEmail,
			CreatedAt:  l.CreatedAt,
		})
	}
	return out, nil
}
