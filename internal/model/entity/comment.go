package entity

import "github.com/gogf/gf/v2/os/gtime"

// Comment is the entity for table comment.
type Comment struct {
	Id          int64       `json:"id"`
	Content     string      `json:"content"`
	PostId      int64       `json:"postId"`
	AuthorId    int64       `json:"authorId"`
	IsAnonymous int         `json:"isAnonymous"`
	CreatedAt   *gtime.Time `json:"createdAt"`
	UpdatedAt   *gtime.Time `json:"updatedAt"`
	DeletedAt   *gtime.Time `json:"deletedAt"`
}
