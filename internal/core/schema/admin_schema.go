package schema

type AdminSummary struct {
	TotalUsers      int64 `json:"total_users"`
	ActiveUsers     int64 `json:"active_users"`
	PendingUsers    int64 `json:"pending_users"`
	SuspendedUsers  int64 `json:"suspended_users"`
	TotalDemos      int64 `json:"total_demos"`
	TotalTickets    int64 `json:"total_tickets"`
	TotalDownloads  int64 `json:"total_downloads"`
}

type UpdateUserStatusRequest struct {
	Status string `json:"status" binding:"required,oneof=active pending suspended"`
}

type UpdateUserRoleRequest struct {
	Role string `json:"role" binding:"required,oneof=member admin"`
}

type UpdateDemoStatusRequest struct {
	Status string `json:"status" binding:"required,oneof=new contacted scheduled done"`
}

type UpdateTicketStatusRequest struct {
	Status string `json:"status" binding:"required,oneof=open in_progress resolved"`
}

type AdminDownloadLogResponse struct {
	ID         int64  `json:"id"`
	ResourceID string `json:"resource_id"`
	Filename   string `json:"filename"`
	UserID     *int64 `json:"user_id,omitempty"`
	UserName   string `json:"user_name,omitempty"`
	UserEmail  string `json:"user_email,omitempty"`
	CreatedAt  string `json:"created_at"`
}
