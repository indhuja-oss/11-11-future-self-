"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import FutureCard from "./FutureCard";

interface LetterCardProps {
  primaryTrait: string;
}

const openings: Record<string, string> = {
  leadership:
    "You've spent so much time wondering whether you're ready to lead. The truth is... you were ready long before you believed it.",

  confidence:
    "I remember every moment you doubted yourself. Looking back now, those doubts seem so much smaller than they felt.",

  curiosity:
    "Never apologize for asking questions. Those questions changed our entire future.",

  purpose:
    "You always searched for meaning instead of comfort. Thank you for refusing to settle.",

  risk:
    "The biggest moments of our life came from the decisions that scared us the most.",
};

export default function LetterCard({
  primaryTrait,
}: LetterCardProps) {
  const intro =
    openings[primaryTrait] ??
    "Everything changed the day you decided to believe in yourself.";

  const letter = `${intro}

Right now you're trying to predict the future.

What you don't realize is that your future is already being created by the tiny choices you're making today.

Keep showing up.

Keep learning.

Keep believing even when nobody notices.

The nights you thought nothing was changing were the nights that quietly transformed you.

Every rejection taught you something.

Every setback built resilience.

Every uncomfortable conversation made you stronger.

One day you'll look back and realize that tonight...

this exact moment...

was where everything quietly began.

I'm proud of you.

— Your Future Self`;

  return (
    <FutureCard>
      <div className="mx-auto max-w-4xl">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs uppercase tracking-[0.45em] text-cyan-300"
        >
          LETTER FROM YOUR FUTURE SELF
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center text-5xl font-light"
        >
          Dear You,
        </motion.h1>

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
          }}
          className="
            relative
            mt-14
            overflow-hidden
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.04]
            p-10
            backdrop-blur-2xl
          "
        >
          {/* Background Glow */}

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />

          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

          <div className="relative z-10">

            <TypeAnimation
              sequence={[letter]}
              speed={55}
              cursor={true}
              className="whitespace-pre-line text-xl leading-10 text-white/85"
            />

            <div className="mt-14 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />

          </div>

        </motion.div>

      </div>
    </FutureCard>
  );
}