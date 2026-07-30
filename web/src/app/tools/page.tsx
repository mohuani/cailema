import Link from "next/link";

const tools = [
  { icon: "N+1", bg: "", title: "赔偿计算器", desc: "工作年限、月薪、赔偿类型、年假天数 -- 四个输入，一个答案。支持N / N+1 / 2N对比。", big: true, href: "/tools/calculator" },
  { icon: "仲", bg: "bg-yellow", title: "仲裁流程指引", desc: "材料准备到立案开庭，可视化全流程" },
  { icon: "竞", bg: "bg-pink text-white", title: "竞业协议自查", desc: "3分钟评估竞业限制风险等级" },
  { icon: "AI", bg: "bg-blue text-white", title: "简历诊断", desc: "上传简历，AI逐条批注打分" },
  { icon: "交", bg: "bg-green", title: "离职交接清单", desc: "一键生成个性化Checklist" },
  { icon: "社", bg: "bg-light", title: "社保断缴测算", desc: "医保/购房/落户影响一算便知" },
];

export default function ToolsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-8">
      <div className="pt-12">
        <h1 className="text-4xl font-black tracking-[-2px]">工具箱</h1>
        <p className="text-gray mt-1.5 text-sm">别慌，先把账算清楚。</p>
      </div>

      <div className="grid grid-cols-3 gap-5 mt-8 pb-16">
        {tools.map((tool) =>
          tool.big ? (
            <Link key={tool.title} href={tool.href!} className="col-span-2 row-span-2 border-hard p-8 bg-ink text-paper shadow-hard flex flex-col justify-center cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#333]">
              <div className="w-11 h-11 border-2 border-yellow text-yellow flex items-center justify-center font-black text-lg font-mono mb-4">{tool.icon}</div>
              <h3 className="text-2xl font-black mb-2">{tool.title}</h3>
              <p className="text-white/60 text-sm">{tool.desc}</p>
              <span className="inline-block mt-5 self-start px-5 py-2 text-sm font-bold bg-yellow text-ink border-2 border-yellow btn-press">开始计算 &rarr;</span>
            </Link>
          ) : (
            <div key={tool.title} className="border-hard p-7 bg-paper shadow-hard-sm cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard">
              <div className={`w-11 h-11 border-2 border-ink flex items-center justify-center font-black text-lg mb-3.5 ${tool.bg}`}>{tool.icon}</div>
              <h3 className="text-[15px] font-black mb-1.5">{tool.title}</h3>
              <p className="text-xs text-gray">{tool.desc}</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
