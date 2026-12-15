package handler

import (
	"net/http"

	"centaccess-web/internal/core/common"
	"centaccess-web/internal/core/schema"
	"centaccess-web/internal/core/service"
	"github.com/gin-gonic/gin"
)

type InquiryHandler struct {
	svc *service.InquiryService
}

func NewInquiryHandler(svc *service.InquiryService) *InquiryHandler {
	return &InquiryHandler{svc: svc}
}

func (h *InquiryHandler) CreateDemoRequest(c *gin.Context) {
	var req schema.DemoRequestInput
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "ข้อมูลไม่ครบถ้วนหรือรูปแบบอีเมลไม่ถูกต้อง")
		return
	}

	created, err := h.svc.CreateDemoRequest(req)
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถบันทึกข้อมูลได้")
		return
	}
	common.Created(c, "บันทึกคำขอนัดชมระบบแล้ว", created)
}

func (h *InquiryHandler) CreateSupportTicket(c *gin.Context) {
	var req schema.SupportTicketInput
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "ข้อมูลไม่ครบถ้วนหรือรูปแบบอีเมลไม่ถูกต้อง")
		return
	}

	created, err := h.svc.CreateSupportTicket(req)
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถบันทึกข้อมูลได้")
		return
	}
	common.Created(c, "บันทึกคำขอความช่วยเหลือแล้ว", created)
}
