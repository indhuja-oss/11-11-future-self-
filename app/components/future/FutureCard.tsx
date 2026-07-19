"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FutureCardProps {
  children: ReactNode;
}

export default function FutureCard({
  children,
}: FutureCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
        scale: 0.98,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: -30,
        scale: 0.98,
      }}
      transition={{
        duration: 0.6,
      }}
      className="
        relative
        mx-auto
        w-full
        max-w-6xl
        overflow-hidden
        rounded-[36px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-3xl
        shadow-[0_0_80px_rgba(139,92,246,.08)]
      "
    >
      {/* Background glow */}

      <div className="absolute inset-0">

        <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[120px]" />

        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02]" />

      </div>

      {/* Border shine */}

      <div className="pointer-events-none absolute inset-0 rounded-[36px] border border-white/5" />

      {/* Content */}

      <div className="relative z-10 p-10 md:p-14">
        {children}
      </div>
    </motion.div>
  );
}