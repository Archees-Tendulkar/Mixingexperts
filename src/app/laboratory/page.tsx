"use client";

import { useState } from "react";
import Image from "next/image";
import { Sliders, Activity, Compass, Settings2, ShieldCheck, ChevronRight, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

export default function LaboratoryPage() {
  const triggerRFQModal = (productName = "") => {
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  const [fluidType, setFluidType] = useState<"newtonian" | "pseudoplastic" | "dilatant">("newtonian");

  const fluidData = {
    newtonian: {
      title: "Newtonian Fluid (e.g. Water, Oil)",
      desc: "Viscosity remains constant regardless of shear rate (mixer shaft speed). Torque requirements increase linearly with rotation velocity.",
      viscosityBehavior: "Constant",
      shearRateEffect: "Linear Torque Rise",
      impellerConfig: "Standard Turbine / Pitch Blade",
      path: "M 40 260 L 260 40",
    },
    pseudoplastic: {
      title: "Pseudoplastic Fluid (e.g. Polymer Gel)",
      desc: "Viscosity decreases as shear rate increases (shear-thinning behavior). Initial startup torque is extremely high but drops as mixing speed escalates.",
      viscosityBehavior: "Shear-Thinning",
      shearRateEffect: "High Start, Lower Run Torque",
      impellerConfig: "High-Shear Cowles / Anchor",
      path: "M 40 260 Q 150 180 260 140",
    },
    dilatant: {
      title: "Dilatant Fluid (e.g. Cornstarch slurry)",
      desc: "Viscosity increases as shear rate increases (shear-thickening behavior). Over-speeding the mixer can cause fluid solidification, locking the motor shaft.",
      viscosityBehavior: "Shear-Thickening",
      shearRateEffect: "Exponential Torque Spike",
      impellerConfig: "Heavy-Duty Sigma Z-Blade / Extruder",
      path: "M 40 260 Q 150 250 260 40",
    },
  };

  return (
    <div className="pt-32 pb-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
            Process Verification & Simulation
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-charcoal leading-tight mb-6">
            R&D Testing & CFD Analysis.
          </h1>
          <p className="text-charcoal/80 text-sm sm:text-base font-light leading-relaxed">
            Eliminating pilot scale-up risk before steel is cut. We combine physical rheology trial runs in our Thane laboratories with advanced computational fluid dynamics.
          </p>
        </div>

        {/* Big Lab Image */}
        <div className="relative h-[300px] md:h-[450px] w-full rounded-card overflow-hidden border border-stone/40 mb-24 shadow-sm">
          <Image
            src="/assets/rd_lab.png"
            alt="Process testing laboratory"
            fill
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left">
            <div>
              <span className="text-xs font-mono text-champagne uppercase tracking-widest block mb-1">
                Thane Headquarters
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Physical trials & Pilot Mixer testing bay
              </h3>
            </div>
            <button
              onClick={() => triggerRFQModal("Trial / Lab Mixing Test")}
              className="text-xs font-semibold text-ivory bg-forest hover:bg-forest-deep px-6 py-3 rounded-full cursor-pointer transition-colors shadow-sm"
            >
              Book laboratory trial
            </button>
          </div>
        </div>

        {/* Interactive Rheology Simulation Console */}
        <div className="bg-white border border-stone/40 p-8 rounded-card mb-24 shadow-sm text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-forest/5 rounded-full blur-2xl pointer-events-none" />

          {/* Left info column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-forest" />
              <h3 className="font-display text-lg font-bold text-charcoal tracking-wide">
                Interactive Rheology Simulator
              </h3>
            </div>
            <p className="text-xs text-sub leading-relaxed max-w-xl">
              Select a process fluid profile below to simulate the fluid's shear stress curve and analyze the corresponding impeller specifications required for full-scale trials.
            </p>

            <div className="flex gap-2">
              {(Object.keys(fluidData) as Array<keyof typeof fluidData>).map((type) => (
                <button
                  key={type}
                  onClick={() => setFluidType(type)}
                  className={`px-4 py-2.5 text-[10px] font-mono rounded-xl border tracking-wider transition-all cursor-pointer ${
                    fluidType === type
                      ? "bg-forest border-forest text-ivory shadow-sm font-semibold"
                      : "bg-stone/20 border-stone/60 text-charcoal hover:text-forest"
                  }`}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="border-t border-stone/30 pt-6 flex flex-col gap-3">
              <h4 className="font-display text-sm font-bold text-charcoal">
                {fluidData[fluidType].title}
              </h4>
              <p className="text-xs text-charcoal/80 leading-relaxed max-w-xl">
                {fluidData[fluidType].desc}
              </p>
              
              <div className="grid grid-cols-3 gap-4 font-mono text-[10px] text-left mt-2">
                <div className="p-3 bg-stone/20 border border-stone/40 rounded-lg">
                  <span className="text-sub block uppercase tracking-wider">Viscosity</span>
                  <span className="text-charcoal mt-1 block font-bold">{fluidData[fluidType].viscosityBehavior}</span>
                </div>
                <div className="p-3 bg-stone/20 border border-stone/40 rounded-lg">
                  <span className="text-sub block uppercase tracking-wider">Shear Effect</span>
                  <span className="text-charcoal mt-1 block font-bold">{fluidData[fluidType].shearRateEffect}</span>
                </div>
                <div className="p-3 bg-stone/20 border border-stone/40 rounded-lg">
                  <span className="text-sub block uppercase tracking-wider">Impeller Config</span>
                  <span className="text-charcoal mt-1 block font-bold">{fluidData[fluidType].impellerConfig}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right SVG Chart column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 border border-stone/45 bg-stone/20 rounded-2xl relative overflow-hidden">
            <span className="text-[9px] font-mono text-sub uppercase tracking-widest block mb-4">
              Torque vs Shear Stress Simulation
            </span>

            <svg viewBox="0 0 300 300" className="w-full max-w-[280px] h-auto overflow-visible">
              {/* Grid Lines */}
              <line x1="40" y1="40" x2="40" y2="260" stroke="var(--stone)" strokeWidth="1" strokeDasharray="3" />
              <line x1="40" y1="260" x2="260" y2="260" stroke="var(--stone)" strokeWidth="1" strokeDasharray="3" />
              
              {/* Axes Labels */}
              <text x="10" y="150" fill="var(--sub)" fontSize="9" fontFamily="monospace" transform="rotate(-90 10 150)" textAnchor="middle">
                TORQUE (N-m)
              </text>
              <text x="150" y="285" fill="var(--sub)" fontSize="9" fontFamily="monospace" textAnchor="middle">
                ROTATION VELOCITY (RPM)
              </text>

              {/* Chart border */}
              <path d="M 40 40 L 40 260 L 260 260" fill="none" stroke="var(--sub)" strokeWidth="1.5" />

              {/* Dynamic Animated Curve */}
              <motion.path
                d={fluidData[fluidType].path}
                fill="none"
                stroke="var(--forest)"
                strokeWidth="3.5"
                animate={{ d: fluidData[fluidType].path }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />

              {/* Dot animating at the end of the line */}
              <motion.circle
                cx={260}
                cy={fluidType === "newtonian" ? 40 : fluidType === "pseudoplastic" ? 140 : 40}
                r="5"
                fill="var(--champagne)"
                stroke="var(--forest)"
                strokeWidth="1.5"
                animate={{ 
                  cy: fluidType === "newtonian" ? 40 : fluidType === "pseudoplastic" ? 140 : 40
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </svg>
          </div>
        </div>

        {/* 2-Column Section details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-36 text-left">
          {/* Lab Testing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <div className="w-10 h-10 rounded-xl bg-forest/10 border border-forest/20 flex items-center justify-center text-forest">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-charcoal">
              Rheology & Formulation Testing
            </h3>
            <p className="text-sm text-charcoal/80 font-light leading-relaxed">
              Before fabricating large factory-scale blenders, we encourage clients to send material samples to our testing center. We perform batch trials under controlled pressure and temperature configurations.
            </p>
            <ul className="flex flex-col gap-3 mt-2 text-xs text-charcoal/80 font-light">
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span>Torque curve calculations across variable rotor velocities.</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span>Density and thermal transfer measurement under pressure.</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span>Agglomeration testing using shear choppers.</span>
              </li>
            </ul>
          </motion.div>

          {/* CFD Simulation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="w-10 h-10 rounded-xl bg-forest/10 border border-forest/20 flex items-center justify-center text-forest">
              <Settings2 className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-charcoal">
              Computational Fluid Dynamics (CFD)
            </h3>
            <p className="text-sm text-charcoal/80 font-light leading-relaxed">
              CFD modeling allows us to simulate the behavior of complex non-Newtonian fluids in a digital CAD environment. We compute velocity fields and identify potential stagnant zones.
            </p>
            <ul className="flex flex-col gap-3 mt-2 text-xs text-charcoal/80 font-light">
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span>Optimize blade pitches to minimize power draw requirements.</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span>Confirm solid suspension levels in tall agitated reactor shafts.</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span>Validate heat transfer limpet jacket parameters up to 350°C.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* CFD Scale-up methodology panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white p-8 md:p-10 rounded-card border border-stone/40 flex flex-col md:flex-row items-center gap-10 shadow-sm"
        >
          <div className="flex-grow text-left">
            <span className="text-[10px] font-mono text-sub uppercase tracking-wider block mb-2">
              Scale-up Protocol
            </span>
            <h3 className="font-display text-xl font-bold text-charcoal">
              Guaranteed Process Scale-up
            </h3>
            <p className="text-xs text-charcoal/80 font-light leading-relaxed mt-3 max-w-2xl">
              By combining laboratory test data (such as rheology curves and shear stresses) with CFD model scaling, we guarantee the mixing performance of the full production unit. This process verification protocol eliminates startup failures.
            </p>
          </div>
          <button
            onClick={() => triggerRFQModal("CFD Analysis & Consultation")}
            className="w-full md:w-auto px-6 py-3.5 border border-stone hover:border-stone bg-stone hover:bg-stone/85 text-charcoal font-semibold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer text-center flex-shrink-0 shadow-sm"
          >
            Request CFD consultation
          </button>
        </motion.div>
      </div>
    </div>
  );
}
