package comment

import (
	"context"

	v1 "cailema/api/comment/v1"
	commentsvc "cailema/internal/service/comment"
)

type Controller struct {
	commentSvc *commentsvc.Service
}

func New() *Controller {
	return &Controller{
		commentSvc: commentsvc.New(),
	}
}

func (c *Controller) Create(ctx context.Context, req *v1.CreateCommentReq) (res *v1.CreateCommentRes, err error) {
	userId := ctx.Value("userId").(int64)
	id, err := c.commentSvc.Create(ctx, commentsvc.CreateInput{
		PostId:      req.PostId,
		Content:     req.Content,
		AuthorId:    userId,
		IsAnonymous: req.IsAnonymous,
	})
	if err != nil {
		return nil, err
	}
	res = &v1.CreateCommentRes{Id: id}
	return
}

func (c *Controller) List(ctx context.Context, req *v1.ListCommentReq) (res *v1.ListCommentRes, err error) {
	out, err := c.commentSvc.List(ctx, commentsvc.ListInput{
		PostId:   req.PostId,
		Page:     req.Page,
		PageSize: req.PageSize,
	})
	if err != nil {
		return nil, err
	}
	list := make([]v1.CommentItem, 0, len(out.List))
	for _, item := range out.List {
		list = append(list, v1.CommentItem{
			Id:          item.Id,
			Content:     item.Content,
			AuthorName:  item.AuthorName,
			IsAnonymous: item.IsAnonymous,
			CreatedAt:   item.CreatedAt,
		})
	}
	res = &v1.ListCommentRes{
		List:  list,
		Total: out.Total,
		Page:  out.Page,
	}
	return
}
