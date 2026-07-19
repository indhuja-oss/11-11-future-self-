"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface PredictionCardProps {
  prediction: string;
  timeline: string;
}

export default function PredictionCard({
  prediction,
  timeline,
}: PredictionCardProps) {
  return (
    <FutureCard>
      <div className="mx-auto max-w-5xl text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm uppercase tracking-[0.5em] text-violet-300"
        >
          FUTURE PROJECTION
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-[clamp(2.5rem,6vw,6rem)] font-extralight"
        >
          Your Next Chapter
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 rounded-[36px] border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-black/30 to-cyan-500/10 p-12 backdrop-blur-2xl"
        >
          <div className="mb-8 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/10 text-4xl">
              👤
            </div>
          </div>

          <h3 className="text-4xl font-light">
            {timeline}
          </h3>

          <p className="mt-10 text-2xl leading-10 text-white/75">
            {prediction}
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 240 }}
            transition={{ delay: 0.8 }}
            className="mx-auto mt-12 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent"
          />

          <p className="mt-8 text-sm uppercase tracking-[0.4em] text-violet-300">
            AI Projection • Based on Behavioural Patterns
          </p>
        </motion.div>

      </div>
    </FutureCard>
  );
}