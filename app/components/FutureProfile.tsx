"use client";

import { motion } from "framer-motion";

type Trait =
  | "leadership"
  | "confidence"
  | "curiosity"
  | "purpose"
  | "risk";

type Profile = Record<Trait, number>;

interface Props {
  profile: Profile;
  onRestart: () => void;
}

const TRAIT_DATA = {
  leadership: {
    headline: "You Built What Others Waited For.",
    story:
      "You stopped asking for permission and started creating opportunities. Every bold decision compounded into a future where people naturally looked to you for direction.",
    strengths: [
      "People trust your decisions.",
      "You stay calm under pressure.",
      "You naturally inspire action.",
    ],
    challenge:
      "Remember that even leaders need to pause and ask for help sometimes.",
    truth:
      "Leadership begins the moment you stop waiting to be chosen.",
  },

  confidence: {
    headline: "You Finally Became Unapologetically Yourself.",
    story:
      "The doubts slowly disappeared as your actions became louder than your fears. Confidence wasn't something you found—it was something you built every day.",
    strengths: [
      "You trust your instincts.",
      "You speak with conviction.",
      "You embrace opportunities.",
    ],
    challenge:
      "Confidence grows best when balanced with humility.",
    truth:
      "Your future changed the day you stopped shrinking yourself.",
  },

  curiosity: {
    headline: "Questions Became Your Superpower.",
    story:
      "Every answer unlocked another question. Instead of fearing the unknown, you chased it—and that became your biggest advantage.",
    strengths: [
      "You learn incredibly fast.",
      "You see possibilities others miss.",
      "You adapt to change effortlessly.",
    ],
    challenge:
      "Not every answer needs to be discovered immediately.",
    truth:
      "Curiosity quietly builds extraordinary lives.",
  },

  purpose: {
    headline: "You Built A Life That Actually Meant Something.",
    story:
      "Success stopped being measured by titles and started being measured by impact. Every decision aligned with who you truly wanted to become.",
    strengths: [
      "You stay focused.",
      "You inspire meaningful change.",
      "You know why you do what you do.",
    ],
    challenge:
      "Purpose requires patience as much as passion.",
    truth:
      "Meaning always outlasts achievement.",
  },

  risk: {
    headline: "The Biggest Leap Became The Best Decision.",
    story:
      "Every milestone in your future started with a moment that scared you. Instead of avoiding uncertainty, you walked directly into it.",
    strengths: [
      "You embrace uncertainty.",
      "You move before others hesitate.",
      "You recover quickly from setbacks.",
    ],
    challenge:
      "Not every opportunity deserves your energy.",
    truth:
      "Every extraordinary future begins with an uncomfortable decision.",
  },
};

