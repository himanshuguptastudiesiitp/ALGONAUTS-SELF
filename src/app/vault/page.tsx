"use client";

import { motion } from "framer-motion";
import { Shield, FileText, Clock, CheckCircle2, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function VaultPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
          Compliance Vault
        </h1>
        <p className="text-sm text-surface-50/50 mt-2 ml-[52px]">
          Manage your documents, driving history, and compliance records
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-6 card-hover"
        >
          <div className="w-12 h-12 rounded-xl bg-primary-500/15 flex items-center justify-center mb-4">
            <FileText className="w-6 h-6 text-primary-400" />
          </div>
          <h3 className="font-semibold text-sm mb-1">Your Documents</h3>
          <p className="text-xs text-surface-50/50">Driving license, RC, insurance, and more — all in one place</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-6 card-hover"
        >
          <div className="w-12 h-12 rounded-xl bg-accent-500/15 flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-accent-400" />
          </div>
          <h3 className="font-semibold text-sm mb-1">Challan History</h3>
          <p className="text-xs text-surface-50/50">Track past challans, payments, and appeal statuses</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-6 card-hover"
        >
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6 text-amber-400" />
          </div>
          <h3 className="font-semibold text-sm mb-1">Compliance Score</h3>
          <p className="text-xs text-surface-50/50">Monitor your driving compliance and safety rating over time</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-xl p-6 card-hover"
        >
          <div className="w-12 h-12 rounded-xl bg-danger-500/15 flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-danger-400" />
          </div>
          <h3 className="font-semibold text-sm mb-1">Renewal Alerts</h3>
          <p className="text-xs text-surface-50/50">Get notified about license expiry, insurance renewal, and PUC due dates</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-xl p-8 text-center"
      >
        <Shield className="w-16 h-16 text-surface-50/10 mx-auto mb-4" />
        <h2 className="font-display text-xl font-semibold mb-2">Coming Soon</h2>
        <p className="text-surface-50/50 text-sm max-w-md mx-auto">
          Your compliance vault is being built. Soon you&apos;ll be able to store documents, track challans, and manage your driving record securely.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 btn-primary px-6 py-2.5 rounded-lg text-sm font-medium"
        >
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
