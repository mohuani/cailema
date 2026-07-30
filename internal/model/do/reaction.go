package do

import (
	"github.com/gogf/gf/v2/frame/g"
	"github.com/gogf/gf/v2/os/gtime"
)

// Reaction is the data object for table reaction.
type Reaction struct {
	g.Meta    `orm:"table:reaction, do:true"`
	Id        interface{}
	PostId    interface{}
	UserId    interface{}
	Type      interface{}
	CreatedAt *gtime.Time
}