export default function FutureProfile({
  profile,
  onRestart,
}: Props) {
  const dominantTrait = (
    Object.entries(profile).sort((a, b) => b[1] - a[1])[0][0] as Trait
  );

  const future = TRAIT_DATA[dominantTrait];

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        {/* Stars */}

        {[...Array(70)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 4,
              repeat: Infinity,
            }}
            className="absolute h-1 w-1 rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Floating Particles */}

        {[...Array(18)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            animate={{
              y: [-40, 40, -40],
              x: [-10, 10, -10],
              opacity: [0.15, 0.5, 0.15],
            }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
            }}
            className="absolute h-24 w-24 rounded-full bg-violet-400/10 blur-3xl"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Aurora */}

        <motion.div
          animate={{
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[170px]"
        />

        <motion.div
          animate={{
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-cyan-500/10 blur-[170px]"
        />

      </div>

      <div className="relative z-20 mx-auto max-w-7xl px-8 py-24">

        {/* HERO */}

        <div className="relative flex min-h-screen flex-col items-center justify-center py-32 text-center">
        <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute h-[500px] w-[500px] rounded-full bg-violet-500/20 blur-[120px]"
          />

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[340px] w-[340px] rounded-full border border-violet-400/20"
          />

          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[420px] w-[420px] rounded-full border border-cyan-400/10"
          />

          <div className="relative z-10 flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl">

            <span className="text-6xl">✦</span>

          </div>

          <p className="mt-12 text-xs uppercase tracking-[1em] text-violet-300">
            FUTURE ARCHIVE
          </p>

          <p className="mt-4 text-sm uppercase tracking-[0.5em] text-white/40">
            YEAR 2034
          </p>

          <div className="mt-8 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-6 py-2">
            <span className="text-cyan-300">
            Archive Successfully Restored
            </span>
          </div>

          <h1 className="mt-10 max-w-5xl text-8xl md:text-9xl font-extralight leading-tight">
            {future.headline}
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-white/60">
            {future.story}
          </p>

                    {/* Divider */}

                    <motion.div
            initial={{ width: 0 }}
            animate={{ width: 220 }}
            transition={{ delay: 1 }}
            className="mt-12 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent"
          />

        </div>

        {/* ========================= */}
        {/* STRENGTHS */}
        {/* ========================= */}

        <section className="mt-28">

          <div className="mb-14 text-center">

            <p className="text-sm uppercase tracking-[0.5em] text-violet-300">
              PERSONALITY ANALYSIS
            </p>

            <h2 className="mt-4 text-5xl font-light">
              Your Strongest Signals
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-white/50">
              These qualities consistently shaped your future according
              to your responses.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {future.strengths.map((strength, index) => (

              <motion.div
                key={strength}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-violet-500/5 to-cyan-500/5 opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="relative z-10">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-3xl">

                    {index === 0
                      ? "🚀"
                      : index === 1
                      ? "✨"
                      : "🧠"}

                  </div>

                  <h3 className="mt-8 text-2xl font-medium">

                    {strength}

                  </h3>

                  <p className="mt-5 leading-8 text-white/60">

                    This quality consistently appeared throughout your
                    answers and is one of the biggest reasons your future
                    unfolds this way.

                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </section>

        {/* ========================= */}
        {/* CHALLENGE */}
        {/* ========================= */}

        <section className="mt-28">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="rounded-[40px] border border-violet-500/20 bg-gradient-to-r from-violet-500/10 via-transparent to-cyan-500/10 p-12 backdrop-blur-xl"
          >

            <p className="text-sm uppercase tracking-[0.45em] text-violet-300">

              ONE THING TO REMEMBER

            </p>

            <p className="mt-8 text-3xl font-light leading-relaxed">

              {future.challenge}

            </p>

          </motion.div>

        </section>

        {/* ========================= */}
        {/* TIMELINE */}
        {/* ========================= */}

        <section className="mt-32">

          <div className="text-center">

            <p className="text-sm uppercase tracking-[0.5em] text-cyan-300">
              TIMELINE
            </p>

            <h2 className="mt-4 text-5xl font-light">

              How Your Story Unfolds

            </h2>

          </div>

          <div className="mx-auto mt-20 max-w-3xl">

            {[
              "Today",
              "Your First Bold Decision",
              "Career Breakthrough",
              "Future You",
            ].map((step, index) => (

              <motion.div
                key={step}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -60 : 60,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.2,
                }}
                className="relative mb-16 flex items-center gap-8"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 text-xl">

                  {index + 1}

                </div>

                <div className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

                  <h3 className="text-2xl">

                    {step}

                  </h3>

                  <p className="mt-3 text-white/55 leading-8">

                    Every milestone builds naturally upon the previous
                    one, creating the future you're seeing today.

                  </p>

                </div>

                {index < 3 && (

                  <div className="absolute left-8 top-20 h-16 w-px bg-gradient-to-b from-violet-500 to-transparent" />

                )}

              </motion.div>

            ))}

          </div>

        </section>

                {/* ========================= */}
        {/* FUTURE LETTER */}
        {/* ========================= */}

        <section className="mt-32">

          <div className="text-center">

            <p className="text-sm uppercase tracking-[0.5em] text-violet-300">
              MESSAGE FROM THE FUTURE
            </p>

            <h2 className="mt-4 text-5xl font-light">
              A Letter Waiting For You
            </h2>

          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="relative mx-auto mt-16 max-w-4xl overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-12 backdrop-blur-2xl"
          >

            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-cyan-500/5" />

            <div className="relative z-10">

              <p className="font-serif text-2xl italic text-violet-200">

                Dear Present Me,

              </p>

              <p className="mt-16 text-xl leading-10 text-white/75">

                I know you think you're behind.
                I know there are nights where you question yourself,
                compare your journey to everyone else's,
                and wonder if everything will ever fall into place.

              </p>

              <p className="mt-10 text-xl leading-10 text-white/75">

                Keep going.

                The difficult conversations,
                the failures,
                the risks,
                the uncertainty—

                every single one of them becomes a chapter you're grateful for.

              </p>

              <p className="mt-8 text-xl leading-10 text-white/75">

                The future isn't created by one extraordinary day.

                It's created by ordinary days where you choose not to quit.

              </p>

              <p className="mt-10 text-xl leading-10 text-white/75">

                Trust yourself a little more.

                Your future is already waiting.

              </p>

              <p className="mt-12 font-serif text-2xl italic text-cyan-300">

                — Future You

              </p>

            </div>

          </motion.div>

        </section>

        {/* ========================= */}
        {/* ONE TRUTH */}
        {/* ========================= */}

        <section className="mt-32">

          <motion.div
            initial={{
              opacity: 0,
              scale: .95,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            className="relative overflow-hidden rounded-[40px] border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10 px-12 py-24 text-center backdrop-blur-xl"
          >

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,.15),transparent_70%)]" />

            <p className="relative text-sm uppercase tracking-[0.55em] text-violet-300">

              ONE TRUTH

            </p>

            <h2 className="relative mx-auto mt-10 max-w-4xl text-5xl font-extralight leading-[1.3]">

              "{future.truth}"

            </h2>

          </motion.div>

        </section>

        {/* ========================= */}
        {/* CTA */}
        {/* ========================= */}

        <section className="mt-32 mb-20 text-center">

          <motion.div
            animate={{
              opacity: [.4, .8, .4],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="mx-auto mb-12 h-40 w-40 rounded-full bg-violet-500/20 blur-[90px]"
          />

          <h2 className="text-5xl font-light">

            Your Future Starts Today

          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/60">

            The future you just witnessed isn't fixed.

            Every decision you make from this moment shapes what comes next.

          </p>

          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: .97,
            }}
            onClick={onRestart}
            className="group relative mt-14 overflow-hidden rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-600 to-fuchsia-600 px-12 py-5 text-lg font-medium shadow-[0_0_50px_rgba(168,85,247,.35)]"
          >

            <span className="relative z-10 flex items-center gap-3">

            Restart The Timeline

              <motion.span
                animate={{
                  x: [0, 6, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              >

                →

              </motion.span>

            </span>

            <motion.div
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-y-0 w-24 bg-white/20 blur-xl"
            />

          </motion.button>

        </section>

        </div>

{/* Bottom Ambient Glow */}

<motion.div
  animate={{
    opacity: [0.15, 0.3, 0.15],
    scale: [1, 1.15, 1],
  }}
  transition={{
    duration: 10,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="pointer-events-none absolute bottom-[-250px] left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[180px]"
/>

<motion.div
  animate={{
    opacity: [0.1, 0.25, 0.1],
    x: [-40, 40, -40],
  }}
  transition={{
    duration: 12,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="pointer-events-none absolute top-1/3 right-[-180px] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[180px]"
/>

<motion.div
  animate={{
    opacity: [0.08, 0.18, 0.08],
    y: [-30, 30, -30],
  }}
  transition={{
    duration: 14,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="pointer-events-none absolute top-[15%] left-[-180px] h-[400px] w-[400px] rounded-full bg-fuchsia-500/10 blur-[170px]"
/>

</main>
);
}