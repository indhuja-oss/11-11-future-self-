"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface IdentityCardProps {
  archetype: {
    title: string;
    subtitle: string;
    emoji: string;
    color: string;
  };

  confidence: number;

  analysis: string;

  primaryTrait: string;
  secondaryTrait: string;

  primaryScore: number;
  secondaryScore: number;

  hiddenStrength: string;
}

export default function IdentityCard({
  archetype,
  confidence,
  analysis,
  primaryTrait,
  secondaryTrait,
  primaryScore,
  secondaryScore,
  hiddenStrength,
}: IdentityCardProps) {
  return (
    <FutureCard>
      <div className="mx-auto max-w-[920px]">

        <motion.div
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .6 }}
          className="flex justify-center"
        >
          <div
            className={`
              flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${archetype.color} text-4xl shadow-2xl
              rounded-full
              bg-gradient-to-br
              ${archetype.color}
              text-5xl
              shadow-2xl
            `}
          >
            {archetype.emoji}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .15 }}
          className="mt-8 text-center text-xs uppercase tracking-[0.45em] text-cyan-300"
        >
          AI PROFILE GENERATED
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .25 }}
          className="mt-5 text-center font-light tracking-tight text-[clamp(2.2rem,4.8vw,4.8rem)]"
        >
          {archetype.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .4 }}
          className="mx-auto mt-4 max-w-2xl text-center text-lg leading-8 text-white/70"
        >
          {archetype.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .55 }}
          className="mt-10 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
            AI ANALYSIS
          </p>

          <p className="mt-4 text-base leading-7 text-white/80">
            {analysis}
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">
              Primary Trait
            </p>

            <h3 className="mt-4 text-2xl capitalize">
              {primaryTrait}
            </h3>

            <div className="mt-4 h-3rounded-full bg-white/10 overflow-hidden">

              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${primaryScore * 10}%`,
                }}
                transition={{
                  duration: 1,
                  delay: .8,
                }}
                className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
              />

            </div>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
              Secondary Trait
            </p>

            <h3 className="mt-4 text-2xl capitalize">
              {secondaryTrait}
            </h3>

            <div className="mt-4 h-3rounded-full bg-white/10 overflow-hidden">

              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${secondaryScore * 10}%`,
                }}
                transition={{
                  duration: 1,
                  delay: 1,
                }}
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
              />

            </div>

          </div>

        </div>

        <div className="mt-8 rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6">

          <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">
            Hidden Strength
          </p>

          <p className="mt-4 text-base leading-7 text-white/80">
            {hiddenStrength}
          </p>

        </div>

        <div className="mt-10 text-center">

          <p className="text-sm uppercase tracking-[0.35em] text-white/40">
            AI Confidence
          </p>

          <motion.h2
            initial={{ scale: .8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 1.2,
            }}
            className="mt-3 text-[clamp(2.8rem,5vw,5rem)] font-thin text-cyan-300"
          >
            {confidence}%
          </motion.h2>

        </div>

      </div>
    </FutureCard>
  );
}