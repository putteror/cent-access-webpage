package schema

type DemoRequestInput struct {
	Name         string `json:"name" binding:"required"`
	Organization string `json:"organization" binding:"required"`
	Email        string `json:"email" binding:"required,email"`
	DeployMode   string `json:"deploy_mode" binding:"required"`
}

type DemoRequestResponse struct {
	ID           int64  `json:"id"`
	Name         string `json:"name"`
	Organization string `json:"organization"`
	Email        string `json:"email"`
	DeployMode   string `json:"deploy_mode"`
	Status       string `json:"status"`
	CreatedAt    string `json:"created_at"`
}

type SupportTicketInput struct {
	Name   string `json:"name" binding:"required"`
	Email  string `json:"email" binding:"required,email"`
	Topic  string `json:"topic" binding:"required"`
	Detail string `json:"detail" binding:"required"`
}

type SupportTicketResponse struct {
	ID        int64  `json:"id"`
	Name      string `json:"name"`
	Email     string `json:"email"`
	Topic     string `json:"topic"`
	Detail    string `json:"detail"`
	Status    string `json:"status"`
	CreatedAt string `json:"created_at"`
}

type DownloadLogInput struct {
	ResourceID string `json:"resource_id" binding:"required"`
	Filename   string `json:"filename" binding:"required"`
}

type DownloadLogResponse struct {
	Authorized bool   `json:"authorized,omitempty"`
	ResourceID string `json:"resource_id"`
	Filename   string `json:"filename,omitempty"`
	Count      int64  `json:"count"`
	UserID     *int64 `json:"user_id,omitempty"`
}
