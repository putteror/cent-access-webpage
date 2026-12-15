package schema

// UserData holds authenticated member context populated by AuthMiddleware.
type UserData struct {
	UserID       int64  `json:"id"`
	Name         string `json:"name"`
	Email        string `json:"email"`
	Organization string `json:"organization"`
	Role         string `json:"role"`
	Status       string `json:"status"`
	CreatedAt    string `json:"created_at"`
}
