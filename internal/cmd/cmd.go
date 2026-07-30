package cmd

import (
	"context"

	"github.com/gogf/gf/v2/frame/g"
	"github.com/gogf/gf/v2/net/ghttp"
	"github.com/gogf/gf/v2/os/gcmd"

	"cailema/internal/controller/auth"
	"cailema/internal/controller/calculator"
	"cailema/internal/controller/comment"
	"cailema/internal/controller/post"
	"cailema/internal/service/middleware"
)

var (
	Main = gcmd.Command{
		Name:  "main",
		Usage: "main",
		Brief: "裁了吗 - 被裁员工综合服务平台",
		Func: func(ctx context.Context, parser *gcmd.Parser) (err error) {
			var (
				s             = g.Server()
				middlewareSvc = middleware.New()
			)

			s.Use(ghttp.MiddlewareHandlerResponse)

			s.Group("/api", func(group *ghttp.RouterGroup) {
				group.Middleware(ghttp.MiddlewareCORS)

				var (
					authCtrl = auth.New()
					postCtrl = post.New()
					calcCtrl = calculator.New()
					cmtCtrl  = comment.New()
				)

				// 公开接口
				group.POST("/auth/register", authCtrl.Register)
				group.POST("/auth/login", authCtrl.Login)
				group.GET("/post/list", postCtrl.List)
				group.GET("/post/detail", postCtrl.Detail)
				group.GET("/post/hot", postCtrl.Hot)
				group.GET("/comment/list", cmtCtrl.List)
				group.POST("/calculator/calc", calcCtrl.Calc)

				// 需要登录的接口
				group.Group("/", func(authGroup *ghttp.RouterGroup) {
					authGroup.Middleware(middlewareSvc.Auth)
					authGroup.GET("/auth/profile", authCtrl.Profile)
					authGroup.POST("/post/create", postCtrl.Create)
					authGroup.POST("/post/react", postCtrl.React)
					authGroup.POST("/comment/create", cmtCtrl.Create)
				})
			})

			s.Run()
			return nil
		},
	}
)
