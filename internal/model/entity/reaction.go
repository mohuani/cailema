package entity

import "github.com/gogf/gf/v2/os/gtime"

// Reaction is the entity for table reaction.
type Reaction struct {
	Id        int64       `json:"id"`
	PostId    int64       `json:"postId"`
	UserId    int64       `json:"userId"`
	Type      string      `json:"type"`
	CreatedAt *gtime.Time `json:"createdAt"`
}
