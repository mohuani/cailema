package middleware

import (
	"net/http"

	"github.com/gogf/gf/v2/net/ghttp"

	"cailema/internal/service/auth"
)

type Service struct {
	authSvc *auth.Service
}

func New() *Service {
	return &Service{
		authSvc: auth.New(),
	}
}

func (s *Service) Auth(r *ghttp.Request) {
	token := r.Header.Get("Authorization")
	if token == "" {
		token = r.Get("token").String()
	}
	if token == "" {
		r.Response.WriteJsonExit(ghttp.DefaultHandlerResponse{
			Code:    http.StatusUnauthorized,
			Message: "请先登录",
		})
		return
	}
	userId, err := s.authSvc.GetUserIdByToken(r.Context(), token)
	if err != nil || userId == 0 {
		r.Response.WriteJsonExit(ghttp.DefaultHandlerResponse{
			Code:    http.StatusUnauthorized,
			Message: "登录已过期，请重新登录",
		})
		return
	}
	r.SetCtxVar("userId", userId)
	r.Middleware.Next()
}
