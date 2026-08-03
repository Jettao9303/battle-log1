import { notFound } from "next/navigation";
import Link from "next/link";
import { cases, getCaseBySlug, getRelatedCases } from "@/lib/data";
import CaseCard from "@/components/CaseCard";
import { ArrowLeft, Skull, Calendar, MapPin, TrendingDown, ExternalLink, AlertTriangle, Lightbulb } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) return { title: "未找到案例 | Battle Log" };
  return {
    title: `${c.name} | Battle Log 战陨录`,
    description: c.summary,
  };
}

const rarityConfig = {
  common: { label: "普通", color: "text-[#888888]", border: "border-[#888888]/30", bg: "bg-[#888888]/10" },
  rare: { label: "稀有", color: "text-[#C9A227]", border: "border-[#C9A227]/30", bg: "bg-[#C9A227]/10" },
  epic: { label: "史诗", color: "text-[#A855F7]", border: "border-[#A855F7]/30", bg: "bg-[#A855F7]/10" },
  legendary: { label: "传说", color: "text-[#EF4444]", border: "border-[#EF4444]/30", bg: "bg-[#EF4444]/10" },
};

export default async function CaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return notFound();

  const related = getRelatedCases(slug, 3);
  const rarity = rarityConfig[item.rarity];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-[#888888] hover:text-[#C9A227] transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        返回案例库
      </Link>

      {/* Tombstone Header */}
      <div className="relative mb-10 rounded-2xl border border-[#2A2A2A] bg-[#141414] p-6 sm:p-8">
        <div className="absolute -top-3 left-6 sm:left-8">
          <span className={`inline-flex items-center rounded border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${rarity.color} ${rarity.border} ${rarity.bg}`}>
            {rarity.label} 级战陨
          </span>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#E8E8E8] mb-1">
              {item.name}
            </h1>
            <p className="text-sm text-[#888888] font-mono">{item.nameEn}</p>
          </div>
          <div className="flex items-center gap-2">
            <Skull className="h-5 w-5 text-[#8B1E1E]" />
            <span className="text-2xl font-bold text-[#8B1E1E]">{item.riskScore}</span>
            <span className="text-xs text-[#888888]">/10 踩雷指数</span>
          </div>
        </div>

        <p className="mt-4 text-lg text-[#C9A227] font-medium">
          {item.tagline}
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div className="rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] p-3">
            <span className="block text-xs text-[#888888] mb-1">成立时间</span>
            <span className="text-[#E8E8E8] font-mono">{item.founded}</span>
          </div>
          <div className="rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] p-3">
            <span className="block text-xs text-[#888888] mb-1">阵亡时间</span>
            <span className="text-[#EF4444] font-mono">{item.died}</span>
          </div>
          <div className="rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] p-3">
            <span className="block text-xs text-[#888888] mb-1">融资总额</span>
            <span className="text-[#E8E8E8] font-mono">{item.funding}</span>
          </div>
          <div className="rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] p-3">
            <span className="block text-xs text-[#888888] mb-1">地区</span>
            <span className="text-[#E8E8E8] font-mono">{item.location}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {item.failureReasons.map((reason) => (
            <span
              key={reason}
              className="inline-flex items-center rounded border border-[#8B1E1E]/30 bg-[#8B1E1E]/10 px-2.5 py-1 text-xs text-[#EF4444]"
            >
              <TrendingDown className="h-3 w-3 mr-1" />
              {reason}
            </span>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="mb-10">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-[#E8E8E8]">
          <AlertTriangle className="h-5 w-5 text-[#C9A227]" />
          战况概览
        </h2>
        <div className="rounded-xl border border-[#2A2A2A] bg-[#141414] p-6">
          <p className="text-[#E8E8E8] leading-relaxed">{item.summary}</p>
        </div>
      </div>

      {/* Full Story */}
      <div className="mb-10">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-[#E8E8E8]">
          <Calendar className="h-5 w-5 text-[#C9A227]" />
          阵亡时间线
        </h2>
        <div className="relative rounded-xl border border-[#2A2A2A] bg-[#141414] p-6">
          <div className="absolute left-6 top-6 bottom-6 w-px bg-[#2A2A2A]" />
          <ul className="space-y-6">
            {item.fullStory.map((event, idx) => (
              <li key={idx} className="relative pl-8">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-[#C9A227] bg-[#0A0A0A]" />
                <p className="text-sm text-[#E8E8E8] leading-relaxed">{event}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Lessons */}
      <div className="mb-10">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-[#E8E8E8]">
          <Lightbulb className="h-5 w-5 text-[#C9A227]" />
          战利品（教训）
        </h2>
        <div className="grid gap-3">
          {item.lessons.map((lesson, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-[#2A2A2A] bg-[#141414] p-4"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C9A227]/10 text-xs font-bold text-[#C9A227]">
                {idx + 1}
              </span>
              <p className="text-sm text-[#E8E8E8] leading-relaxed">{lesson}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sources */}
      <div className="mb-12">
        <h2 className="mb-4 text-sm font-bold text-[#888888]">信息来源</h2>
        <div className="flex flex-wrap gap-2">
          {item.sources.map((source) => (
            <span
              key={source}
              className="inline-flex items-center rounded border border-[#2A2A2A] bg-[#0A0A0A] px-2.5 py-1 text-xs text-[#888888]"
            >
              <ExternalLink className="h-3 w-3 mr-1" />
              {source}
            </span>
          ))}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="mb-6 text-xl font-bold text-[#E8E8E8]">相似战陨</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <CaseCard key={r.slug} item={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
