"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SlideLayout from "./components/SlideLayout";

import FutureSelf from "./components/FutureSelf";
import IdentityScan from "./components/IdentityScan";
import QuestionFlow from "./components/QuestionFlow";
import Verdict from "./components/Verdict";
import FutureProfile from "./components/future/FutureProfile";

import RoastResult from "./components/RoastResult";
import ScanningAnimation from "./components/ScanningAnimation";
import TimelineReconstruction from "./components/TimelineReconstruction";
import { Trait } from "./components/questions";
import AuroraBackground from "./components/AuroraBackground";
import Starfield from "./components/Starfield";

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
  <SlideLayout>
  <AuroraBackground />
  <Starfield />
        {/* Portal */}
    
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
            className="absolute h-[760px] w-[760px] rounded-full border border-violet-400/10"
          />
    
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 120,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[560px] w-[560px] rounded-full border border-white/5"
          />
    
          <div className="absolute h-[380px] w-[380px] rounded-full bg-violet-500/10 blur-[170px]" />
    
          <div className="absolute h-[220px] w-[220px] rounded-full bg-white/5 blur-[120px]" />
    
        </div>
    
        {/* Content */}
    
        <div className="relative z-20 flex w-full flex-col items-center justify-center text-center">
    
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.4,
            }}
            className="uppercase tracking-[0.7em] text-white/40 text-sm"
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
            className="mt-6 font-bold leading-[0.9] tracking-tight text-[clamp(2.4rem,5vw,4.8rem)]"
          >
            Meet the version
            <br />
            of yourself
            <br />
    
            <span className="text-violet-200">
              that already knows
            </span>
    
            <br />
    
            <span className="bg-gradient-to-r from-cyan-200 via-cyan-300 to-cyan-400 bg-clip-text text-transparent">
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
            className="mt-8 max-w-xl text-lg leading-8 text-white/60"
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
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.98,
            }}
            onClick={() => setScreen("future")}
            className="group mt-10 rounded-full border border-white/10 bg-white/5 px-12 py-5 text-lg backdrop-blur-xl transition-all duration-500 hover:border-violet-400/40 hover:bg-violet-500/10 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)]"
          >
            Begin →
    
          </motion.button>
    
          </div>
      </SlideLayout>
  );
}