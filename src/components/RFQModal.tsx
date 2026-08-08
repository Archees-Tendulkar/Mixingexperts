"use client";

import { useState, useEffect } from "react";
import { X, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface RFQData {
  id: string;
  date: string;
  product: string;
  company: string;
  name: string;
  email: string;
  phone: string;
  volume: string;
  viscosity: string;
  comments: string;
  status: "New" | "In Review" | "Contacted";
}

export default function RFQModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [volume, setVolume] = useState("");
  const [viscosity, setViscosity] = useState("");
  const [comments, setComments] = useState("");
  const [whatsappOpt, setWhatsappOpt] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedId, setSubmittedId] = useState("");

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent;
      setProduct(customEvent.detail?.productName || "");
      setIsOpen(true);
      setShowSuccess(false);
    };

    window.addEventListener("open-rfq", handleOpen);
    return () => window.removeEventListener("open-rfq", handleOpen);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!company || !name || !email || !phone) {
      alert("Please fill in all required fields (Company, Contact Name, Email, and Phone).");
      return;
    }

    const requestData = {
      product,
      company,
      name,
      email,
      phone,
      volume,
      viscosity,
      comments,
    };

    let rfqId = "RFQ-" + Date.now();

    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      });

      const resJson = await response.json();
      if (response.ok && resJson.id) {
        rfqId = resJson.id;
      }
    } catch (err) {
      console.warn("API route failed, falling back to local storage routing.", err);
    }

    // Mirror to localStorage
    const newRFQ: RFQData = {
      id: rfqId,
      date: new Date().toISOString(),
      product,
      company,
      name,
      email,
      phone,
      volume,
      viscosity,
      comments,
      status: "New",
    };

    const saved = localStorage.getItem("unique_inquiries");
    const inquiries = saved ? JSON.parse(saved) : [];
    inquiries.push(newRFQ);
    localStorage.setItem("unique_inquiries", JSON.stringify(inquiries));

    // Dispatch event to update dashboard if visible
    window.dispatchEvent(new Event("rfq-submitted"));

    setSubmittedId(rfqId);
    setShowSuccess(true);
  };

  const getWhatsAppLink = () => {
    const text = `Hi Unique Mixers, I just submitted an RFQ for ${product}. Details: Company - ${company}, Contact - ${name}, Volume - ${volume}L, Viscosity - ${viscosity}cPs. Please send a quote. Reference ID: ${submittedId}`;
    return `https://wa.me/919833669922?text=${encodeURIComponent(text)}`;
  };

  const handleClose = () => {
    setIsOpen(false);
    setShowSuccess(false);
    // Reset state
    setCompany("");
    setName("");
    setEmail("");
    setPhone("");
    setVolume("");
    setViscosity("");
    setComments("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-2xl bg-white border border-stone/50 rounded-card overflow-hidden shadow-xl relative z-10 text-charcoal"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-stone/30 bg-stone/20 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-charcoal tracking-wide">
                  Process Equipment Specification (RFQ)
                </h3>
                <p className="text-xs text-sub mt-1 font-mono">
                  Conforms to ASME Section VIII & PED codes
                </p>
              </div>
              <button
                onClick={handleClose}
                className="p-1.5 rounded-full border border-stone/40 hover:border-stone bg-stone/30 hover:bg-stone/50 text-charcoal/80 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Success screen */}
            {showSuccess ? (
              <div className="p-10 text-center flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-forest/10 border border-forest/20 flex items-center justify-center text-forest mb-2">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-display text-xl font-bold text-charcoal">
                    RFQ Submitted Successfully!
                  </h4>
                  <p className="text-xs font-mono text-sub">
                    Reference ID: <span className="text-forest font-semibold">{submittedId}</span>
                  </p>
                </div>
                <p className="text-sm text-sub max-w-md font-light leading-relaxed">
                  Our B2B process design team will review your specifications, perform fluid dynamics models, and return a full technical proposal with torque calculations within 24 hours.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-4">
                  {whatsappOpt && (
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleClose}
                      className="w-full sm:w-auto bg-[#25d366] hover:bg-[#20ba5a] text-white font-semibold text-xs tracking-wider uppercase px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat on WhatsApp Now</span>
                    </a>
                  )}
                  <button
                    onClick={handleClose}
                    className="w-full sm:w-auto px-6 py-3.5 bg-stone hover:bg-stone/80 border border-stone/50 text-charcoal font-semibold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer text-center"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              /* Request Form */
              <form onSubmit={handleSubmit} className="p-8 max-h-[70vh] overflow-y-auto flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Prefilled Product */}
                  <div className="md:col-span-2 flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Target Equipment Configuration
                    </label>
                    <input
                      type="text"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-medium"
                      placeholder="e.g. Z-Blade Sigma Kneader SM-3000"
                    />
                  </div>

                  {/* Company */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                      placeholder="e.g. Pfizer India"
                    />
                  </div>

                  {/* Contact Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Contact Engineer Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                      placeholder="e.g. Dr. Sandeep Patil"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Phone Number (include Country Code) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                      placeholder="+91 98200 12345"
                    />
                  </div>

                  {/* Operating Volume */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Target Volume (Litres)
                    </label>
                    <input
                      type="text"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-mono"
                      placeholder="e.g. 5000"
                    />
                  </div>

                  {/* Viscosity */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Process Viscosity (cPs)
                    </label>
                    <input
                      type="text"
                      value={viscosity}
                      onChange={(e) => setViscosity(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-mono"
                      placeholder="e.g. 25000"
                    />
                  </div>

                  {/* Comments */}
                  <div className="md:col-span-2 flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Technical Requirements / Material Properties
                    </label>
                    <textarea
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      rows={3}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-light leading-relaxed"
                      placeholder="Specify impeller choices, high heat details, Hastelloy coatings, or clean-in-place specs."
                    />
                  </div>
                </div>

                {/* WhatsApp Check */}
                <div className="flex items-center gap-3 mt-2 bg-stone/25 border border-stone/50 p-4 rounded-xl">
                  <input
                    type="checkbox"
                    id="rfq-whatsapp-opt"
                    checked={whatsappOpt}
                    onChange={(e) => setWhatsappOpt(e.target.checked)}
                    className="w-4 h-4 accent-forest rounded cursor-pointer"
                  />
                  <label htmlFor="rfq-whatsapp-opt" className="text-xs text-sub font-light cursor-pointer select-none">
                    Receive confirmation and project engineering follow-ups instantly on WhatsApp.
                  </label>
                </div>

                {/* Form Submit */}
                <div className="flex gap-4 items-center justify-end mt-4 border-t border-stone/30 pt-6">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-6 py-3.5 bg-stone hover:bg-stone/85 text-charcoal font-semibold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3.5 bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-sm"
                  >
                    <Send className="w-4 h-4 text-champagne" />
                    <span>Submit Specification Sheet</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
