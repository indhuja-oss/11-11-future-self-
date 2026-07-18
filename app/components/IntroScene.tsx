"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { TypeAnimation } from "react-type-animation";

const sceneTransition = {
  initial: { opacity: 0, scale: 0.96 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 1.03,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

interface IntroSceneProps {
  onContinue: () => void;
}

export function IntroScene({ onContinue }: IntroSceneProps) {
  const [showButton, setShowButton] = useState(false);

  return (
    <motion.div
      key="intro"
      {...sceneTransition}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-6 sm:px-10"
    >
      <div className="w-full max-w-3xl text-center">
        <TypeAnimation
          sequence={[
            "Hi.",
            1800,
            "I'm you.",
            1800,
            "Three years from now.",
            2000,
            "You opened this because you wanted to know if an MBA was worth it.",
            2200,
            "I came back to tell you that wasn't the real question.",
            1200,
            () => setShowButton(true),
          ]}
          wrapper="p"
          speed={45}
          repeat={0}
          className="min-h-[1.4em] text-2xl font-light leading-relaxed tracking-[-0.02em] text-white/90 sm:text-3xl md:text-4xl md:leading-relaxed"
          cursor={false}
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={
            showButton
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 sm:mt-16"
        >
          {showButton && (
            <motion.button
              type="button"
              onClick={onContinue}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-full px-10 py-4 sm:px-14 sm:py-5"
            >
              <span
                className="absolute inset-0 rounded-full bg-white/90"
                aria-hidden
              />
              <span
                className="absolute -inset-1 rounded-full bg-white/30 blur-xl transition-all duration-500 group-hover:bg-white/50 group-hover:blur-2xl"
                aria-hidden
              />
              <span
                className="absolute inset-0 animate-pulse rounded-full shadow-[0_0_40px_rgba(255,255,255,0.25)] group-hover:shadow-[0_0_60px_rgba(255,255,255,0.45)]"
                aria-hidden
              />
              <span className="relative font-medium tracking-[0.18em] text-[#09090B] uppercase text-sm sm:text-base">
                Let&apos;s talk
              </span>
            </motion.button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
