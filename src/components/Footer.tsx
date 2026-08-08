"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Award, Compass, Shield, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(pathname !== "/");
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Synchronize layout visibility during page render changes
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setVisible(pathname !== "/");
  }

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const handleEntered = () => setVisible(true);
    const handleExited = () => setVisible(false);

    window.addEventListener("hero-entered", handleEntered);
    window.addEventListener("hero-exited", handleExited);

    return () => {
      window.removeEventListener("hero-entered", handleEntered);
      window.removeEventListener("hero-exited", handleExited);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory pt-28 pb-10 mt-auto">
      {/* Massive Watermark Text */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center select-none">
        <span className="text-display text-[clamp(6rem,18vw,18rem)] text-ivory/[0.04] tracking-tight leading-none font-bold block">
          UNIQUE MIXERS
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          {/* Brand Col */}
          <div className="flex flex-col gap-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center text-ivory">
                <span className="font-mono text-sm font-bold tracking-tighter">UM</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-widest text-ivory leading-none">
                  UNIQUE MIXERS
                </span>
                <span className="text-[9px] text-ivory/40 tracking-[0.25em] font-mono leading-none mt-1">
                  PROCESS ENGINEERING
                </span>
              </div>
            </div>
            <p className="text-sm text-ivory/60 font-light leading-relaxed max-w-sm">
              Designing and fabricating B2B high-viscosity kneaders, blenders, and sterile reactor vessels conforming to global engineering codes since 1979.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-ivory/10 bg-white/5 flex items-center justify-center text-ivory/40 hover:text-champagne transition-colors" title="ASME Certified">
                <Shield className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full border border-ivory/10 bg-white/5 flex items-center justify-center text-ivory/40 hover:text-champagne transition-colors" title="ISO 9001 Quality">
                <Award className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full border border-ivory/10 bg-white/5 flex items-center justify-center text-ivory/40 hover:text-champagne transition-colors" title="Export Certified">
                <Compass className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Mixing Equipment */}
          <div className="relative z-10">
            <h4 className="text-xs font-mono tracking-[0.3em] text-ivory/40 uppercase mb-6">
              Mixing Systems
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/services#sigma-mixer" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  Heavy-Duty Z-Blade Sigma Kneader
                </Link>
              </li>
              <li>
                <Link href="/services#plough-shear-mixer" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  High-Speed Plough Shear Mixer
                </Link>
              </li>
              <li>
                <Link href="/services#ribbon-blender" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  Industrial Ribbon Blender
                </Link>
              </li>
              <li>
                <Link href="/services#liquid-agitator" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  CFD Fluid Agitator & Reactors
                </Link>
              </li>
              <li>
                <Link href="/services#rotary-vacuum-dryer" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  Rotary Vacuum Dryer (RVD)
                </Link>
              </li>
              <li>
                <Link href="/services#aseptic-magnetic-mixer" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  Bottom-Entry Sterile Magnetic Mixer
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="relative z-10">
            <h4 className="text-xs font-mono tracking-[0.3em] text-ivory/40 uppercase mb-6">
              Engineering Links
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/about" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  About Our Facilities
                </Link>
              </li>
              <li>
                <Link href="/laboratory" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  R&D Testing Laboratory
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  Sectors Served & Case Studies
                </Link>
              </li>
              <li>
                <Link href="/consultancy" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  Engineering Consultancy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-ivory/80 hover:text-champagne transition-colors font-light">
                  RFQ Specification Sheet
                </Link>
              </li>
            </ul>
          </div>

          {/* Headquarters */}
          <div className="relative z-10">
            <h4 className="text-xs font-mono tracking-[0.3em] text-ivory/40 uppercase mb-6">
              Contact / Headquarters
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 text-sm text-ivory/60 font-light items-start">
                <MapPin className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
                <span>
                  Plot No. A-244, Road No. 33, Wagle Industrial Estate, Thane (W) - 400604, Maharashtra, India.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-ivory/60 font-light items-center">
                <Phone className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>+91 22 2582 2345 / 2580 9876</span>
              </li>
              <li className="flex gap-3 text-sm text-ivory/60 font-light items-center">
                <Mail className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>engineering@uniquemixers.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50">
          <p className="font-mono">
            &copy; {new Date().getFullYear()} Unique Mixers &amp; Furnaces Pvt. Ltd. Designed with precision.
          </p>
          <div className="flex gap-6 font-mono">
            <span className="hover:text-champagne cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-champagne cursor-pointer transition-colors">Terms &amp; Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

