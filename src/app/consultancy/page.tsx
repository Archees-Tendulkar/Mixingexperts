"use client";

import MixerCalculator from "@/components/MixerCalculator";
import { Compass, ShieldCheck, Sliders, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function ConsultancyPage() {
  const triggerRFQModal = (productName = "") => {
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20 text-left">
          <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
            B2B Engineering Advisory
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-charcoal leading-tight mb-6">
            Process Consultancy.
          </h1>
          <p className="text-charcoal/80 text-sm sm:text-base font-light leading-relaxed">
            Custom machinery and pilot plant designs. We advise on fluid dynamics, pressure envelopes, motor torque limits, and heat transfer configurations.
          </p>
        </div>

        {/* Consulting services layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28 text-left">
          {[
            {
              title: "Shaft Finite Element Analysis",
              desc: "Calculating shaft deflection, torsion loads, critical frequency speeds, and bearing fatigue life calculations under full start-up torque conditions.",
              icon: Compass,
            },
            {
              title: "Custom Vessel Layout Design",
              desc: "Integrating vacuum extraction, dimpled/limpet heating jackets, high-pressure bottom discharge valves, and clean-in-place spray ball spacing.",
              icon: ShieldCheck,
            },
            {
              title: "Pilot Scale-up Consulting",
              desc: "Converting pilot trial results (particle distributions, batch times, binder absorption rates) into factory-scale plant specifications.",
              icon: Sliders,
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-8 rounded-card border border-stone/40 flex flex-col gap-5 shadow-sm hover:shadow-md hover:border-forest/25 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-forest/10 border border-forest/20 flex items-center justify-center text-forest">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-charcoal tracking-wider">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal/80 font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Scroll link to calculator */}
        <div className="flex flex-col items-center justify-center mb-20 text-center">
          <span className="text-xs font-mono text-sub mb-2 uppercase tracking-wider">
            Compute process match below
          </span>
          <ChevronDown className="w-4 h-4 text-forest animate-bounce" />
        </div>

        {/* Calculator section */}
        <motion.div
          id="calculator"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-stone/30 pt-24"
        >
          <div className="max-w-3xl mb-12 text-left">
            <span className="text-xs font-mono tracking-widest text-sub uppercase block mb-3">
              Operational Calculator
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal">
              Mixer Parameter Selector Console
            </h2>
            <p className="text-xs text-sub font-light mt-2 max-w-xl leading-relaxed">
              Input target capacity volume and raw material peak viscosity to filter suited standardized mixer categories.
            </p>
          </div>

          <MixerCalculator />
        </motion.div>
      </div>
    </div>
  );
}
