package post

import (
	"context"

	"github.com/gogf/gf/v2/errors/gerror"
	"github.com/gogf/gf/v2/util/gconv"

	"cailema/internal/dao"
	"cailema/internal/model/do"
	"cailema/internal/model/entity"
)

type Service struct{}

func New() *Service {
	return &Service{}
}

type CreateInput struct {
	Title       string
	Content     string
	Category    string
	IsAnonymous int
	AuthorId    int64
}

func (s *Service) Create(ctx context.Context, in CreateInput) (int64, error) {
	id, err := dao.Post.Ctx(ctx).Data(do.Post{
		Title:       in.Title,
		Content:     in.Content,
		Category:    in.Category,
		IsAnonymous: in.IsAnonymous,
		AuthorId:    in.AuthorId,
	}).InsertAndGetId()
	if err != nil {
		return 0, err
	}
	return gconv.Int64(id), nil
}

type ListInput struct {
	Category string
	Page     int
	PageSize int
}

type ListItem struct {
	Id           int64          `json:"id"`
	Title        string         `json:"title"`
	Content      string         `json:"content"`
	Category     string         `json:"category"`
	IsAnonymous  int            `json:"isAnonymous"`
	AuthorName   string         `json:"authorName"`
	ViewCount    int            `json:"viewCount"`
	CommentCount int            `json:"commentCount"`
	Reactions    map[string]int `json:"reactions"`
	CreatedAt    string         `json:"createdAt"`
}

type ListOutput struct {
	List  []ListItem
	Total int
	Page  int
}

func (s *Service) List(ctx context.Context, in ListInput) (*ListOutput, error) {
	m := dao.Post.Ctx(ctx)
	if in.Category != "" {
		m = m.Where("category", in.Category)
	}
	total, err := m.Count()
	if err != nil {
		return nil, err
	}
	var posts []entity.Post
	err = m.OrderDesc("created_at").
		Offset((in.Page - 1) * in.PageSize).
		Limit(in.PageSize).
		Scan(&posts)
	if err != nil {
		return nil, err
	}
	list := make([]ListItem, 0, len(posts))
	for _, p := range posts {
		item := ListItem{
			Id:          p.Id,
			Title:       p.Title,
			Content:     p.Content,
			Category:    p.Category,
			IsAnonymous: p.IsAnonymous,
			ViewCount:   p.ViewCount,
			CreatedAt:   p.CreatedAt.String(),
			Reactions:   s.getReactionCounts(ctx, p.Id),
		}
		item.AuthorName = s.getAuthorName(ctx, p.AuthorId, p.IsAnonymous)
		item.CommentCount = s.getCommentCount(ctx, p.Id)
		list = append(list, item)
	}
	return &ListOutput{List: list, Total: total, Page: in.Page}, nil
}

func (s *Service) Detail(ctx context.Context, id int64) (*ListItem, error) {
	var p *entity.Post
	err := dao.Post.Ctx(ctx).Where("id", id).Scan(&p)
	if err != nil {
		return nil, err
	}
	if p == nil {
		return nil, gerror.New("帖子不存在")
	}
	dao.Post.Ctx(ctx).Where("id", id).Increment("view_count", 1)
	item := &ListItem{
		Id:           p.Id,
		Title:        p.Title,
		Content:      p.Content,
		Category:     p.Category,
		IsAnonymous:  p.IsAnonymous,
		ViewCount:    p.ViewCount + 1,
		CreatedAt:    p.CreatedAt.String(),
		Reactions:    s.getReactionCounts(ctx, p.Id),
		AuthorName:   s.getAuthorName(ctx, p.AuthorId, p.IsAnonymous),
		CommentCount: s.getCommentCount(ctx, p.Id),
	}
	return item, nil
}

func (s *Service) Hot(ctx context.Context, limit int) ([]ListItem, error) {
	var posts []entity.Post
	err := dao.Post.Ctx(ctx).
		OrderDesc("view_count").
		OrderDesc("created_at").
		Limit(limit).
		Scan(&posts)
	if err != nil {
		return nil, err
	}
	list := make([]ListItem, 0, len(posts))
	for _, p := range posts {
		item := ListItem{
			Id:          p.Id,
			Title:       p.Title,
			Content:     p.Content,
			Category:    p.Category,
			IsAnonymous: p.IsAnonymous,
			ViewCount:   p.ViewCount,
			CreatedAt:   p.CreatedAt.String(),
			Reactions:   s.getReactionCounts(ctx, p.Id),
		}
		item.AuthorName = s.getAuthorName(ctx, p.AuthorId, p.IsAnonymous)
		item.CommentCount = s.getCommentCount(ctx, p.Id)
		list = append(list, item)
	}
	return list, nil
}

func (s *Service) React(ctx context.Context, postId, userId int64, reactType string) (int, error) {
	count, err := dao.Reaction.Ctx(ctx).
		Where("post_id", postId).
		Where("user_id", userId).
		Where("type", reactType).
		Count()
	if err != nil {
		return 0, err
	}
	if count > 0 {
		_, err = dao.Reaction.Ctx(ctx).
			Where("post_id", postId).
			Where("user_id", userId).
			Where("type", reactType).
			Delete()
	} else {
		_, err = dao.Reaction.Ctx(ctx).Data(do.Reaction{
			PostId: postId,
			UserId: userId,
			Type:   reactType,
		}).Insert()
	}
	if err != nil {
		return 0, err
	}
	total, _ := dao.Reaction.Ctx(ctx).Where("post_id", postId).Where("type", reactType).Count()
	return total, nil
}

func (s *Service) getReactionCounts(ctx context.Context, postId int64) map[string]int {
	result := make(map[string]int)
	types := []string{"hug", "cheer", "same", "congrats", "save", "respect"}
	for _, t := range types {
		c, _ := dao.Reaction.Ctx(ctx).Where("post_id", postId).Where("type", t).Count()
		if c > 0 {
			result[t] = c
		}
	}
	return result
}

func (s *Service) getAuthorName(ctx context.Context, authorId int64, isAnonymous int) string {
	if isAnonymous == 1 {
		return "匿名用户"
	}
	var user *entity.User
	dao.User.Ctx(ctx).Where("id", authorId).Scan(&user)
	if user != nil {
		return user.Nickname
	}
	return "未知用户"
}

func (s *Service) getCommentCount(ctx context.Context, postId int64) int {
	c, _ := dao.Comment.Ctx(ctx).Where("post_id", postId).Count()
	return c
}
