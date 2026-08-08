"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface IntroSplashProps {
  onDone: () => void;
}

const words = ["M", "I", "X", "I", "N", "G", " ", "E", "X", "P", "E", "R", "T", "S"];

export default function IntroSplash({ onDone }: IntroSplashProps) {
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setTimeout(() => {
      setShouldReduceMotion(mediaQuery.matches);
    }, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      onAnimationComplete={(definition) => {
        if (definition === "exit" || definition === "animate") {
          setTimeout(onDone, 500);
        }
      }}
      animate="animate"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0c0e] text-ivory select-none"
    >
      <div className="flex overflow-hidden">
        {words.map((char, index) => (
          <motion.span
            key={index}
            initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
            transition={{
              delay: 0.05 * index,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.08em] px-[0.02em] font-light"
            style={{ minWidth: char === " " ? "0.5em" : undefined }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
      
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: [0, 1, 1, 0] }}
        transition={{
          delay: 1.0,
          duration: 1.2,
          ease: "easeInOut",
          times: [0, 0.15, 0.75, 1],
        }}
        style={{ transformOrigin: "left" }}
        className="mt-12 h-px w-36 bg-champagne/80"
      />
    </motion.div>
  );
}
