package v1

import "github.com/gogf/gf/v2/frame/g"

type CreatePostReq struct {
	g.Meta      `path:"/post/create" method:"post" tags:"Post" summary:"发布帖子"`
	Title       string `json:"title" v:"required|length:2,128#标题不能为空|标题长度2-128位"`
	Content     string `json:"content" v:"required#内容不能为空"`
	Category    string `json:"category" v:"required|in:story,rights,emotion,offer,gossip,question#分类不能为空|无效的分类"`
	IsAnonymous int    `json:"isAnonymous" v:"in:0,1"`
}

type CreatePostRes struct {
	Id int64 `json:"id"`
}
