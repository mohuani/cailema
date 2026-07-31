package auth

import (
	"context"
	"crypto/hmac"
	"crypto/md5"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"strings"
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

const tokenTTL = 7 * 24 * time.Hour

type jwtClaims struct {
	Uid int64 `json:"uid"`
	Exp int64 `json:"exp"`
}

func jwtSecret(ctx context.Context) []byte {
	return []byte(g.Cfg().MustGet(ctx, "server.jwtSecret", "cailema-default-secret").String())
}

func signJWT(ctx context.Context, uid int64) (string, error) {
	header := base64.RawURLEncoding.EncodeToString([]byte(`{"alg":"HS256","typ":"JWT"}`))
	payload := base64.RawURLEncoding.EncodeToString([]byte(fmt.Sprintf(
		`{"uid":%d,"exp":%d}`, uid, time.Now().Add(tokenTTL).Unix(),
	)))
	content := header + "." + payload
	mac := hmac.New(sha256.New, jwtSecret(ctx))
	if _, err := mac.Write([]byte(content)); err != nil {
		return "", err
	}
	return content + "." + base64.RawURLEncoding.EncodeToString(mac.Sum(nil)), nil
}

func (s *Service) GenerateToken(ctx context.Context, userId int64) (string, error) {
	return signJWT(ctx, userId)
}

func (s *Service) GetUserIdByToken(ctx context.Context, token string) (int64, error) {
	parts := strings.Split(token, ".")
	if len(parts) != 3 {
		return 0, gerror.New("登录已过期")
	}
	mac := hmac.New(sha256.New, jwtSecret(ctx))
	if _, err := mac.Write([]byte(parts[0] + "." + parts[1])); err != nil {
		return 0, gerror.New("登录已过期")
	}
	expected := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	if !hmac.Equal([]byte(expected), []byte(parts[2])) {
		return 0, gerror.New("登录已过期")
	}
	payload, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil {
		return 0, gerror.New("登录已过期")
	}
	var claims jwtClaims
	if err := json.Unmarshal(payload, &claims); err != nil {
		return 0, gerror.New("登录已过期")
	}
	if claims.Uid <= 0 || time.Now().Unix() > claims.Exp {
		return 0, gerror.New("登录已过期")
	}
	return claims.Uid, nil
}

func hashPassword(password string) string {
	return fmt.Sprintf("%x", md5.Sum([]byte("cailema:"+password)))
}
