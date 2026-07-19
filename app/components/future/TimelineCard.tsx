"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface TimelineCardProps {
  steps: string[];
}

export default function TimelineCard({
  steps,
}: TimelineCardProps) {
  const timelineLabels = [
    "Today",
    "6 Months",
    "1 – 2 Years",
    "5 Years",
  ];

  return (
    <FutureCard>
      <div className="mx-auto max-w-5xl">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm uppercase tracking-[0.5em] text-cyan-300"
        >
          FUTURE TIMELINE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-center text-[clamp(2.5rem,6vw,6rem)] font-extralight"
        >
          Your Journey Ahead
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-8 max-w-3xl text-center text-lg leading-8 text-white/60"
        >
          Based on your responses, this is the path the AI predicts you're
          most likely to follow if you continue making intentional choices.
        </motion.p>

        <div className="relative mx-auto mt-20 max-w-3xl">

          {/* Vertical Timeline */}
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-cyan-500 via-violet-500 to-transparent" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="relative mb-16 flex items-start gap-8"
            >
              {/* Timeline Dot */}
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-xl">

                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                  className="h-4 w-4 rounded-full bg-cyan-400"
                />

              </div>

              {/* Card */}
              <motion.div
                whileHover={{
                  y: -5,
                  scale: 1.02,
                }}
                className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">
                  {timelineLabels[index]}
                </p>

                <p className="mt-4 text-xl leading-9 text-white/75">
                  {step}
                </p>
              </motion.div>

            </motion.div>
          ))}

        </div>

      </div>
    </FutureCard>
  );
}