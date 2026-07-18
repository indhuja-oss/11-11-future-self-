"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AuroraBackground from "./AuroraBackground";
import Starfield from "./Starfield";

interface Props {
  roast: string;
  onContinue: () => void;
}

export default function RoastResult({
  roast,
  onContinue,
}: Props) {
  const [displayed, setDisplayed] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      if (index < roast.length) {
        setDisplayed(roast.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setFinished(true);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [roast]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#040406] text-white">
      <AuroraBackground />
      <Starfield />

      {/* Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="h-[700px] w-[700px] rounded-full bg-violet-500/20 blur-[170px]"
        />
      </div>

      <div className="relative z-20 flex min-h-screen items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >
          {/* Avatar */}
          <div className="flex justify-center">
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                boxShadow: [
                  "0 0 20px rgba(168,85,247,.35)",
                  "0 0 45px rgba(168,85,247,.75)",
                  "0 0 20px rgba(168,85,247,.35)",
                ],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.5,
              }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-3xl"
            >
              ✦
            </motion.div>
          </div>

          {/* Heading */}
          <p className="mt-6 text-center text-xs uppercase tracking-[0.7em] text-cyan-300">
            FUTURE ARCHIVE
          </p>

          <h2 className="mt-5 text-center text-6xl font-extralight">
            Future You
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-8 text-white/60">
            I've watched every decision you're about to make.
            <br />
            This is the version of you that survived them.
          </p>

          {/* Roast */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-black/20 p-8">
            <p className="relative whitespace-pre-wrap text-2xl font-light leading-10 text-white/90">
              {displayed}

              {!finished && (
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.8,
                  }}
                >
                  |
                </motion.span>
              )}
            </p>
          </div>

          {/* Continue Button */}
          {finished && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-10 flex justify-center"
            >
              <button
                onClick={onContinue}
                className="group relative overflow-hidden rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-10 py-5 text-lg shadow-[0_0_40px_rgba(168,85,247,.35)] transition-all duration-300 hover:scale-105"
              >
                <motion.div
                  animate={{
                    x: ["-120%", "220%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 w-24 bg-white/20 blur-xl"
                />

                <span className="relative z-10">
                  Continue Into Your Timeline →
                </span>
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </main>
  );
}