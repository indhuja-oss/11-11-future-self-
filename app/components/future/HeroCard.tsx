"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface HeroCardProps {
  archetype: {
    title: string;
    subtitle: string;
  };
  confidence: number;
  analysis: string;
}

export default function HeroCard({
  archetype,
  confidence,
  analysis,
}: HeroCardProps) {
  return (
    <FutureCard>
      <div className="flex flex-col items-center text-center">

        {/* AI Badge */}

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: .6 }}
          className="mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/10"
        >
          <span className="text-5xl">👤</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .2 }}
          className="text-sm uppercase tracking-[0.6em] text-violet-300"
        >
          AI FUTURE ANALYSIS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .4 }}
          className="mx-auto mt-4 max-w-3xl font-bold leading-[0.88] tracking-[-0.04em] text-[clamp(3rem,5vw,5.5rem)]"
        >
          {archetype.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .6 }}
          className="mt-6 max-w-3xl text-2xl text-violet-200"
        >
          {archetype.subtitle}
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 220 }}
          transition={{ delay: .8 }}
          className="my-10 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-6 py-3"
        >
          <span className="text-emerald-300">
            Prediction Confidence • {confidence}%
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-10 max-w-3xl text-xl leading-9 text-white/70"
        >
          {analysis}
        </motion.p>

      </div>
    </FutureCard>
  );
}