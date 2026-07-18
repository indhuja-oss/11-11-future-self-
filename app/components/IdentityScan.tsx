"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Props {
  onAnalyze: (data: {
    linkedin: string;
    about: string;
  }) => void;
}

export default function IdentityScan({ onAnalyze }: Props) {
  const [linkedin, setLinkedin] = useState("");
  const [about, setAbout] = useState("");

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050507] px-6 text-white">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        {[...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 5,
              repeat: Infinity,
            }}
            className="absolute h-[2px] w-[2px] rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}

        <motion.div
          animate={{
            opacity: [0.15, 0.35, 0.15],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[160px]"
        />

        <motion.div
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[150px]"
        />

      </div>

      {/* Scanner */}

      <motion.div
        initial={{ opacity: 0, scale: .95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: .8 }}
        className="relative z-20 w-full max-w-3xl overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl"
      >

        <motion.div
          animate={{
            y: [-280, 280, -280],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent blur-xl"
        />

        <p className="text-center text-xs uppercase tracking-[0.7em] text-cyan-300">
          BIOMETRIC IDENTITY SCAN
        </p>

        <h1 className="mt-6 text-center text-5xl font-extralight">
          Initializing Future Archive
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-center text-lg leading-8 text-white/60">
          I can't predict your future until I understand
          who you are today.
        </p>

        <div className="mt-14">

          <label className="mb-3 block text-xs uppercase tracking-[0.35em] text-white/50">
            LinkedIn Profile
          </label>

          <input
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
            placeholder="https://linkedin.com/in/your-profile"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-5 outline-none transition focus:border-cyan-400"
          />

        </div>

        <div className="mt-8">

          <label className="mb-3 block text-xs uppercase tracking-[0.35em] text-white/50">
            Tell Future You About Yourself
          </label>

          <textarea
            rows={7}
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="What motivates you? What are you building? What do you want from life?"
            className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-6 outline-none transition focus:border-violet-400"
          />

        </div>

        <div className="mt-10 flex items-center justify-between text-sm text-white/40">

          <span>Archive Status</span>

          <span className="text-cyan-300">
            Ready To Analyze
          </span>

        </div>

        <motion.button
          whileHover={{
            scale: 1.03,
          }}
          whileTap={{
            scale: .98,
          }}
          onClick={() =>
            onAnalyze({
              linkedin,
              about,
            })
          }
          className="relative mt-8 w-full overflow-hidden rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 py-5 text-lg font-medium shadow-[0_0_40px_rgba(168,85,247,.35)]"
        >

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

          <span className="relative z-10">
            Begin Identity Scan →
          </span>

        </motion.button>

      </motion.div>

    </main>
  );
}