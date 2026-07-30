"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

interface Post {
  id: number;
  title: string;
  content: string;
  category: string;
  authorName: string;
  isAnonymous: number;
  viewCount: number;
  reactions: Record<string, number>;
  createdAt: string;
}

const categoryMap: Record<string, { label: string; color: string }> = {
  story: { label: "经历", color: "bg-pink text-white" },
  rights: { label: "维权", color: "bg-blue text-white" },
  emotion: { label: "树洞", color: "bg-green" },
  offer: { label: "Offer", color: "bg-yellow" },
  gossip: { label: "八卦", color: "bg-orange text-white" },
  question: { label: "问答", color: "bg-light" },
};

const tools = [
  { icon: "仲", bg: "bg-yellow", title: "仲裁流程指引", desc: "从小白到立案，可视化全步骤" },
  { icon: "竞", bg: "bg-pink text-white", title: "竞业协议自查", desc: "3分钟评估你的竞业风险" },
  { icon: "AI", bg: "bg-blue text-white", title: "简历诊断", desc: "AI逐条批注，给出改写建议" },
  { icon: "交", bg: "bg-green", title: "离职交接清单", desc: "一键生成，不遗漏任何事项" },
];

const news = [
  { date: "07-30", title: "最高法：末位淘汰不构成合法解除理由，可主张2N", desc: "劳动争议典型案例发布，赔偿标准进一步明确" },
  { date: "07-28", title: "某头部大厂新一轮优化，涉及多个业务线约15%", desc: "已有员工在社区爆料赔偿方案，集中在中台部门" },
  { date: "07-25", title: "2026上半年裁员报告：互联网同比减23%，AI替代显现", desc: "测试、运维岗位受影响最大，整体趋势向好" },
];

