"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Phone,
  Shield,
  MapPin,
  ChevronRight,
  Users,
  FileText,
  HandHeart,
} from "lucide-react";
import { goodSamaritanData, accidentSteps, emergencyContacts } from "@/data/good-samaritan";

export default function SOSPage() {
  const [showGoodSamaritan, setShowGoodSamaritan] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Emergency Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-danger-600/30 to-danger-500/10 border border-danger-500/20 p-8 text-center"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_oklch(0.55_0.22_25_/_0.15),_transparent_60%)]" />
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 rounded-full bg-danger-500 mx-auto flex items-center justify-center shadow-lg sos-pulse mb-4"
          >
            <AlertTriangle className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="font-display text-3xl font-bold text-white mb-2">
            Emergency SOS
          </h1>
          <p className="text-danger-200/80 text-sm">
            Immediate help for road accidents & emergencies
          </p>
        </div>
      </motion.div>

      {/* Emergency Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-sm font-semibold text-surface-50/60 mb-3 flex items-center gap-2">
          <Phone className="w-4 h-4" />
          Emergency Contacts — Tap to Call
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {emergencyContacts.map((contact, i) => {
            const color = "#6b7280";

            return (
              <motion.a
                key={contact.number}
                href={`tel:${contact.number}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="glass rounded-xl p-4 text-center card-hover block"
                id={`sos-${i}`}
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                  style={{ backgroundColor: `${color}20` }}
                >
                  <span className="text-2xl" style={{ color }}>
                    {contact.icon}
                  </span>
                </div>
                <p className="font-bold text-lg">{contact.number}</p>
                <p className="text-xs text-surface-50/50 mt-0.5">{contact.name}</p>
              </motion.a>
            );
          })}
        </div>
      </motion.div>

      {/* What to Do After an Accident */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-xl p-6"
      >
        <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <FileText className="w-4 h-4 text-warning-400" />
          What to Do After a Road Accident
        </h2>
        <div className="space-y-4">
          {accidentSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="flex gap-4"
            >
              <div className="w-8 h-8 rounded-full bg-primary-500/15 flex items-center justify-center shrink-0 text-primary-400 font-bold text-sm">
                {step.step}
              </div>
              <div>
                <h3 className="font-semibold text-sm">{step.title}</h3>
                <p className="text-xs text-surface-50/50 mt-0.5 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Good Samaritan Law */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-xl overflow-hidden"
      >
        <button
          onClick={() => setShowGoodSamaritan(!showGoodSamaritan)}
          className="w-full p-5 text-left flex items-center gap-4"
          id="good-samaritan-toggle"
        >
          <div className="w-10 h-10 rounded-xl bg-accent-500/15 flex items-center justify-center shrink-0">
            <HandHeart className="w-5 h-5 text-accent-400" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-sm">Good Samaritan Law — Your Rights</h2>
            <p className="text-xs text-surface-50/40 mt-0.5">
              Section 134A, Motor Vehicles Act — Protection for those who help
            </p>
          </div>
          <ChevronRight
            className={`w-4 h-4 text-surface-50/30 transition-transform ${
              showGoodSamaritan ? "rotate-90" : ""
            }`}
          />
        </button>

        {showGoodSamaritan && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="px-5 pb-5 space-y-4"
          >
            <div className="bg-accent-500/5 border border-accent-500/15 rounded-lg p-4">
              <p className="text-sm text-surface-50/70 leading-relaxed">
                {goodSamaritanData.overview.introduction}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-medium text-surface-50/50">Key Protections</h3>
              {goodSamaritanData.protections.map((protection, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-accent-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{protection.title}</p>
                    <p className="text-xs text-surface-50/50 mt-0.5">{protection.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Your Location */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass rounded-xl p-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary-400" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Share Your Location</h3>
            <p className="text-xs text-surface-50/40">
              In an emergency, share your GPS coordinates with emergency services
            </p>
          </div>
        </div>
        <button
          className="w-full mt-4 py-3 rounded-xl btn-danger text-sm font-semibold flex items-center justify-center gap-2"
          id="share-location-btn"
          onClick={() => {
            if ("geolocation" in navigator) {
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  const { latitude, longitude } = pos.coords;
                  const url = `https://www.google.com/maps?q=${latitude},${longitude}`;
                  if (navigator.share) {
                    navigator.share({ title: "My Location (Emergency)", url });
                  } else {
                    window.open(url, "_blank");
                  }
                },
                () => alert("Unable to get location. Please enable GPS.")
              );
            }
          }}
        >
          <MapPin className="w-4 h-4" />
          Share Emergency Location
        </button>
      </motion.div>

      {/* Important Reminder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center py-4"
      >
        <p className="text-xs text-surface-50/30 flex items-center justify-center gap-1">
          <Users className="w-3 h-3" />
          Remember: Helping accident victims is protected by law. Don&apos;t be a bystander.
        </p>
      </motion.div>
    </div>
  );
}
