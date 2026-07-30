package auth

import (
	"context"
	"crypto/md5"
	"fmt"
	"time"

	"github.com/gogf/gf/v2/errors/gerror"
	"github.com/gogf/gf/v2/frame/g"
	"github.com/gogf/gf/v2/util/gconv"

	"cailema/internal/dao"
	"cailema/internal/model/do"
	"cailema/internal/model/entity"
)

type Service struct{}

func New() *Service {
	return &Service{}
}

type RegisterInput struct {
	Username string
	Password string
	Nickname string
}

type RegisterOutput struct {
	Id       int64
	Username string
	Nickname string
	Token    string
}

func (s *Service) Register(ctx context.Context, in RegisterInput) (*RegisterOutput, error) {
	if in.Nickname == "" {
		in.Nickname = in.Username
	}
	count, err := dao.User.Ctx(ctx).Where("username", in.Username).Count()
	if err != nil {
		return nil, err
	}
	if count > 0 {
		return nil, gerror.New("用户名已存在")
	}
	hashed := hashPassword(in.Password)
	id, err := dao.User.Ctx(ctx).Data(do.User{
		Username: in.Username,
		Password: hashed,
		Nickname: in.Nickname,
	}).InsertAndGetId()
	if err != nil {
		return nil, err
	}
	token, err := s.GenerateToken(ctx, gconv.Int64(id))
	if err != nil {
		return nil, err
	}
	return &RegisterOutput{
		Id:       gconv.Int64(id),
		Username: in.Username,
		Nickname: in.Nickname,
		Token:    token,
	}, nil
}

type LoginInput struct {
	Username string
	Password string
}

type LoginOutput struct {
	Id       int64
	Username string
	Nickname string
	Avatar   string
	Token    string
}

func (s *Service) Login(ctx context.Context, in LoginInput) (*LoginOutput, error) {
	var user *entity.User
	err := dao.User.Ctx(ctx).Where("username", in.Username).Scan(&user)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, gerror.New("用户名或密码错误")
	}
	if user.Password != hashPassword(in.Password) {
		return nil, gerror.New("用户名或密码错误")
	}
	token, err := s.GenerateToken(ctx, user.Id)
	if err != nil {
		return nil, err
	}
	return &LoginOutput{
		Id:       user.Id,
		Username: user.Username,
		Nickname: user.Nickname,
		Avatar:   user.Avatar,
		Token:    token,
	}, nil
}

func (s *Service) GetProfile(ctx context.Context, userId int64) (*entity.User, error) {
	var user *entity.User
	err := dao.User.Ctx(ctx).Where("id", userId).Scan(&user)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, gerror.New("用户不存在")
	}
	return user, nil
}

func (s *Service) GenerateToken(ctx context.Context, userId int64) (string, error) {
	token := fmt.Sprintf("%x", md5.Sum([]byte(fmt.Sprintf("%d:%d", userId, time.Now().UnixNano()))))
	_, err := g.Redis().Do(ctx, "SET", "token:"+token, userId, "EX", 7*24*3600)
	if err != nil {
		return "", err
	}
	return token, nil
}

func (s *Service) GetUserIdByToken(ctx context.Context, token string) (int64, error) {
	v, err := g.Redis().Do(ctx, "GET", "token:"+token)
	if err != nil {
		return 0, err
	}
	if v.IsNil() || v.IsEmpty() {
		return 0, gerror.New("登录已过期")
	}
	return v.Int64(), nil
}

func hashPassword(password string) string {
	return fmt.Sprintf("%x", md5.Sum([]byte("cailema:"+password)))
}
