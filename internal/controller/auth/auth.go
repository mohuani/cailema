package auth

import (
	"context"

	v1 "cailema/api/auth/v1"
	authsvc "cailema/internal/service/auth"
)

type Controller struct {
	authSvc *authsvc.Service
}

func New() *Controller {
	return &Controller{
		authSvc: authsvc.New(),
	}
}

func (c *Controller) Register(ctx context.Context, req *v1.RegisterReq) (res *v1.RegisterRes, err error) {
	out, err := c.authSvc.Register(ctx, authsvc.RegisterInput{
		Username: req.Username,
		Password: req.Password,
		Nickname: req.Nickname,
	})
	if err != nil {
		return nil, err
	}
	res = &v1.RegisterRes{
		Id:       out.Id,
		Username: out.Username,
		Nickname: out.Nickname,
		Token:    out.Token,
	}
	return
}

func (c *Controller) Login(ctx context.Context, req *v1.LoginReq) (res *v1.LoginRes, err error) {
	out, err := c.authSvc.Login(ctx, authsvc.LoginInput{
		Username: req.Username,
		Password: req.Password,
	})
	if err != nil {
		return nil, err
	}
	res = &v1.LoginRes{
		Id:       out.Id,
		Username: out.Username,
		Nickname: out.Nickname,
		Avatar:   out.Avatar,
		Token:    out.Token,
	}
	return
}

func (c *Controller) Profile(ctx context.Context, req *v1.ProfileReq) (res *v1.ProfileRes, err error) {
	userId := ctx.Value("userId").(int64)
	user, err := c.authSvc.GetProfile(ctx, userId)
	if err != nil {
		return nil, err
	}
	res = &v1.ProfileRes{
		Id:       user.Id,
		Username: user.Username,
		Nickname: user.Nickname,
		Avatar:   user.Avatar,
		Bio:      user.Bio,
	}
	return
}
