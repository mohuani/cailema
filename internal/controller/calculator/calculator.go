package calculator

import (
	"context"

	v1 "cailema/api/calculator/v1"
	calcsvc "cailema/internal/service/calculator"
)

type Controller struct {
	calcSvc *calcsvc.Service
}

func New() *Controller {
	return &Controller{
		calcSvc: calcsvc.New(),
	}
}

func (c *Controller) Calc(ctx context.Context, req *v1.CalcReq) (res *v1.CalcRes, err error) {
	out := c.calcSvc.Calc(ctx, calcsvc.CalcInput{
		Years:     req.Years,
		Salary:    req.Salary,
		Type:      req.Type,
		LeaveDays: req.LeaveDays,
	})
	res = &v1.CalcRes{
		Total:        out.Total,
		Compensation: out.Compensation,
		Notice:       out.Notice,
		LeavePay:     out.LeavePay,
		N:            out.N,
	}
	return
}
