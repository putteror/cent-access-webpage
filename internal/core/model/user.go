package model

type User struct {
	ID           int64
	Name         string
	Email        string
	Organization string
	PasswordHash string
	Role         string
	Status       string
	CreatedAt    string
}

type Session struct {
	Token     string
	UserID    int64
	ExpiresAt string
	CreatedAt string
}
