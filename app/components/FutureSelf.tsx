"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import AuroraBackground from "./AuroraBackground";
import Starfield from "./Starfield";

interface FutureSelfProps {
  onContinue: () => void;
}

export default function FutureSelf({
  onContinue,
}: FutureSelfProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 600),
      setTimeout(() => setStep(2), 1500),
      setTimeout(() => setStep(3), 3200),
      setTimeout(() => setStep(4), 4700),
      setTimeout(() => setStep(5), 6200),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      <AuroraBackground />
      <Starfield />

      {/* Portal */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 90,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute h-[700px] w-[700px] rounded-full border border-violet-500/10"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 140,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute h-[520px] w-[520px] rounded-full border border-white/5"
        />

        <div className="absolute h-[320px] w-[320px] rounded-full bg-violet-500/10 blur-[120px]" />

      </div>

      <div className="relative z-20 flex min-h-screen items-center justify-center px-6">

        <div className="max-w-2xl text-center">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            transition={{ duration: 1 }}
            className="mb-6 text-xs tracking-[0.45em] uppercase text-white/40"
          >
            11:11 PM
          </motion.p>

          <AnimatePresence>

            {step >= 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-12 flex items-center justify-center gap-3 text-sm uppercase tracking-[0.25em] text-emerald-300"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                  }}
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />

                CONNECTION ESTABLISHED
              </motion.div>
            )}

          </AnimatePresence>

          {step >= 2 && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >

              <h1 className="text-6xl font-bold leading-none md:text-7xl">

                <TypeAnimation
                  sequence={[
                    "I've been waiting for you.",
                  ]}
                  speed={40}
                  cursor={false}
                />

              </h1>

            </motion.div>

          )}

          {step >= 3 && (

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .8 }}
              className="mt-8 text-3xl text-white/90"
            >
              I remember being exactly where you are.
            </motion.h2>

          )}

          {step >= 4 && (

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 text-xl text-white/70"
            >
              This conversation shouldn't exist...
            </motion.p>

          )}

          {step >= 5 && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >

              <p className="mx-auto mt-12 max-w-lg text-lg leading-8 text-white/60">
              Everything you're about to answer
changes whether I exist.
Don't answer who you are.
Answer who you're becoming.
              </p>
        
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: .98,
                }}
                onClick={onContinue}
                className="
                  group
                  mt-14
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  px-10
                  py-4
                  text-lg
                  font-medium
                  text-white
                  transition-all
                  duration-500
                  hover:border-violet-400/40
                  hover:bg-violet-500/10
                  hover:shadow-[0_0_60px_rgba(139,92,246,0.35)]
                "
              >
                Open The Archive →
                <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1 inline-block">
                  →
                </span>
              </motion.button>

            </motion.div>

          )}

        </div>

      </div>

    </main>
  );
}