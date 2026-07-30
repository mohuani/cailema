package v1

import "github.com/gogf/gf/v2/frame/g"

type CreateCommentReq struct {
	g.Meta      `path:"/comment/create" method:"post" tags:"Comment" summary:"发表评论"`
	PostId      int64  `json:"postId" v:"required|min:1#帖子ID不能为空|ID无效"`
	Content     string `json:"content" v:"required|length:1,2000#内容不能为空|内容过长"`
	IsAnonymous int    `json:"isAnonymous" v:"in:0,1"`
}

type CreateCommentRes struct {
	Id int64 `json:"id"`
}
