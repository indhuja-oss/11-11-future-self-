"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AuroraBackground from "./AuroraBackground";
import Starfield from "./Starfield";
import { questions } from "./questions";

import { Trait } from "./questions";

type Profile = Record<Trait, number>;

interface Props {
  onFinish: (profile: Profile) => void;
}
type Stage =
  | "intro1"
  | "intro2"
  | "question"
  | "reflection";

export default function QuestionFlow({
  onFinish,
}: Props) {

  const [stage, setStage] =
    useState<Stage>("intro1");

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [reflection, setReflection] =
    useState("");
    const [profile, setProfile] = useState<Profile>({
        curiosity: 0,
        leadership: 0,
        confidence: 0,
        purpose: 0,
        risk: 0,
      });

  const question = questions[currentQuestion];

  useEffect(() => {

    const t1 = setTimeout(() => {
        setStage("intro2");
      }, 2500);
      
      const t2 = setTimeout(() => {
        setStage("question");
      }, 5000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };

  }, []);

  function choose(optionText: string) {

    const selected = question.options.find(
      (o) => o.text === optionText
    );
  
    if (!selected) return;
  
    setReflection(selected.reflection);
  
    setProfile((prev) => {
  
      const updated = { ...prev };
  
      Object.entries(selected.scores).forEach(([trait, value]) => {
        updated[trait as Trait] += value ?? 0;
      });
  
      return updated;
    });
  
    setStage("reflection");
  
    setTimeout(() => {
  
      if (currentQuestion === questions.length - 1) {
  
        const finalProfile = { ...profile };
  
        Object.entries(selected.scores).forEach(([trait, value]) => {
          finalProfile[trait as Trait] += value ?? 0;
        });
  
        onFinish(finalProfile);
        return;
      }
  
      setCurrentQuestion((q) => q + 1);
  
      setStage("question");
  
    }, 4500);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#040406] text-white">

      <AuroraBackground />
      <Starfield />

      {/* Ambient Glow */}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="h-[700px] w-[700px] rounded-full bg-violet-500/20 blur-[170px]"
        />

      </div>

      {/* Content */}

      <div className="relative z-20 mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-10">

{/* Header */}

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  className="mb-20"
>
  <p className="text-xs uppercase tracking-[0.55em] text-white/40">
    11:11 PM
  </p>

  <div className="mt-5 flex items-center gap-3">
    <motion.div
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.4, 1, 0.4],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
      className="h-2.5 w-2.5 rounded-full bg-emerald-400"
    />

    <div className="flex-1 space-y-6">
      <p className="text-xs uppercase tracking-[0.45em] text-emerald-300">
        Future Timeline Synced
      </p>

      <div>
        <div className="flex justify-between text-xs uppercase tracking-[0.35em] text-white/40">
          <span>
            Question {currentQuestion + 1} of {questions.length}
          </span>

          <span>
            {Math.round(
              ((currentQuestion + 1) / questions.length) * 100
            )}
            %
          </span>
        </div>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
            transition={{
              duration: 0.5,
            }}
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
          />
        </div>
      </div>
    </div>
  </div>
</motion.div>

<AnimatePresence mode="wait">

{/* INTRO 1 */}

{stage === "intro1" && (
  <motion.div
    key="intro1"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
  >
    <p className="mb-6 text-xs uppercase tracking-[0.45em] text-cyan-300">
      FUTURE SELF
    </p>

    <h1 className="max-w-4xl whitespace-pre-line text-6xl font-extralight leading-[1.15] tracking-tight">
      {`I've seen your LinkedIn.

Now I want to meet
the person behind it.`}
    </h1>

    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 180 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="mt-12 h-px bg-gradient-to-r from-violet-400 to-transparent"
    />
  </motion.div>
)}

{/* INTRO 2 */}

{stage === "intro2" && (
  <motion.div
    key="intro2"
    initial={{
      opacity: 0,
      y: 40,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    exit={{
      opacity: 0,
      y: -30,
    }}
    transition={{
      duration: 0.8,
    }}
    className="space-y-8"
  >
    <p className="text-xs uppercase tracking-[0.45em] text-cyan-300">
      FUTURE SELF
    </p>

    <h2 className="text-6xl font-extralight leading-[1.15]">
      The one who succeeded.
    </h2>

    <h2 className="text-6xl font-extralight leading-[1.15] text-white/60">
      The one who almost gave up.
    </h2>

    <h2 className="text-6xl font-extralight leading-[1.15] text-violet-300">
      The one standing here tonight.
    </h2>

    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 240 }}
      transition={{
        delay: 0.5,
        duration: 0.8,
      }}
      className="mt-10 h-px bg-gradient-to-r from-violet-400 to-transparent"
    />

    <p className="pt-8 text-xl text-white/70">
      I only need six answers.
    </p>
  </motion.div>
)}

{/* QUESTION */}

{stage === "question" && (
  <motion.div
    key={currentQuestion}
    initial={{
      opacity: 0,
      y: 50,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    exit={{
      opacity: 0,
      y: -40,
    }}
    transition={{
      duration: 0.6,
    }}
  >
    <p className="mb-5 text-xs uppercase tracking-[0.45em] text-violet-300">
      Future Self
    </p>

    <h1
      className="
        max-w-4xl
        text-6xl
        font-extralight
        leading-[1.15]
        tracking-tight
      "
    >
      {question.question}
    </h1>

    <div className="mt-16 space-y-5">
      {question.options.map((option) => (
        <motion.button
          key={option.text}
          onClick={() => choose(option.text)}
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            group
            w-full
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            px-8
            py-7
            text-left
            backdrop-blur-xl
            transition-all
            duration-500
            hover:border-violet-400/40
            hover:bg-violet-500/10
            hover:shadow-[0_0_50px_rgba(139,92,246,.25)]
          "
        >
          <div className="flex items-center justify-between">
            <span className="text-xl font-light">
              {option.text}
            </span>

            <motion.span
              initial={{ opacity: 0, x: -10 }}
              whileHover={{
                opacity: 1,
                x: 0,
              }}
              className="text-violet-300"
            >
              →
            </motion.span>
          </div>
        </motion.button>
      ))}
    </div>
  </motion.div>
)}

{/* REFLECTION */}

{stage === "reflection" && (
  <motion.div
    key={`reflection-${currentQuestion}`}
    initial={{
      opacity: 0,
      y: 40,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    exit={{
      opacity: 0,
      y: -30,
    }}
    transition={{
      duration: 0.8,
    }}
    className="max-w-4xl"
  >
    <p className="mb-6 text-xs uppercase tracking-[0.45em] text-violet-300">
      Future Self
    </p>

    <h2
      className="
        whitespace-pre-line
        text-6xl
        font-extralight
        leading-[1.2]
        tracking-tight
      "
    >
      {reflection}
    </h2>

    <motion.div
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{
        duration: 3.5,
      }}
      className="mt-14 h-px bg-gradient-to-r from-violet-400 via-fuchsia-400 to-transparent"
    />

    <div className="mt-10 flex items-center gap-3">
      {[0, 1, 2].map((dot) => (
        <motion.div
          key={dot}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: dot * 0.25,
          }}
          className="h-2.5 w-2.5 rounded-full bg-violet-300"
        />
      ))}
    </div>

    <p className="mt-5 text-xs uppercase tracking-[0.45em] text-violet-300/70">
      Thinking...
    </p>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        delay: 1,
      }}
      className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
    >
      <p className="text-sm leading-8 text-white/60">
        Every answer leaves an imprint. I'm rebuilding the timeline that
        leads to your future—not from what you've achieved, but from the
        choices you've made tonight.
      </p>
    </motion.div>
  </motion.div>
)}

</AnimatePresence>

</div>

</main>
);
}
