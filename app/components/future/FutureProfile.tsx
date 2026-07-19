"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import IdentityCard from "./IdentityCard";
import PersonalityCard from "./PersonalityCard";
import ProjectionCard from "./ProjectionCard";
import LetterCard from "./LetterCard";
import FinalCard from "./FinalCard";
import AuroraBackground from "../AuroraBackground";
import Starfield from "../Starfield";

type Trait =
  | "leadership"
  | "confidence"
  | "curiosity"
  | "purpose"
  | "risk";

export type Profile = Record<Trait, number>;

interface Props {
  profile: Profile;
  onRestart: () => void;
}

type Archetype = {
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
};

const ARCHETYPES: Record<Trait, Archetype> = {
  leadership: {
    title: "Visionary Leader",
    subtitle:
      "You naturally bring direction, clarity and confidence to the people around you.",
    emoji: "👑",
    color: "from-yellow-400 via-orange-500 to-red-500",
  },

  confidence: {
    title: "Fearless Builder",
    subtitle:
      "You become stronger every time life asks you to believe in yourself.",
    emoji: "⚡",
    color: "from-cyan-400 via-sky-500 to-blue-600",
  },

  curiosity: {
    title: "Infinite Explorer",
    subtitle:
      "Questions fuel your growth more than answers ever could.",
    emoji: "🚀",
    color: "from-violet-500 via-fuchsia-500 to-pink-500",
  },

  purpose: {
    title: "Purpose Seeker",
    subtitle:
      "Meaning matters more to you than temporary success.",
    emoji: "🌌",
    color: "from-emerald-400 via-teal-500 to-cyan-500",
  },

  risk: {
    title: "Bold Challenger",
    subtitle:
      "Your biggest breakthroughs happen outside your comfort zone.",
    emoji: "🔥",
    color: "from-rose-500 via-orange-500 to-yellow-500",
  },
};

const ANALYSIS: Record<Trait, string> = {
  leadership:
    "You instinctively take ownership when others hesitate. People naturally look to you during uncertainty because you create clarity where others see confusion.",

  confidence:
    "Your future depends less on ability and more on trusting yourself sooner. Every major milestone begins with believing you're capable before you feel ready.",

  curiosity:
    "Learning is your unfair advantage. Your willingness to explore ideas keeps you adapting long after others become comfortable.",

  purpose:
    "You rarely chase success for its own sake. You perform at your best when your work aligns with something meaningful.",

  risk:
    "Calculated risks become defining moments in your story. Growth usually begins immediately after discomfort.",
};

const HIDDEN_STRENGTH: Record<Trait, string> = {
  leadership:
    "You inspire confidence without trying to dominate others.",

  confidence:
    "You recover from setbacks much faster than you realize.",

  curiosity:
    "You connect ideas from completely different worlds.",

  purpose:
    "You remain consistent even when motivation disappears.",

  risk:
    "You make difficult decisions while others are still overthinking.",
};

const STRENGTHS: Record<Trait, string[]> = {
  leadership: [
    "Natural decision maker",
    "Strong communicator",
    "High emotional awareness",
    "Keeps teams motivated",
  ],

  confidence: [
    "Resilient under pressure",
    "Positive mindset",
    "Independent thinker",
    "Calm during uncertainty",
  ],

  curiosity: [
    "Fast learner",
    "Creative thinker",
    "Open-minded",
    "Excellent problem solver",
  ],

  purpose: [
    "Highly disciplined",
    "Mission driven",
    "Long-term thinker",
    "Values meaningful work",
  ],

  risk: [
    "Comfortable with uncertainty",
    "Action oriented",
    "Adapts quickly",
    "Turns failure into growth",
  ],
};

const BLIND_SPOT: Record<Trait, string> = {
  leadership:
    "You sometimes carry responsibilities that should be shared.",

  confidence:
    "You occasionally underestimate your own potential before starting.",

  curiosity:
    "You may spend too much time exploring instead of executing.",

  purpose:
    "You can become frustrated when others don't share your values.",

  risk:
    "You occasionally move faster than your support system can follow.",
};

const TIMELINES: Record<Trait, string[]> = {
  leadership: [
    "You begin taking initiative more often.",
    "Others naturally trust your judgement.",
    "Leadership opportunities appear.",
    "You become someone others depend on.",
  ],

  confidence: [
    "Small wins build momentum.",
    "Your self-belief becomes consistent.",
    "You stop waiting for permission.",
    "Confidence becomes your identity.",
  ],

  curiosity: [
    "Learning accelerates rapidly.",
    "New opportunities appear through knowledge.",
    "Unexpected connections change your career.",
    "Innovation becomes your biggest strength.",
  ],

  purpose: [
    "Your priorities become clearer.",
    "You remove unnecessary distractions.",
    "Meaningful work replaces busy work.",
    "Your career aligns with your values.",
  ],

  risk: [
    "You make one bold decision.",
    "The decision opens unexpected doors.",
    "Growth compounds quickly.",
    "Your biggest success comes from courage.",
  ],
};
const PREDICTIONS: Record<Trait, string> = {
  leadership:
    "Your ability to inspire and organize people will become one of your greatest career advantages. The more responsibility you accept, the more opportunities naturally find you.",

  confidence:
    "Within the next few years you'll stop questioning whether you're capable. Instead, you'll begin asking yourself how much bigger you can dream.",

  curiosity:
    "Your willingness to constantly learn will place you ahead of people who rely only on experience. Knowledge compounds into opportunity.",

  purpose:
    "You'll eventually build a career that feels meaningful instead of simply successful. That alignment will make consistency effortless.",

  risk:
    "One courageous decision will completely change your trajectory. Looking back, it will seem obvious—but today it feels uncertain.",
};

