package service

import (
	"strings"

	"centaccess-web/internal/core/repository"
	"centaccess-web/internal/core/schema"
)

type DownloadService struct {
	repo *repository.DownloadRepository
}

func NewDownloadService(repo *repository.DownloadRepository) *DownloadService {
	return &DownloadService{repo: repo}
}

func (s *DownloadService) LogPublicDownload(req schema.DownloadLogInput, userID *int64, userAgent string) (schema.DownloadLogResponse, error) {
	resID := strings.TrimSpace(req.ResourceID)
	filename := strings.TrimSpace(req.Filename)
	count, err := s.repo.LogAndCount(resID, filename, userID, userAgent)
	if err != nil {
		return schema.DownloadLogResponse{}, err
	}
	return schema.DownloadLogResponse{
		ResourceID: resID,
		Count:      count,
	}, nil
}

func (s *DownloadService) AuthorizeDocDownload(req schema.DownloadLogInput, userID int64, userAgent string) (schema.DownloadLogResponse, error) {
	resID := strings.TrimSpace(req.ResourceID)
	filename := strings.TrimSpace(req.Filename)
	count, err := s.repo.LogAndCount(resID, filename, &userID, userAgent)
	if err != nil {
		return schema.DownloadLogResponse{}, err
	}
	return schema.DownloadLogResponse{
		Authorized: true,
		ResourceID: resID,
		Filename:   filename,
		Count:      count,
		UserID:     &userID,
	}, nil
}

func (s *DownloadService) GetCounts() (map[string]int64, error) {
	return s.repo.CountsByResource()
}
