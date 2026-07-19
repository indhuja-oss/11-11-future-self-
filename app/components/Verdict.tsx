"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AuroraBackground from "./AuroraBackground";
import Starfield from "./Starfield";

interface VerdictProps {
    onContinue: () => void;
  }
  
  export default function Verdict({
    onContinue,
  }: VerdictProps) {

const [stage,setStage]=useState(0);

useEffect(()=>{

const timers=[

setTimeout(()=>setStage(1),1200),

setTimeout(()=>setStage(2),3000),

setTimeout(()=>setStage(3),5200),

setTimeout(()=>setStage(4),7600),

];

return ()=>timers.forEach(clearTimeout);

},[]);

return (

    <main className="relative min-h-screen overflow-hidden bg-[#040406] text-white">
    
    {/* Background Glow */}
    
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    
    <motion.div
    animate={{
    scale:[1,1.2,1],
    opacity:[0.2,.45,.2]
    }}
    transition={{
    duration:10,
    repeat:Infinity
    }}
    className="h-[min(70vw,650px)] w-[min(70vw,650px)] rounded-full bg-violet-500/20 blur-[180px]"
    />
    
    </div>
    
    <div className="relative z-20 mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-10">
    
    <motion.p
    initial={{opacity:0}}
    animate={{opacity:1}}
    className="mb-12 text-xs uppercase tracking-[0.55em] text-emerald-300"
    >
    
    Future Self
    
    </motion.p>
    
    <AnimatePresence mode="wait">
    
    {stage===0 && (
    
    <motion.div
    key="0"
    initial={{opacity:0}}
    animate={{opacity:1}}
    exit={{opacity:0}}
    >
    
    <h1 className="text-[clamp(2.5rem,6vw,6rem)] font-extralight leading-[1.2]">
    
    Connection ending...
    
    </h1>
    
    </motion.div>
    
    )}
    
    {stage===1 && (
    
    <motion.div
    key="1"
    initial={{opacity:0}}
    animate={{opacity:1}}
    exit={{opacity:0}}
    >
    
    <h1 className="text-[clamp(2.5rem,6vw,6rem)] font-extralight leading-[1.2]">
    
    Analyzing your answers...
    
    </h1>
    
    <div className="mt-10 flex gap-3">
    
    {[0,1,2].map(dot=>(
    
    <motion.div
    key={dot}
    animate={{
    opacity:[.3,1,.3],
    scale:[.8,1.3,.8]
    }}
    transition={{
    duration:1,
    repeat:Infinity,
    delay:dot*.2
    }}
    className="h-3 w-3 rounded-full bg-violet-400"
    />
    
    ))}
    
    </div>
    
    </motion.div>
    
    )}
    
    {stage===2 && (
    
    <motion.div
    key="2"
    initial={{opacity:0,y:30}}
    animate={{opacity:1,y:0}}
    exit={{opacity:0}}
    >
    
    <h1 className="text-[clamp(3rem,7vw,7rem)] font-extralight leading-[1.15]">
    
    I've heard enough.
    
    </h1>
    
    </motion.div>
    
    )}

{stage === 3 && (

<motion.div
  key="3"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.8 }}
  className="max-w-4xl"
>

  <h1
    className="
      whitespace-pre-line
      text-[clamp(2.5rem,6vw,6rem)]
      font-extralight
      leading-[1.2]
      tracking-tight
    "
  >
    {`You aren't afraid
of studying again.

You're afraid
of choosing
the wrong future.`}
  </h1>

</motion.div>

)}

{stage === 4 && (

<motion.div
  key="4"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  className="max-w-4xl"
>

  <motion.h1
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.2 }}
    className="
      whitespace-pre-line
      text-[clamp(2.5rem,6vw,6rem)]
      font-extralight
      leading-[1.2]
      tracking-tight
    "
  >
    {`And that's why
you're still searching.

Maybe an MBA
isn't your destination.

Maybe it's
the bridge.`}
  </motion.h1>

  <motion.div
    initial={{ width: 0 }}
    animate={{ width: "100%" }}
    transition={{
      delay: 0.6,
      duration: 1.2,
    }}
    className="mt-14 h-px bg-gradient-to-r from-violet-400 via-fuchsia-400 to-transparent"
  />

  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.2 }}
    className="mt-10 text-xl text-white/70"
  >
    Your future is still waiting.
  </motion.p>

  <motion.button
  onClick={onContinue}
    whileHover={{
      scale: 1.04,
    }}
    whileTap={{
      scale: 0.98,
    }}
    className="
      mt-12
      rounded-full
      border
      border-violet-400/40
      bg-violet-500/10
      px-10
      py-5
      text-lg
      backdrop-blur-xl
      transition
      hover:bg-violet-500/20
      hover:shadow-[0_0_50px_rgba(139,92,246,.35)]
    "
  >
    Step Into Your Future →
  </motion.button>

</motion.div>

)}

</AnimatePresence>

</div>

</main>

);

}
