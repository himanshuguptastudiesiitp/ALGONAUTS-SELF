"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface QuizItem {
  id: string; question: string; section: string;
  difficulty: string; category: string; updatedAt: string;
}

export default function QuizPage() {
  const router = useRouter();
  const [items, setItems] = useState<QuizItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/quiz").then(async (r) => {
      if (r.ok) setItems(await r.json());
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this question?")) return;
    const res = await fetch(`/api/quiz/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((q) => q.id !== id));
  };

  const diffColor = (d: string) =>
    d === "easy" ? "text-accent-400" : d === "hard" ? "text-danger-400" : "text-warning-400";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-semibold">Quiz Questions</h1>
          <p className="text-sm text-surface-50/40 mt-0.5">{items.length} questions</p>
        </div>
        <button
          onClick={() => router.push("/admin/quiz/new")}
          className="text-xs px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20 transition-colors"
        >
          + New
        </button>
      </div>

      {loading ? (
        <div className="space-y-2">{[1,2,3].map((i) => <div key={i} className="h-14 rounded-xl bg-white/[0.03] animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-surface-50/30">
          <p className="text-sm">No quiz questions yet.</p>
          <button onClick={() => fetch("/api/seed", { method: "POST" }).then(() => {
            fetch("/api/quiz").then(async (r) => { if (r.ok) setItems(await r.json()); });
          })} className="text-xs mt-2 text-primary-400 hover:text-primary-300">
            Import from source code
          </button>
        </div>
      ) : (
        <div className="space-y-1">
          {items.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              onClick={() => router.push(`/admin/quiz/${q.id}`)}
              className="flex items-center gap-4 px-4 py-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.04] hover:border-white/[0.08] cursor-pointer transition-all"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{q.question}</p>
                <p className="text-[11px] text-surface-50/30 mt-0.5">{q.section} · {q.category}</p>
              </div>
              <span className={`text-[11px] font-medium ${diffColor(q.difficulty)}`}>{q.difficulty}</span>
              <button
                onClick={() => handleDelete(q.id)}
                className="text-[11px] px-2 py-1 rounded-lg text-danger-400/50 hover:text-danger-400 hover:bg-danger-500/10 transition-colors"
              >
                ×
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
