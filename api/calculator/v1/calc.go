package v1

import "github.com/gogf/gf/v2/frame/g"

type CalcReq struct {
	g.Meta    `path:"/calculator/calc" method:"post" tags:"Calculator" summary:"N+1赔偿计算"`
	Years     float64 `json:"years" v:"required|min:0#工作年限不能为空|年限无效"`
	Salary    float64 `json:"salary" v:"required|min:0#月薪不能为空|月薪无效"`
	Type      string  `json:"type" v:"required|in:n,n1,2n#类型不能为空|无效类型"`
	LeaveDays int     `json:"leaveDays" d:"0" v:"min:0"`
}

type CalcRes struct {
	Total        float64 `json:"total"`
	Compensation float64 `json:"compensation"`
	Notice       float64 `json:"notice"`
	LeavePay     float64 `json:"leavePay"`
	N            int     `json:"n"`
}
