"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Menu, X, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/laboratory", label: "Laboratory" },
  { href: "/industries", label: "Industries" },
  { href: "/consultancy", label: "Consultancy" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [visible, setVisible] = useState(pathname !== "/");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show/Hide Navbar dynamically based on hero entry state on Home page
  useEffect(() => {
    if (pathname !== "/") {
      setVisible(true);
    } else {
      setVisible(false);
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

  // Close mobile menu on page transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const triggerAIAssistant = () => {
    window.dispatchEvent(new Event("toggle-ai-assistant"));
  };

  const triggerRFQModal = (productName = "") => {
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  return (
    <>
      <motion.header
        initial={{ y: pathname === "/" ? -100 : 0 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[padding,background-color] duration-300 ${
          scrolled
            ? "glass-navbar py-4 shadow-sm"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center text-ivory relative overflow-hidden">
              <span className="font-mono text-sm font-bold tracking-tighter">UM</span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-widest text-charcoal leading-none">
                UNIQUE MIXERS
              </span>
              <span className="text-[9px] text-sub tracking-[0.25em] font-mono leading-none mt-1">
                PROCESS ENGINEERING
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-2 ${
                    isActive ? "text-forest" : "text-charcoal/80 hover:text-forest"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-forest rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => triggerRFQModal()}
              className="bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-full cursor-pointer transition-colors shadow-sm"
            >
              Request Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal/80 hover:text-forest transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-40 glass-navbar border-b border-stone/50 lg:hidden shadow-lg overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base font-semibold tracking-wide py-2 border-b border-stone/20 ${
                    pathname === link.href ? "text-forest" : "text-charcoal"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTimeout(() => triggerRFQModal(), 300);
                  }}
                  className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-forest hover:bg-forest-deep text-ivory text-sm font-semibold tracking-wider cursor-pointer transition-colors"
                >
                  Request Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

