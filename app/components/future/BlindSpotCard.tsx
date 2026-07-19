"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface BlindSpotCardProps {
  primaryTrait: string;
  blindSpot: string;
  confidence?: number;
}

export default function BlindSpotCard({
  primaryTrait,
  blindSpot,
  confidence = 94,
}: BlindSpotCardProps) {
  return (
    <FutureCard>
      <div className="mx-auto max-w-5xl text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm uppercase tracking-[0.5em] text-amber-300"
        >
          AI GROWTH EDGE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-[clamp(2.5rem,6vw,6rem)] font-extralight"
        >
          Your Blind Spot
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/60"
        >
          Every strength carries a hidden trade-off. Recognizing it is what
          separates potential from extraordinary growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10 rounded-[36px] border border-amber-400/20 bg-gradient-to-br from-amber-500/10 via-black/30 to-orange-500/10 p-10 backdrop-blur-xl"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="h-3 w-3 rounded-full bg-amber-400 animate-pulse" />

            <span className="text-sm uppercase tracking-[0.4em] text-amber-300">
              Psychological Analysis
            </span>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">

            <div className="rounded-3xl border border-violet-400/20 bg-white/5 p-8 text-left">
              <p className="text-xs uppercase tracking-[0.35em] text-violet-300">
                Your Strongest Trait
              </p>

              <h3 className="mt-5 text-4xl font-light capitalize">
                {primaryTrait}
              </h3>
            </div>

            <div className="rounded-3xl border border-amber-400/20 bg-white/5 p-8 text-left">
              <p className="text-xs uppercase tracking-[0.35em] text-amber-300">
                Potential Blind Spot
              </p>

              <p className="mt-5 text-xl leading-9 text-white/75">
                {blindSpot}
              </p>
            </div>

          </div>

          <div className="mt-10 rounded-3xl border border-cyan-400/20 bg-cyan-500/5 p-8 text-left">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">
              AI Recommendation
            </p>

            <p className="mt-5 text-xl leading-9 text-white/75">
              Continue leaning into your strengths, but intentionally challenge
              yourself in situations that expose this blind spot. That is where
              your biggest personal and professional growth will happen.
            </p>
          </div>

          <div className="mt-10">
            <div className="flex justify-between text-sm text-white/50">
              <span>AI Confidence</span>
              <span>{confidence}%</span>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${confidence}%` }}
                transition={{ duration: 1.4 }}
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </FutureCard>
  );
}