"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calculator,
  Scale,
  MessageSquareText,
  AlertTriangle,
  GraduationCap,
  Shield,
  Globe,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/context/i18n";

const navItems = [
  { href: "/", label: "nav.dashboard", icon: LayoutDashboard, id: "nav-dashboard" },
  { href: "/challan", label: "nav.challan", icon: Calculator, id: "nav-challan" },
  { href: "/laws", label: "nav.laws", icon: Scale, id: "nav-laws" },
  { href: "/chat", label: "nav.chat", icon: MessageSquareText, id: "nav-chat" },
  { href: "/sos", label: "nav.sos", icon: AlertTriangle, id: "nav-sos" },
  { href: "/learn", label: "nav.learn", icon: GraduationCap, id: "nav-learn" },
  { href: "/vault", label: "nav.vault", icon: Shield, id: "nav-vault" },
];

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "bn", label: "বাংলা" },
  { code: "mr", label: "मराठी" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang: setCurrentLang, t } = useTranslation();

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 bg-surface-800/80 backdrop-blur-xl border-r border-white/5 z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
          <Scale className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-display text-lg font-bold tracking-tight">
            <span className="gradient-text">DriveLegal</span>
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-surface-50/40 font-medium">
            AI Legal Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              id={item.id}
              className={`sidebar-link ${isActive ? "active" : ""}`}
            >
              <Icon className={`w-[18px] h-[18px] ${isActive ? "text-primary-400" : ""}`} />
              <span>{t(item.label)}</span>
              {item.href === "/sos" && (
                <span className="ml-auto w-2 h-2 rounded-full bg-danger-500 animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Language Selector */}
      <div className="px-3 pb-2">
        <button
          onClick={() => setLangOpen(!langOpen)}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-surface-50/60 hover:bg-white/5 transition-colors"
          id="language-selector"
        >
          <Globe className="w-4 h-4" />
          <span>{languages.find((l) => l.code === lang)?.label}</span>
          <ChevronDown
            className={`w-3 h-3 ml-auto transition-transform ${langOpen ? "rotate-180" : ""}`}
          />
        </button>
        {langOpen && (
          <div className="mt-1 glass rounded-lg p-1 animate-scale-in">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setCurrentLang(l.code);
                  setLangOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
                  lang === l.code
                    ? "bg-primary-500/15 text-primary-400"
                    : "text-surface-50/60 hover:bg-white/5"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Info */}
      <div className="px-4 py-3 border-t border-white/5">
        <div className="flex items-center gap-2 text-xs text-surface-50/30">
          <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
          <span>Team ALGO-NAUTS</span>
        </div>
        <p className="text-[10px] text-surface-50/20 mt-1">
          IIT Madras Road Safety Hackathon 2026
        </p>
      </div>
    </aside>
  );
}
