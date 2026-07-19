"use client";

import { motion } from "framer-motion";
import FutureCard from "./FutureCard";

interface FinalCardProps {
  confidence: number;
  onRestart: () => void;
}

export default function FinalCard({
  confidence,
  onRestart,
}: FinalCardProps) {
  return (
    <FutureCard>
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">

        {/* Orb */}

        <motion.div
          initial={{
            scale: 0,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
            type: "spring",
          }}
          className="relative mb-12 flex h-40 w-40 items-center justify-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.25, 0.7, 0.25],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute inset-0 rounded-full bg-violet-500 blur-[90px]"
          />

          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-xl">

            <span className="text-[clamp(2.5rem,6vw,6rem)]">
              ✨
            </span>

          </div>

        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .2 }}
          className="text-xs uppercase tracking-[0.5em] text-cyan-300"
        >
          FINAL VERDICT
        </motion.p>

        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .35,
          }}
          className="mt-8 text-[clamp(2.5rem,6vw,6rem)] font-light leading-tight md:text-[clamp(3rem,7vw,7rem)]"
        >
          Your Future
          <br />
          Begins Today
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: .55,
          }}
          className="mt-10 max-w-3xl text-xl leading-9 text-white/70"
        >
          The version of yourself you just met isn't fantasy.

          <br />
          <br />

          It's simply who you'll become if you continue making
          the choices that brought you here tonight.

          <br />
          <br />

          Every decision from this moment forward writes the story
          your future self already remembers.
        </motion.p>

        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: 260,
          }}
          transition={{
            delay: .8,
          }}
          className="my-14 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent"
        />

        <motion.div
          initial={{
            scale: .8,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
          className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-10 py-5"
        >
          <p className="text-lg text-emerald-300">
            AI Confidence • {confidence}%
          </p>
        </motion.div>

        <motion.button
          whileHover={{
            scale: 1.05,
            y: -3,
          }}
          whileTap={{
            scale: .97,
          }}
          onClick={onRestart}
          className="mt-10 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-12 py-5 text-lg font-semibold text-white shadow-2xl shadow-violet-500/30"
        >
          Restart Journey
        </motion.button>

      </div>
    </FutureCard>
  );
}