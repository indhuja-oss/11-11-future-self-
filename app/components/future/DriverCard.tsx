"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface DriverCardProps {
  primaryTrait: string;
  secondaryTrait: string;
  primaryScore: number;
  secondaryScore: number;
}

export default function DriverCard({
  primaryTrait,
  secondaryTrait,
  primaryScore,
  secondaryScore,
}: DriverCardProps) {
  return (
    <FutureCard>
      <div className="text-center">

        <p className="text-sm uppercase tracking-[0.5em] text-cyan-300">
          AI PERSONALITY DRIVERS
        </p>

        <h2 className="mt-6 text-[clamp(2.5rem,6vw,6rem)] font-extralight">
          What Drives You
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
          These are the strongest patterns the AI detected across all
          your answers.
        </p>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {/* Primary */}

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-violet-400/20 bg-white/5 p-10 backdrop-blur-xl"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-violet-300">
              PRIMARY DRIVER
            </p>

            <h3 className="mt-6 text-4xl font-light capitalize">
              {primaryTrait}
            </h3>

            <div className="mt-10 h-3 overflow-hidden rounded-full bg-white/10">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${primaryScore * 10}%` }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
              />

            </div>

            <p className="mt-4 text-white/50">
              {primaryScore}/10
            </p>

          </motion.div>

          {/* Secondary */}

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-cyan-400/20 bg-white/5 p-10 backdrop-blur-xl"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-300">
              SECONDARY DRIVER
            </p>

            <h3 className="mt-6 text-4xl font-light capitalize">
              {secondaryTrait}
            </h3>

            <div className="mt-10 h-3 overflow-hidden rounded-full bg-white/10">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${secondaryScore * 10}%` }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
              />

            </div>

            <p className="mt-4 text-white/50">
              {secondaryScore}/10
            </p>

          </motion.div>

        </div>

      </div>
    </FutureCard>
  );
}