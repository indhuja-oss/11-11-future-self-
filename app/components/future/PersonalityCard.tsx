"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface PersonalityCardProps {
  strengths: string[];
  blindSpot: string;
}

export default function PersonalityCard({
  strengths,
  blindSpot,
}: PersonalityCardProps) {
  return (
    <FutureCard>
      <div className="mx-auto max-w-5xl">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs uppercase tracking-[0.45em] text-cyan-300"
        >
          PERSONALITY ANALYSIS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-center text-5xl font-light"
        >
          Your Core Strengths
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-white/65"
        >
          Every successful person has a unique combination of strengths.
          These are the qualities that consistently shape your decisions,
          relationships and future.
        </motion.p>

        <div className="mt-14 grid gap-8 md:grid-cols-2">

          {/* Strengths */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-8"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">
              Strength Matrix
            </p>

            <div className="mt-8 space-y-4">

              {strengths.map((strength, index) => (
                <motion.div
                  key={strength}
                  initial={{
                    opacity: 0,
                    x: -25,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: 0.6 + index * 0.1,
                  }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                    ✓
                  </div>

                  <span className="text-lg text-white/85">
                    {strength}
                  </span>
                </motion.div>
              ))}

            </div>
          </motion.div>

          {/* Blind Spot */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-8"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
              Blind Spot
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-lg leading-8 text-white/80">
                {blindSpot}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                AI Recommendation
              </p>

              <p className="mt-4 text-lg leading-8 text-white/75">
                Your strengths are already moving you forward.
                Becoming aware of this blind spot now will
                accelerate your growth far more than learning
                another new skill.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </FutureCard>
  );
}