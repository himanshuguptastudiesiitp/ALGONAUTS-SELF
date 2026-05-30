"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale,
  Search,
  Filter,
  MapPin,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Gavel,
  AlertTriangle,
  Shield,
  Info,
} from "lucide-react";
import { violations } from "@/data/traffic-laws";
import { states } from "@/data/states-districts";
import { formatIndianCurrency } from "@/lib/challan-calculator";
import type { ViolationCategory, StateCode } from "@/types";

const categories: { value: ViolationCategory | "all"; label: string; icon: React.ElementType }[] = [
  { value: "all", label: "All Violations", icon: Scale },
  { value: "driving-behaviour", label: "Driving Behaviour", icon: AlertTriangle },
  { value: "documentation", label: "Documentation", icon: BookOpen },
  { value: "safety", label: "Safety Equipment", icon: Shield },
  { value: "vehicle-compliance", label: "Vehicle Compliance", icon: Gavel },
  { value: "licensing", label: "Licensing", icon: BookOpen },
  { value: "passenger-safety", label: "Passenger Safety", icon: Info },
  { value: "environmental", label: "Environmental", icon: Shield },
  { value: "juvenile", label: "Juvenile", icon: AlertTriangle },
];

export default function LawsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ViolationCategory | "all">("all");
  const [selectedState, setSelectedState] = useState<StateCode>("DL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredViolations = useMemo(() => {
    let filtered = violations;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((v) => v.category === selectedCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.section.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q) ||
          v.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const selectedStateName = states.find((s) => s.code === selectedState)?.name ?? selectedState;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-500/15 flex items-center justify-center">
            <Scale className="w-5 h-5 text-accent-400" />
          </div>
          Traffic Law Search
        </h1>
        <p className="text-sm text-surface-50/50 mt-2 ml-[52px]">
          Browse and search Indian traffic laws with state-specific penalties
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-50/30" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search laws, sections, violations... (e.g., 'drunk driving', 'Section 185')"
          className="input-field w-full pl-12 pr-4 py-3.5 rounded-xl text-sm"
          id="law-search-input"
        />
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
        >
          <Filter className="w-4 h-4 text-surface-50/40" />
        </button>
      </motion.div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="glass rounded-xl p-4 space-y-4">
              {/* State Selector */}
              <div>
                <label className="text-xs text-surface-50/50 mb-1.5 block">State</label>
                <div className="relative">
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value as StateCode)}
                    className="input-field w-full px-3 py-2 rounded-lg text-sm appearance-none"
                  >
                    {states.map((s) => (
                      <option key={s.code} value={s.code}>{s.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-surface-50/30 pointer-events-none" />
                </div>
              </div>

              {/* Category Filters */}
              <div>
                <label className="text-xs text-surface-50/50 mb-1.5 block">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedCategory === cat.value
                          ? "bg-primary-500/15 text-primary-400 border border-primary-500/30"
                          : "bg-surface-700/30 text-surface-50/50 border border-white/5 hover:bg-surface-700/50"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-50/40">
          {filteredViolations.length} {filteredViolations.length === 1 ? "result" : "results"} found
        </p>
        <div className="flex items-center gap-1 text-xs text-surface-50/30">
          <MapPin className="w-3 h-3" />
          Showing fines for {selectedStateName}
        </div>
      </div>

      {/* Violation Cards */}
      <div className="space-y-3">
        {filteredViolations.map((violation, i) => {
          const isExpanded = expandedId === violation.id;
          const rawStateFine = violation.stateFines[selectedState];
          const stateFine = typeof rawStateFine === "object" ? rawStateFine.amount : rawStateFine ?? violation.baseFine;

          return (
            <motion.div
              key={violation.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.5) }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : violation.id)}
                className="w-full p-4 text-left flex items-start gap-4"
                id={`law-${violation.id}`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  violation.severity === "critical" ? "bg-danger-500/15" :
                  violation.severity === "high" ? "bg-warning-500/15" :
                  violation.severity === "medium" ? "bg-primary-500/15" :
                  "bg-surface-700/50"
                }`}>
                  <Scale className={`w-5 h-5 ${
                    violation.severity === "critical" ? "text-danger-400" :
                    violation.severity === "high" ? "text-warning-400" :
                    violation.severity === "medium" ? "text-primary-400" :
                    "text-surface-50/50"
                  }`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-sm">{violation.name}</h3>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-surface-700/50 text-surface-50/50">
                      {violation.section}
                    </span>
                  </div>
                  <p className="text-xs text-surface-50/40 mt-1 line-clamp-2">
                    {violation.description}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-bold text-primary-400">{formatIndianCurrency(stateFine)}</p>
                  <ChevronRight
                    className={`w-4 h-4 text-surface-50/20 ml-auto mt-1 transition-transform ${
                      isExpanded ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-0 border-t border-white/5 mt-0 space-y-4">
                      <div className="pt-4">
                        <h4 className="text-xs font-medium text-surface-50/50 mb-2">Full Description</h4>
                        <p className="text-sm text-surface-50/70 leading-relaxed">{violation.description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-surface-700/30 rounded-lg p-3">
                          <p className="text-[10px] uppercase tracking-wider text-surface-50/40 mb-1">Base Fine</p>
                          <p className="font-bold text-sm">{formatIndianCurrency(violation.baseFine)}</p>
                        </div>
                        <div className="bg-surface-700/30 rounded-lg p-3">
                          <p className="text-[10px] uppercase tracking-wider text-surface-50/40 mb-1">Repeat Fine</p>
                          <p className="font-bold text-sm text-danger-400">{formatIndianCurrency(violation.repeatFine ?? violation.baseFine)}</p>
                        </div>
                        {violation.imprisonment && (
                          <div className="bg-danger-500/8 border border-danger-500/15 rounded-lg p-3 col-span-2">
                            <p className="text-[10px] uppercase tracking-wider text-danger-400/60 mb-1">Imprisonment</p>
                            <p className="font-bold text-sm text-danger-400">
                              {violation.imprisonment.maxDuration ?? (violation.imprisonment.applicable ? 'Applicable' : 'Not applicable')}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* State-wise comparison */}
                      <div>
                        <h4 className="text-xs font-medium text-surface-50/50 mb-2">State-wise Fine Comparison</h4>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {Object.entries(violation.stateFines).map(([state, fine]) => {
                            const fineAmount = typeof fine === "object" ? fine.amount : fine;
                            return (
                              <div
                                key={state}
                                className={`rounded-lg p-2 text-center text-xs ${
                                  state === selectedState
                                    ? "bg-primary-500/15 border border-primary-500/30"
                                    : "bg-surface-700/30"
                                }`}
                              >
                                <p className="text-surface-50/40 mb-0.5">{state.toUpperCase()}</p>
                                <p className="font-bold">{formatIndianCurrency(fineAmount)}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-medium text-surface-50/50 mb-1">Appeal Process</h4>
                        <p className="text-sm text-surface-50/60">{violation.appealProcess.procedure}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {filteredViolations.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Search className="w-12 h-12 text-surface-50/10 mx-auto mb-4" />
          <p className="text-surface-50/40">No violations found matching your search.</p>
          <p className="text-xs text-surface-50/20 mt-1">Try different keywords or clear filters.</p>
        </motion.div>
      )}
    </div>
  );
}
