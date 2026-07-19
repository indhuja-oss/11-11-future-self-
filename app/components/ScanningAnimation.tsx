"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import AuroraBackground from "./AuroraBackground";
import Starfield from "./Starfield";
import SlideLayout from "./SlideLayout";

interface Props {
  linkedin: string;
  about: string;
  onComplete: (roast: string) => void;
}

const scanSteps = [
  "Accessing professional timeline...",
  "Reading career milestones...",
  "Analyzing leadership signals...",
  "Detecting hidden strengths...",
  "Comparing with future timeline...",
  "Connecting to your future self...",
];

export default function ScanningAnimation({
  linkedin,
  about,
  onComplete,
}: Props) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step < scanSteps.length - 1) {
      const timer = setTimeout(() => {
        setStep((s) => s + 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [step]);

  useEffect(() => {
    if (step !== scanSteps.length - 1) return;

    async function roastProfile() {
      try {
        const res = await fetch("/api/roast", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            linkedin,
            about,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          alert(JSON.stringify(data, null, 2));
          return;
        }

        onComplete(data.roast);
      } catch (err) {
        console.error(err);
      }
    }

    roastProfile();
  }, [step, linkedin, about, onComplete]);

  return (
    <SlideLayout className="bg-[#040406]">
      <AuroraBackground />
      <Starfield />

      <div className="relative z-20 w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mx-auto w-full max-w-[900px]"
        >
          <p className="text-center text-xs uppercase tracking-[0.8em] text-cyan-300">
            FUTURE ARCHIVE v11.11
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-6 text-center font-extralight leading-tight text-[clamp(2rem,4vw,3.6rem)]"
          >
            Reconstructing
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              Your Future Timeline
            </span>
          </motion.h1>

          {/* Progress Ring */}

          <div className="relative mt-12 flex justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-48 w-48 rounded-full border border-violet-400/20"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[152px] w-[152px] rounded-full border border-cyan-400/20"
            />

            <motion.div
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
              className="flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <div>
                <p className="text-center text-4xl font-extralight">
                  {Math.round(((step + 1) / scanSteps.length) * 100)}
                </p>

                <p className="mt-2 text-center text-xs uppercase tracking-[0.35em] text-white/50">
                  COMPLETE
                </p>
              </div>
            </motion.div>
          </div>

          {/* Progress Bar */}

          <div className="mt-12 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{
                width: `${((step + 1) / scanSteps.length) * 100}%`,
              }}
              transition={{
                duration: 0.8,
              }}
              className="relative h-3 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
            >
              <motion.div
                animate={{
                  x: ["-100%", "300%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-y-0 w-20 bg-white/30 blur-lg"
              />
            </motion.div>
          </div>

          {/* Continue in Part 2 */}
                    {/* AI Steps */}

                    <div className="mt-10 space-y-4">
            {scanSteps.map((message, index) => (
              <motion.div
                key={message}
                animate={{
                  opacity: index <= step ? 1 : 0.25,
                  x: index === step ? 10 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 backdrop-blur-lg"
              >
                <div
                  className={`h-4 w-4 rounded-full ${
                    index < step
                      ? "bg-emerald-400"
                      : index === step
                      ? "bg-violet-400 animate-pulse"
                      : "bg-white/20"
                  }`}
                />

                <span className="text-base font-light">
                  {message}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.p
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ duration: 0.5 }}
            className="mt-8 text-center text-xs uppercase tracking-[0.6em] text-cyan-300"
          >
            AI FUTURE ENGINE • ARCHIVE ACTIVE
          </motion.p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}