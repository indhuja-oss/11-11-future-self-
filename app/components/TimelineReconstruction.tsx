"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AuroraBackground from "./AuroraBackground";
import Starfield from "./Starfield";

interface Props {
  onComplete: () => void;
}

const stages = [
    "Connecting to Future Archive...",
    "Decrypting personality patterns...",
    "Reconstructing forgotten decisions...",
    "Comparing 14,672 possible futures...",
    "Selecting your most probable timeline...",
    "Future Archive unlocked.",
  ];

export default function TimelineReconstruction({
  onComplete,
}: Props) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step < stages.length - 1) {
      const timer = setTimeout(() => {
        setStep((s) => s + 1);
      }, 900);

      return () => clearTimeout(timer);
    }

    const finish = setTimeout(() => {
      onComplete();
    }, 1800);

    return () => clearTimeout(finish);
  }, [step, onComplete]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#040406] text-white">
      <AuroraBackground />
      <Starfield />

      <div className="relative z-20 flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-4xl">

        <div className="text-center">

<p className="text-xs uppercase tracking-[0.8em] text-cyan-300">
  FUTURE ARCHIVE
</p>

<motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="mt-6 text-6xl font-extralight leading-tight"
>
  Reconstructing
  <br />

  <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
    Your Timeline
  </span>
</motion.h1>

<p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/60">
  Every answer you've given has changed
  the version of your future we're about to reveal.
</p>

</div>

{/* Progress Ring */}

<div className="relative mt-20 flex justify-center">

  <motion.div
    animate={{ rotate: 360 }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    }}
    className="absolute h-60 w-60 rounded-full border border-violet-400/20"
  />

  <motion.div
    animate={{ rotate: -360 }}
    transition={{
      duration: 14,
      repeat: Infinity,
      ease: "linear",
    }}
    className="absolute h-44 w-44 rounded-full border border-cyan-400/20"
  />

  <motion.div
    animate={{
      scale: [1, 1.08, 1],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
    }}
    className="flex h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl"
  >

    <div className="text-center">

      <p className="text-5xl font-extralight">
        {Math.round(((step + 1) / stages.length) * 100)}
      </p>

      <p className="mt-2 text-xs uppercase tracking-[0.4em] text-white/50">
        COMPLETE
      </p>

    </div>

  </motion.div>

</div>

<div className="mx-auto mt-24 max-w-3xl space-y-6">

            {stages.map((stage, index) => (

              <motion.div
                key={stage}
                animate={{
                  opacity: index <= step ? 1 : 0.2,
                  x: index === step ? 10 : 0,
                }}
                transition={{
                  duration: .35,
                }}
                className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >

                <div
                  className={`h-3 w-3 rounded-full ${
                    index < step
                      ? "bg-emerald-400"
                      : index === step
                      ? "bg-violet-400 animate-pulse"
                      : "bg-white/20"
                  }`}
                />

                <div className="flex-1">

                  <p className="text-xl font-light">
                    {stage}
                  </p>

                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">

                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width:
                          index <= step
                            ? "100%"
                            : "0%",
                      }}
                      transition={{
                        duration: .8,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                    />

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

          <motion.p
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="mt-20 text-center text-xs uppercase tracking-[0.45em] text-white/40"
          >
            ACCESSING THE MOST PROBABLE FUTURE
          </motion.p>

        </div>
      </div>
    </main>
  );
}