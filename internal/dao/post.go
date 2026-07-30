package dao

import (
	"context"

	"github.com/gogf/gf/v2/database/gdb"
	"github.com/gogf/gf/v2/frame/g"
)

type postDao struct{}

var Post = postDao{}

func (d postDao) Ctx(ctx context.Context) *gdb.Model {
	return g.DB().Model("post").Safe().Ctx(ctx)
}

func (d postDao) Transaction(ctx context.Context, f func(ctx context.Context, tx gdb.TX) error) error {
	return g.DB().Transaction(ctx, f)
}
