package dao

import (
	"context"

	"github.com/gogf/gf/v2/database/gdb"
	"github.com/gogf/gf/v2/frame/g"
)

type reactionDao struct{}

var Reaction = reactionDao{}

func (d reactionDao) Ctx(ctx context.Context) *gdb.Model {
	return g.DB().Model("reaction").Safe().Ctx(ctx)
}
