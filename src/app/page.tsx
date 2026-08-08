"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Award, Sliders, ChevronRight } from "lucide-react";
import IntroSplash from "@/components/IntroSplash";
import ScrollEnterSection from "@/components/ScrollEnterSection";
import ScrollProgressLine from "@/components/ScrollProgressLine";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);

  // Lock scroll during loading splash screen
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  // 3D Tilt Card state & handlers
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setRotateX(-y / (box.height / 15)); // max 15 deg tilt
    setRotateY(x / (box.width / 15));   // max 15 deg tilt
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const triggerAIAssistant = () => {
    window.dispatchEvent(new Event("toggle-ai-assistant"));
  };

  const triggerRFQModal = (productName = "") => {
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <IntroSplash key="loader" onDone={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <ScrollProgressLine />
          <ScrollEnterSection
            onEnter={() => {
              setHasEntered(true);
              window.dispatchEvent(new Event("hero-entered"));
            }}
          />

          <div className="relative overflow-hidden min-h-screen">
        {/* Sticky Hero Wrapper */}
        <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.4)_0%,oklch(97.2%_0.011_85)_70%)]">
          {/* Grid Technical Background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-75" />

          {/* Animated Wave Glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-forest/5 rounded-full blur-3xl opacity-50 animate-pulse pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left mt-8 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-stone bg-stone/40 text-[10px] sm:text-xs text-forest font-semibold tracking-wider mb-8 font-mono"
              >
                <Award className="w-3.5 h-3.5" />
                <span>ASME U-Stamp & PED Certified Heavy Engineering</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[3.8rem] sm:text-[5.5rem] lg:text-[7.5rem] font-bold tracking-tight text-charcoal leading-[0.9] mb-8 uppercase"
              >
                UNIQUE <br />
                <span className="text-forest">MIXERS</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-sub font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.22em] uppercase leading-relaxed max-w-xl mb-12"
              >
                Industrial mixing expertise. Laboratory testing. <br />
                Engineering consultancy. Process development.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              >
                <button
                  onClick={() => triggerRFQModal()}
                  className="w-full sm:w-auto bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase px-8 py-4.5 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                >
                  Request Consultation
                </button>
                <Link
                  href="/laboratory"
                  className="w-full sm:w-auto px-8 py-4.5 border border-stone hover:border-stone bg-white hover:bg-stone/50 text-charcoal font-semibold text-xs tracking-wider uppercase rounded-full transition-all cursor-pointer text-center shadow-sm"
                >
                  Request Lab Trial
                </Link>
              </motion.div>
            </div>

            {/* Right Interactive Card / Visual Teaser */}
            <div className="lg:col-span-5 hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1, rotateX, rotateY }}
                style={{ transformStyle: "preserve-3d", perspective: 1000 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-white border border-stone/40 p-8 rounded-card relative overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-forest/5 rounded-full blur-2xl" />
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-sub uppercase bg-stone/40 px-2.5 py-1 rounded border border-stone/50">
                      Standard Spec
                    </span>
                    <h3 className="font-display text-lg font-bold text-charcoal mt-4">
                      Series SM-3000
                    </h3>
                  </div>
                  <Cpu className="w-5 h-5 text-forest" />
                </div>

                <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-6 bg-stone/20 flex items-center justify-center border border-stone/35">
                  <Image
                    src="/assets/sigma_kneader.png"
                    alt="Sigma Mixer Kneader"
                    fill
                    sizes="(max-w-768px) 100vw, 400px"
                    className="object-contain p-4 opacity-90 group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded text-[9px] font-mono text-charcoal border border-stone/40">
                    Viscosity: 10,000,000 cPs Max
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-stone/30 pt-6 text-left">
                  <div>
                    <span className="text-[10px] font-mono text-sub uppercase tracking-wider block">
                      Discharge Type
                    </span>
                    <span className="text-xs text-charcoal font-medium mt-1 block">
                      Hydraulic Extruder Screw
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-sub uppercase tracking-wider block">
                      Drive Power
                    </span>
                    <span className="text-xs text-charcoal font-medium mt-1 block">
                      Up to 275 HP (205 kW)
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 2: Precise Industrial Standards (B2B trust) */}
        <section className="py-44 bg-stone/20 border-t border-stone/30">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-6">
              Global Compliance & Standards
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight mb-20">
              Engineered to Conforming Codes
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "ASME U-Stamp", desc: "Section VIII Div 1 pressure rated design" },
                { name: "CE / PED 2014", desc: "European Export standards compliant" },
                { name: "ISO 9001:2015", desc: "Strict quality management process" },
                { name: "ATEX / IECEx", desc: "Certified explosive dust/gas safety" },
              ].map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="p-8 border border-stone/40 bg-white rounded-2xl flex flex-col items-center gap-4 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-forest/10 border border-forest/20 flex items-center justify-center text-forest font-bold text-xs select-none">
                    ✓
                  </div>
                  <h4 className="font-display text-sm font-bold text-charcoal tracking-wider">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-sub font-light leading-relaxed">
                    {cert.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Reinterpreted B2B Testimonials / Case Highlights */}
        <section className="py-44 bg-ivory relative">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20">
              <div className="lg:col-span-8 text-left">
                <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
                  Proven Execution
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-charcoal tracking-tight">
                  High-Trust Industrial Partnerships
                </h2>
              </div>
              <div className="lg:col-span-4 text-left lg:text-right">
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-forest hover:text-forest-deep transition-colors"
                >
                  <span>Explore B2B case studies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  company: "Major Vaccine Manufacturer",
                  metric: "99.99% Sterile Safety",
                  quote:
                    "Replacing traditional top-entry API agitators with the bottom magnetic Series MM-100 eliminated mechanical wear dust entirely, protecting precious biological batches.",
                  author: "Dr. Patil (QC Lead)",
                },
                {
                  company: "Crude Oil Refining Catalyst Plant",
                  metric: "62.5% Speed Gain",
                  quote:
                    "The custom Z-blade kneader optimized with a 275 HP hydraulic extruder cut catalyst paste blending cycles from 8 hours down to 3 hours with perfect metal distribution.",
                  author: "M. Mehta (Plant Manager)",
                },
                {
                  company: "Agrochemical Formulation Plant",
                  metric: "Zero Wet Agglomerates",
                  quote:
                    "The high-speed Plough Shear system PSM-6000 fluidized our granular powder blends, spraying liquid active coatings uniformly within 3 minutes.",
                  author: "Ms. Sen (Process Architect)",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-stone/40 p-8 rounded-card flex flex-col justify-between gap-8 text-left relative shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div>
                    <span className="text-xs font-mono text-forest font-semibold block mb-2">{item.metric}</span>
                    <h4 className="font-display text-sm font-bold text-charcoal mb-4">
                      {item.company}
                    </h4>
                    <p className="text-xs text-charcoal/80 font-light leading-relaxed italic">
                      &quot;{item.quote}&quot;
                    </p>
                  </div>
                  <div className="border-t border-stone/30 pt-4 text-xs font-mono text-sub flex justify-between items-center">
                    <span>{item.author}</span>
                    <span className="text-[10px] opacity-75">Verified RFQ</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Interactive Parameter Calculator Feature Banner */}
        <section className="py-44 bg-stone/20 border-t border-stone/30">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
              Digital Engineering Suite
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-charcoal tracking-tight mb-4">
              Mixer Parameter Selection Tool
            </h2>
            <p className="text-sm text-charcoal/80 font-light max-w-xl mx-auto mb-16 leading-relaxed">
              Instantly match raw material properties (viscosity and volume scale) against our standard mixing frames. Conforms to process verification design principles.
            </p>

            <Link
              href="/consultancy#calculator"
              className="inline-flex items-center gap-2 bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase px-8 py-4.5 rounded-full transition-colors cursor-pointer shadow-sm mb-16"
            >
              <Sliders className="w-4 h-4 text-champagne" />
              <span>Launch Calculations Console</span>
            </Link>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="border border-stone/40 bg-white rounded-card p-2 relative overflow-hidden shadow-sm"
            >
              <div className="relative h-64 sm:h-96 w-full rounded-2xl overflow-hidden bg-stone/35 flex items-center justify-center">
                <Image
                  src="/assets/rd_lab.png"
                  alt="Process engineering trial lab"
                  fill
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <div className="absolute z-10 max-w-md p-6 text-center">
                  <h4 className="font-display text-base font-bold text-charcoal mb-2">
                    Verify Trial Blends in Thane Lab
                  </h4>
                  <p className="text-xs text-charcoal/80 font-light leading-relaxed mb-4">
                    Send samples of raw polymers or powder formulations. We perform torque measurements and particle analysis inside our testing labs.
                  </p>
                  <Link
                    href="/laboratory"
                    className="text-xs font-semibold text-forest hover:text-forest-deep transition-colors tracking-wider uppercase inline-flex items-center gap-1"
                  >
                    <span>Read Laboratory specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 5: Closing CTA */}
        <section className="py-48 bg-ivory border-t border-stone/30 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-forest/5 rounded-full blur-3xl opacity-30 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[2.8rem] sm:text-[4rem] lg:text-[5.5rem] font-bold tracking-tight text-charcoal leading-[1.05] mb-12 uppercase animate-fade-in"
            >
              LET&apos;S ENGINEER YOUR <br />
              <span className="text-forest">MIXING PROCESS.</span>
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
            >
              <button
                onClick={() => triggerRFQModal()}
                className="w-full sm:w-auto bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase px-8 py-4.5 rounded-full cursor-pointer transition-colors shadow-sm"
              >
                Request Consultation
              </button>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4.5 border border-stone hover:border-stone bg-white hover:bg-stone/50 text-charcoal font-semibold text-xs tracking-wider uppercase rounded-full transition-all cursor-pointer text-center shadow-sm"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )}
  </>
  );
}
