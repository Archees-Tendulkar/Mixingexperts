"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShieldAlert, Award, FileText, ChevronRight } from "lucide-react";
import { PRODUCTS, Product } from "@/data/uniqueData";
import { motion } from "framer-motion";

export default function ServicesPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);

  const triggerRFQModal = (productName: string) => {
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Title */}
        <div className="max-w-3xl mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
            Industrial Processing Services & Hardware
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-charcoal leading-tight mb-6">
            Mixer Systems & Services.
          </h1>
          <p className="text-charcoal/80 text-sm sm:text-base font-light leading-relaxed">
            From pilot scale-up trials inside our Thane laboratories to conformant ASME pressure equipment manufacturing, we deliver end-to-end B2B process mixing confidence.
          </p>
        </div>

        {/* Core Services Section */}
        <div className="mb-32">
          <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-6 text-left">
            Engineering Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal text-left mb-16">
            Our Process Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Industrial Mixing Solutions",
                desc: "Conforming fabrication of heavy-duty kneaders, ribbon blenders, and bottom-entry reactors for critical chemicals.",
                cta: "Explore systems",
                anchor: "#catalog",
              },
              {
                title: "Laboratory Testing",
                desc: "Physical trials inside our Thane testing bays to measure torque curves and viscosity thresholds before production.",
                cta: "Book trial run",
                anchor: "/laboratory",
              },
              {
                title: "Process Development",
                desc: "CFD analysis and custom blade pitch calculations to optimize fluid dynamics and energy efficiency.",
                cta: "View development details",
                anchor: "/laboratory#cfd",
              },
              {
                title: "Engineering Consultancy",
                desc: "ASME pressure calculations, FEA structural stress validations, and custom process troubleshooting.",
                cta: "Consult our team",
                anchor: "/consultancy",
              },
              {
                title: "Mixer Selection",
                desc: "Matching target batch parameters against standard industrial frames using empirical scale-up mathematics.",
                cta: "Open calculator",
                anchor: "/consultancy#calculator",
              },
              {
                title: "Pilot Trials & Scale-up",
                desc: "Transitioning formulations from R&D scale up to high-capacity industrial outputs with full scale confidence.",
                cta: "Scale-up protocols",
                anchor: "/laboratory#scaleup",
              },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="bg-white border border-stone/40 p-8 rounded-card flex flex-col justify-between items-start text-left min-h-[220px] shadow-sm hover:shadow-md hover:border-forest/30 transition-all duration-300"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                    {service.title}
                  </h3>
                  <p className="text-xs text-sub leading-relaxed font-light mb-6">
                    {service.desc}
                  </p>
                </div>
                {service.anchor.startsWith("#") ? (
                  <a
                    href={service.anchor}
                    className="text-xs font-semibold text-forest hover:text-forest-deep transition-colors tracking-wider uppercase inline-flex items-center gap-1 mt-auto"
                  >
                    <span>{service.cta}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={service.anchor}
                    className="text-xs font-semibold text-forest hover:text-forest-deep transition-colors tracking-wider uppercase inline-flex items-center gap-1 mt-auto"
                  >
                    <span>{service.cta}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic Product Selector Tabs & Specs Sheet layout */}
        <div id="catalog" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12 scroll-mt-24">
          {/* Left: Product Selector Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-[10px] font-mono tracking-widest text-sub uppercase block mb-2 px-1 text-left">
              Select Series Category
            </span>
            {PRODUCTS.map((prod) => {
              const isSelected = selectedProduct.id === prod.id;
              return (
                <button
                  key={prod.id}
                  onClick={() => setSelectedProduct(prod)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                    isSelected
                      ? "bg-forest border-forest text-ivory shadow-sm"
                      : "bg-white hover:bg-stone/30 border-stone/50 text-charcoal"
                  }`}
                >
                  <span className={`text-[10px] font-mono tracking-wider block uppercase ${
                    isSelected ? "text-ivory/70" : "text-sub"
                  }`}>
                    {prod.category}
                  </span>
                  <span className="text-sm font-bold block">{prod.name}</span>
                  <span className={`text-[11px] font-mono block ${
                    isSelected ? "text-champagne font-semibold" : "text-sub"
                  }`}>{prod.series}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Specs Presentation */}
          <div className="lg:col-span-8 bg-white border border-stone/40 p-8 md:p-10 rounded-card flex flex-col gap-8 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-48 h-48 bg-forest/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-stone/30">
              <div className="text-left">
                <span className="text-xs font-mono tracking-widest text-sub bg-stone/45 px-3 py-1 rounded border border-stone/50">
                  {selectedProduct.category}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal mt-4">
                  {selectedProduct.name}
                </h2>
                <span className="text-xs font-mono text-forest font-semibold block mt-1">
                  {selectedProduct.series}
                </span>
              </div>
              <button
                onClick={() => triggerRFQModal(`${selectedProduct.name} (${selectedProduct.series})`)}
                className="w-full md:w-auto bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase px-6 py-3.5 rounded-xl cursor-pointer transition-colors"
              >
                Request Proposal
              </button>
            </div>

            {/* Product Visual */}
            <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden bg-stone/20 border border-stone/40 flex items-center justify-center">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                className="object-contain p-8 opacity-90"
              />
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded text-[10px] font-mono text-charcoal border border-stone/40">
                MOC: SS316L / Hastelloy / wear-hardfacing
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-3 text-left">
              <h3 className="font-display text-lg font-bold text-charcoal">Process Details</h3>
              <p className="text-sm text-charcoal/80 font-light leading-relaxed">
                {selectedProduct.description}
              </p>
            </div>

            {/* Impellers & Specs grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-stone/30 pt-8 text-left">
              {/* Impeller Types */}
              <div>
                <h4 className="text-xs font-mono text-sub tracking-wider uppercase mb-3">
                  Configurable Impeller Types:
                </h4>
                <ul className="flex flex-col gap-2">
                  {selectedProduct.impellerTypes.map((type, i) => (
                    <li key={i} className="flex gap-2 text-xs text-charcoal/80 font-light items-center">
                      <Check className="w-3.5 h-3.5 text-forest" />
                      <span>{type}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Operating Specs range */}
              <div>
                <h4 className="text-xs font-mono text-sub tracking-wider uppercase mb-3">
                  Operating Envelopes:
                </h4>
                <div className="flex flex-col gap-2.5">
                  <div className="flex justify-between text-xs border-b border-stone/20 pb-1.5">
                    <span className="text-sub font-light">Viscosity Window:</span>
                    <span className="text-charcoal font-semibold font-mono">{selectedProduct.viscosityRange.label}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-stone/20 pb-1.5">
                    <span className="text-sub font-light">Frame Capacities:</span>
                    <span className="text-charcoal font-semibold font-mono">{selectedProduct.volumeRange.label}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-sub font-light">Density Limit:</span>
                    <span className="text-charcoal font-semibold font-mono">{selectedProduct.densityRange.label}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Spec Sheet data table */}
            <div className="border-t border-stone/30 pt-8 flex flex-col gap-4 text-left">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-forest" />
                <h4 className="text-xs font-mono text-sub tracking-wider uppercase">
                  Technical Specifications Table
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(selectedProduct.techSpecs).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between items-center text-xs p-3 rounded-lg bg-stone/20 border border-stone/40"
                  >
                    <span className="text-sub font-light">{key}:</span>
                    <span className="text-charcoal font-semibold text-right ml-4">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Features bullet points */}
            <div className="border-t border-stone/30 pt-8 text-left">
              <h4 className="text-xs font-mono text-sub tracking-wider uppercase mb-4">
                Process Engineering Enhancements
              </h4>
              <ul className="flex flex-col gap-3">
                {selectedProduct.features.map((feat, i) => (
                  <li key={i} className="flex gap-3 text-xs text-charcoal/80 font-light leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest flex-shrink-0 mt-2" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
