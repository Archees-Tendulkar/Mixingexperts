"use client";

import { INDUSTRIES, CASE_STUDIES } from "@/data/uniqueData";
import { Dna, FlaskConical, Flame, Utensils, CheckCircle2, ChevronRight, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

// Map icon strings to Lucide components
const iconMap: Record<string, LucideIcon> = {
  Capsule: Dna,
  Flask: FlaskConical,
  Flame: Flame,
  ChefHat: Utensils,
};

export default function IndustriesPage() {
  const triggerRFQModal = (productName = "") => {
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
            Industrial Sectors & Case Studies
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-charcoal leading-tight mb-6">
            Industries We Serve.
          </h1>
          <p className="text-charcoal/80 text-sm sm:text-base font-light leading-relaxed">
            Delivering customized mixing systems that solve critical viscosity, sterile, and pressure envelope challenges for global process operations.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-28">
          {INDUSTRIES.map((ind, idx) => {
            const IconComponent = iconMap[ind.icon] || FlaskConical;
            return (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-8 rounded-card border border-stone/40 flex flex-col gap-6 text-left relative overflow-hidden group hover:border-forest/30 shadow-sm transition-shadow duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-forest/5 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-forest/10 border border-forest/20 flex items-center justify-center text-forest">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-forest border border-forest/20 bg-forest/5 px-2 py-0.5 rounded-full font-semibold">
                    {ind.metric.split(" ")[0] || "Verified"} Performance
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-charcoal mb-2">
                    {ind.name}
                  </h3>
                  <p className="text-xs text-sub font-mono">Process Solutions</p>
                </div>

                <div className="flex flex-col gap-4 border-t border-stone/30 pt-6 text-xs">
                  <div>
                    <span className="text-sub font-mono uppercase tracking-wider block mb-1.5">
                      Process Challenges:
                    </span>
                    <p className="text-charcoal/80 font-light leading-relaxed">{ind.challenges}</p>
                  </div>
                  <div>
                    <span className="text-sub font-mono uppercase tracking-wider block mb-1.5">
                      Configured Hardware:
                    </span>
                    <p className="text-charcoal/80 font-light leading-relaxed">{ind.solutions}</p>
                  </div>
                  <div>
                    <span className="text-sub font-mono uppercase tracking-wider block mb-1.5">
                      Design Goals:
                    </span>
                    <p className="text-forest font-semibold leading-relaxed">{ind.metric}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Case Studies section */}
        <div className="border-t border-stone/30 pt-24">
          <div className="max-w-3xl mb-16 text-left">
            <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
              Real Process Deployments
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal leading-tight">
              Engineering Project Case Studies.
            </h2>
            <p className="text-xs text-sub font-light mt-3 leading-relaxed">
              Read how our engineers solved contamination, high-torque overload, and lump formation challenges in B2B plants.
            </p>
          </div>

          <div className="flex flex-col gap-10">
            {CASE_STUDIES.map((study) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-8 md:p-10 rounded-card border border-stone/40 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-forest/30 shadow-sm transition-colors"
              >
                {/* Client / Target info */}
                <div className="lg:col-span-4 text-left">
                  <span className="text-[10px] font-mono tracking-widest text-sub bg-stone/40 border border-stone/50 px-2.5 py-1 rounded">
                    {study.industry}
                  </span>
                  <h3 className="font-display text-lg font-bold text-charcoal mt-4">
                    {study.client}
                  </h3>
                  <span className="text-xs text-forest font-semibold font-mono block mt-1">
                    {study.title}
                  </span>
                </div>

                {/* Challenge & Solution details */}
                <div className="lg:col-span-8 flex flex-col gap-6 text-xs text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <span className="text-sub font-mono uppercase tracking-wider block mb-1.5">
                        Client Challenge:
                      </span>
                      <p className="text-charcoal/80 font-light leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="text-sub font-mono uppercase tracking-wider block mb-1.5">
                        Engineered Solution:
                      </span>
                      <p className="text-charcoal/80 font-light leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  <div className="border-t border-stone/20 pt-6 bg-forest/5 p-4 rounded-xl border border-forest/20 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-forest font-mono uppercase tracking-wider block mb-1">
                        Verified Operational Result:
                      </span>
                      <p className="text-charcoal/85 font-light leading-relaxed">{study.result}</p>
                    </div>
                  </div>

                  <div className="flex justify-end mt-2">
                    <button
                      onClick={() => triggerRFQModal(`RFQ inquiry referencing ${study.client} (${study.industry})`)}
                      className="text-xs font-semibold text-forest hover:text-forest-deep transition-colors tracking-wider uppercase inline-flex items-center gap-1.5 cursor-pointer font-bold"
                    >
                      <span>Inquire about similar setup</span>
                      <ChevronRight className="w-3.5 h-3.5 text-champagne" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
