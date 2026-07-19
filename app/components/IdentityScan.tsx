"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SlideLayout from "./SlideLayout";

interface Props {
  onAnalyze: (data: {
    linkedin: string;
    about: string;
  }) => void;
}

export default function IdentityScan({ onAnalyze }: Props) {
  const [linkedin, setLinkedin] = useState("");
  const [about, setAbout] = useState("");

  const [errors, setErrors] = useState({
    linkedin: "",
    about: "",
  });

  const canAnalyze =
    linkedin.trim() !== "" &&
    about.trim() !== "";

  const handleAnalyze = () => {
    const newErrors = {
      linkedin: "",
      about: "",
    };

    let hasError = false;

    const linkedinRegex =
      /^https?:\/\/(www\.)?linkedin\.com\/in\/.+/i;

    if (!linkedin.trim()) {
      newErrors.linkedin = "LinkedIn profile is required.";
      hasError = true;
    } else if (!linkedinRegex.test(linkedin.trim())) {
      newErrors.linkedin =
        "Please enter a valid LinkedIn profile URL.";
      hasError = true;
    }

    if (!about.trim()) {
      newErrors.about =
        "Please tell us something about yourself.";
      hasError = true;
    }

    setErrors(newErrors);

    if (hasError) return;

    onAnalyze({
      linkedin: linkedin.trim(),
      about: about.trim(),
    });
  };

  return (
<SlideLayout className="bg-[#050507]">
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
          className="absolute left-1/2 top-20 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[160px]"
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
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 w-full max-w-[820px] overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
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

        <h1 className="mt-4 text-center text-[clamp(2rem,3vw,2.8rem)] font-extralight tracking-tight">
          Initializing Future Archive
        </h1>

        <p className="mx-auto mt-12 max-w-xl text-center text-lg leading-8 text-white/60">
          I can't predict your future until I understand
          who you are today.
        </p>

        {/* LinkedIn */}

        <div className="mt-10">

          <label className="mb-3 block text-xs uppercase tracking-[0.35em] text-white/50">
            LinkedIn Profile
          </label>

          <input
            value={linkedin}
            onChange={(e) => {
              setLinkedin(e.target.value);

              if (errors.linkedin) {
                setErrors((prev) => ({
                  ...prev,
                  linkedin: "",
                }));
              }
            }}
            placeholder="https://linkedin.com/in/your-profile"
            className={`w-full rounded-2xl bg-white/5 px-8 text-l outline-none transition ${
              errors.linkedin
                ? "border border-red-500"
                : "border border-white/10 focus:border-cyan-500"
            }`}
          />

          {errors.linkedin && (
            <p className="mt-2 text-sm text-red-400">
              {errors.linkedin}
            </p>
          )}

        </div>

        {/* About */}

        <div className="8">

          <label className="mb-4 block text-sm uppercase tracking-[0.40em] text-white/50">

            Tell Future You About Yourself
          </label>

          <textarea
            rows={5}
            value={about}
            onChange={(e) => {
              setAbout(e.target.value);

              if (errors.about) {
                setErrors((prev) => ({
                  ...prev,
                  about: "",
                }));
              }
            }}
            placeholder="What motivates you? What are you building? What do you want from life?"
            className={`w-full resize-none rounded-2xl bg-white/5 p-6 outline-none transition ${
              errors.about
                ? "border border-red-500"
                : "border border-white/10 focus:border-violet-400"
            }`}
          />

          {errors.about && (
            <p className="mt-2 text-sm text-red-400">
              {errors.about}
            </p>
          )}

        </div>

        <div className="mt-10 flex items-center justify-between text-sm text-white/40">

          <span>Archive Status</span>

          <span
            className={
              canAnalyze
                ? "text-cyan-300"
                : "text-red-400"
            }
          >
            {canAnalyze
              ? "Ready To Analyze"
              : "Waiting For Required Fields"}
          </span>

        </div>

        <motion.button
          whileHover={canAnalyze ? { scale: 1.03 } : {}}
          whileTap={canAnalyze ? { scale: 0.98 } : {}}
          disabled={!canAnalyze}
          onClick={handleAnalyze}
          className={`relative mt-5 w-full overflow-hidden rounded-full py-6 text-xl font-medium transition-all ${
            canAnalyze
              ? "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 shadow-[0_0_40px_rgba(168,85,247,.35)]"
              : "cursor-not-allowed bg-white/10 text-white/40"
          }`}
        >

          {canAnalyze && (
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
          )}

          <span className="relative z-10">
            Begin Identity Scan →
          </span>

        </motion.button>

      </motion.div>

    </SlideLayout>
  );
}