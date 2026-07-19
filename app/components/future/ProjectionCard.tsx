"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface ProjectionCardProps {
  steps: string[];
  timeline: string;
  prediction: string;
}

export default function ProjectionCard({
  steps,
  timeline,
  prediction,
}: ProjectionCardProps) {
  const labels = [
    "Today",
    "6 Months",
    "1–2 Years",
    "5 Years",
  ];

  return (
    <FutureCard>
      <div className="mx-auto max-w-5xl">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs uppercase tracking-[0.45em] text-cyan-300"
        >
          FUTURE PROJECTION
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-center text-5xl font-light"
        >
          Your Road Ahead
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-white/65"
        >
          Based on your personality pattern, this is the
          direction your future is most likely to take.
        </motion.p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          {/* Timeline */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
              Timeline
            </p>

            <div className="mt-8 space-y-8">

              {steps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.6 + index * 0.12,
                  }}
                  className="flex gap-5"
                >
                  <div className="mt-1 h-3 w-3 rounded-full bg-cyan-400" />

                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                      {labels[index]}
                    </p>

                    <p className="mt-2 leading-7 text-white/80">
                      {item}
                    </p>
                  </div>
                </motion.div>
              ))}

            </div>
          </motion.div>

          {/* Prediction */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="rounded-3xl border border-violet-500/20 bg-violet-500/10 p-6"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">
              AI Forecast
            </p>

            <h2 className="mt-6 text-3xl font-light">
              {timeline}
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/80">
              {prediction}
            </p>

            <div className="mt-10 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6">

              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                Probability
              </p>

              <motion.h3
                initial={{
                  scale: 0.8,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  delay: 1,
                }}
                className="mt-3 text-[clamp(2.5rem,6vw,6rem)] font-thin text-cyan-300"
              >
                94%
              </motion.h3>

              <p className="mt-4 text-white/60">
                This projection is generated from your
                strongest behavioural patterns.
              </p>

            </div>

          </motion.div>

        </div>

      </div>
    </FutureCard>
  );
}