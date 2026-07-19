"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface AnalysisCardProps {
  analysis: string;
  hiddenStrength: string;
  confidence: number;
}

export default function AnalysisCard({
  analysis,
  hiddenStrength,
  confidence,
}: AnalysisCardProps) {
  return (
    <FutureCard>
      <div className="mx-auto max-w-5xl">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm uppercase tracking-[0.5em] text-violet-300"
        >
          AI REASONING
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          className="mt-12 text-center text-[clamp(2.5rem,6vw,6rem)] font-extralight"
        >
          Why We Predicted This Future
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .4 }}
          className="mt-10 rounded-[36px] border border-violet-500/20 bg-black/40 p-10 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3">

            <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

            <span className="text-sm uppercase tracking-[0.3em] text-emerald-300">
              Analysis Complete
            </span>

          </div>

          <p className="mt-8 text-2xl leading-10 text-white/75">
            {analysis}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">

          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-cyan-500/20 bg-white/5 p-8"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-300">
              Hidden Strength
            </p>

            <h3 className="mt-6 text-3xl font-light">
              {hiddenStrength}
            </h3>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-violet-500/20 bg-white/5 p-8"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-violet-300">
              AI Confidence
            </p>

            <h3 className="mt-6 text-5xl font-light">
              {confidence}%
            </h3>

            <div className="mt-8 h-3 rounded-full bg-white/10">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${confidence}%` }}
                transition={{ duration: 1.5 }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
              />

            </div>

          </motion.div>

        </div>

      </div>
    </FutureCard>
  );
}