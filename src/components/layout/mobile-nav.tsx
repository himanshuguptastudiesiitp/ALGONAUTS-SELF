"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calculator,
  Scale,
  MessageSquareText,
  AlertTriangle,
} from "lucide-react";
import { useTranslation } from "@/context/i18n";

const mobileNavItems = [
  { href: "/", labelKey: "nav.dashboard", icon: LayoutDashboard, id: "mobile-nav-home" },
  { href: "/challan", labelKey: "nav.challan", icon: Calculator, id: "mobile-nav-challan" },
  { href: "/sos", labelKey: "nav.sos", icon: AlertTriangle, id: "mobile-nav-sos", danger: true },
  { href: "/laws", labelKey: "nav.laws", icon: Scale, id: "mobile-nav-laws" },
  { href: "/chat", labelKey: "nav.chat", icon: MessageSquareText, id: "mobile-nav-chat" },
];

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 mobile-nav z-50 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {mobileNavItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              id={item.id}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                item.danger
                  ? "relative"
                  : isActive
                  ? "text-primary-400"
                  : "text-surface-50/40"
              }`}
            >
              {item.danger ? (
                <div
                  className={`w-12 h-12 -mt-5 rounded-full flex items-center justify-center ${
                    isActive
                      ? "bg-danger-500 shadow-lg sos-pulse"
                      : "bg-danger-600 shadow-md"
                  }`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
              ) : (
                <Icon className={`w-5 h-5 ${isActive ? "text-primary-400" : ""}`} />
              )}
              <span
                className={`text-[10px] font-medium ${
                  item.danger
                    ? isActive
                      ? "text-danger-400"
                      : "text-surface-50/40"
                    : ""
                }`}
              >
                {t(item.labelKey)}
              </span>
              {isActive && !item.danger && (
                <div className="absolute -bottom-1 w-4 h-0.5 rounded-full bg-primary-400" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
