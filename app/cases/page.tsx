"use client";

import { useState, useMemo } from "react";
import { cases, industries, failureReasons } from "@/lib/data";
import CaseCard from "@/components/CaseCard";
import { Search, Filter, Swords } from "lucide-react";

export default function CasesPage() {
  const [search, setSearch] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("全部");
  const [selectedReason, setSelectedReason] = useState<string>("全部");

  const filtered = useMemo(() => {
    return cases.filter((c) => {
      const matchSearch =
        search === "" ||
        c.name.includes(search) ||
        c.nameEn.toLowerCase().includes(search.toLowerCase()) ||
        c.tagline.includes(search) ||
        c.industry.includes(search);
      const matchIndustry = selectedIndustry === "全部" || c.industry === selectedIndustry;
      const matchReason = selectedReason === "全部" || c.failureReasons.includes(selectedReason);
      return matchSearch && matchIndustry && matchReason;
    });
  }, [search, selectedIndustry, selectedReason]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-[#E8E8E8] mb-2">
          <Swords className="inline-block h-7 w-7 text-[#C9A227] mr-2 -mt-1" />
          全部阵亡名单
        </h1>
        <p className="text-[#888888]">共收录 {cases.length} 个创业失败案例，按时间、行业、死因分类整理</p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            placeholder="搜索公司名、赛道、失败原因..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#2A2A2A] bg-[#141414] py-3 pl-10 pr-4 text-sm text-[#E8E8E8] placeholder-[#888888] focus:border-[#C9A227] focus:outline-none focus:ring-1 focus:ring-[#C9A227]/20 transition-all"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#888888]" />
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="rounded-lg border border-[#2A2A2A] bg-[#141414] px-3 py-1.5 text-sm text-[#E8E8E8] focus:border-[#C9A227] focus:outline-none"
            >
              <option value="全部">全部行业</option>
              {industries.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>
          <select
            value={selectedReason}
            onChange={(e) => setSelectedReason(e.target.value)}
            className="rounded-lg border border-[#2A2A2A] bg-[#141414] px-3 py-1.5 text-sm text-[#E8E8E8] focus:border-[#C9A227] focus:outline-none"
          >
            <option value="全部">全部死因</option>
            {failureReasons.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          {(selectedIndustry !== "全部" || selectedReason !== "全部") && (
            <button
              onClick={() => { setSelectedIndustry("全部"); setSelectedReason("全部"); }}
              className="text-sm text-[#8B1E1E] hover:text-[#B83030] transition-colors"
            >
              清除筛选
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <CaseCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#2A2A2A] bg-[#141414] py-20 text-center">
          <p className="text-[#888888]">没有找到匹配的案例</p>
        </div>
      )}
    </div>
  );
}
