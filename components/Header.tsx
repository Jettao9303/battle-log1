"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Swords } from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#2A2A2A] bg-[#0A0A0A]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <Swords className="h-6 w-6 text-[#C9A227] group-hover:rotate-12 transition-transform" />
          <span className="text-xl font-bold tracking-tight text-[#E8E8E8]">
            Battle Log
          </span>
          <span className="hidden sm:inline-block text-xs text-[#888888] ml-1 border border-[#2A2A2A] rounded px-1.5 py-0.5">
            战陨录
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm text-[#888888] hover:text-[#C9A227] transition-colors">
            首页
          </Link>
          <Link href="/cases/" className="text-sm text-[#888888] hover:text-[#C9A227] transition-colors">
            案例库
          </Link>
          <Link href="/about/" className="text-sm text-[#888888] hover:text-[#C9A227] transition-colors">
            关于
          </Link>
        </nav>

        <button
          className="md:hidden text-[#E8E8E8]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#2A2A2A] bg-[#0A0A0A] px-4 py-4 space-y-3">
          <Link href="/" className="block text-sm text-[#888888] hover:text-[#C9A227]" onClick={() => setMobileOpen(false)}>
            首页
          </Link>
          <Link href="/cases/" className="block text-sm text-[#888888] hover:text-[#C9A227]" onClick={() => setMobileOpen(false)}>
            案例库
          </Link>
          <Link href="/about/" className="block text-sm text-[#888888] hover:text-[#C9A227]" onClick={() => setMobileOpen(false)}>
            关于
          </Link>
        </div>
      )}
    </header>
  );
}
