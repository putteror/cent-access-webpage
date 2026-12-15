package handler

import (
	"errors"
	"net/http"
	"strconv"

	"centaccess-web/internal/core/common"
	"centaccess-web/internal/core/repository"
	"centaccess-web/internal/core/schema"
	"centaccess-web/internal/core/service"
	"github.com/gin-gonic/gin"
)

type AdminHandler struct {
	svc *service.AdminService
}

func NewAdminHandler(svc *service.AdminService) *AdminHandler {
	return &AdminHandler{svc: svc}
}

func (h *AdminHandler) Summary(c *gin.Context) {
	summary, err := h.svc.GetSummary()
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถโหลดข้อมูลสรุปได้")
		return
	}
	common.OK(c, "ok", summary)
}

func (h *AdminHandler) ListUsers(c *gin.Context) {
	users, err := h.svc.ListUsers()
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถโหลดรายชื่อสมาชิกได้")
		return
	}
	common.OK(c, "ok", gin.H{"items": users})
}

func (h *AdminHandler) UpdateUserStatus(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		common.ErrorResponse(c, http.StatusBadRequest, "invalid user id")
		return
	}
	var req schema.UpdateUserStatusRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "สถานะไม่ถูกต้อง (active, pending, suspended)")
		return
	}
	if err := h.svc.UpdateUserStatus(id, req.Status); err != nil {
		if errors.Is(err, repository.ErrUserNotFound) {
			common.ErrorResponse(c, http.StatusNotFound, "ไม่พบบัญชีผู้ใช้")
			return
		}
		common.ErrorResponse(c, http.StatusInternalServerError, "อัปเดตสถานะไม่สำเร็จ")
		return
	}
	common.OK(c, "อัปเดตสถานะสมาชิกแล้ว", gin.H{"id": id, "status": req.Status})
}

func (h *AdminHandler) UpdateUserRole(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		common.ErrorResponse(c, http.StatusBadRequest, "invalid user id")
		return
	}
	var req schema.UpdateUserRoleRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "role ไม่ถูกต้อง (member, admin)")
		return
	}
	if err := h.svc.UpdateUserRole(id, req.Role); err != nil {
		if errors.Is(err, repository.ErrUserNotFound) {
			common.ErrorResponse(c, http.StatusNotFound, "ไม่พบบัญชีผู้ใช้")
			return
		}
		common.ErrorResponse(c, http.StatusInternalServerError, "อัปเดตสิทธิ์ไม่สำเร็จ")
		return
	}
	common.OK(c, "อัปเดตสิทธิ์สมาชิกแล้ว", gin.H{"id": id, "role": req.Role})
}

func (h *AdminHandler) ListDemos(c *gin.Context) {
	items, err := h.svc.ListDemos()
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถโหลดรายการนัดชมระบบได้")
		return
	}
	common.OK(c, "ok", gin.H{"items": items})
}

func (h *AdminHandler) UpdateDemoStatus(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		common.ErrorResponse(c, http.StatusBadRequest, "invalid demo id")
		return
	}
	var req schema.UpdateDemoStatusRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "สถานะไม่ถูกต้อง")
		return
	}
	if err := h.svc.UpdateDemoStatus(id, req.Status); err != nil {
		if errors.Is(err, repository.ErrRecordNotFound) {
			common.ErrorResponse(c, http.StatusNotFound, "ไม่พบรายการ")
			return
		}
		common.ErrorResponse(c, http.StatusInternalServerError, "อัปเดตสถานะไม่สำเร็จ")
		return
	}
	common.OK(c, "อัปเดตสถานะนัดชมระบบแล้ว", gin.H{"id": id, "status": req.Status})
}

func (h *AdminHandler) ListTickets(c *gin.Context) {
	items, err := h.svc.ListTickets()
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถโหลดรายการซัพพอร์ตได้")
		return
	}
	common.OK(c, "ok", gin.H{"items": items})
}

func (h *AdminHandler) UpdateTicketStatus(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		common.ErrorResponse(c, http.StatusBadRequest, "invalid ticket id")
		return
	}
	var req schema.UpdateTicketStatusRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "สถานะไม่ถูกต้อง")
		return
	}
	if err := h.svc.UpdateTicketStatus(id, req.Status); err != nil {
		if errors.Is(err, repository.ErrRecordNotFound) {
			common.ErrorResponse(c, http.StatusNotFound, "ไม่พบรายการ")
			return
		}
		common.ErrorResponse(c, http.StatusInternalServerError, "อัปเดตสถานะไม่สำเร็จ")
		return
	}
	common.OK(c, "อัปเดตสถานะซัพพอร์ตแล้ว", gin.H{"id": id, "status": req.Status})
}

func (h *AdminHandler) ListDownloads(c *gin.Context) {
	items, err := h.svc.ListDownloads()
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถโหลดประวัติการดาวน์โหลดได้")
		return
	}
	common.OK(c, "ok", gin.H{"items": items})
}
