package v1

import "github.com/gogf/gf/v2/frame/g"

type ListCommentReq struct {
	g.Meta   `path:"/comment/list" method:"get" tags:"Comment" summary:"评论列表"`
	PostId   int64 `json:"postId" v:"required|min:1#帖子ID不能为空|ID无效"`
	Page     int   `json:"page" d:"1" v:"min:1"`
	PageSize int   `json:"pageSize" d:"20" v:"min:1|max:50"`
}

type CommentItem struct {
	Id          int64  `json:"id"`
	Content     string `json:"content"`
	AuthorName  string `json:"authorName"`
	IsAnonymous int    `json:"isAnonymous"`
	CreatedAt   string `json:"createdAt"`
}

type ListCommentRes struct {
	List  []CommentItem `json:"list"`
	Total int           `json:"total"`
	Page  int           `json:"page"`
}
