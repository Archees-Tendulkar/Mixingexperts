"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sliders, CheckCircle2, ChevronRight, Calculator } from "lucide-react";
import { PRODUCTS, Product } from "@/data/uniqueData";

interface MatchResult {
  product: Product;
  score: number;
  reasons: string[];
}

export default function MixerCalculator() {
  const router = useRouter();
  const [processType, setProcessType] = useState("solid-solid");
  const [volume, setVolume] = useState<number>(1000);
  const [viscosity, setViscosity] = useState<number>(25000);
  const [results, setResults] = useState<MatchResult[] | null>(null);

  const calculateMatches = () => {
    const matches: MatchResult[] = [];

    for (const product of PRODUCTS) {
      let score = 0;
      const reasons: string[] = [];

      // Viscosity check
      if (viscosity >= product.viscosityRange.min && viscosity <= product.viscosityRange.max) {
        score += 40;
        reasons.push(
          `Viscosity of ${viscosity.toLocaleString()} cPs fits within the operating window of ${product.viscosityRange.label}.`
        );
      } else if (viscosity < product.viscosityRange.min && product.id === "liquid-agitator") {
        score += 30;
        reasons.push("Viscosity is lower than nominal range, which is fully supported by this agitator.");
      } else {
        reasons.push(`Viscosity is outside recommended range (${product.viscosityRange.label}).`);
      }

      // Volume check
      if (volume >= product.volumeRange.min && volume <= product.volumeRange.max) {
        score += 30;
        reasons.push(
          `Capacity of ${volume.toLocaleString()}L is fully supported by the ${product.series} frame size.`
        );
      } else {
        reasons.push(`Volume is outside standard frame limits (${product.volumeRange.label}). Custom design required.`);
      }

      // Process Type compatibility
      let processMatch = false;
      if (processType === "liquid-liquid" && product.category === "Agitators") {
        processMatch = true;
      } else if (processType === "solid-liquid" && (product.category === "Agitators" || product.id === "rotary-vacuum-dryer")) {
        processMatch = true;
      } else if (processType === "emulsion" && product.id === "liquid-agitator") {
        processMatch = true;
        score += 10;
      } else if (processType === "solid-solid" && product.category === "Blenders & Powder Mixers") {
        processMatch = true;
      } else if (processType === "high-viscosity" && product.category === "High Viscosity Mixers") {
        processMatch = true;
      }

      if (processMatch) {
        score += 30;
        reasons.push(`Process matches the core design application of this equipment.`);
      }

      if (score > 30) {
        matches.push({
          product,
          score,
          reasons,
        });
      }
    }

    // Sort by score descending
    matches.sort((a, b) => b.score - a.score);
    setResults(matches);
  };

  const triggerRFQModal = (productName: string) => {
    // Dispatch a custom event to open the RFQ modal with the configured product
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-charcoal">
      {/* Parameters Selector Panel */}
      <div className="lg:col-span-5 bg-white border border-stone/50 p-8 rounded-card flex flex-col gap-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-stone/30 pb-4">
          <Sliders className="w-5 h-5 text-forest" />
          <h3 className="font-display text-lg font-bold text-charcoal tracking-wide">
            Process Parameters
          </h3>
        </div>

        {/* Process Type */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono text-sub tracking-wider uppercase">
            Process Profile
          </label>
          <select
            value={processType}
            onChange={(e) => setProcessType(e.target.value)}
            className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
          >
            <option value="solid-solid">Powder / Solid Granule Blending</option>
            <option value="solid-liquid">Solid-Liquid Slurry / Dissolution</option>
            <option value="liquid-liquid">Low Viscosity Liquid Mixing</option>
            <option value="emulsion">Liquid-Liquid Emulsification</option>
            <option value="high-viscosity">High-Viscosity Kneading & Compounding</option>
          </select>
        </div>

        {/* Target Batch Volume */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-mono text-sub tracking-wider uppercase">
              Target Batch Capacity
            </label>
            <span className="text-xs font-mono text-forest font-semibold">{volume.toLocaleString()} Litres</span>
          </div>
          <input
            type="range"
            min="2"
            max="100000"
            step="10"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full h-1 bg-stone rounded-lg appearance-none cursor-pointer accent-forest"
          />
          <div className="flex justify-between text-[10px] text-sub font-mono">
            <span>2L (Lab Scale)</span>
            <span>100,000L (Plant Scale)</span>
          </div>
        </div>

        {/* Viscosity input */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-mono text-sub tracking-wider uppercase">
              Fluid Viscosity at Peak
            </label>
            <span className="text-xs font-mono text-forest font-semibold">{viscosity.toLocaleString()} cPs</span>
          </div>
          <input
            type="number"
            value={viscosity}
            onChange={(e) => setViscosity(Math.max(1, Number(e.target.value)))}
            className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-mono"
            placeholder="Viscosity in cPs (e.g. 10000)"
          />
          <span className="text-[10px] text-sub font-light leading-relaxed">
            *Reference: Water ~ 1 cPs, Honey ~ 10,000 cPs, Heavy Paste ~ 1,000,000 cPs.
          </span>
        </div>

        {/* Submit */}
        <button
          onClick={calculateMatches}
          className="w-full py-4 rounded-xl bg-forest hover:bg-forest-deep text-ivory font-semibold text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-sm"
        >
          <Calculator className="w-4 h-4 text-champagne" />
          <span>Calculate Alignment Index</span>
        </button>
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {results === null ? (
          <div className="h-[400px] border border-dashed border-stone/50 rounded-card flex flex-col items-center justify-center p-8 text-center bg-stone/20">
            <Sliders className="w-12 h-12 text-sub mb-4 stroke-1 animate-pulse" />
            <h4 className="font-display text-base font-bold text-charcoal mb-2">
              Ready for Simulation
            </h4>
            <p className="text-sm text-sub max-w-sm font-light">
              Adjust process parameters on the left and click &quot;Calculate Alignment Index&quot; to review the process equipment fits.
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="bg-red-50 border border-red-200 p-10 rounded-card text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-600 mb-2">
              ⚠️
            </div>
            <h4 className="font-display text-lg font-bold text-red-800">No Standard Matches Found</h4>
            <p className="text-sm text-charcoal/80 max-w-md font-light leading-relaxed">
              Your process requirements exceed our standardized design envelope. Our engineering department can design custom impellers, shafts, and vessels.
            </p>
            <button
              onClick={() => triggerRFQModal(`Custom Engineered System (${volume}L, ${viscosity}cPs)`)}
              className="mt-2 bg-forest hover:bg-forest-deep text-ivory font-semibold text-sm px-6 py-3 rounded-xl tracking-wider transition-colors cursor-pointer"
            >
              Request Custom Quote (RFQ)
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6 text-left">
            <h3 className="font-display text-xl font-semibold text-charcoal tracking-wide">
              We Found {results.length} Recommended Equipment System{results.length > 1 ? "s" : ""}
            </h3>
            <div className="flex flex-col gap-6">
              {results.map(({ product, score, reasons }) => {
                const isExcellent = score >= 80;
                return (
                  <div
                    key={product.id}
                    className="bg-white border border-stone/40 p-6 rounded-card flex flex-col md:flex-row gap-6 relative overflow-hidden group hover:border-forest/20 transition-all shadow-sm"
                  >
                    {/* Radial score glow */}
                    {isExcellent && (
                      <div className="absolute top-0 right-0 w-32 h-32 bg-forest/5 rounded-full blur-3xl pointer-events-none" />
                    )}

                    {/* Left: Product visual info */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between md:justify-start gap-4">
                          <span className="text-[10px] font-mono tracking-widest text-sub uppercase bg-stone/40 px-2.5 py-1 rounded">
                            {product.category}
                          </span>
                          <div
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-mono ${
                              isExcellent
                                ? "bg-forest/10 text-forest border border-forest/20"
                                : "bg-champagne/10 text-champagne border border-champagne/20"
                            }`}
                          >
                            <span>{score}% Index</span>
                            <span className="text-[10px] opacity-75">
                              ({isExcellent ? "Ideal Match" : "Compatible"})
                            </span>
                          </div>
                        </div>
                        <h4 className="font-display text-lg font-bold text-charcoal mt-4">
                          {product.name}
                        </h4>
                        <p className="text-xs font-mono text-sub mt-1">{product.series}</p>
                        <p className="text-sm text-charcoal/80 font-light mt-3 leading-relaxed">
                          {product.tagline}
                        </p>
                      </div>

                      {/* Matching reasons */}
                      <div className="mt-6 border-t border-stone/30 pt-4">
                        <span className="text-[11px] font-mono text-sub uppercase tracking-wider block mb-2">
                          Engineering Check:
                        </span>
                        <ul className="flex flex-col gap-2">
                          {reasons.map((r, i) => (
                            <li key={i} className="flex gap-2 text-xs text-charcoal/80 font-light">
                              <CheckCircle2 className="w-3.5 h-3.5 text-forest flex-shrink-0 mt-0.5" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex flex-row md:flex-col justify-between md:justify-end gap-3 border-t md:border-t-0 border-stone/20 pt-4 md:pt-0 md:pl-6 md:border-l md:w-44 flex-shrink-0">
                      <button
                        onClick={() => triggerRFQModal(`${product.name} (${product.series})`)}
                        className="flex-grow md:flex-grow-0 w-full py-3 bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
                      >
                        Request Quote
                      </button>
                      <button
                        onClick={() => {
                          window.location.hash = `#${product.id}`;
                          if (window.location.pathname !== "/services") {
                            router.push(`/services#${product.id}`);
                          }
                        }}
                        className="flex-grow md:flex-grow-0 w-full py-3 border border-stone/50 bg-stone hover:bg-stone/85 text-charcoal font-semibold text-xs tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Specifications</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>

  );
}
