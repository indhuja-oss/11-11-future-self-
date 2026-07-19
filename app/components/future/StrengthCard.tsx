"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface StrengthCardProps {
  strengths: string[];
}

export default function StrengthCard({
  strengths,
}: StrengthCardProps) {
  return (
    <FutureCard>
      <div className="mx-auto max-w-5xl text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm uppercase tracking-[0.5em] text-emerald-300"
        >
          YOUR CORE STRENGTHS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-[clamp(2.5rem,6vw,6rem)] font-extralight"
        >
          What Makes You Different
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/60"
        >
          These qualities consistently appeared throughout your answers and
          form the foundation of your future potential.
        </motion.p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {strengths.map((strength, index) => (
            <motion.div
              key={strength}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              className="rounded-3xl border border-emerald-400/20 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-2xl">
                  ✓
                </div>

                <p className="text-left text-xl font-light text-white">
                  {strength}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </FutureCard>
  );
}