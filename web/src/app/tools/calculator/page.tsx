"use client";

import { useState } from "react";

export default function CalculatorPage() {
  const [years, setYears] = useState("5");
  const [salary, setSalary] = useState("25000");
  const [type, setType] = useState("n1");
  const [leaveDays, setLeaveDays] = useState("5");
  const [result, setResult] = useState<null | {
    total: number;
    compensation: number;
    notice: number;
    leavePay: number;
    n: number;
  }>(null);

  function calc() {
    const y = parseFloat(years) || 0;
    const s = parseFloat(salary) || 0;
    const lv = parseInt(leaveDays) || 0;
    const n = Math.ceil(y);
    let multiplier = 1;
    let notice = 0;

    if (type === "n1") {
      notice = s;
    } else if (type === "2n") {
      multiplier = 2;
    }

    const compensation = n * s * multiplier;
    const leavePay = Math.round((lv * s) / 21.75 * 2);
    const total = compensation + notice + leavePay;

    setResult({ total, compensation, notice, leavePay, n });
  }

  return (
    <div className="max-w-[800px] mx-auto px-8 py-16">
      <div className="border-hard shadow-[8px_8px_0_#111] bg-paper relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute -top-5 -right-2.5 text-[120px] font-black text-black/[0.03] font-mono pointer-events-none select-none">N+1</div>

        {/* Header */}
        <div className="bg-ink text-paper px-10 py-7">
          <h2 className="text-2xl font-black">赔偿计算器</h2>
          <p className="text-[13px] text-white/50 mt-1">别少拿一分钱。输入信息，3秒出结果。</p>
        </div>

        {/* Form */}
        <div className="p-10">
          <div className="grid grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wide">工作年限</label>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className="border-2 border-ink px-3.5 py-3 text-[15px] font-mono bg-paper outline-none focus:shadow-hard-sm focus:bg-[#FFFDE8] transition-all"
                placeholder="5"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wide">月均工资（税前）</label>
              <input
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="border-2 border-ink px-3.5 py-3 text-[15px] font-mono bg-paper outline-none focus:shadow-hard-sm focus:bg-[#FFFDE8] transition-all"
                placeholder="25000"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wide">赔偿类型</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="border-2 border-ink px-3.5 py-3 text-[15px] font-mono bg-paper outline-none focus:shadow-hard-sm focus:bg-[#FFFDE8] transition-all"
              >
                <option value="n1">N+1（协商解除）</option>
                <option value="n">N（合同到期）</option>
                <option value="2n">2N（违法解除）</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wide">未休年假（天）</label>
              <input
                type="number"
                value={leaveDays}
                onChange={(e) => setLeaveDays(e.target.value)}
                className="border-2 border-ink px-3.5 py-3 text-[15px] font-mono bg-paper outline-none focus:shadow-hard-sm focus:bg-[#FFFDE8] transition-all"
                placeholder="5"
              />
            </div>
            <button
              onClick={calc}
              className="col-span-2 mt-2 px-4 py-4 text-base font-black bg-pink text-white border-hard shadow-hard cursor-pointer btn-press hover:bg-[#e63870] transition-colors"
            >
              算！
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className="mt-7 border-hard p-8 text-center bg-[#F0FFF6] animate-[pop_0.3s_ease]">
              <div className="text-xs text-gray">预估赔偿总额</div>
              <div className="font-mono text-5xl font-bold text-blue mt-1">
                {"\u00A5"}{result.total.toLocaleString()}
              </div>
              <div className="flex justify-center gap-10 mt-5">
                <div className="text-center">
                  <div className="font-mono text-lg font-bold">{"\u00A5"}{result.compensation.toLocaleString()}</div>
                  <div className="text-[11px] text-gray">经济补偿金</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-lg font-bold">{"\u00A5"}{result.notice.toLocaleString()}</div>
                  <div className="text-[11px] text-gray">代通知金</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-lg font-bold">{"\u00A5"}{result.leavePay.toLocaleString()}</div>
                  <div className="text-[11px] text-gray">年假折算</div>
                </div>
              </div>
              <p className="mt-5 text-[11px] text-gray">* 仅供参考，实际以仲裁/判决为准</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
