package comment

import (
	"context"

	"cailema/internal/dao"
	"cailema/internal/model/do"
	"cailema/internal/model/entity"
)

type Service struct{}

func New() *Service {
	return &Service{}
}

type CreateInput struct {
	PostId      int64
	Content     string
	AuthorId    int64
	IsAnonymous int
}

func (s *Service) Create(ctx context.Context, in CreateInput) (int64, error) {
	id, err := dao.Comment.Ctx(ctx).Data(do.Comment{
		PostId:      in.PostId,
		Content:     in.Content,
		AuthorId:    in.AuthorId,
		IsAnonymous: in.IsAnonymous,
	}).InsertAndGetId()
	if err != nil {
		return 0, err
	}
	return id, nil
}

type ListInput struct {
	PostId   int64
	Page     int
	PageSize int
}

type ListItem struct {
	Id          int64  `json:"id"`
	Content     string `json:"content"`
	AuthorName  string `json:"authorName"`
	IsAnonymous int    `json:"isAnonymous"`
	CreatedAt   string `json:"createdAt"`
}

type ListOutput struct {
	List  []ListItem
	Total int
	Page  int
}

func (s *Service) List(ctx context.Context, in ListInput) (*ListOutput, error) {
	m := dao.Comment.Ctx(ctx).Where("post_id", in.PostId)
	total, err := m.Count()
	if err != nil {
		return nil, err
	}
	var comments []entity.Comment
	err = m.OrderAsc("created_at").
		Offset((in.Page - 1) * in.PageSize).
		Limit(in.PageSize).
		Scan(&comments)
	if err != nil {
		return nil, err
	}
	list := make([]ListItem, 0, len(comments))
	for _, c := range comments {
		item := ListItem{
			Id:          c.Id,
			Content:     c.Content,
			IsAnonymous: c.IsAnonymous,
			CreatedAt:   c.CreatedAt.String(),
		}
		if c.IsAnonymous == 1 {
			item.AuthorName = "匿名用户"
		} else {
			var user *entity.User
			dao.User.Ctx(ctx).Where("id", c.AuthorId).Scan(&user)
			if user != nil {
				item.AuthorName = user.Nickname
			} else {
				item.AuthorName = "未知用户"
			}
		}
		list = append(list, item)
	}
	return &ListOutput{List: list, Total: total, Page: in.Page}, nil
}
