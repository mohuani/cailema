package do

import (
	"github.com/gogf/gf/v2/frame/g"
	"github.com/gogf/gf/v2/os/gtime"
)

// Post is the data object for table post.
type Post struct {
	g.Meta      `orm:"table:post, do:true"`
	Id          interface{}
	Title       interface{}
	Content     interface{}
	Category    interface{}
	IsAnonymous interface{}
	AuthorId    interface{}
	ViewCount   interface{}
	CreatedAt   *gtime.Time
	UpdatedAt   *gtime.Time
	DeletedAt   *gtime.Time
}
