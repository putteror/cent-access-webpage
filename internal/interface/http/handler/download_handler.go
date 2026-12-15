package handler

import (
	"net/http"

	"centaccess-web/internal/core/common"
	"centaccess-web/internal/core/schema"
	"centaccess-web/internal/core/service"
	"centaccess-web/internal/util"
	"github.com/gin-gonic/gin"
)

type DownloadHandler struct {
	svc        *service.DownloadService
	authSvc    *service.AuthService
	cookieName string
}

func NewDownloadHandler(svc *service.DownloadService, authSvc *service.AuthService, cookieName string) *DownloadHandler {
	return &DownloadHandler{svc: svc, authSvc: authSvc, cookieName: cookieName}
}

func (h *DownloadHandler) LogPublicDownload(c *gin.Context) {
	var req schema.DownloadLogInput
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "invalid download payload")
		return
	}

	var userID *int64
	if token, err := c.Cookie(h.cookieName); err == nil {
		if userData, err := h.authSvc.ValidateSession(token); err == nil {
			userID = &userData.UserID
		}
	}

	resp, err := h.svc.LogPublicDownload(req, userID, c.Request.UserAgent())
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "failed to log download")
		return
	}
	common.Created(c, "download logged", resp)
}

func (h *DownloadHandler) ProtectedDocDownload(c *gin.Context) {
	userData, err := util.GetUserDataFromContext(c)
	if err != nil {
		common.ErrorResponse(c, http.StatusUnauthorized, "unauthorized")
		return
	}
	if userData.Status == "pending" {
		common.ErrorResponse(c, http.StatusForbidden, "บัญชีของคุณอยู่ระหว่างรอ Admin อนุมัติ จึงยังไม่สามารถดาวน์โหลดเอกสารได้")
		return
	}
	if userData.Status != "active" {
		common.ErrorResponse(c, http.StatusForbidden, "บัญชีของคุณไม่ได้อยู่ในสถานะพร้อมใช้งาน")
		return
	}

	var req schema.DownloadLogInput
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "invalid download payload")
		return
	}

	resp, err := h.svc.AuthorizeDocDownload(req, userData.UserID, c.Request.UserAgent())
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "failed to log download")
		return
	}
	common.OK(c, "authorized", resp)
}

func (h *DownloadHandler) Counts(c *gin.Context) {
	counts, err := h.svc.GetCounts()
	if err != nil {
		common.ErrorResponse(c, http.StatusInternalServerError, "failed to fetch download counts")
		return
	}
	common.OK(c, "ok", gin.H{"counts": counts})
}
