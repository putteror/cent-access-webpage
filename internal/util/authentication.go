package util

import (
	"errors"

	"centaccess-web/internal/core/schema"
	"github.com/gin-gonic/gin"
)

var ErrMissingUserData = errors.New("authenticated user context not found")

// GetUserDataFromContext extracts the authenticated UserData set by AuthMiddleware.
func GetUserDataFromContext(c *gin.Context) (schema.UserData, error) {
	val, exists := c.Get("userData")
	if !exists {
		return schema.UserData{}, ErrMissingUserData
	}
	userData, ok := val.(schema.UserData)
	if !ok || userData.UserID == 0 {
		return schema.UserData{}, ErrMissingUserData
	}
	return userData, nil
}
