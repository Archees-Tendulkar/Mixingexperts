"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Image from "next/image";

interface ScrollEnterSectionProps {
  onEnter: () => void;
}

const words = ["Precision.", "Performance.", "Confidence."];

export default function ScrollEnterSection({ onEnter }: ScrollEnterSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  // Stagger sequence for "Precision. Performance. Confidence."
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    words.forEach((_, idx) => {
      timers.push(
        setTimeout(() => {
          setWordIndex(idx + 1);
        }, 800 + idx * 900)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Transform calculations to replicate lovable site animations
  const yUpperText = useTransform(scrollYProgress, [0, 0.6], [0, -260]);
  const yLowerText = useTransform(scrollYProgress, [0, 0.6], [0, 260]);
  
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const overlayOpacity = useTransform(scrollYProgress, [0.55, 0.95], [0, 1]);
  
  const rawBrightness = useTransform(scrollYProgress, [0, 0.9], [0.55, 1.05]);
  const imgFilter = useTransform(rawBrightness, (b) => `brightness(${b})`);

  // Detect when user has scrolled past 92% to trigger main content entry
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.92) {
      onEnter();
    }
  });

  return (
    <section ref={containerRef} id="top" className="relative h-[250vh] bg-charcoal text-ivory">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Cinematic Background Image Container */}
        <motion.div
          style={{ scale: imgScale, rotate: imgRotate, filter: imgFilter }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/assets/hero_reactor.png"
            alt="Cinematic industrial pressure reactor"
            fill
            priority
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/30 to-charcoal/90" />
        </motion.div>

        {/* Ambient Floating Dust/Stars Sparkles */}
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-[3px] w-[3px] rounded-full bg-champagne/60"
              style={{
                left: `${(i * 137) % 100}%`,
                top: `${(i * 53) % 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 6 + (i % 5),
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Cinematic Content overlay */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          {/* Headline Words Sequence */}
          <div className="mb-10 flex items-center justify-center gap-4 md:gap-8 text-sm md:text-base tracking-[0.35em] uppercase text-ivory/60 font-mono">
            {words.map((word, idx) => (
              <div key={word} className="flex items-center gap-4 md:gap-8">
                {idx > 0 && (
                  <motion.span
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{
                      opacity: wordIndex > idx ? 0.5 : 0,
                      scaleX: wordIndex > idx ? 1 : 0,
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-px w-6 md:w-10 bg-ivory/40 origin-left"
                  />
                )}
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={wordIndex > idx ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </div>

          {/* Main Massive Title */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: wordIndex >= words.length ? 1 : 0,
              scale: wordIndex >= words.length ? 1 : 0.96,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display leading-[0.85] tracking-[0.02em] select-none"
          >
            <motion.span
              style={{ y: yUpperText }}
              className="block text-[clamp(3.5rem,11vw,9rem)] font-extrabold uppercase"
            >
              MIXING
            </motion.span>
            <motion.span
              style={{ y: yLowerText }}
              className="block text-[clamp(3.5rem,11vw,9rem)] text-champagne/95 font-extrabold uppercase mt-2"
            >
              EXPERTS
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: wordIndex >= words.length ? 0.7 : 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-10 text-xs md:text-sm tracking-[0.4em] uppercase text-ivory/60 font-mono"
          >
            Thane Trial Facility & Heavy Engineering
          </motion.p>

          {/* Scroll to Enter Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: wordIndex >= words.length ? 1 : 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          >
            <motion.div
              animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="h-16 w-px bg-ivory/50"
            />
            <span className="text-[10px] tracking-[0.4em] uppercase text-ivory/50 font-mono">
              Scroll to Enter
            </span>
          </motion.div>
        </div>

        {/* Transition fade cover to clear white/ivory site */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 bg-ivory z-20"
        />
      </div>
    </section>
  );
}