const TIMELINE_TITLES: Record<Trait, string> = {
  leadership: "Leadership Evolution",
  confidence: "Confidence Curve",
  curiosity: "Learning Trajectory",
  purpose: "Purpose Alignment",
  risk: "Courage Timeline",
};

export default function FutureProfile({
  profile,
  onRestart,
}: Props) {
  const sortedTraits = useMemo(() => {
    return Object.entries(profile).sort(
      (a, b) => b[1] - a[1]
    ) as [Trait, number][];
  }, [profile]);

  const primaryTrait = sortedTraits[0][0];
  const secondaryTrait = sortedTraits[1][0];

  const primaryScore = sortedTraits[0][1];
  const secondaryScore = sortedTraits[1][1];

  const archetype = ARCHETYPES[primaryTrait];

  const confidence = Math.min(
    99,
    Math.max(
      82,
      Math.round(
        ((primaryScore + secondaryScore) / 20) * 100
      )
    )
  );

  const analysis = ANALYSIS[primaryTrait];

  const hiddenStrength =
    HIDDEN_STRENGTH[primaryTrait];

  const strengths = STRENGTHS[primaryTrait];

  const blindSpot = BLIND_SPOT[primaryTrait];

  const timeline = TIMELINE_TITLES[primaryTrait];

  const prediction = PREDICTIONS[primaryTrait];

  const steps = TIMELINES[primaryTrait];

  const cards = [
    "identity",
    "personality",
    "projection",
    "letter",
    "final",
  ] as const;

  type Card = (typeof cards)[number];

  const [currentCard, setCurrentCard] =
    useState<Card>("identity");

  const currentIndex = cards.indexOf(currentCard);

  const nextCard = () => {
    setCurrentCard((current) => {
      const index = cards.indexOf(current);

      if (index === cards.length - 1) {
        return current;
      }

      return cards[index + 1];
    });
  };

  const previousCard = () => {
    setCurrentCard((current) => {
      const index = cards.indexOf(current);

      if (index === 0) {
        return current;
      }

      return cards[index - 1];
    });
  };

  useEffect(() => {
    if (currentCard === "final") {
      return;
    }

    const timer = setTimeout(() => {
      nextCard();
    }, 10000);

    return () => clearTimeout(timer);
  }, [currentCard]);

  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "ArrowRight") {
        nextCard();
      }

      if (event.key === "ArrowLeft") {
        previousCard();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, []);
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-6 py-16">

      {/* Progress */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute top-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3"
      >
        {cards.map((card, index) => (
          <div
            key={card}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentIndex
                ? "w-12 bg-cyan-400"
                : index < currentIndex
                ? "w-8 bg-cyan-400/50"
                : "w-8 bg-white/15"
            }`}
          />
        ))}
      </motion.div>

      {/* Counter */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute right-8 top-8 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl"
      >
        <span className="text-sm tracking-[0.25em] text-white/60">
          {currentIndex + 1} / {cards.length}
        </span>
      </motion.div>

      {/* Slides */}

      <AnimatePresence mode="wait">

        <motion.div
          key={currentCard}
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.98,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -40,
            scale: 0.98,
          }}
          transition={{
            duration: 0.6,
          }}
          className="w-full"
        >

          {currentCard === "identity" && (
            <IdentityCard
              archetype={archetype}
              confidence={confidence}
              analysis={analysis}
              primaryTrait={primaryTrait}
              secondaryTrait={secondaryTrait}
              primaryScore={primaryScore}
              secondaryScore={secondaryScore}
              hiddenStrength={hiddenStrength}
            />
          )}

          {currentCard === "personality" && (
            <PersonalityCard
              strengths={strengths}
              blindSpot={blindSpot}
            />
          )}

          {currentCard === "projection" && (
            <ProjectionCard
              steps={steps}
              timeline={timeline}
              prediction={prediction}
            />
          )}

          {currentCard === "letter" && (
            <LetterCard
              primaryTrait={primaryTrait}
            />
          )}

          {currentCard === "final" && (
            <FinalCard
              confidence={confidence}
              onRestart={onRestart}
            />
          )}

        </motion.div>

      </AnimatePresence>

      {/* Navigation */}

      <div className="mt-12 flex items-center gap-5">

        <button
          onClick={previousCard}
          disabled={currentIndex === 0}
          className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← Previous
        </button>

        {currentCard !== "final" && (
          <button
            onClick={nextCard}
            className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-8 py-3 font-medium text-white transition hover:scale-105"
          >
            Continue →
          </button>
        )}

      </div>
      </div>
  );
}