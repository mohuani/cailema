package post

import (
	"context"

	v1 "cailema/api/post/v1"
	postsvc "cailema/internal/service/post"
)

type Controller struct {
	postSvc *postsvc.Service
}

func New() *Controller {
	return &Controller{
		postSvc: postsvc.New(),
	}
}

func (c *Controller) Create(ctx context.Context, req *v1.CreatePostReq) (res *v1.CreatePostRes, err error) {
	userId := ctx.Value("userId").(int64)
	id, err := c.postSvc.Create(ctx, postsvc.CreateInput{
		Title:       req.Title,
		Content:     req.Content,
		Category:    req.Category,
		IsAnonymous: req.IsAnonymous,
		AuthorId:    userId,
	})
	if err != nil {
		return nil, err
	}
	res = &v1.CreatePostRes{Id: id}
	return
}

func (c *Controller) List(ctx context.Context, req *v1.ListPostReq) (res *v1.ListPostRes, err error) {
	out, err := c.postSvc.List(ctx, postsvc.ListInput{
		Category: req.Category,
		Page:     req.Page,
		PageSize: req.PageSize,
	})
	if err != nil {
		return nil, err
	}
	list := make([]v1.PostItem, 0, len(out.List))
	for _, item := range out.List {
		list = append(list, v1.PostItem{
			Id:           item.Id,
			Title:        item.Title,
			Content:      item.Content,
			Category:     item.Category,
			IsAnonymous:  item.IsAnonymous,
			AuthorName:   item.AuthorName,
			ViewCount:    item.ViewCount,
			CommentCount: item.CommentCount,
			Reactions:    item.Reactions,
			CreatedAt:    item.CreatedAt,
		})
	}
	res = &v1.ListPostRes{
		List:  list,
		Total: out.Total,
		Page:  out.Page,
	}
	return
}

func (c *Controller) Detail(ctx context.Context, req *v1.DetailPostReq) (res *v1.DetailPostRes, err error) {
	item, err := c.postSvc.Detail(ctx, req.Id)
	if err != nil {
		return nil, err
	}
	res = &v1.DetailPostRes{
		Id:           item.Id,
		Title:        item.Title,
		Content:      item.Content,
		Category:     item.Category,
		IsAnonymous:  item.IsAnonymous,
		AuthorName:   item.AuthorName,
		ViewCount:    item.ViewCount,
		CommentCount: item.CommentCount,
		Reactions:    item.Reactions,
		CreatedAt:    item.CreatedAt,
	}
	return
}

func (c *Controller) Hot(ctx context.Context, req *v1.HotPostReq) (res *v1.HotPostRes, err error) {
	items, err := c.postSvc.Hot(ctx, req.Limit)
	if err != nil {
		return nil, err
	}
	list := make([]v1.PostItem, 0, len(items))
	for _, item := range items {
		list = append(list, v1.PostItem{
			Id:           item.Id,
			Title:        item.Title,
			Content:      item.Content,
			Category:     item.Category,
			IsAnonymous:  item.IsAnonymous,
			AuthorName:   item.AuthorName,
			ViewCount:    item.ViewCount,
			CommentCount: item.CommentCount,
			Reactions:    item.Reactions,
			CreatedAt:    item.CreatedAt,
		})
	}
	res = &v1.HotPostRes{List: list}
	return
}

func (c *Controller) React(ctx context.Context, req *v1.ReactReq) (res *v1.ReactRes, err error) {
	userId := ctx.Value("userId").(int64)
	count, err := c.postSvc.React(ctx, req.PostId, userId, req.Type)
	if err != nil {
		return nil, err
	}
	res = &v1.ReactRes{Count: count}
	return
}
