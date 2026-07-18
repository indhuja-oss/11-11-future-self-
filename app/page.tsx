"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import Starfield from "./components/Starfield";
import AuroraBackground from "./components/AuroraBackground";

import FutureSelf from "./components/FutureSelf";
import IdentityScan from "./components/IdentityScan";
import QuestionFlow from "./components/QuestionFlow";
import Verdict from "./components/Verdict";
import FutureProfile from "./components/FutureProfile";

import RoastResult from "./components/RoastResult";
import ScanningAnimation from "./components/ScanningAnimation";
import TimelineReconstruction from "./components/TimelineReconstruction";
import { Trait } from "./components/questions";

type Screen =
  | "landing"
  | "future"
  | "identity"
  | "scanning"
  | "roast"
  | "questions"
  | "timeline"
  | "verdict"
  | "roadmap";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("landing");

  const [profile, setProfile] = useState<Record<Trait, number>>({
    curiosity: 0,
    leadership: 0,
    confidence: 0,
    purpose: 0,
    risk: 0,
  });

  const [linkedinData, setLinkedinData] = useState({
    linkedin: "",
    about: "",
  });

  const [roast, setRoast] = useState("");

  // ---------------- Future ----------------

  if (screen === "future") {
    return (
      <FutureSelf
        onContinue={() => setScreen("identity")}
      />
    );
  }

  // ---------------- Identity ----------------

  if (screen === "identity") {
    return (
      <IdentityScan
        onAnalyze={(data) => {
          setLinkedinData(data);
          setScreen("scanning");
        }}
      />
    );
  }

  // ---------------- Scanning (Temporary) ----------------

  if (screen === "scanning") {
    return (
      <ScanningAnimation
        linkedin={linkedinData.linkedin}
        about={linkedinData.about}
        onComplete={(generatedRoast) => {
          setRoast(generatedRoast);
          setScreen("roast");
        }}
      />
    );
  }

  // ---------------- Roast (Coming Soon) ----------------

  if (screen === "roast") {
    return (
      <RoastResult
        roast={roast}
        onContinue={() => setScreen("questions")}
      />
    );
  }

  // ---------------- Questions ----------------

  if (screen === "questions") {
    return (
      <QuestionFlow
        onFinish={(result) => {
          setProfile(result);
          setScreen("timeline");
        }}
      />
    );
  }
  // ---------------- Timeline Reconstruction ----------------

if (screen === "timeline") {
  return (
    <TimelineReconstruction
      onComplete={() => setScreen("verdict")}
    />
  );
}

  // ---------------- Verdict ----------------

  if (screen === "verdict") {
    return (
      <Verdict
        onContinue={() => setScreen("roadmap")}
      />
    );
  }

  // ---------------- Roadmap ----------------

  if (screen === "roadmap") {
    return (
      <FutureProfile
        profile={profile}
        onRestart={() => setScreen("landing")}
      />
    );
  }

  // ---------------- Landing ----------------

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050507] text-white">
      <AuroraBackground />
      <Starfield />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 360,
          }}
          transition={{
            opacity: { duration: 2 },
            scale: { duration: 2 },
            rotate: {
              duration: 80,
              repeat: Infinity,
              ease: "linear",
            },
          }}
          className="absolute h-[820px] w-[820px] rounded-full border border-violet-400/10"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute h-[620px] w-[620px] rounded-full border border-white/5"
        />

        <div className="absolute h-[520px] w-[520px] rounded-full bg-violet-500/10 blur-[140px]" />

        <div className="absolute h-[250px] w-[250px] rounded-full bg-white/5 blur-[90px]" />
      </div>

      <div className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 text-center -mt-12">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.4,
          }}
          className="uppercase tracking-[0.35em] text-violet-300 text-xl font-extralight"
        >
          11:11
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.8,
          }}
          className="mt-8 max-w-5xl text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl"
        >
          Meet the version
          <br />
          of yourself
          <br />

          <span className="bg-gradient-to-r from-violet-300 via-white to-cyan-300 bg-clip-text text-transparent">
            that already knows
            <br />
            the outcome.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1.5,
          }}
          className="mt-10 max-w-2xl text-lg leading-8 text-white/65 md:text-2xl"
        >
          Your future isn't predicted.
          <br />
          It's remembered.
        </motion.p>

        <motion.button
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 2,
          }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          onClick={() => setScreen("future")}
          className="group mt-16 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-10 py-4 text-lg hover:border-violet-500/40 hover:bg-violet-500/10"
        >
          Begin →
        </motion.button>
      </div>
    </main>
  );
}