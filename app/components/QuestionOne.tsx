"use client";

import { motion } from "framer-motion";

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

const OPTIONS = [
  "I think I'm falling behind.",
  "Everyone else seems ahead.",
  "My job has become predictable.",
  "I don't know what's next.",
] as const;

export type ThoughtAnswer = (typeof OPTIONS)[number];

interface QuestionOneProps {
  onSelect: (answer: ThoughtAnswer) => void;
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.35 + i * 0.12,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function QuestionOne({ onSelect }: QuestionOneProps) {
  return (
    <motion.div
      key="question1"
      {...sceneTransition}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-6 py-16 sm:px-10"
    >
      <div className="w-full max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center text-2xl font-light leading-snug tracking-[-0.02em] text-white sm:mb-14 sm:text-3xl md:text-4xl"
        >
          Which thought has been louder lately?
        </motion.h2>

        <div className="grid gap-4 sm:gap-5">
          {OPTIONS.map((option, index) => (
            <motion.button
              key={option}
              type="button"
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{
                y: -4,
                boxShadow: "0 0 40px rgba(255, 255, 255, 0.12)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              onClick={() => onSelect(option)}
              className="group relative w-full rounded-2xl border border-white/[0.08] bg-white/[0.03] px-8 py-6 text-xl text-left backdrop-blur-2xl transition-shadow duration-500 sm:rounded-3xl sm:px-8 sm:py-6"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.06] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:rounded-3xl" />
              <span
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100 sm:rounded-3xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.15), transparent 60%)",
                }}
                aria-hidden
              />
              <span className="relative text-base font-light leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white/95 sm:text-lg">
                {option}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
