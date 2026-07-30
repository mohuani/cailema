const tabs = ["全部", "法律科普", "裁员动态", "维权案例", "政策解读"];

const news = [
  { date: "07-30", title: "最高法：末位淘汰不构成合法解除理由，可主张2N", desc: "劳动争议典型案例发布，逐条解读5个案例" },
  { date: "07-28", title: "某头部大厂新一轮优化，涉及多业务线约15%", desc: "社区已有员工爆料赔偿方案，集中在中台" },
  { date: "07-25", title: "2026上半年裁员报告：互联网同比减23%", desc: "AI替代岗位现象显现，测试运维受影响最大" },
  { date: "07-22", title: "被裁后社保怎么办？断缴超3个月后果严重", desc: "医保停保、购房资格重算、落户清零——一文讲清" },
  { date: "07-20", title: "程序员拒绝调岗被辞退，法院判赔48万", desc: "\"不胜任工作\"调岗降薪被认定违法解除" },
];

export default function NewsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-8">
      <div className="pt-12">
        <h1 className="text-4xl font-black tracking-[-2px]">资讯</h1>
        <p className="text-gray mt-1.5 text-sm">法律 / 动态 / 案例 / 政策</p>
      </div>

      <div className="flex gap-2 mt-6 mb-8">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            className={`px-3.5 py-1.5 text-xs font-bold border-2 border-ink btn-press ${i === 0 ? "bg-yellow shadow-hard-sm" : "bg-paper"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col pb-16">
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
    </div>
  );
}
