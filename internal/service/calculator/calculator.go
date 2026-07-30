package calculator

import (
	"context"
	"math"
)

type Service struct{}

func New() *Service {
	return &Service{}
}

type CalcInput struct {
	Years     float64
	Salary    float64
	Type      string
	LeaveDays int
}

type CalcOutput struct {
	Total        float64
	Compensation float64
	Notice       float64
	LeavePay     float64
	N            int
}

func (s *Service) Calc(ctx context.Context, in CalcInput) *CalcOutput {
	n := int(math.Ceil(in.Years))
	var multiplier float64
	var notice float64

	switch in.Type {
	case "n":
		multiplier = 1
		notice = 0
	case "n1":
		multiplier = 1
		notice = in.Salary
	case "2n":
		multiplier = 2
		notice = 0
	default:
		multiplier = 1
		notice = in.Salary
	}

	compensation := float64(n) * in.Salary * multiplier
	leavePay := float64(in.LeaveDays) * in.Salary / 21.75 * 2
	total := compensation + notice + leavePay

	return &CalcOutput{
		Total:        math.Round(total*100) / 100,
		Compensation: math.Round(compensation*100) / 100,
		Notice:       math.Round(notice*100) / 100,
		LeavePay:     math.Round(leavePay*100) / 100,
		N:            n,
	}
}
