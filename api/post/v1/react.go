package v1

import "github.com/gogf/gf/v2/frame/g"

type ReactReq struct {
	g.Meta `path:"/post/react" method:"post" tags:"Post" summary:"情绪反应"`
	PostId int64  `json:"postId" v:"required|min:1#帖子ID不能为空|ID无效"`
	Type   string `json:"type" v:"required|in:hug,cheer,same,congrats,save,respect#类型不能为空|无效的反应类型"`
}

type ReactRes struct {
	Count int `json:"count"`
}
