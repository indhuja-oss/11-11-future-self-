"use client";

import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          x: [0, 120, -80, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.2, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-60 left-1/2 h-[min(70vw,650px)] w-[min(70vw,650px)] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[180px]"
      />

      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, 50, -20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-180px] top-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]"
      />

      <motion.div
        animate={{
          x: [0, -50, 70, 0],
          y: [0, -40, 20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-180px] bottom-0 h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[160px]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/70" />
    </div>
  );
}