"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SlideLayout from "./SlideLayout";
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
    <SlideLayout className="bg-[#040406]">
  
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
          className="h-[520px] w-[520px] rounded-full bg-violet-500/20 blur-[170px]"
        />
      </div>

      <div className="relative z-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto w-full max-w-[900px] rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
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
              className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-2xl"
            >
              👤
            </motion.div>
          </div>

          <p className="mt-5 text-center text-xs uppercase tracking-[0.7em] text-cyan-300">
            FUTURE ARCHIVE
          </p>

          <h2 className="mt-4 text-center font-extralight text-[clamp(2rem,4vw,3.5rem)]">
            Future You
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-white/60">
            I've watched every decision you're about to make.
            <br />
            This is the version of you that survived them.
          </p>

          {/* Roast */}

          <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-6">
            <p className="relative whitespace-pre-wrap text-xl font-light leading-9 text-white/90">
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

          {/* Continue in Part 2 */}
                    {/* Continue Button */}

                    {finished && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-8 flex justify-center"
            >
              <button
                onClick={onContinue}
                className="group relative overflow-hidden rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-8 py-4 text-base shadow-[0_0_40px_rgba(168,85,247,.35)] transition-all duration-300 hover:scale-105"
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
    </SlideLayout>
  );
}