package do

import (
	"github.com/gogf/gf/v2/frame/g"
	"github.com/gogf/gf/v2/os/gtime"
)

// User is the data object for table user.
type User struct {
	g.Meta    `orm:"table:user, do:true"`
	Id        interface{}
	Username  interface{}
	Password  interface{}
	Nickname  interface{}
	Avatar    interface{}
	Bio       interface{}
	CreatedAt *gtime.Time
	UpdatedAt *gtime.Time
	DeletedAt *gtime.Time
}
