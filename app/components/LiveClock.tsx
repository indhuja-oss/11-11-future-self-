"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export default function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(formatTime(new Date()));
    const interval = setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <div className="rounded-full border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 backdrop-blur-xl sm:px-6 sm:py-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/40 sm:text-xs">
          Local time
        </p>
        <p
          className="mt-1 font-mono text-2xl font-light tabular-nums tracking-wider text-white/90 sm:text-3xl"
          suppressHydrationWarning
        >
          {time ?? "00:00:00"}
        </p>
      </div>
    </motion.div>
  );
}
