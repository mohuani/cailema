package entity

import "github.com/gogf/gf/v2/os/gtime"

// User is the entity for table user.
type User struct {
	Id        int64       `json:"id"`
	Username  string      `json:"username"`
	Password  string      `json:"password"`
	Nickname  string      `json:"nickname"`
	Avatar    string      `json:"avatar"`
	Bio       string      `json:"bio"`
	CreatedAt *gtime.Time `json:"createdAt"`
	UpdatedAt *gtime.Time `json:"updatedAt"`
	DeletedAt *gtime.Time `json:"deletedAt"`
}
