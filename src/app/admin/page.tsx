"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface Stats { violations: number; quiz: number; }

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState("");

  useEffect(() => {
    fetch("/api/stats").then(async (r) => { if (r.ok) { const d = await r.json(); setStats(d); } }).catch(() => {});
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMsg("");
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      const data = await res.json();
      setSeedMsg(`Seeded ${data.seeded.violations} violations, ${data.seeded.quiz} quizzes`);
      setStats({ violations: data.seeded.violations, quiz: data.seeded.quiz });
    } catch { setSeedMsg("Failed to seed data"); }
    setSeeding(false);
  };

  const cards = [
    { label: "Violations", count: stats?.violations ?? 0, href: "/admin/violations", accent: "text-primary-400" },
    { label: "Quiz Questions", count: stats?.quiz ?? 0, href: "/admin/quiz", accent: "text-accent-400" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-xl font-semibold">Dashboard</h1>
          <p className="text-sm text-surface-50/40 mt-0.5">Manage your DriveLegal data</p>
        </div>
        {stats && (stats.violations === 0 || stats.quiz === 0) && (
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="text-xs px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20 transition-colors disabled:opacity-40"
          >
            {seeding ? "Seeding..." : "Import from source"}
          </button>
        )}
      </div>

      {seedMsg && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-accent-400 mb-4 px-3 py-2 rounded-lg bg-accent-500/10 border border-accent-500/20">
          {seedMsg}
        </motion.div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {cards.map((card) => (
          <motion.button
            key={card.label}
            onClick={() => router.push(card.href)}
            whileHover={{ scale: 1.01 }}
            className="text-left bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 hover:bg-white/[0.05] transition-colors"
          >
            <p className="text-sm text-surface-50/40 mb-1">{card.label}</p>
            <p className={`font-display text-3xl font-semibold ${card.accent}`}>{card.count}</p>
          </motion.button>
        ))}
      </div>

      <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
        <h2 className="text-sm font-medium mb-3">Quick Start</h2>
        <div className="space-y-2 text-sm text-surface-50/50">
          <p>1. Click <strong className="text-surface-50/70">Import from source</strong> to load existing data</p>
          <p>2. Browse <strong className="text-surface-50/70">Violations</strong> to review and edit traffic laws</p>
          <p>3. Add or modify <strong className="text-surface-50/70">Quiz Questions</strong></p>
          <p>4. Changes are saved immediately to the data store</p>
        </div>
      </div>
    </div>
  );
}
