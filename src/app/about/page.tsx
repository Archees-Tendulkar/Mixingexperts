"use client";

import Image from "next/image";
import { ShieldCheck, Award, Factory, HelpCircle, FileCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/data/uniqueData";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 relative overflow-hidden bg-ivory">
      {/* Background visual element */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
            Our Legacy & Infrastructure
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-charcoal leading-tight mb-8">
            Precision Over <br />
            Four Decades.
          </h1>
          <p className="text-charcoal/80 text-base font-light leading-relaxed">
            Unique Mixers & Furnaces was established in 1979 in Thane, Maharashtra. Since then, we have grown into a high-end B2B manufacturer of customized process blending hardware, pressure reactors, and complex mixing solutions.
          </p>
        </div>

        {/* Big Industrial Hero Image */}
        <div className="relative h-[300px] md:h-[500px] w-full rounded-card overflow-hidden border border-stone/40 mb-24 shadow-sm">
          <Image
            src="/assets/manufacturing_facility.png"
            alt="Unique Mixers Fabrication Facility"
            fill
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="text-left">
              <span className="text-xs font-mono text-champagne uppercase tracking-widest block mb-1">
                Navi Mumbai Plant
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                ASME Certified Heavy Fabrication Bay
              </h3>
            </div>
            <div className="text-xs text-ivory/80 font-mono bg-black/40 px-4 py-2 rounded border border-white/10">
              Capacity: Up to 100,000L Reactor Vessels
            </div>
          </div>
        </div>

        {/* Narrative columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 text-left">
          <div className="flex flex-col gap-6">
            <span className="text-xs font-mono tracking-widest text-sub uppercase block">
              01 / Core Competence
            </span>
            <h3 className="font-display text-2xl font-bold text-charcoal">
              Apple Meets Rolls Royce Engineering Principles
            </h3>
            <p className="text-sm text-charcoal/80 font-light leading-relaxed">
              We design mixers that operate flawlessly under intense conditions. The shafts are calculated for critical frequency limits to prevent vibration, and every weld is qualification-tested for chemical corrosion limits. Our surface polishing achieves less than 0.28 Ra microns for biological sterility.
            </p>
            <p className="text-sm text-charcoal/80 font-light leading-relaxed">
              It is not enough for our systems to work; they must look pristine. We use mirror-polished stainless steel jackets, electropolishing, and integrated double cartridge mechanical seal assemblies that minimize downtime.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <span className="text-xs font-mono tracking-widest text-sub uppercase block">
              02 / Code Fabrication
            </span>
            <h3 className="font-display text-2xl font-bold text-charcoal">
              Coded Pressure Vessel Welds
            </h3>
            <p className="text-sm text-charcoal/80 font-light leading-relaxed">
              Our welding technicians are qualified under ASME Section IX standards. We work with premium materials of construction including SS316L, Hastelloy C-276, Titanium cladding, and wear-resistant Tungsten carbide plating for highly abrasive slurry mixing.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-4">
              <div className="flex items-start gap-3">
                <Factory className="w-5 h-5 text-forest mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-charcoal">Thane HQ Facility</h4>
                  <p className="text-[11px] text-sub font-light mt-1">Design office & testing laboratory.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-forest mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-charcoal">QA/QC Inspections</h4>
                  <p className="text-[11px] text-sub font-light mt-1">Lloyds, TUV, and SGS inspections certified.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="border-t border-stone/30 pt-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono tracking-widest text-sub uppercase block mb-3">
              Verification Standards
            </span>
            <h2 className="font-display text-3xl font-extrabold text-charcoal">
              Compliance Dossiers
            </h2>
            <p className="text-xs text-sub font-light mt-3 leading-relaxed">
              We ship each process mixer with a full technical documentation dossier containing MTCs, NDT test reports, surface roughness profile reports, and welder certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="bg-white p-8 rounded-card border border-stone/40 flex gap-6 items-start text-left hover:border-forest/20 shadow-sm transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-forest/10 border border-forest/20 flex items-center justify-center text-forest flex-shrink-0">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-base font-bold text-charcoal">
                      {cert.name}
                    </h3>
                    <span className="text-[9px] font-mono text-sub uppercase tracking-wider bg-stone/40 px-2 py-0.5 rounded border border-stone/50">
                      Verified
                    </span>
                  </div>
                  <span className="text-xs text-forest font-mono mt-1.5 block">
                    {cert.body}
                  </span>
                  <p className="text-xs text-charcoal/80 font-light mt-3 leading-relaxed">
                    {cert.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
