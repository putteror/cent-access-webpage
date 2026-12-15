package handler

import (
	"errors"
	"net/http"
	"strings"
	"time"

	"centaccess-web/internal/core/common"
	"centaccess-web/internal/core/schema"
	"centaccess-web/internal/core/service"
	"github.com/gin-gonic/gin"
)

type AuthHandler struct {
	svc        *service.AuthService
	cookieName string
}

func NewAuthHandler(svc *service.AuthService, cookieName string) *AuthHandler {
	return &AuthHandler{svc: svc, cookieName: cookieName}
}

func (h *AuthHandler) Register(c *gin.Context) {
	var req schema.RegisterRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "กรุณากรอกข้อมูลให้ครบและตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร")
		return
	}

	userData, token, expiresAt, err := h.svc.Register(req)
	if err != nil {
		if errors.Is(err, service.ErrEmailExists) {
			common.ErrorResponse(c, http.StatusConflict, "อีเมลนี้ถูกใช้งานแล้ว")
			return
		}
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถสมัครสมาชิกได้")
		return
	}

	h.setSessionCookie(c, token, expiresAt)
	common.Created(c, "สมัครสมาชิกสำเร็จ", schema.AuthResponse{User: userData})
}

func (h *AuthHandler) Login(c *gin.Context) {
	var req schema.LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		common.ErrorResponse(c, http.StatusBadRequest, "กรุณากรอกอีเมลและรหัสผ่าน")
		return
	}

	userData, token, expiresAt, err := h.svc.Login(req)
	if err != nil {
		if errors.Is(err, service.ErrInvalidCreds) {
			common.ErrorResponse(c, http.StatusUnauthorized, "อีเมลหรือรหัสผ่านไม่ถูกต้อง")
			return
		}
		if errors.Is(err, service.ErrAccountSuspended) {
			common.ErrorResponse(c, http.StatusForbidden, "บัญชีของคุณถูกระงับการใช้งาน กรุณาติดต่อผู้ดูแลระบบ")
			return
		}
		common.ErrorResponse(c, http.StatusInternalServerError, "ไม่สามารถเข้าสู่ระบบได้")
		return
	}

	h.setSessionCookie(c, token, expiresAt)
	common.OK(c, "เข้าสู่ระบบสำเร็จ", schema.AuthResponse{User: userData})
}

func (h *AuthHandler) Logout(c *gin.Context) {
	if token, err := c.Cookie(h.cookieName); err == nil {
		_ = h.svc.Logout(token)
	}
	c.SetSameSite(http.SameSiteLaxMode)
	c.SetCookie(h.cookieName, "", -1, "/", "", false, true)
	common.OK(c, "ออกจากระบบแล้ว", gin.H{"ok": true})
}

func (h *AuthHandler) Me(c *gin.Context) {
	token, err := c.Cookie(h.cookieName)
	if err != nil {
		common.ErrorResponse(c, http.StatusUnauthorized, "not authenticated")
		return
	}
	userData, err := h.svc.ValidateSession(token)
	if err != nil {
		common.ErrorResponse(c, http.StatusUnauthorized, "session expired")
		return
	}
	common.OK(c, "authenticated", schema.AuthResponse{User: userData})
}

func (h *AuthHandler) setSessionCookie(c *gin.Context, token string, expiresAt time.Time) {
	maxAge := int(time.Until(expiresAt).Seconds())
	if maxAge < 0 {
		maxAge = 0
	}
	secure := c.Request.TLS != nil || strings.EqualFold(c.GetHeader("X-Forwarded-Proto"), "https")
	c.SetSameSite(http.SameSiteLaxMode)
	c.SetCookie(h.cookieName, token, maxAge, "/", "", secure, true)
}
