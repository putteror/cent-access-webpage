package model

type DemoRequest struct {
	ID           int64
	Name         string
	Organization string
	Email        string
	DeployMode   string
	Status       string
	CreatedAt    string
}

type SupportTicket struct {
	ID        int64
	Name      string
	Email     string
	Topic     string
	Detail    string
	Status    string
	CreatedAt string
}

type DownloadLog struct {
	ID         int64
	ResourceID string
	Filename   string
	UserID     *int64
	UserEmail  string
	UserName   string
	UserAgent  string
	CreatedAt  string
}
