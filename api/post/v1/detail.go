package v1

import "github.com/gogf/gf/v2/frame/g"

type DetailPostReq struct {
	g.Meta `path:"/post/detail" method:"get" tags:"Post" summary:"帖子详情"`
	Id     int64 `json:"id" v:"required|min:1#ID不能为空|ID无效"`
}

type DetailPostRes struct {
	Id           int64          `json:"id"`
	Title        string         `json:"title"`
	Content      string         `json:"content"`
	Category     string         `json:"category"`
	IsAnonymous  int            `json:"isAnonymous"`
	AuthorName   string         `json:"authorName"`
	ViewCount    int            `json:"viewCount"`
	CommentCount int            `json:"commentCount"`
	Reactions    map[string]int `json:"reactions"`
	CreatedAt    string         `json:"createdAt"`
}
