package dao

import (
	"context"

	"github.com/gogf/gf/v2/database/gdb"
	"github.com/gogf/gf/v2/frame/g"
)

type commentDao struct{}

var Comment = commentDao{}

func (d commentDao) Ctx(ctx context.Context) *gdb.Model {
	return g.DB().Model("comment").Safe().Ctx(ctx)
}
