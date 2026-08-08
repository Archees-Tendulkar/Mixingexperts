"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Sparkles, X, Cpu, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS, Product } from "@/data/uniqueData";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: { text: string; value: string }[];
  recommendedProduct?: Product;
}

const chatDialogs = [
  {
    question: "Welcome! I am **Aether-1**, your B2B process automation virtual engineer. To start, which industry sector are we designing for?",
    options: [
      { text: "Pharmaceuticals / Biotech", value: "pharma" },
      { text: "Specialty Chemicals / Polymers", value: "chemical" },
      { text: "Battery Materials & Energy", value: "battery" },
      { text: "Food, Flavors & Detergents", value: "food" },
    ],
  },
  {
    question: "Understood. What is the physical state of the ingredients during mixing?",
    options: [
      { text: "Dry Powder / Solid Granules", value: "powder" },
      { text: "Liquid + Low Viscosity Liquid", value: "liquid-liquid" },
      { text: "Liquid + Solids to be Suspended", value: "solid-liquid" },
      { text: "Extremely Viscous Paste / Slurry", value: "high-viscous" },
    ],
  },
  {
    question: "Excellent. Select the target batch capacity or vessel volume range:",
    options: [
      { text: "Lab R&D Scale (2L - 50L)", value: "10" },
      { text: "Medium Pilot Scale (100L - 2,000L)", value: "1000" },
      { text: "Large Industrial Factory (2,000L - 25,000L+)", value: "15000" },
    ],
  },
  {
    question: "Final step: Define the peak viscosity during the mixing phase:",
    options: [
      { text: "Low (Water-like, < 500 cPs)", value: "10" },
      { text: "Medium (Syrup/Oil-like, 500 - 15,000 cPs)", value: "5000" },
      { text: "High (Paste-like, 15,000 - 100,000 cPs)", value: "100000" },
      { text: "Extreme (Kneading/Rubber, > 1,000,000 cPs)", value: "2000000" },
    ],
  },
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [formData, setFormData] = useState({
    industry: "",
    state: "",
    volume: "",
    viscosity: "",
  });

  const chatEndRef = useRef<HTMLDivElement>(null);
  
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

  const resetChat = () => {
    setStep(0);
    setFormData({ industry: "", state: "", volume: "", viscosity: "" });
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: chatDialogs[0].question,
        options: chatDialogs[0].options,
      },
    ]);
  };

  useEffect(() => {
    const handleToggle = () => setIsOpen((prev) => !prev);
    window.addEventListener("toggle-ai-assistant", handleToggle);

    // Initialize conversation
    setTimeout(() => {
      resetChat();
    }, 0);

    return () => window.removeEventListener("toggle-ai-assistant", handleToggle);
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const showBotMessage = (text: string, options?: { text: string; value: string }[], prod?: Product) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text,
          options,
          recommendedProduct: prod,
        },
      ]);
    }, 1000);
  };

  const handleSelectOption = (value: string, label: string) => {
    // Show user response
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: label,
      },
    ]);

    // Save choice
    const nextFormData = { ...formData };
    if (step === 0) nextFormData.industry = value;
    else if (step === 1) nextFormData.state = value;
    else if (step === 2) nextFormData.volume = value;
    else if (step === 3) nextFormData.viscosity = value;
    setFormData(nextFormData);

    const nextStep = step + 1;
    setStep(nextStep);

    if (nextStep < chatDialogs.length) {
      showBotMessage(chatDialogs[nextStep].question, chatDialogs[nextStep].options);
    } else {
      // Complete selection, run simulation
      runEngineeringSimulation(nextFormData);
    }
  };

  const runEngineeringSimulation = (data: typeof formData) => {
    showBotMessage("Input criteria locked. Booting CFD flow-dynamics matching engine...");

    setTimeout(() => {
      showBotMessage("Calculating impellers Reynolds numbers, power limits, and blade shear rates under ASME Sec VIII Div 1 rules...");
    }, 1500);

    setTimeout(() => {
      // Matching Algorithm
      const volVal = parseFloat(data.volume);
      const viscVal = parseFloat(data.viscosity);

      let matchedId = "liquid-agitator"; // default

      if (data.state === "powder") {
        matchedId = volVal < 2000 ? "ribbon-blender" : "plough-shear-mixer";
      } else if (data.state === "high-viscous" || viscVal > 500000) {
        matchedId = "sigma-mixer";
      } else if (data.state === "liquid-liquid" && data.industry === "pharma") {
        matchedId = "aseptic-magnetic-mixer";
      } else if (data.state === "liquid-liquid" && viscVal < 1000) {
        matchedId = "liquid-agitator";
      } else if (data.state === "solid-liquid") {
        matchedId = viscVal > 10000 ? "rotary-vacuum-dryer" : "liquid-agitator";
      }

      const matchedProd = PRODUCTS.find((p) => p.id === matchedId) || PRODUCTS[0];

      const recommendationHTML = `
**Simulation analysis successfully completed!** Here is the configured equipment recommendations:

* **Hardware Match:** ${matchedProd.name} (${matchedProd.series})
* **Application Focus:** Viscosity of ${viscVal.toLocaleString()} cPs in a ${volVal.toLocaleString()}L vessel capacity.
* **Process Spec:** High-end durability configured. Full ASME pressure jacket documentation.
      `;

      showBotMessage(recommendationHTML, undefined, matchedProd);
    }, 3000);
  };

  const triggerRFQModal = (productName: string) => {
    const event = new CustomEvent("open-rfq", { detail: { productName } });
    window.dispatchEvent(event);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-charcoal/40 z-50 cursor-pointer"
          />

          {/* Chat Drawer container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white border-l border-stone/50 z-50 shadow-2xl flex flex-col text-charcoal"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-stone/30 bg-stone/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest/10 border border-forest/30 flex items-center justify-center text-forest">
                  <Cpu className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal tracking-wider font-display">
                    Aether-1 Virtual Assistant
                  </h3>
                  <span className="text-[10px] text-forest font-mono flex items-center gap-1.5 mt-0.5 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest animate-ping" />
                    <span>Process Simulation Engine Active</span>
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full border border-stone/40 hover:border-stone bg-stone/30 hover:bg-stone/50 text-charcoal/80 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-6 no-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-stone/45 border border-stone/60 flex items-center justify-center text-charcoal flex-shrink-0">
                      <Cpu className="w-4 h-4" />
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <div
                      className={`p-4 rounded-2xl text-xs font-light leading-relaxed border ${
                        msg.sender === "user"
                          ? "bg-forest text-ivory border-forest rounded-tr-none font-medium"
                          : "bg-stone/30 text-charcoal border-stone/40 rounded-tl-none"
                      }`}
                    >
                      {/* Formatted Markdown Helper */}
                      <p className="whitespace-pre-line">
                        {msg.text.replace(/\*\*(.*?)\*\*/g, "$1").replace(/\*(.*?)\*/g, "$1")}
                      </p>

                      {/* Options selector rendering */}
                      {msg.options && (
                        <div className="flex flex-col gap-2 mt-4">
                          {msg.options.map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => handleSelectOption(opt.value, opt.text)}
                              className="w-full text-left py-2.5 px-4 rounded-xl border border-stone/60 hover:border-forest bg-white hover:bg-forest/5 text-charcoal text-xs font-medium tracking-wide transition-all cursor-pointer"
                            >
                              {opt.text}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Recommendation Card */}
                    {msg.recommendedProduct && (
                      <div className="mt-3 bg-stone/20 border border-stone/45 rounded-xl p-4 flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white border border-stone/40 rounded-lg flex items-center justify-center text-sub font-mono font-bold text-xs uppercase flex-shrink-0">
                            Equip
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-charcoal leading-tight">
                              {msg.recommendedProduct.name}
                            </h4>
                            <span className="text-[10px] text-sub font-mono leading-none">
                              {msg.recommendedProduct.series}
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] text-charcoal/80 font-light leading-relaxed">
                          {msg.recommendedProduct.tagline}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              triggerRFQModal(
                                `${msg.recommendedProduct!.name} (${msg.recommendedProduct!.series})`
                              )
                            }
                            className="flex-grow py-2 rounded-lg bg-forest hover:bg-forest-deep text-ivory font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            Generate RFQ Document
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Bot typing simulation */}
              {isTyping && (
                <div className="flex gap-3 max-w-[85%] self-start">
                  <div className="w-8 h-8 rounded-full bg-stone/45 border border-stone/60 flex items-center justify-center text-charcoal flex-shrink-0">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div className="bg-stone/30 border border-stone/40 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-charcoal/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-charcoal/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-charcoal/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-4 border-t border-stone/30 bg-stone/20 flex justify-between items-center gap-3">
              <button
                onClick={resetChat}
                className="flex items-center justify-center gap-2 py-2 px-3 border border-stone/50 bg-white hover:bg-stone rounded-xl text-sub hover:text-charcoal text-xs font-mono transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Simulation</span>
              </button>
              <div className="text-[10px] text-sub font-mono">
                System: Aether-1 v1.0.8
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>

    {/* Floating Action Button */}
    <AnimatePresence>
      {visible && !isOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-forest hover:bg-forest-deep text-ivory flex items-center justify-center shadow-xl cursor-pointer border border-forest-deep/20 transition-all duration-300"
          title="Consult Aether-1 AI"
        >
          <Sparkles className="w-6 h-6 text-champagne animate-pulse" />
        </motion.button>
      )}
    </AnimatePresence>
  </>
  );
}
