package v1

import "github.com/gogf/gf/v2/frame/g"

type HotPostReq struct {
	g.Meta `path:"/post/hot" method:"get" tags:"Post" summary:"热门帖子"`
	Limit  int `json:"limit" d:"10" v:"min:1|max:30"`
}

type HotPostRes struct {
	List []PostItem `json:"list"`
}