export default function Home() {
  const [hotPosts, setHotPosts] = useState<Post[]>([]);

  useEffect(() => {
    api("/post/hot").then((data) => setHotPosts(data?.list || [])).catch(() => {});
  }, []);

  const formatTime = (t: string) => {
    if (!t) return "";
    const d = new Date(t);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    if (diff < 3600000) return `${Math.max(1, Math.floor(diff / 60000))}分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
    return `${Math.floor(diff / 86400000)}天前`;
  };

  return (
    <div>
      {/* Hero */}
      <section className="border-b-3 border-ink bg-[repeating-linear-gradient(-45deg,transparent,transparent_20px,rgba(0,0,0,0.015)_20px,rgba(0,0,0,0.015)_22px)]">
        <div className="max-w-[1200px] mx-auto px-8 py-24 grid grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <div>
            <h1 className="text-6xl font-black leading-[1.1] tracking-[-3px] mb-5">
              被裁了？
              <br />
              <span className="bg-yellow px-2 inline">恭喜你，</span>
              <span className="text-pink">自由了。</span>
            </h1>
            <p className="text-gray text-lg mb-9 max-w-[480px] leading-relaxed">
              别急着emo。先算清该拿多少钱，再看看别人怎么翻盘的。这里没有同情，只有实操。
            </p>
            <div className="flex gap-3">
              <Link href="/community" className="inline-block px-7 py-3.5 text-[15px] font-bold border-2 border-ink bg-pink text-white shadow-hard btn-press">
                进社区聊聊
              </Link>
              <Link href="/tools/calculator" className="inline-block px-7 py-3.5 text-[15px] font-bold border-2 border-ink bg-blue text-white shadow-hard btn-press">
                算算赔偿
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="border-hard p-5 bg-paper shadow-hard rotate-1">
              <div className="font-mono text-3xl font-bold text-blue">12,847</div>
              <div className="text-sm text-gray mt-0.5">条裁员实录</div>
            </div>
            <div className="border-hard p-5 bg-paper shadow-hard -rotate-1 ml-6">
              <div className="font-mono text-3xl font-bold text-pink">3,291</div>
              <div className="text-sm text-gray mt-0.5">人仲裁成功</div>
            </div>
            <div className="border-hard p-5 bg-paper shadow-hard rotate-[0.5deg] ml-2">
              <div className="font-mono text-3xl font-bold text-green [text-shadow:1px_1px_0_#111]">8.6亿</div>
              <div className="text-sm text-gray mt-0.5">元赔偿追回</div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-b-3 border-ink bg-ink text-paper py-2.5 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-marquee text-[13px] font-bold tracking-widest uppercase">
          别签任何文件 --- 先录音 --- N+1是底线不是天花板 --- 年假没休完要折钱 --- 竞业协议不是必须签 --- 仲裁时效一年 --- 别签任何文件 --- 先录音 --- N+1是底线不是天花板 --- 年假没休完要折钱 --- 竞业协议不是必须签 --- 仲裁时效一年 ---
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-8">
        {/* Hot Posts */}
        <section className="py-16">
          <div className="flex items-baseline gap-4 mb-8">
            <h2 className="text-3xl font-black tracking-tight">热帖</h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 border-2 border-ink bg-yellow uppercase tracking-widest">Real Talk</span>
            <Link href="/community" className="ml-auto text-sm font-bold text-blue underline">全部 &rarr;</Link>
          </div>
          {hotPosts.length === 0 ? (
            <div className="grid grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-hard p-6 bg-paper shadow-hard-sm">
                  <div className="h-4 w-16 bg-light mb-3" />
                  <div className="h-5 w-full bg-light mb-2" />
                  <div className="h-3 w-3/4 bg-light" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-5">
              {hotPosts.slice(0, 6).map((post, i) => {
                const cat = categoryMap[post.category] || { label: post.category, color: "bg-light" };
                return (
                  <div key={post.id} className={`border-hard p-6 bg-paper shadow-hard cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#111] ${i === 1 ? "bg-[#FFF9E0]" : ""} ${i === 3 ? "bg-[#F0F4FF]" : ""}`}>
                    <span className={`inline-block text-[11px] font-bold px-2 py-0.5 border-2 border-ink mb-3 ${cat.color}`}>{cat.label}</span>
                    <h3 className="text-base font-black mb-2 leading-snug">{post.title}</h3>
                    <p className="text-[13px] text-gray leading-relaxed line-clamp-2">{post.content}</p>
                    <div className="flex justify-between mt-3.5 text-xs text-gray">
                      <span>{post.authorName}</span>
                      <span>{formatTime(post.createdAt)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Tools */}
        <section className="py-16 border-t-3 border-ink">
          <div className="flex items-baseline gap-4 mb-8">
            <h2 className="text-3xl font-black tracking-tight">工具</h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 border-2 border-ink bg-yellow uppercase tracking-widest">Free</span>
            <Link href="/tools" className="ml-auto text-sm font-bold text-blue underline">全部 &rarr;</Link>
          </div>
          <div className="grid grid-cols-3 gap-5">
            <Link href="/tools/calculator" className="col-span-2 row-span-2 border-hard p-8 bg-ink text-paper shadow-hard flex flex-col justify-center cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#333]">
              <div className="w-11 h-11 border-2 border-yellow text-yellow flex items-center justify-center font-black text-lg font-mono mb-4">N+1</div>
              <h3 className="text-2xl font-black mb-2">赔偿计算器</h3>
              <p className="text-white/60 text-sm">输入工龄和月薪，3秒出结果。支持N、N+1、2N、代通知金、年假折算。别少拿一分钱。</p>
              <span className="inline-block mt-5 self-start px-5 py-2 text-sm font-bold bg-yellow text-ink border-2 border-yellow shadow-[3px_3px_0_rgba(255,255,255,0.3)] btn-press">开始计算 &rarr;</span>
            </Link>
            {tools.map((tool) => (
              <div key={tool.title} className="border-hard p-6 bg-paper shadow-hard-sm cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard">
                <div className={`w-11 h-11 border-2 border-ink flex items-center justify-center font-black text-lg mb-3.5 ${tool.bg}`}>{tool.icon}</div>
                <h3 className="text-[15px] font-black mb-1.5">{tool.title}</h3>
                <p className="text-xs text-gray">{tool.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* News */}
        <section className="py-16 border-t-3 border-ink">
          <div className="flex items-baseline gap-4 mb-8">
            <h2 className="text-3xl font-black tracking-tight">资讯</h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 border-2 border-ink bg-yellow uppercase tracking-widest">News</span>
            <Link href="/news" className="ml-auto text-sm font-bold text-blue underline">全部 &rarr;</Link>
          </div>
          <div className="flex flex-col">
            {news.map((item) => (
              <div key={item.date} className="grid grid-cols-[100px_1fr] gap-5 py-5 border-b-2 border-dashed border-[#ddd] cursor-pointer transition-all hover:pl-3 hover:bg-[linear-gradient(90deg,#FFE14D_0%,transparent_4%)]">
                <div className="font-mono text-sm text-gray font-bold">{item.date}</div>
                <div>
                  <h3 className="text-[15px] font-bold mb-1">{item.title}</h3>
                  <p className="text-[13px] text-gray">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t-3 border-ink py-8 text-center text-xs text-gray bg-light">
        <div className="mb-2.5">
          <a href="#" className="text-ink font-bold mx-3 hover:underline">关于</a>
          <a href="#" className="text-ink font-bold mx-3 hover:underline">协议</a>
          <a href="#" className="text-ink font-bold mx-3 hover:underline">隐私</a>
          <a href="#" className="text-ink font-bold mx-3 hover:underline">免责</a>
          <a href="#" className="text-ink font-bold mx-3 hover:underline">联系</a>
        </div>
        <p>裁了吗 2026 / 信息仅供参考，不构成法律意见</p>
      </footer>
    </div>
  );
}
