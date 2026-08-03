import Link from "next/link";
import { Swords, Globe, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#2A2A2A] bg-[#0A0A0A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Swords className="h-5 w-5 text-[#C9A227]" />
              <span className="text-lg font-bold text-[#E8E8E8]">Battle Log</span>
            </div>
            <p className="text-sm text-[#888888] leading-relaxed">
              搜罗历史上创业失败的案例，解剖阵亡原因，<br />
              让每一位创业者在出征前看清战场上的地雷。
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#E8E8E8] mb-4">导航</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-[#888888] hover:text-[#C9A227] transition-colors">
                  首页
                </Link>
              </li>
              <li>
                <Link href="/cases/" className="text-sm text-[#888888] hover:text-[#C9A227] transition-colors">
                  全部案例
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-sm text-[#888888] hover:text-[#C9A227] transition-colors">
                  关于我们
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#E8E8E8] mb-4">声明</h3>
            <p className="text-xs text-[#888888] leading-relaxed">
              本站所有案例信息来源于公开报道与工商数据，仅供学习交流使用。
              如有信息不准确之处，请联系作者核实修正。
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-[#2A2A2A] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#888888]">
            © {new Date().getFullYear()} Battle Log 战陨录. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#888888] hover:text-[#C9A227] transition-colors">
              <Globe className="h-4 w-4" />
            </a>
            <a href="#" className="text-[#888888] hover:text-[#C9A227] transition-colors">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
