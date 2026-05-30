"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: "D" },
  { label: "Violations", href: "/admin/violations", icon: "V" },
  { label: "Quiz", href: "/admin/quiz", icon: "Q" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [stats, setStats] = useState<{ violations: number; quiz: number } | null>(null);

  useEffect(() => {
    fetch("/api/stats").then(async (r) => { if (r.ok) { const d = await r.json(); setStats(d); } }).catch(() => {});
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === href : pathname.startsWith(href);

  return (
    <div className="flex min-h-[calc(100dvh-5rem)]">
      <aside className="hidden md:flex flex-col w-56 shrink-0 border-r border-white/[0.06] mr-8">
        <div className="px-4 py-5">
          <h2 className="font-display text-xs font-semibold text-white/40 uppercase tracking-widest">Admin</h2>
        </div>
        <nav className="flex-1 px-3 space-y-0.5">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
                isActive(item.href)
                  ? "bg-primary-500/10 text-primary-400 font-medium"
                  : "text-surface-50/40 hover:text-surface-50/70 hover:bg-white/[0.03]"
              }`}
            >
              <span className="w-5 h-5 rounded bg-white/[0.06] flex items-center justify-center text-[10px] font-bold text-surface-50/40 shrink-0">
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
        {stats && (
          <div className="px-4 py-4 border-t border-white/[0.06] mt-auto">
            <div className="flex items-center justify-between text-[11px] text-surface-50/30">
              <span>Records</span>
              <span>{stats.violations + stats.quiz}</span>
            </div>
          </div>
        )}
      </aside>
      <main className="flex-1 min-w-0 pb-8">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          {children}
        </motion.div>
      </main>
    </div>
  );
}
