const cities = ["全部", "北京", "上海", "深圳", "杭州", "远程"];

const jobs = [
  { title: "高级前端工程师", company: "某AI独角兽 / 北京", salary: "35-55K", tags: ["React", "3-5年", "不加班"], tagColors: ["", "", "bg-green"] },
  { title: "Java后端开发", company: "某金融科技 / 上海", salary: "30-50K", tags: ["Spring", "5年+", "急招"], tagColors: ["", "", "bg-pink text-white"] },
  { title: "产品经理（AI方向）", company: "某大厂创新部 / 杭州", salary: "40-60K", tags: ["LLM", "3-5年", "远程"], tagColors: ["", "", "bg-yellow"] },
  { title: "数据分析师", company: "某新能源 / 深圳", salary: "25-40K", tags: ["Python", "2-4年", "六险一金"], tagColors: ["", "", ""] },
];

export default function JobsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-8">
      <div className="pt-12">
        <h1 className="text-4xl font-black tracking-[-2px]">求职</h1>
        <p className="text-gray mt-1.5 text-sm">下一站，更好。</p>
      </div>

      <div className="flex gap-2 mt-6 mb-8">
        {cities.map((city, i) => (
          <button
            key={city}
            className={`px-3.5 py-1.5 text-xs font-bold border-2 border-ink btn-press ${i === 0 ? "bg-yellow shadow-hard-sm" : "bg-paper"}`}
          >
            {city}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 pb-16">
        {jobs.map((job) => (
          <div key={job.title} className="border-hard p-5.5 bg-paper shadow-hard-sm cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-black">{job.title}</h3>
                <div className="text-xs text-gray mt-0.5">{job.company}</div>
              </div>
              <div className="font-mono font-bold text-base text-blue">{job.salary}</div>
            </div>
            <div className="flex gap-1.5 mt-3">
              {job.tags.map((tag, i) => (
                <span key={tag} className={`text-[11px] px-2 py-0.5 border-[1.5px] border-ink font-bold ${job.tagColors[i]}`}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
