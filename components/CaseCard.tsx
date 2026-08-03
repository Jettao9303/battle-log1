"use client";

import Link from "next/link";
import { StartupCase } from "@/lib/data";
import { Skull, TrendingDown, Calendar, MapPin, Sword } from "lucide-react";

const rarityConfig = {
  common: { label: "普通", color: "text-[#888888]", border: "border-[#888888]/30", bg: "bg-[#888888]/10" },
  rare: { label: "稀有", color: "text-[#C9A227]", border: "border-[#C9A227]/30", bg: "bg-[#C9A227]/10" },
  epic: { label: "史诗", color: "text-[#A855F7]", border: "border-[#A855F7]/30", bg: "bg-[#A855F7]/10" },
  legendary: { label: "传说", color: "text-[#EF4444]", border: "border-[#EF4444]/30", bg: "bg-[#EF4444]/10" },
};

function RiskBar({ score }: { score: number }) {
  const width = `${score * 10}%`;
  const color = score >= 8 ? "bg-[#EF4444]" : score >= 6 ? "bg-[#C9A227]" : "bg-[#888888]";
  return (
    <div className="flex items-center gap-2">
      <Skull className="h-3.5 w-3.5 text-[#888888]" />
      <div className="h-1.5 flex-1 rounded-full bg-[#2A2A2A] overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width }} />
      </div>
      <span className="text-xs font-mono text-[#888888]">{score}/10</span>
    </div>
  );
}

export default function CaseCard({ item }: { item: StartupCase }) {
  const rarity = rarityConfig[item.rarity];

  return (
    <Link href={`/case/${item.slug}/`} className="group block">
      <article className="relative rounded-xl border border-[#2A2A2A] bg-[#141414] p-5 hover-lift h-full flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider border ${rarity.color} ${rarity.border} ${rarity.bg}`}>
              <Sword className="h-3 w-3 mr-1" />
              {rarity.label}
            </span>
            <span className="text-[10px] text-[#888888] font-mono">{item.industry}</span>
          </div>
          <RiskBar score={item.riskScore} />
        </div>

        <h3 className="text-lg font-bold text-[#E8E8E8] group-hover:text-[#C9A227] transition-colors mb-1">
          {item.name}
        </h3>
        <p className="text-xs text-[#888888] mb-1 font-mono">{item.nameEn}</p>
        <p className="text-sm text-[#888888] leading-relaxed mb-4 flex-1">
          {item.tagline}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {item.failureReasons.slice(0, 3).map((reason) => (
            <span
              key={reason}
              className="inline-flex items-center rounded border border-[#2A2A2A] bg-[#0A0A0A] px-2 py-1 text-[11px] text-[#888888]"
            >
              <TrendingDown className="h-3 w-3 mr-1 text-[#8B1E1E]" />
              {reason}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-[11px] text-[#888888] border-t border-[#2A2A2A] pt-3">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {item.founded} - {item.died.split('（')[0]}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {item.location.split('·')[1] || item.location}
          </span>
        </div>
      </article>
    </Link>
  );
}
