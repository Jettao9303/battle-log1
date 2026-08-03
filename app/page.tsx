"use client";

import { useState, useMemo } from "react";
import { cases, industries, failureReasons } from "@/lib/data";
import CaseCard from "@/components/CaseCard";
import { Search, Swords, ShieldAlert, Filter } from "lucide-react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("全部");
  const [selectedReason, setSelectedReason] = useState<string>("全部");
  const [showFilters, setShowFilters] = useState(false);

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

  const legendaryCount = cases.filter((c) => c.rarity === "legendary").length;
  const totalFunding = cases.reduce((sum, c) => {
    const num = parseFloat(c.funding.replace(/[^0-9.]/g, "")) || 0;
    return sum + num;
  }, 0);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#2A2A2A]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#C9A227]/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/20 bg-[#C9A227]/5 px-3 py-1 text-xs text-[#C9A227] mb-6">
            <ShieldAlert className="h-3.5 w-3.5" />
            已收录 {cases.length} 个阵亡案例
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#E8E8E8] mb-4">
            <span className="text-[#C9A227] text-shadow-gold">Battle Log</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl mt-2 text-[#888888] font-bold">
              战陨录
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-[#888888] leading-relaxed mb-8">
            创业是一场战争。有人凯旋，有人阵亡。<br className="hidden sm:block" />
            我们记录每一场败仗，不是为了嘲讽，而是为了让你——<br className="hidden sm:block" />
            <span className="text-[#C9A227]">在下一次出征前，看清战场上的地雷。</span>
          </p>

          <div className="mx-auto max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#888888]" />
              <input
                type="text"
                placeholder="搜索公司名、赛道、失败原因..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[#2A2A2A] bg-[#141414] py-3 pl-10 pr-4 text-sm text-[#E8E8E8] placeholder-[#888888] focus:border-[#C9A227] focus:outline-none focus:ring-1 focus:ring-[#C9A227]/20 transition-all"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-[#888888]">
            <span className="flex items-center gap-1">
              <Swords className="h-4 w-4 text-[#EF4444]" />
              <span className="text-[#E8E8E8] font-bold">{legendaryCount}</span> 传说级案例
            </span>
            <span className="text-[#2A2A2A]">|</span>
            <span>
              <span className="text-[#E8E8E8] font-bold">{cases.length}</span> 个阵亡公司
            </span>
            <span className="text-[#2A2A2A]">|</span>
            <span>
              涉及资金 <span className="text-[#E8E8E8] font-bold">超百亿</span>
            </span>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-[#2A2A2A] bg-[#0A0A0A]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm text-[#888888] hover:text-[#C9A227] transition-colors mb-2"
          >
            <Filter className="h-4 w-4" />
            {showFilters ? "收起筛选" : "展开筛选"}
          </button>

          {showFilters && (
            <div className="flex flex-wrap gap-4 animate-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#888888]">行业</span>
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
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#888888]">死因</span>
                <select
                  value={selectedReason}
                  onChange={(e) => setSelectedReason(e.target.value)}
                  className="rounded-lg border border-[#2A2A2A] bg-[#141414] px-3 py-1.5 text-sm text-[#E8E8E8] focus:border-[#C9A227] focus:outline-none"
                >
                  <option value="全部">全部原因</option>
                  {failureReasons.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              {(selectedIndustry !== "全部" || selectedReason !== "全部") && (
                <button
                  onClick={() => { setSelectedIndustry("全部"); setSelectedReason("全部"); }}
                  className="text-xs text-[#8B1E1E] hover:text-[#B83030] transition-colors"
                >
                  清除筛选
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Case Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#E8E8E8]">阵亡名单</h2>
          <span className="text-xs text-[#888888]">共 {filtered.length} 条记录</span>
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
            <button
              onClick={() => { setSearch(""); setSelectedIndustry("全部"); setSelectedReason("全部"); }}
              className="mt-2 text-sm text-[#C9A227] hover:underline"
            >
              清除筛选条件
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
