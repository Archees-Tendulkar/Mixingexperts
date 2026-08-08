"use client";

import { useState } from "react";
import { Send, CheckCircle2, MessageSquare, Mail, Phone, MapPin } from "lucide-react";
import { PRODUCTS } from "@/data/uniqueData";

export default function ContactPage() {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!company || !name || !email || !phone) {
      alert("Please fill in all required fields (Company, Contact Name, Email, and Phone).");
      return;
    }

    const requestData = {
      product: product || "General Process Consultation",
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

    // Mirror to localStorage so it is immediately visible in dashboard
    const newRFQ = {
      id: rfqId,
      date: new Date().toISOString(),
      product: requestData.product,
      company,
      name,
      email,
      phone,
      volume,
      viscosity,
      comments,
      status: "New" as const,
    };

    const saved = localStorage.getItem("unique_inquiries");
    const inquiries = saved ? JSON.parse(saved) : [];
    inquiries.push(newRFQ);
    localStorage.setItem("unique_inquiries", JSON.stringify(inquiries));
    window.dispatchEvent(new Event("rfq-submitted"));

    setSubmittedId(rfqId);
    setShowSuccess(true);
  };

  const getWhatsAppLink = () => {
    const text = `Hi Unique Mixers, I just submitted an RFQ. Details: Company - ${company}, Contact - ${name}, Product - ${product || "General Enquiry"}. Reference ID: ${submittedId}`;
    return `https://wa.me/919833669922?text=${encodeURIComponent(text)}`;
  };

  const handleReset = () => {
    setShowSuccess(false);
    setProduct("");
    setCompany("");
    setName("");
    setEmail("");
    setPhone("");
    setVolume("");
    setViscosity("");
    setComments("");
  };

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-mono tracking-[0.25em] text-sub uppercase block mb-4">
            Get in touch
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-charcoal leading-tight mb-6">
            Start Your Consultation.
          </h1>
          <p className="text-charcoal/80 text-sm sm:text-base font-light leading-relaxed">
            Submit your material parameters directly to our Thane design engineers. We will analyze your inputs and reply with an official quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-10 text-left">
            {/* Headquarters details */}
            <div className="flex flex-col gap-6">
              <h3 className="font-display text-lg font-bold text-charcoal tracking-wide">
                Design Headquarters
              </h3>
              <div className="flex gap-4 items-start text-sm text-charcoal/85 font-light">
                <MapPin className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                <span>
                  Plot No. A-244, Road No. 33, Wagle Industrial Estate, Thane (W) - 400604, Maharashtra, India.
                </span>
              </div>
              <div className="flex gap-4 items-center text-sm text-charcoal/85 font-light">
                <Phone className="w-4 h-4 text-forest flex-shrink-0" />
                <span>+91 22 2582 2345 / 2580 9876</span>
              </div>
              <div className="flex gap-4 items-center text-sm text-charcoal/85 font-light">
                <Mail className="w-4 h-4 text-forest flex-shrink-0" />
                <span>engineering@uniquemixers.com</span>
              </div>
            </div>

            {/* Fab facility details */}
            <div className="flex flex-col gap-6 border-t border-stone/30 pt-10">
              <h3 className="font-display text-lg font-bold text-charcoal tracking-wide">
                Fabrication Facility
              </h3>
              <div className="flex gap-4 items-start text-sm text-charcoal/85 font-light">
                <MapPin className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                <span>
                  Sector 8, Rabale, MIDC Industrial Area, Navi Mumbai - 400701, Maharashtra, India.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Inline RFQ Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-card border border-stone/40 shadow-sm animate-fade-in">
            {showSuccess ? (
              <div className="text-center flex flex-col items-center gap-6 py-8">
                <div className="w-16 h-16 rounded-full bg-forest/10 border border-forest/20 flex items-center justify-center text-forest mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-display text-xl font-bold text-charcoal">
                    Form Submitted Successfully!
                  </h4>
                  <p className="text-xs font-mono text-sub">
                    Reference ID: <span className="text-forest font-semibold">{submittedId}</span>
                  </p>
                </div>
                <p className="text-xs text-charcoal/80 max-w-md font-light leading-relaxed">
                  We have recorded your parameters. An engineer will follow up with torque ratings and drawings shortly.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-4">
                  {whatsappOpt && (
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto bg-[#25d366] hover:bg-[#20ba5a] text-black font-semibold text-xs tracking-wider uppercase px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4 text-black" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  )}
                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-6 py-3.5 bg-stone hover:bg-stone/85 border border-stone/50 text-charcoal font-semibold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer text-center"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                <h3 className="font-display text-lg font-bold text-charcoal mb-2">
                  Technical RFQ Sheet
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Product */}
                  <div className="sm:col-span-2 flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Select Equipment System
                    </label>
                    <select
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                    >
                      <option value="">General Machinery Consultation</option>
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={`${p.name} (${p.series})`}>
                          {p.name}
                        </option>
                      ))}
                    </select>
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
                      placeholder="e.g. Serum Institute"
                    />
                  </div>

                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                      placeholder="e.g. Ms. Neha Kulkarni"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                      placeholder="engineer@company.com"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors"
                      placeholder="+91 99200 11223"
                    />
                  </div>

                  {/* Volume */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Batch Volume (L)
                    </label>
                    <input
                      type="text"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-mono"
                      placeholder="e.g. 500"
                    />
                  </div>

                  {/* Viscosity */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Max Viscosity (cPs)
                    </label>
                    <input
                      type="text"
                      value={viscosity}
                      onChange={(e) => setViscosity(e.target.value)}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-mono"
                      placeholder="e.g. 1.2"
                    />
                  </div>

                  {/* Comments */}
                  <div className="sm:col-span-2 flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                      Fluid details / Metallurgy
                    </label>
                    <textarea
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      rows={3}
                      className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-light"
                      placeholder="e.g. Levitating impeller for biological vaccine holding tanks. Require Ra < 0.28 surface polish."
                    />
                  </div>
                </div>

                {/* WhatsApp Check */}
                <div className="flex items-center gap-3 mt-2 bg-stone/20 border border-stone/40 p-4 rounded-xl">
                  <input
                    type="checkbox"
                    id="whatsapp-opt"
                    checked={whatsappOpt}
                    onChange={(e) => setWhatsappOpt(e.target.checked)}
                    className="w-4 h-4 accent-forest rounded cursor-pointer"
                  />
                  <label htmlFor="whatsapp-opt" className="text-xs text-charcoal/80 font-light cursor-pointer select-none">
                    Receive confirmation and project engineering follow-ups instantly on WhatsApp.
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="w-4 h-4 text-champagne" />
                  <span>Submit Specifications Sheet</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
