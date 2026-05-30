"use client";

import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  const [showBanner, setShowBanner] = useState(!isOnline);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowBanner(true);
      setTimeout(() => setShowBanner(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowBanner(true);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium ${
            isOnline
              ? "bg-accent-500/90 text-white"
              : "bg-danger-500/90 text-white"
          } backdrop-blur-md`}
          id="offline-indicator"
        >
          {isOnline ? (
            <>
              <Wifi className="w-4 h-4" />
              <span>Back online — syncing data...</span>
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4" />
              <span>You&apos;re offline — DriveLegal still works!</span>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
