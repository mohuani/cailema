package dao

import (
	"context"

	"github.com/gogf/gf/v2/database/gdb"
	"github.com/gogf/gf/v2/frame/g"
)

type userDao struct{}

var User = userDao{}

func (d userDao) Ctx(ctx context.Context) *gdb.Model {
	return g.DB().Model("user").Safe().Ctx(ctx)
}

func (d userDao) Transaction(ctx context.Context, f func(ctx context.Context, tx gdb.TX) error) error {
	return g.DB().Transaction(ctx, f)
}
