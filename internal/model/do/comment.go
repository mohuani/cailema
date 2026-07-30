package do

import (
	"github.com/gogf/gf/v2/frame/g"
	"github.com/gogf/gf/v2/os/gtime"
)

// Comment is the data object for table comment.
type Comment struct {
	g.Meta      `orm:"table:comment, do:true"`
	Id          interface{}
	Content     interface{}
	PostId      interface{}
	AuthorId    interface{}
	IsAnonymous interface{}
	CreatedAt   *gtime.Time
	UpdatedAt   *gtime.Time
	DeletedAt   *gtime.Time
}
