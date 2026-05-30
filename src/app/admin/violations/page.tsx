"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface Violation {
  id: string; name: string; section: string; category: string;
  severity: string; baseFine: number; oldFine: number;
  updatedAt: string;
}

export default function ViolationsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Violation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/violations").then(async (r) => {
      if (r.ok) setItems(await r.json());
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this violation?")) return;
    const res = await fetch(`/api/violations/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-semibold">Violations</h1>
          <p className="text-sm text-surface-50/40 mt-0.5">{items.length} records</p>
        </div>
        <button onClick={() => router.push("/admin/violations/new")} className="text-xs px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20 transition-colors">+ New</button>
      </div>
      {loading ? (
        <div className="space-y-2">{[1,2,3].map((i) => <div key={i} className="h-14 rounded-xl bg-white/[0.03] animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-surface-50/30">
          <p className="text-sm">No violations yet.</p>
          <button onClick={() => fetch("/api/seed", { method: "POST" }).then(() => fetch("/api/violations").then(async (r) => { if (r.ok) setItems(await r.json()); }))} className="text-xs mt-2 text-primary-400 hover:text-primary-300">Import from source code</button>
        </div>
      ) : (
        <div className="space-y-1">
          {items.map((v, i) => (
            <motion.div key={v.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }} onClick={() => router.push(`/admin/violations/${v.id}`)} className="flex items-center gap-4 px-4 py-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.04] hover:border-white/[0.08] cursor-pointer transition-all">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{v.name}</p>
                <p className="text-[11px] text-surface-50/30 mt-0.5">{v.section} · {v.category} · {v.severity}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-mono text-surface-50/70">₹{v.baseFine}</p>
                <p className="text-[11px] text-surface-50/30">was ₹{v.oldFine}</p>
              </div>
              <button onClick={(e) => handleDelete(v.id, e)} className="text-[11px] px-2 py-1 rounded-lg text-danger-400/50 hover:text-danger-400 hover:bg-danger-500/10 transition-colors">×</button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
