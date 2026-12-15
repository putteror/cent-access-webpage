package middleware

import (
	"net/http"

	"centaccess-web/internal/core/common"
	"centaccess-web/internal/core/service"
	"centaccess-web/internal/util"
	"github.com/gin-gonic/gin"
)

// AuthMiddleware validates the session cookie and populates userData in Gin context.
func AuthMiddleware(authSvc *service.AuthService, cookieName string) gin.HandlerFunc {
	return func(c *gin.Context) {
		token, err := c.Cookie(cookieName)
		if err != nil {
			c.Abort()
			common.ErrorResponse(c, http.StatusUnauthorized, "กรุณาเข้าสู่ระบบสมาชิกก่อนดาวน์โหลด")
			return
		}
		userData, err := authSvc.ValidateSession(token)
		if err != nil {
			c.Abort()
			common.ErrorResponse(c, http.StatusUnauthorized, "Session หมดอายุ กรุณาเข้าสู่ระบบใหม่")
			return
		}
		c.Set("userData", userData)
		c.Next()
	}
}

// AdminMiddleware restricts access strictly to authenticated users with role == "admin".
func AdminMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		userData, err := util.GetUserDataFromContext(c)
		if err != nil {
			c.Abort()
			common.ErrorResponse(c, http.StatusUnauthorized, "กรุณาเข้าสู่ระบบ")
			return
		}
		if userData.Role != "admin" || userData.Status != "active" {
			c.Abort()
			common.ErrorResponse(c, http.StatusForbidden, "ไม่มีสิทธิ์เข้าถึงหน้าผู้ดูแลระบบ")
			return
		}
		c.Next()
	}
}
