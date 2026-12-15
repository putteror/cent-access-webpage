package service

import (
	"strings"

	"centaccess-web/internal/core/repository"
	"centaccess-web/internal/core/schema"
)

type InquiryService struct {
	repo *repository.InquiryRepository
}

func NewInquiryService(repo *repository.InquiryRepository) *InquiryService {
	return &InquiryService{repo: repo}
}

func (s *InquiryService) CreateDemoRequest(req schema.DemoRequestInput) (schema.DemoRequestResponse, error) {
	m, err := s.repo.CreateDemoRequest(
		strings.TrimSpace(req.Name),
		strings.TrimSpace(req.Organization),
		strings.TrimSpace(req.Email),
		strings.TrimSpace(req.DeployMode),
	)
	if err != nil {
		return schema.DemoRequestResponse{}, err
	}
	return schema.DemoRequestResponse{
		ID:           m.ID,
		Name:         m.Name,
		Organization: m.Organization,
		Email:        m.Email,
		DeployMode:   m.DeployMode,
		Status:       m.Status,
		CreatedAt:    m.CreatedAt,
	}, nil
}

func (s *InquiryService) CreateSupportTicket(req schema.SupportTicketInput) (schema.SupportTicketResponse, error) {
	m, err := s.repo.CreateSupportTicket(
		strings.TrimSpace(req.Name),
		strings.TrimSpace(req.Email),
		strings.TrimSpace(req.Topic),
		strings.TrimSpace(req.Detail),
	)
	if err != nil {
		return schema.SupportTicketResponse{}, err
	}
	return schema.SupportTicketResponse{
		ID:        m.ID,
		Name:      m.Name,
		Email:     m.Email,
		Topic:     m.Topic,
		Detail:    m.Detail,
		Status:    m.Status,
		CreatedAt: m.CreatedAt,
	}, nil
}
