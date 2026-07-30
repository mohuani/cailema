package entity

import "github.com/gogf/gf/v2/os/gtime"

// Post is the entity for table post.
type Post struct {
	Id          int64       `json:"id"`
	Title       string      `json:"title"`
	Content     string      `json:"content"`
	Category    string      `json:"category"`
	IsAnonymous int         `json:"isAnonymous"`
	AuthorId    int64       `json:"authorId"`
	ViewCount   int         `json:"viewCount"`
	CreatedAt   *gtime.Time `json:"createdAt"`
	UpdatedAt   *gtime.Time `json:"updatedAt"`
	DeletedAt   *gtime.Time `json:"deletedAt"`
}
