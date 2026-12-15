package service

import (
	"crypto/rand"
	"encoding/hex"
	"errors"
	"strings"
	"time"

	"centaccess-web/internal/config"
	"centaccess-web/internal/core/model"
	"centaccess-web/internal/core/repository"
	"centaccess-web/internal/core/schema"
	"golang.org/x/crypto/bcrypt"
)

var (
	ErrEmailExists      = errors.New("email already registered")
	ErrInvalidCreds     = errors.New("invalid email or password")
	ErrSessionInvalid   = errors.New("session invalid or expired")
	ErrAccountSuspended = errors.New("account suspended")
)

type AuthService struct {
	repo *repository.UserRepository
	cfg  config.AuthConfig
}

func NewAuthService(repo *repository.UserRepository, cfg config.AuthConfig) *AuthService {
	return &AuthService{repo: repo, cfg: cfg}
}

func (s *AuthService) SeedAdmin(adminCfg config.AdminConfig) error {
	email := strings.ToLower(strings.TrimSpace(adminCfg.Email))
	if email == "" || adminCfg.Password == "" {
		return nil
	}
	hash, err := bcrypt.GenerateFromPassword([]byte(adminCfg.Password), bcrypt.DefaultCost)
	if err != nil {
		return err
	}
	return s.repo.EnsureAdmin(strings.TrimSpace(adminCfg.Name), email, string(hash))
}

func (s *AuthService) Register(req schema.RegisterRequest) (schema.UserData, string, time.Time, error) {
	email := strings.ToLower(strings.TrimSpace(req.Email))
	hash, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return schema.UserData{}, "", time.Time{}, err
	}

	// New sign-ups start as "pending" until approved by an admin.
	user, err := s.repo.CreateUser(
		strings.TrimSpace(req.Name),
		email,
		strings.TrimSpace(req.Organization),
		string(hash),
		"member",
		"pending",
	)
	if err != nil {
		if errors.Is(err, repository.ErrEmailExists) {
			return schema.UserData{}, "", time.Time{}, ErrEmailExists
		}
		return schema.UserData{}, "", time.Time{}, err
	}

	token, expiresAt, err := s.issueSession(user.ID)
	if err != nil {
		return schema.UserData{}, "", time.Time{}, err
	}
	return toUserData(user), token, expiresAt, nil
}

func (s *AuthService) Login(req schema.LoginRequest) (schema.UserData, string, time.Time, error) {
	email := strings.ToLower(strings.TrimSpace(req.Email))
	user, err := s.repo.FindByEmail(email)
	if err != nil {
		return schema.UserData{}, "", time.Time{}, ErrInvalidCreds
	}
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password)); err != nil {
		return schema.UserData{}, "", time.Time{}, ErrInvalidCreds
	}
	if user.Status == "suspended" {
		return schema.UserData{}, "", time.Time{}, ErrAccountSuspended
	}

	token, expiresAt, err := s.issueSession(user.ID)
	if err != nil {
		return schema.UserData{}, "", time.Time{}, err
	}
	return toUserData(user), token, expiresAt, nil
}

func (s *AuthService) ValidateSession(token string) (schema.UserData, error) {
	if token == "" {
		return schema.UserData{}, ErrSessionInvalid
	}
	user, expiresAt, err := s.repo.FindUserBySession(token)
	if err != nil {
		return schema.UserData{}, ErrSessionInvalid
	}
	if time.Now().UTC().After(expiresAt) {
		_ = s.repo.DeleteSession(token)
		return schema.UserData{}, ErrSessionInvalid
	}
	if user.Status == "suspended" {
		_ = s.repo.DeleteSession(token)
		return schema.UserData{}, ErrAccountSuspended
	}
	return toUserData(user), nil
}

func (s *AuthService) Logout(token string) error {
	return s.repo.DeleteSession(token)
}

func (s *AuthService) issueSession(userID int64) (string, time.Time, error) {
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err != nil {
		return "", time.Time{}, err
	}
	token := hex.EncodeToString(buf)
	expiresAt := time.Now().UTC().Add(s.cfg.SessionTTL)
	if err := s.repo.CreateSession(token, userID, expiresAt); err != nil {
		return "", time.Time{}, err
	}
	return token, expiresAt, nil
}

func toUserData(u model.User) schema.UserData {
	return schema.UserData{
		UserID:       u.ID,
		Name:         u.Name,
		Email:        u.Email,
		Organization: u.Organization,
		Role:         u.Role,
		Status:       u.Status,
		CreatedAt:    u.CreatedAt,
	}
}
