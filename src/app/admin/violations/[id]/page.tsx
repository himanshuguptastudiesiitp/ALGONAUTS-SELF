"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

const CATEGORIES = ["licensing", "safety", "driving-behaviour", "vehicle-compliance", "documentation", "passenger-safety", "environmental", "juvenile"];
const SEVERITIES = ["low", "medium", "high", "critical"];
const VEHICLE_TYPES = ["two-wheeler", "three-wheeler", "car", "taxi", "bus", "truck", "commercial", "all"];

interface FormData {
  id: string; name: string; section: string; description: string;
  baseFine: number; maxFine: string; oldFine: number; repeatFine: string;
  category: string; severity: string;
  vehicleTypes: string[]; keywords: string;
  licenseSuspension: boolean; vehicleImpound: boolean; compoundable: boolean;
  stateFines: string;
}

const empty: FormData = {
  id: "", name: "", section: "", description: "",
  baseFine: 0, maxFine: "", oldFine: 0, repeatFine: "",
  category: "safety", severity: "medium",
  vehicleTypes: ["all"], keywords: "",
  licenseSuspension: false, vehicleImpound: false, compoundable: true,
  stateFines: "{}",
};

export default function ViolationEditor() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const isNew = id === "new";

  const [form, setForm] = useState<FormData>(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isNew) return;
    fetch(`/api/violations/${id}`).then(async (r) => { if (!r.ok) return null; return r.json(); }).then((data) => {
      if (data) setForm({
        id: data.id, name: data.name, section: data.section,
        description: data.description,
        baseFine: data.baseFine, maxFine: data.maxFine?.toString() || "",
        oldFine: data.oldFine, repeatFine: data.repeatFine?.toString() || "",
        category: data.category, severity: data.severity,
        vehicleTypes: data.vehicleTypes || ["all"],
        keywords: data.keywords?.join(", ") || "",
        licenseSuspension: data.licenseSuspension || false,
        vehicleImpound: data.vehicleImpound || false,
        compoundable: data.compoundable !== false,
        stateFines: JSON.stringify(data.stateFines || {}, null, 2),
      });
    });
  }, [id, isNew]);

  const update = (field: keyof FormData, value: unknown) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      ...form,
      id: form.id || `v-${Date.now()}`,
      maxFine: form.maxFine ? parseInt(form.maxFine) : undefined,
      repeatFine: form.repeatFine ? parseInt(form.repeatFine) : undefined,
      keywords: form.keywords.split(",").map((k) => k.trim()).filter(Boolean),
      vehicleTypes: form.vehicleTypes,
      stateFines: (() => { try { return JSON.parse(form.stateFines); } catch { return {}; } })(),
    };

    const url = isNew ? "/api/violations" : `/api/violations/${id}`;
    const method = isNew ? "POST" : "PUT";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false);
    if (res.ok) router.push("/admin/violations");
  };

  return (
    <div className="max-w-2xl">
      <button onClick={() => router.push("/admin/violations")} className="text-xs text-surface-50/40 hover:text-surface-50/70 mb-4">← Back</button>
      <h1 className="font-display text-xl font-semibold mb-6">{isNew ? "New Violation" : `Edit: ${form.name || id}`}</h1>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Name"><input value={form.name} onChange={(e) => update("name", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm" /></Field>
          <Field label="Section"><input value={form.section} onChange={(e) => update("section", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm" /></Field>
        </div>

        <Field label="Description">
          <textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={4} className="w-full input-field px-3 py-2 rounded-lg text-sm resize-none" />
        </Field>

        <div className="grid grid-cols-4 gap-4">
          <Field label="Base Fine (₹)"><input type="number" value={form.baseFine} onChange={(e) => update("baseFine", parseInt(e.target.value) || 0)} className="w-full input-field px-3 py-2 rounded-lg text-sm" /></Field>
          <Field label="Max Fine"><input value={form.maxFine} onChange={(e) => update("maxFine", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm" placeholder="optional" /></Field>
          <Field label="Old Fine (₹)"><input type="number" value={form.oldFine} onChange={(e) => update("oldFine", parseInt(e.target.value) || 0)} className="w-full input-field px-3 py-2 rounded-lg text-sm" /></Field>
          <Field label="Repeat Fine"><input value={form.repeatFine} onChange={(e) => update("repeatFine", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm" placeholder="optional" /></Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Category">
            <select value={form.category} onChange={(e) => update("category", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Severity">
            <select value={form.severity} onChange={(e) => update("severity", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm">
              {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Vehicle Types">
          <div className="flex flex-wrap gap-2">
            {VEHICLE_TYPES.map((vt) => (
              <label key={vt} className="flex items-center gap-1.5 text-sm text-surface-50/70 cursor-pointer">
                <input type="checkbox" checked={form.vehicleTypes.includes(vt)} onChange={() => update("vehicleTypes", form.vehicleTypes.includes(vt) ? form.vehicleTypes.filter((v) => v !== vt) : [...form.vehicleTypes, vt])} className="accent-primary-500" />
                {vt}
              </label>
            ))}
          </div>
        </Field>

        <Field label="Keywords (comma-separated)">
          <input value={form.keywords} onChange={(e) => update("keywords", e.target.value)} className="w-full input-field px-3 py-2 rounded-lg text-sm" placeholder="drunk, alcohol, driving, section 185" />
        </Field>

        <Field label="Flags">
          <div className="flex gap-4">
            {(["licenseSuspension", "vehicleImpound", "compoundable"] as const).map((flag) => (
              <label key={flag} className="flex items-center gap-1.5 text-sm text-surface-50/70 cursor-pointer">
                <input type="checkbox" checked={form[flag] as boolean} onChange={() => update(flag, !form[flag])} className="accent-primary-500" />
                {flag === "licenseSuspension" ? "License Suspension" : flag === "vehicleImpound" ? "Vehicle Impound" : "Compoundable"}
              </label>
            ))}
          </div>
        </Field>

        <Field label="State Fines (JSON)">
          <textarea value={form.stateFines} onChange={(e) => update("stateFines", e.target.value)} rows={4} className="w-full input-field px-3 py-2 rounded-lg text-sm font-mono text-[11px] resize-none" />
        </Field>

        <div className="flex gap-3 pt-4">
          <button onClick={handleSave} disabled={saving} className="btn-primary px-5 py-2 rounded-lg text-sm disabled:opacity-40">
            {saving ? "Saving..." : "Save"}
          </button>
          <button onClick={() => router.push("/admin/violations")} className="px-5 py-2 rounded-lg text-sm text-surface-50/40 hover:text-surface-50/70 border border-white/[0.08] hover:bg-white/[0.03] transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[11px] text-surface-50/40 font-medium mb-1 block">{label}</label>
      {children}
    </div>
  );
}
