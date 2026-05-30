"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

const CATEGORIES = ["licensing", "safety", "driving-behaviour", "vehicle-compliance", "documentation", "passenger-safety", "environmental", "juvenile"];
const DIFFICULTIES = ["easy", "medium", "hard"];

interface FormData {
  id: string; question: string; section: string; explanation: string;
  difficulty: string; category: string;
  optionA: string; optionB: string; optionC: string; optionD: string;
  correctAnswer: string;
}

const empty: FormData = {
  id: "", question: "", section: "", explanation: "",
  difficulty: "medium", category: "safety",
  optionA: "", optionB: "", optionC: "", optionD: "",
  correctAnswer: "a",
};

export default function QuizEditor() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const isNew = id === "new";

  const [form, setForm] = useState<FormData>(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isNew) return;
    fetch(`/api/quiz/${id}`).then(async (r) => { if (!r.ok) return null; return r.json(); }).then((data) => {
      if (data) setForm({
        id: data.id, question: data.question, section: data.section,
        explanation: data.explanation, difficulty: data.difficulty,
        category: data.category,
        optionA: data.options?.[0]?.text || "",
        optionB: data.options?.[1]?.text || "",
        optionC: data.options?.[2]?.text || "",
        optionD: data.options?.[3]?.text || "",
        correctAnswer: data.correctAnswer || "a",
      });
    });
  }, [id, isNew]);

  const update = (field: keyof FormData, value: unknown) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      id: form.id || `q-${Date.now()}`,
      question: form.question,
      section: form.section,
      explanation: form.explanation,
      difficulty: form.difficulty,
      category: form.category,
      options: [
        { id: "a", text: form.optionA },
        { id: "b", text: form.optionB },
        { id: "c", text: form.optionC },
        { id: "d", text: form.optionD },
      ],
      correctAnswer: form.correctAnswer,
    };

    const url = isNew ? "/api/quiz" : `/api/quiz/${id}`;
    const method = isNew ? "POST" : "PUT";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false);
    if (res.ok) router.push("/admin/quiz");
  };

  return (
    <div className="max-w-2xl">
      <button onClick={() => router.push("/admin/quiz")} className="text-xs text-surface-50/40 hover:text-surface-50/70 mb-4">← Back</button>
      <h1 className="font-display text-xl font-semibold mb-6">{isNew ? "New Question" : "Edit Question"}</h1>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">Difficulty</label>
            <select value={form.difficulty} onChange={(e) => update("difficulty", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm">
              {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">Category</label>
            <select value={form.category} onChange={(e) => update("category", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">Question</label>
          <textarea value={form.question} onChange={(e) => update("question", e.target.value)} rows={3} className="w-full input-field px-3 py-2 rounded-lg text-sm resize-none" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">Section</label>
            <input value={form.section} onChange={(e) => update("section", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm" />
          </div>
          <div>
            <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">Correct Answer</label>
            <select value={form.correctAnswer} onChange={(e) => update("correctAnswer", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm">
              <option value="a">A</option><option value="b">B</option><option value="c">C</option><option value="d">D</option>
            </select>
          </div>
        </div>

        {(["optionA", "optionB", "optionC", "optionD"] as const).map((key, i) => (
          <div key={key}>
            <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">Option {String.fromCharCode(65 + i)}</label>
            <input value={form[key]} onChange={(e) => update(key, e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm" />
          </div>
        ))}

        <div>
          <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">Explanation</label>
          <textarea value={form.explanation} onChange={(e) => update("explanation", e.target.value)} rows={3} className="w-full input-field px-3 py-2 rounded-lg text-sm resize-none" />
        </div>

        <div className="flex gap-3 pt-4">
          <button onClick={handleSave} disabled={saving} className="btn-primary px-5 py-2 rounded-lg text-sm disabled:opacity-40">
            {saving ? "Saving..." : "Save"}
          </button>
          <button onClick={() => router.push("/admin/quiz")} className="px-5 py-2 rounded-lg text-sm text-surface-50/40 hover:text-surface-50/70 border border-white/[0.08] hover:bg-white/[0.03] transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
