"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  MapPin,
  Car,
  AlertTriangle,
  ChevronDown,
  Download,
  RotateCcw,
  Scale,
  Info,
  ArrowRight,
  Shield,
  Repeat,
} from "lucide-react";
import { violations as allViolations } from "@/data/traffic-laws";
import { states } from "@/data/states-districts";
import { calculateChallan, formatIndianCurrency } from "@/lib/challan-calculator";
import type { ChallanResult, VehicleType, StateCode } from "@/types";

const vehicleTypes: { value: VehicleType; label: string; icon: string }[] = [
  { value: "two-wheeler", label: "Two Wheeler", icon: "🏍️" },
  { value: "three-wheeler", label: "Auto Rickshaw", icon: "🛺" },
  { value: "car", label: "Car / SUV", icon: "🚗" },
  { value: "truck", label: "Truck / HGV", icon: "🚛" },
  { value: "bus", label: "Bus", icon: "🚌" },
];

export default function ChallanPage() {
  const [selectedState, setSelectedState] = useState<StateCode>("DL");
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("car");
  const [selectedViolations, setSelectedViolations] = useState<string[]>([]);
  const [isRepeatOffense, setIsRepeatOffense] = useState(false);
  const [repeatCount, setRepeatCount] = useState(1);
  const [result, setResult] = useState<ChallanResult | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showResult, setShowResult] = useState(false);

  // Filter violations applicable to selected vehicle type
  const filteredViolations = useMemo(() => {
    let filtered = allViolations.filter(
      (v) => v.vehicleTypes.includes(selectedVehicle) || v.vehicleTypes.includes("all")
    );
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.section.toLowerCase().includes(q) ||
          v.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }
    return filtered;
  }, [selectedVehicle, searchQuery]);

  const toggleViolation = (id: string) => {
    setSelectedViolations((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleCalculate = () => {
    if (selectedViolations.length === 0) return;

    const challanResult = calculateChallan({
      vehicleType: selectedVehicle,
      violationIds: selectedViolations,
      stateCode: selectedState,
      isRepeatOffense,
      repeatCount,
    });

    setResult(challanResult);
    setShowResult(true);
  };

  const handleReset = () => {
    setSelectedViolations([]);
    setIsRepeatOffense(false);
    setRepeatCount(1);
    setResult(null);
    setShowResult(false);
    setSearchQuery("");
  };

  const handleDownload = () => {
    if (!result) return;
    const vehicleLabel = vehicleTypes.find(v => v.value === selectedVehicle)?.label ?? selectedVehicle;
    const dateStr = new Date(result.generatedAt).toLocaleString("en-IN");
    const lines: string[] = [];
    lines.push("═══════════════════════════════════════════");
    lines.push("        DriveLegal AI — Challan Summary");
    lines.push("═══════════════════════════════════════════");
    lines.push("");
    lines.push(`Generated: ${dateStr}`);
    lines.push(`State: ${selectedStateName} (${result.state})`);
    lines.push(`Vehicle: ${vehicleLabel}`);
    lines.push(`Law: ${result.applicableLaw}`);
    if (isRepeatOffense) {
      lines.push(`Repeat Offense: Yes (${repeatCount} previous)`);
    }
    lines.push("");
    lines.push("───────────────────────────────────────────");
    lines.push("  VIOLATIONS");
    lines.push("───────────────────────────────────────────");
    result.violations.forEach((v, i) => {
      lines.push(`  ${i + 1}. ${v.violationName} (${v.section})`);
      lines.push(`     Base Fine: ${formatIndianCurrency(v.baseFine)}`);
      lines.push(`     State Fine: ${formatIndianCurrency(v.stateFine)}`);
      lines.push(`     Applied: ${formatIndianCurrency(v.appliedFine)}`);
      if (v.imprisonment?.applicable) {
        lines.push(`     ⚠ Imprisonment: ${v.imprisonment.maxDuration ?? "Applicable"}`);
      }
      lines.push("");
    });
    lines.push("───────────────────────────────────────────");
    lines.push(`  TOTAL FINE: ${formatIndianCurrency(result.totalFine)}`);
    if (result.totalFine !== result.totalWithRepeat) {
      lines.push(`  TOTAL (with repeat surcharge): ${formatIndianCurrency(result.totalWithRepeat)}`);
    }
    lines.push("───────────────────────────────────────────");
    lines.push("");
    lines.push("COMPLIANCE GUIDANCE:");
    result.complianceGuidance.forEach((g) => {
      lines.push(`  • ${g}`);
    });
    lines.push("");
    lines.push("APPEAL INFORMATION:");
    lines.push(`  ${result.appealInfo}`);
    lines.push("");
    lines.push("═══════════════════════════════════════════");
    lines.push("  DriveLegal AI — Know Your Traffic Laws.");
    lines.push("  This is a computer-generated summary for");
    lines.push("  informational purposes only.");
    lines.push("═══════════════════════════════════════════");

    const blob = new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `challan-summary-${result.state}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const selectedStateName = states.find((s) => s.code === selectedState)?.name ?? selectedState;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl font-bold flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-primary-400" />
          </div>
          Challan Calculator
        </h1>
        <p className="text-sm text-surface-50/50 mt-2 ml-[52px]">
          Calculate your exact fine based on violation, vehicle type, and location
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            {/* Step 1: Select State */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-primary-400" />
                <h2 className="font-semibold text-sm">Step 1: Select Location</h2>
              </div>
              <div className="relative">
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value as StateCode)}
                  className="input-field w-full px-4 py-3 rounded-lg appearance-none cursor-pointer text-sm"
                  id="state-selector"
                >
                  {states.map((state) => (
                    <option key={state.code} value={state.code}>
                      {state.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-50/40 pointer-events-none" />
              </div>
              <p className="text-xs text-surface-50/30 mt-2">
                Fines vary by state. Select your current location for accurate calculation.
              </p>
            </motion.div>

            {/* Step 2: Vehicle Type */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Car className="w-4 h-4 text-accent-400" />
                <h2 className="font-semibold text-sm">Step 2: Vehicle Type</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {vehicleTypes.map((vt) => (
                  <button
                    key={vt.value}
                    onClick={() => setSelectedVehicle(vt.value)}
                    className={`p-3 rounded-lg border text-center transition-all text-sm ${
                      selectedVehicle === vt.value
                        ? "border-primary-500 bg-primary-500/10 text-primary-300"
                        : "border-white/5 bg-surface-700/30 text-surface-50/60 hover:bg-surface-700/50"
                    }`}
                    id={`vehicle-${vt.value}`}
                  >
                    <span className="text-2xl block mb-1">{vt.icon}</span>
                    <span className="text-xs">{vt.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Step 3: Select Violations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning-400" />
                  <h2 className="font-semibold text-sm">Step 3: Select Violations</h2>
                </div>
                {selectedViolations.length > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary-500/15 text-primary-400">
                    {selectedViolations.length} selected
                  </span>
                )}
              </div>

              {/* Search */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search violations... (e.g., helmet, drunk driving, speed)"
                className="input-field w-full px-4 py-2.5 rounded-lg text-sm mb-4"
                id="violation-search"
              />

              {/* Violation List */}
              <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                {filteredViolations.map((violation) => {
                  const isSelected = selectedViolations.includes(violation.id);
                  const rawStateFine = violation.stateFines[selectedState];
                  const stateFine = typeof rawStateFine === "object" ? rawStateFine.amount : rawStateFine ?? violation.baseFine;

                  return (
                    <button
                      key={violation.id}
                      onClick={() => toggleViolation(violation.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        isSelected
                          ? "border-primary-500/50 bg-primary-500/8"
                          : "border-white/5 bg-surface-700/20 hover:bg-surface-700/40"
                      }`}
                      id={`violation-${violation.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isSelected
                              ? "border-primary-500 bg-primary-500"
                              : "border-surface-50/20"
                          }`}
                        >
                          {isSelected && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                                <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-medium text-sm">{violation.name}</p>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                              violation.severity === "critical" ? "bg-danger-500/15 text-danger-400" :
                              violation.severity === "high" ? "bg-warning-500/15 text-warning-400" :
                              violation.severity === "medium" ? "bg-primary-500/15 text-primary-400" :
                              "bg-surface-50/10 text-surface-50/50"
                            }`}>
                              {violation.severity}
                            </span>
                          </div>
                          <p className="text-xs text-surface-50/40 mt-0.5">
                            {violation.section} • {violation.description}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-sm text-primary-400">
                            {formatIndianCurrency(stateFine)}
                          </p>
                          <p className="text-[10px] text-surface-50/30">in {selectedStateName}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Step 4: Repeat Offense */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Repeat className="w-4 h-4 text-danger-400" />
                <h2 className="font-semibold text-sm">Step 4: Repeat Offense?</h2>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsRepeatOffense(!isRepeatOffense)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    isRepeatOffense ? "bg-danger-500" : "bg-surface-600"
                  }`}
                  id="repeat-offense-toggle"
                >
                  <div
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                      isRepeatOffense ? "translate-x-6" : "translate-x-0.5"
                    }`}
                  />
                </button>
                <span className="text-sm text-surface-50/70">
                  This is a repeat offense
                </span>
              </div>
              {isRepeatOffense && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="mt-4"
                >
                  <label className="text-xs text-surface-50/50 mb-1 block">
                    Number of previous offenses
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={repeatCount}
                    onChange={(e) => setRepeatCount(parseInt(e.target.value) || 1)}
                    className="input-field px-4 py-2 rounded-lg text-sm w-32"
                    id="repeat-count"
                  />
                </motion.div>
              )}
            </motion.div>

            {/* Calculate Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={handleCalculate}
              disabled={selectedViolations.length === 0}
              className={`w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-all ${
                selectedViolations.length > 0
                  ? "btn-primary"
                  : "bg-surface-700 text-surface-50/30 cursor-not-allowed"
              }`}
              id="calculate-btn"
            >
              <Calculator className="w-5 h-5" />
              Calculate Challan
              {selectedViolations.length > 0 && (
                <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs ml-2">
                  {selectedViolations.length} violation{selectedViolations.length > 1 ? "s" : ""}
                </span>
              )}
            </motion.button>
          </motion.div>
        ) : (
          /* Result View */
          <motion.div
            key="result"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="space-y-6"
          >
            {result && (
              <>
                {/* Total Fine Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-2xl p-8 text-center relative overflow-hidden"
                >
                  <div className="absolute inset-0 gradient-mesh opacity-30" />
                  <div className="relative">
                    <p className="text-sm text-surface-50/50 mb-2">Total Fine Amount</p>
                    <p className="font-display text-5xl font-bold gradient-text">
                      {formatIndianCurrency(result.totalWithRepeat)}
                    </p>
                    {isRepeatOffense && result.totalFine !== result.totalWithRepeat && (
                      <p className="text-sm text-surface-50/40 mt-2">
                        Base fine: {formatIndianCurrency(result.totalFine)} •{" "}
                        <span className="text-danger-400">
                          Repeat offense surcharge applied
                        </span>
                      </p>
                    )}
                    <div className="flex items-center justify-center gap-4 mt-4">
                      <span className="text-xs bg-surface-700/50 px-3 py-1 rounded-full">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        {selectedStateName}
                      </span>
                      <span className="text-xs bg-surface-700/50 px-3 py-1 rounded-full">
                        <Scale className="w-3 h-3 inline mr-1" />
                        {result.applicableLaw}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Violation Breakdown */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-surface-50/60 flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    Violation Breakdown
                  </h3>
                  {result.violations.map((v, i) => (
                    <motion.div
                      key={v.violationId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * i }}
                      className="glass rounded-xl p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-medium text-sm">{v.violationName}</p>
                          <p className="text-xs text-surface-50/40 mt-0.5">{v.section}</p>
                          {v.imprisonment?.applicable && (
                            <p className="text-xs text-danger-400 mt-1">
                              ⚠️ Imprisonment: {v.imprisonment.maxDuration ?? 'Applicable'}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary-400">
                            {formatIndianCurrency(v.appliedFine)}
                          </p>
                          {v.appliedFine !== v.stateFine && (
                            <p className="text-xs text-surface-50/30 line-through">
                              {formatIndianCurrency(v.stateFine)}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Compliance Guidance */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass rounded-xl p-6"
                >
                  <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-accent-400" />
                    Compliance Guidance
                  </h3>
                  <ul className="space-y-2">
                    {result.complianceGuidance.map((g, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-surface-50/70">
                        <ArrowRight className="w-3 h-3 text-accent-400 shrink-0 mt-1" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Appeal Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-primary-500/5 border border-primary-500/15 rounded-xl p-5"
                >
                  <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-primary-400" />
                    Appeal Information
                  </h3>
                  <p className="text-sm text-surface-50/60 leading-relaxed">
                    {result.appealInfo}
                  </p>
                </motion.div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    className="flex-1 py-3 rounded-xl border border-white/10 text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/5 transition-colors"
                    id="reset-btn"
                  >
                    <RotateCcw className="w-4 h-4" />
                    New Calculation
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex-1 py-3 rounded-xl btn-primary text-sm font-medium flex items-center justify-center gap-2"
                    id="download-btn"
                  >
                    <Download className="w-4 h-4" />
                    Download Summary
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
