"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Calculator,
  Scale,
  MessageSquareText,
  GraduationCap,
  Shield,
  MapPin,
  TrendingDown,
  Users,
  Car,
  Clock,
  Skull,
  Globe2,
  ChevronRight,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/context/i18n";
import { defaultSafetyScore, getGradeColor, getScoreDescription } from "@/lib/safety-score";

// Animated counter hook
function useCounter(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
}

// Stat Card Component
function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  change,
  changeType,
  delay,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  suffix?: string;
  change?: string;
  changeType?: "increase" | "decrease";
  delay: number;
  color: string;
}) {
  const count = useCounter(value, 2500);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass rounded-xl p-5 card-hover"
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {change && (
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              changeType === "decrease"
                ? "bg-red-500/10 text-red-400"
                : "bg-emerald-500/10 text-emerald-400"
            }`}
          >
            {change}
          </span>
        )}
      </div>
      <p className="counter-value text-2xl font-bold font-display">
        {count.toLocaleString("en-IN")}
        {suffix && <span className="text-base font-normal text-surface-50/50 ml-1">{suffix}</span>}
      </p>
      <p className="text-sm text-surface-50/50 mt-1">{label}</p>
    </motion.div>
  );
}

// Safety Score Radial
function SafetyScoreRadial() {
  const score = defaultSafetyScore;
  const circumference = 2 * Math.PI * 60;
  const progress = (score.compositeScore / 100) * circumference;
  const color = getGradeColor(score.grade);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="glass rounded-xl p-6 card-hover"
    >
      <h3 className="text-sm font-medium text-surface-50/60 mb-4">Your Safety Score</h3>
      <div className="flex items-center gap-6">
        <div className="relative w-36 h-36">
          <svg className="w-36 h-36 -rotate-90" viewBox="0 0 140 140">
            <circle
              cx="70"
              cy="70"
              r="60"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-surface-700"
            />
            <motion.circle
              cx="70"
              cy="70"
              r="60"
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference - progress }}
              transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold font-display" style={{ color }}>
              {score.compositeScore}
            </span>
            <span
              className="text-lg font-bold font-display"
              style={{ color }}
            >
              {score.grade}
            </span>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {[
            { label: "Compliance", score: score.complianceScore, color: "#10b981" },
            { label: "Driving", score: score.drivingScore, color: "#3b82f6" },
            { label: "Awareness", score: score.awarenessScore, color: "#f59e0b" },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-surface-50/60">{item.label}</span>
                <span className="font-medium">{item.score}%</span>
              </div>
              <div className="w-full h-1.5 bg-surface-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${item.score}%` }}
                  transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
          <p className="text-xs text-surface-50/40 mt-2">
            {getScoreDescription(score.compositeScore)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// Quick Action Card
function QuickAction({
  href,
  icon: Icon,
  label,
  description,
  color,
  delay,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  description: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Link
        href={href}
        className="group glass rounded-xl p-5 flex items-center gap-4 card-hover block"
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm">{label}</h3>
          <p className="text-xs text-surface-50/40 mt-0.5 truncate">{description}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-surface-50/20 group-hover:text-surface-50/50 transition-colors" />
      </Link>
    </motion.div>
  );
}

// Location Card
function LocationCard() {
  const [location, setLocation] = useState<{ state: string; district: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate location detection (default to Delhi for demo)
    setTimeout(() => {
      setLocation({ state: "Delhi", district: "New Delhi" });
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="glass rounded-xl p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary-500/15 flex items-center justify-center">
          <MapPin className="w-4 h-4 text-primary-400" />
        </div>
        <div>
          <h3 className="text-sm font-medium">Your Location</h3>
          <p className="text-xs text-surface-50/40">Auto-detected via GPS</p>
        </div>
      </div>
      {loading ? (
        <div className="space-y-2">
          <div className="skeleton h-4 w-32" />
          <div className="skeleton h-3 w-48" />
        </div>
      ) : location ? (
        <div>
          <p className="font-display text-lg font-bold">
            {location.district}, {location.state}
          </p>
          <p className="text-xs text-surface-50/40 mt-1">
            Laws applicable: {location.state} Motor Vehicles Rules
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="badge-online text-xs px-2 py-0.5 rounded-full">
              ● Laws Loaded
            </span>
          </div>
        </div>
      ) : (
        <p className="text-sm text-surface-50/40">Unable to detect location</p>
      )}
    </motion.div>
  );
}

// Live Counter
function LiveDangerStat() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // ~19.7 deaths per hour = 1 death every ~182 seconds
  const deathsSinceLoad = Math.floor(seconds / 182);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="bg-danger-500/8 border border-danger-500/15 rounded-xl p-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-danger-500 animate-pulse" />
        <p className="text-sm">
          <span className="text-danger-400 font-semibold">
            Every 3 minutes
          </span>
          , someone dies on Indian roads.
          {deathsSinceLoad > 0 && (
            <span className="text-danger-400">
              {" "}~{deathsSinceLoad} life{deathsSinceLoad > 1 ? "s" : ""} lost since you opened this page.
            </span>
          )}
        </p>
      </div>
    </motion.div>
  );
}

// ====== MAIN DASHBOARD PAGE ======
export default function DashboardPage() {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            <span className="gradient-text">DriveLegal</span>{" "}
            <span className="text-surface-50/60 font-normal text-lg">AI</span>
          </h1>
          <p className="text-sm text-surface-50/50 mt-1">
            {t("home.subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge-online text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1.5">
            <Zap className="w-3 h-3" />
            AI Powered
          </span>
        </div>
      </motion.div>

      {/* Live Danger Stat */}
      <LiveDangerStat />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Skull}
          label="Road Deaths (2024)"
          value={177177}
          change="+2.5%"
          changeType="increase"
          delay={0.1}
          color="#ef4444"
        />
        <StatCard
          icon={Car}
          label="Total Accidents"
          value={467967}
          change="-2.6%"
          changeType="decrease"
          delay={0.2}
          color="#f59e0b"
        />
        <StatCard
          icon={Clock}
          label="Deaths Per Hour"
          value={20}
          suffix="/hr"
          delay={0.3}
          color="#ef4444"
        />
        <StatCard
          icon={Globe2}
          label="India's Global Share"
          value={12}
          suffix="%"
          delay={0.4}
          color="#3b82f6"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Safety Score + Location */}
        <div className="lg:col-span-2 space-y-6">
          <SafetyScoreRadial />

          {/* Cause Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-sm font-medium text-surface-50/60 mb-4">
              Top Causes of Road Accidents (2023)
            </h3>
            <div className="space-y-3">
              {[
                { cause: "Overspeeding", pct: 68.1, color: "#ef4444" },
                { cause: "Dangerous/Careless Driving", pct: 15.2, color: "#f59e0b" },
                { cause: "Driving on Wrong Side", pct: 5.2, color: "#3b82f6" },
                { cause: "Drunk Driving", pct: 4.1, color: "#8b5cf6" },
                { cause: "Use of Mobile Phone", pct: 2.8, color: "#ec4899" },
                { cause: "Not Using Helmet/Seatbelt", pct: 2.5, color: "#10b981" },
              ].map((item, i) => (
                <div key={item.cause}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-surface-50/70">{item.cause}</span>
                    <span className="font-medium">{item.pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-surface-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                      initial={{ width: "0%" }}
                      animate={{ width: `${item.pct}%` }}
                      transition={{ delay: 0.8 + i * 0.1, duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Location + Quick Actions */}
        <div className="space-y-4">
          <LocationCard />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-sm font-medium text-surface-50/60 mb-3 px-1">
              Quick Actions
            </h3>
          </motion.div>

          <QuickAction
            href="/challan"
            icon={Calculator}
            label={t("home.checkFine")}
            description="Know your exact fine amount"
            color="#3b82f6"
            delay={0.5}
          />
          <QuickAction
            href="/laws"
            icon={Scale}
            label={t("home.learnLaws")}
            description="Browse traffic regulations"
            color="#10b981"
            delay={0.55}
          />
          <QuickAction
            href="/chat"
            icon={MessageSquareText}
            label={t("nav.chat")}
            description="Get legal guidance instantly"
            color="#8b5cf6"
            delay={0.6}
          />
          <QuickAction
            href="/sos"
            icon={AlertTriangle}
            label={t("nav.sos")}
            description="Accident? Get help now"
            color="#ef4444"
            delay={0.65}
          />
          <QuickAction
            href="/learn"
            icon={GraduationCap}
            label={t("nav.learn")}
            description="Interactive quizzes & lessons"
            color="#f59e0b"
            delay={0.7}
          />
          <QuickAction
            href="/vault"
            icon={Shield}
            label={t("nav.vault")}
            description="Your documents & history"
            color="#06b6d4"
            delay={0.75}
          />
        </div>
      </div>

      {/* Bottom Section: Key Facts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="glass rounded-xl p-6"
      >
        <h3 className="text-sm font-medium text-surface-50/60 mb-4">
          🚨 Key Road Safety Facts
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Users,
              stat: "44.5%",
              label: "Two-wheeler riders account for nearly half of all fatalities",
            },
            {
              icon: TrendingDown,
              stat: "66%+",
              label: "Victims are aged 18-45 — the working population",
            },
            {
              icon: Car,
              stat: "3-5%",
              label: "GDP lost annually due to road accidents",
            },
            {
              icon: AlertTriangle,
              stat: "20.4%",
              label: "Pedestrians killed — the most vulnerable road users",
            },
          ].map((fact, i) => {
            const FactIcon = fact.icon;
            return (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg bg-surface-700/30"
              >
                <FactIcon className="w-5 h-5 text-warning-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold text-lg">{fact.stat}</p>
                  <p className="text-xs text-surface-50/50 leading-relaxed">
                    {fact.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
