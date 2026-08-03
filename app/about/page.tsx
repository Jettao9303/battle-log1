import { Swords, ShieldAlert, Lightbulb, ExternalLink } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <Swords className="inline-block h-10 w-10 text-[#C9A227] mb-4" />
        <h1 className="text-3xl font-extrabold text-[#E8E8E8] mb-2">关于 Battle Log</h1>
        <p className="text-[#888888]">战陨录 · 创业失败案例库</p>
      </div>

      <div className="space-y-10">
        <section className="rounded-xl border border-[#2A2A2A] bg-[#141414] p-6">
          <h2 className="text-lg font-bold text-[#E8E8E8] mb-4 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#C9A227]" />
            我们是谁
          </h2>
          <p className="text-sm text-[#888888] leading-relaxed mb-4">
            Battle Log（战陨录）是一个专注记录创业失败案例的知识库。
            我们不谈成功学，不灌鸡汤，只认真解剖每一场败仗的经过和原因。
          </p>
          <p className="text-sm text-[#888888] leading-relaxed">
            创业的成功率不足 10%，但市面上 90% 的内容都在讲那 10% 的赢家。
            我们认为，从失败中学到的东西，往往比从成功中学到的更深刻、更实用。
          </p>
        </section>

        <section className="rounded-xl border border-[#2A2A2A] bg-[#141414] p-6">
          <h2 className="text-lg font-bold text-[#E8E8E8] mb-4 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-[#C9A227]" />
            内容来源与合规
          </h2>
          <ul className="space-y-3 text-sm text-[#888888] leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]" />
              <span>
                所有案例信息来源于<strong className="text-[#E8E8E8]">公开报道与工商数据</strong>，
                包括 36氪、虎嗅、TechCrunch、CB Insights、天眼查等渠道。
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]" />
              <span>
                案例正文为<strong className="text-[#E8E8E8]">独立撰写</strong>，
                基于多源信息交叉验证，不直接复制任何第三方内容。
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]" />
              <span>
                如有信息不准确或不完善，欢迎联系我们核实修正。
                我们尊重每一位创业者的努力，记录失败是为了让更多人避免重蹈覆辙。
              </span>
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-[#2A2A2A] bg-[#141414] p-6">
          <h2 className="text-lg font-bold text-[#E8E8E8] mb-4">踩雷指数说明</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#EF4444]/10 text-xs font-bold text-[#EF4444]">10</span>
              <span className="text-sm text-[#888888]">传说级：影响深远、资金巨大、极具代表性的失败</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#A855F7]/10 text-xs font-bold text-[#A855F7]">7</span>
              <span className="text-sm text-[#888888]">史诗级：有重要教训，模式或行业具有典型性</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#C9A227]/10 text-xs font-bold text-[#C9A227]">5</span>
              <span className="text-sm text-[#888888]">稀有级：特定场景下的有价值教训</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#888888]/10 text-xs font-bold text-[#888888]">3</span>
              <span className="text-sm text-[#888888]">普通级：基础案例，供入门参考</span>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-[#2A2A2A] bg-[#141414] p-6">
          <h2 className="text-lg font-bold text-[#E8E8E8] mb-4">联系我们</h2>
          <p className="text-sm text-[#888888] leading-relaxed mb-4">
            如果你有创业失败经历愿意匿名分享，或发现案例信息有误，欢迎通过以下方式联系：
          </p>
          <div className="flex items-center gap-2 text-sm text-[#C9A227]">
            <ExternalLink className="h-4 w-4" />
            <span>contact@battlelog.startup（示例邮箱）</span>
          </div>
        </section>
      </div>
    </div>
  );
}
