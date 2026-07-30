package v1

import "github.com/gogf/gf/v2/frame/g"

type ProfileReq struct {
	g.Meta `path:"/auth/profile" method:"get" tags:"Auth" summary:"获取当前用户信息"`
}

type ProfileRes struct {
	Id       int64  `json:"id"`
	Username string `json:"username"`
	Nickname string `json:"nickname"`
	Avatar   string `json:"avatar"`
	Bio      string `json:"bio"`
}
