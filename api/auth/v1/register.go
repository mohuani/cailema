package v1

import "github.com/gogf/gf/v2/frame/g"

type RegisterReq struct {
	g.Meta   `path:"/auth/register" method:"post" tags:"Auth" summary:"用户注册"`
	Username string `json:"username" v:"required|length:4,32#用户名不能为空|用户名长度4-32位"`
	Password string `json:"password" v:"required|length:6,64#密码不能为空|密码长度6-64位"`
	Nickname string `json:"nickname" v:"length:2,32#昵称长度2-32位"`
}

type RegisterRes struct {
	Id       int64  `json:"id"`
	Username string `json:"username"`
	Nickname string `json:"nickname"`
	Token    string `json:"token"`
}
