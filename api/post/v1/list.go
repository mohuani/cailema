package v1

import "github.com/gogf/gf/v2/frame/g"

type ListPostReq struct {
	g.Meta   `path:"/post/list" method:"get" tags:"Post" summary:"帖子列表"`
	Category string `json:"category" v:"in:,story,rights,emotion,offer,gossip,question"`
	Page     int    `json:"page" d:"1" v:"min:1"`
	PageSize int    `json:"pageSize" d:"20" v:"min:1|max:50"`
}

type PostItem struct {
	Id           int64            `json:"id"`
	Title        string           `json:"title"`
	Content      string           `json:"content"`
	Category     string           `json:"category"`
	IsAnonymous  int              `json:"isAnonymous"`
	AuthorName   string           `json:"authorName"`
	ViewCount    int              `json:"viewCount"`
	CommentCount int              `json:"commentCount"`
	Reactions    map[string]int   `json:"reactions"`
	CreatedAt    string           `json:"createdAt"`
}

type ListPostRes struct {
	List  []PostItem `json:"list"`
	Total int        `json:"total"`
	Page  int        `json:"page"`
}
