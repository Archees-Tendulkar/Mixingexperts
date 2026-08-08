"use client";

import { useState, useEffect } from "react";
import { Search, Download, Trash2, Mail, Phone, Layers, Terminal } from "lucide-react";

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

const mockInquiries: RFQData[] = [
  {
    id: "RFQ-1719169200000",
    date: "2026-06-21T10:30:00.000Z",
    product: "Rotary Vacuum Dryer (Series RVD-1000)",
    company: "AstraZeneca India",
    name: "Dr. Sandeep Patil",
    email: "sandeep.patil@astrazeneca.com",
    phone: "+91 98201 23456",
    volume: "5000",
    viscosity: "25000",
    comments: "Need high polishing finish (Ra < 0.3 micron) for sterile processing. Double mechanical seal with thermo-siphon barrier system.",
    status: "Contacted"
  },
  {
    id: "RFQ-1719212400000",
    date: "2026-06-22T14:45:00.000Z",
    product: "High-Speed Plough Shear Mixer (Series PSM-6000)",
    company: "Tata Chemicals Ltd.",
    name: "Mr. Rajeev Mehta",
    email: "rmehta@tatachemicals.com",
    phone: "+91 91678 98765",
    volume: "2500",
    viscosity: "Solid Powder",
    comments: "For heavy metal oxides powder blending. Requesting wear-resistant plating (Tungsten carbide) for the ribbon spiral.",
    status: "New"
  },
  {
    id: "RFQ-1719241200000",
    date: "2026-06-23T08:15:00.000Z",
    product: "Aseptic Bottom-Entry Magnetic Mixer (Series MM-100)",
    company: "Serum Institute of India",
    name: "Ms. Neha Kulkarni",
    email: "n.kulkarni@seruminstitute.com",
    phone: "+91 99200 11223",
    volume: "500",
    viscosity: "1.2",
    comments: "Levitating impeller for vaccine holding tanks. Require USP Class VI certificate and FDA validation dossiers.",
    status: "In Review"
  }
];

export default function AdminDashboard() {
  const [inquiries, setInquiries] = useState<RFQData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedRFQ, setSelectedRFQ] = useState<RFQData | null>(null);

  // Auth states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const loadInquiries = async (pass = "") => {
    const activePass = pass || sessionStorage.getItem("admin_passphrase") || "";
    if (!activePass) {
      const data = localStorage.getItem("unique_inquiries");
      setInquiries(data ? JSON.parse(data) : mockInquiries);
      return;
    }

    try {
      const response = await fetch("/api/rfq", {
        headers: {
          "x-admin-passphrase": activePass
        }
      });
      if (response.ok) {
        const serverData = await response.json();
        if (Array.isArray(serverData) && serverData.length > 0) {
          setInquiries(serverData);
          localStorage.setItem("unique_inquiries", JSON.stringify(serverData));
        } else {
          const data = localStorage.getItem("unique_inquiries");
          setInquiries(data ? JSON.parse(data) : mockInquiries);
        }
      } else {
        const data = localStorage.getItem("unique_inquiries");
        setInquiries(data ? JSON.parse(data) : mockInquiries);
      }
    } catch {
      const data = localStorage.getItem("unique_inquiries");
      setInquiries(data ? JSON.parse(data) : mockInquiries);
    }
  };

  // Check auth session on mount & Load inquiries
  useEffect(() => {
    const token = sessionStorage.getItem("admin_authenticated");
    if (token === "true") {
      setTimeout(() => {
        setIsAuthenticated(true);
      }, 0);
    }
    setTimeout(() => {
      loadInquiries();
    }, 0);

    // Listen for custom submit events from RFQModal
    const handleUpdate = () => loadInquiries();
    window.addEventListener("rfq-submitted", handleUpdate);
    return () => window.removeEventListener("rfq-submitted", handleUpdate);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const configUser = process.env.NEXT_PUBLIC_ADMIN_USER || "admin";
    const configPass = process.env.NEXT_PUBLIC_ADMIN_PASSPHRASE || "UniqueMixers1979";
    if (username.toLowerCase() === configUser.toLowerCase() && password === configPass) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_authenticated", "true");
      sessionStorage.setItem("admin_passphrase", password);
      setLoginError("");
      loadInquiries(password);
    } else {
      setLoginError("Invalid administrative credentials.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_authenticated");
    sessionStorage.removeItem("admin_passphrase");
    setUsername("");
    setPassword("");
  };

  const saveInquiriesToServer = async (updatedList: RFQData[]) => {
    const activePass = sessionStorage.getItem("admin_passphrase") || "";
    if (!activePass) return;

    try {
      await fetch("/api/rfq", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passphrase": activePass
        },
        body: JSON.stringify(updatedList)
      });
    } catch (err) {
      console.warn("Failed to sync updates to server file:", err);
    }
  };

  const updateStatus = (id: string, newStatus: RFQData["status"]) => {
    const updated = inquiries.map((inq) => {
      if (inq.id === id) {
        return { ...inq, status: newStatus };
      }
      return inq;
    });
    setInquiries(updated);
    localStorage.setItem("unique_inquiries", JSON.stringify(updated));
    saveInquiriesToServer(updated);
  };

  const deleteInquiry = (id: string) => {
    if (!confirm("Are you sure you want to delete this RFQ lead?")) return;
    const updated = inquiries.filter((inq) => inq.id !== id);
    setInquiries(updated);
    localStorage.setItem("unique_inquiries", JSON.stringify(updated));
    if (selectedRFQ?.id === id) setSelectedRFQ(null);
    saveInquiriesToServer(updated);
  };

  const clearAllInquiries = () => {
    if (!confirm("CRITICAL WARNING: This will permanently wipe all lead submissions. Proceed?")) return;
    setInquiries([]);
    localStorage.setItem("unique_inquiries", JSON.stringify([]));
    setSelectedRFQ(null);
    saveInquiriesToServer([]);
  };

  const exportToCSV = () => {
    if (inquiries.length === 0) {
      alert("No data to export.");
      return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "RFQ ID,Date,Company,Contact Name,Email,Phone,Recommended Product,Volume,Viscosity,Technical Comments,Status\n";

    for (const inq of inquiries) {
      const row = [
        inq.id,
        inq.date,
        `"${inq.company.replace(/"/g, '""')}"`,
        `"${inq.name.replace(/"/g, '""')}"`,
        inq.email,
        inq.phone,
        `"${inq.product.replace(/"/g, '""')}"`,
        inq.volume || "",
        inq.viscosity || "",
        `"${(inq.comments || "").replace(/"/g, '""').replace(/\n/g, " ")}"`,
        inq.status,
      ].join(",");
      csvContent += row + "\n";
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `unique_mixers_rfqs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter logic
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      inq.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === "All" || inq.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  if (!isAuthenticated) {
    return (
      <div className="pt-40 pb-24 bg-ivory min-h-screen flex items-center justify-center text-charcoal">
        <div className="w-full max-w-md mx-6 bg-white p-8 rounded-card border border-stone/40 shadow-sm text-left">
          <div className="flex flex-col items-center gap-4 text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-forest flex items-center justify-center text-ivory">
              <span className="font-mono text-base font-bold">UM</span>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-charcoal">
                Administration Portal
              </h2>
              <span className="text-[10px] text-sub tracking-widest uppercase font-mono block mt-1">
                Authorized Personnel Only
              </span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5 text-left">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-mono"
                placeholder="e.g. admin"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono text-sub tracking-wider uppercase">
                Passphrase
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-stone/20 border border-stone/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest transition-colors font-mono"
                placeholder="••••••••••••"
              />
            </div>

            {loginError && (
              <span className="text-xs text-red-600 font-medium block">
                ⚠️ {loginError}
              </span>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-forest hover:bg-forest-deep text-ivory font-semibold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm font-mono"
            >
              <span>Authenticate System Access</span>
            </button>
          </form>

          <div className="border-t border-stone/20 pt-6 mt-6 text-center">
            <p className="text-[10px] text-sub font-light leading-relaxed">
              This system is restricted to authorized personnel only. Access attempts are subject to inspection and logging.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen text-charcoal">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 text-left">
          <div>
            <div className="flex items-center gap-2 text-sub mb-2 font-mono text-xs">
              <Terminal className="w-4 h-4 text-forest" />
              <span>Internal Operations Management System</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold text-charcoal tracking-tight">
              B2B Lead Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={exportToCSV}
              className="flex-grow md:flex-grow-0 py-3 px-5 rounded-xl border border-stone/60 hover:border-stone/80 bg-stone hover:bg-stone/85 text-charcoal font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={clearAllInquiries}
              className="flex-grow md:flex-grow-0 py-3 px-5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <Trash2 className="w-4 h-4" />
              <span>Wipe Data</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex-grow md:flex-grow-0 py-3 px-5 rounded-xl border border-stone/60 hover:bg-stone/80 bg-white hover:bg-stone/50 text-sub font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
          {/* Search Box */}
          <div className="md:col-span-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sub" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone/50 rounded-xl pl-12 pr-4 py-3.5 text-xs text-charcoal focus:outline-none focus:border-forest transition-colors shadow-sm"
              placeholder="Search RFQs by Company, Client Name, Reference ID, or System..."
            />
          </div>

          {/* Status filter */}
          <div className="md:col-span-4 flex gap-2">
            {["All", "New", "In Review", "Contacted"].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`flex-grow py-3 px-3 text-[10px] font-mono rounded-xl border transition-all cursor-pointer ${
                  selectedStatus === status
                    ? "bg-forest border-forest text-ivory shadow-sm"
                    : "bg-stone/20 border-stone/60 text-charcoal hover:text-forest"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Leads Table */}
          <div className="lg:col-span-8 bg-white rounded-card border border-stone/40 overflow-x-auto no-scrollbar shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone/30 bg-stone/20 text-sub uppercase tracking-wider font-mono text-[9px]">
                  <th className="p-4 pl-6">ID & Date</th>
                  <th className="p-4">Client Detail</th>
                  <th className="p-4">Target System</th>
                  <th className="p-4">Process Parameters</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 pr-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone/30">
                {filteredInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-sub font-light italic">
                      No matching lead submissions found.
                    </td>
                  </tr>
                ) : (
                  filteredInquiries.map((inq) => {
                    const dateFormatted = new Date(inq.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    });

                    return (
                      <tr
                        key={inq.id}
                        className={`hover:bg-stone/25 transition-colors cursor-pointer ${
                          selectedRFQ?.id === inq.id ? "bg-stone/40 font-medium" : ""
                        }`}
                        onClick={() => setSelectedRFQ(inq)}
                      >
                        {/* ID */}
                        <td className="p-4 pl-6 text-left">
                          <span className="font-mono font-bold text-charcoal block">{inq.id}</span>
                          <span className="text-[10px] text-sub font-mono mt-0.5 block">
                            {dateFormatted}
                          </span>
                        </td>

                        {/* Client Detail */}
                        <td className="p-4 text-left">
                          <span className="font-semibold text-charcoal block">{inq.company}</span>
                          <span className="text-[10px] text-sub block mt-0.5">
                            {inq.name}
                          </span>
                        </td>

                        {/* System */}
                        <td className="p-4 text-left text-charcoal/80 font-light leading-snug">
                          {inq.product}
                        </td>

                        {/* Process params */}
                        <td className="p-4 text-left">
                          <div className="flex flex-col gap-0.5 font-mono text-[10px] text-charcoal/80">
                            <span>Vol: {inq.volume ? `${inq.volume}L` : "N/A"}</span>
                            <span>Visc: {inq.viscosity ? `${inq.viscosity} cPs` : "N/A"}</span>
                          </div>
                        </td>

                        {/* Status tag */}
                        <td className="p-4 text-left" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              updateStatus(inq.id, e.target.value as RFQData["status"])
                            }
                            className={`px-2 py-1 rounded-md text-[10px] font-mono font-bold outline-none border cursor-pointer ${
                              inq.status === "New"
                                ? "bg-forest/10 text-forest border-forest/20"
                                : inq.status === "In Review"
                                ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
                                : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                            }`}
                          >
                            <option value="New" className="bg-white text-charcoal">New</option>
                            <option value="In Review" className="bg-white text-charcoal">In Review</option>
                            <option value="Contacted" className="bg-white text-charcoal">Contacted</option>
                          </select>
                        </td>

                        {/* Actions */}
                        <td className="p-4 pr-6 text-center" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => deleteInquiry(inq.id)}
                            className="p-1.5 rounded bg-red-50 border border-red-200 text-red-600 hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
                            title="Delete Lead"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Details Sidebar Panel */}
          <div className="lg:col-span-4 flex flex-col gap-6 text-left">
            {selectedRFQ ? (
              <div className="bg-white p-6 rounded-card border border-stone/40 flex flex-col gap-6 relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 w-32 h-32 bg-forest/5 rounded-full blur-2xl pointer-events-none" />

                <div className="border-b border-stone/20 pb-4 text-left">
                  <span className="text-[10px] font-mono text-sub uppercase tracking-widest block">
                    Specification Detail
                  </span>
                  <h3 className="font-display text-lg font-bold text-charcoal mt-2">
                    {selectedRFQ.company}
                  </h3>
                  <span className="text-xs text-forest font-mono mt-0.5 block font-semibold">
                    {selectedRFQ.id}
                  </span>
                </div>

                {/* Client Contact Info */}
                <div className="flex flex-col gap-3.5 text-xs text-left">
                  <div className="flex items-center gap-3">
                    <Layers className="w-4 h-4 text-sub" />
                    <div>
                      <span className="text-sub block">Contact Engineer</span>
                      <span className="text-charcoal font-medium mt-0.5 block">{selectedRFQ.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-sub" />
                    <div>
                      <span className="text-sub block">Email Address</span>
                      <a href={`mailto:${selectedRFQ.email}`} className="text-forest hover:text-forest-deep hover:underline mt-0.5 block font-semibold">
                        {selectedRFQ.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-sub" />
                    <div>
                      <span className="text-sub block">Phone Number</span>
                      <a href={`tel:${selectedRFQ.phone}`} className="text-forest hover:text-forest-deep hover:underline mt-0.5 block font-semibold">
                        {selectedRFQ.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Technical Parameters */}
                <div className="border-t border-stone/20 pt-4 flex flex-col gap-3 text-left">
                  <h4 className="text-[10px] font-mono text-sub uppercase tracking-wider">
                    Process Parameters
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div className="p-3 bg-stone/20 border border-stone/40 rounded-lg">
                      <span className="text-sub block">Volume</span>
                      <span className="text-charcoal mt-1 block font-bold">{selectedRFQ.volume ? `${selectedRFQ.volume}L` : "N/A"}</span>
                    </div>
                    <div className="p-3 bg-stone/20 border border-stone/40 rounded-lg">
                      <span className="text-sub block">Viscosity</span>
                      <span className="text-charcoal mt-1 block font-bold">{selectedRFQ.viscosity ? `${selectedRFQ.viscosity} cPs` : "N/A"}</span>
                    </div>
                  </div>
                </div>

                {/* Additional requirements */}
                <div className="border-t border-stone/20 pt-4 text-xs text-left">
                  <span className="text-sub font-mono uppercase tracking-wider block mb-2">
                    Client Design Notes:
                  </span>
                  <p className="text-charcoal/80 font-light leading-relaxed p-4 bg-stone/20 border border-stone/40 rounded-xl whitespace-pre-line italic">
                    {selectedRFQ.comments || "No additional comments or specifications provided."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-[300px] border border-dashed border-stone/40 rounded-card flex flex-col items-center justify-center p-8 text-center bg-stone/20">
                <Layers className="w-8 h-8 text-sub mb-3 animate-pulse" />
                <h4 className="font-display text-sm font-bold text-charcoal mb-1">
                  Select an RFQ row
                </h4>
                <p className="text-xs text-sub font-light max-w-[200px]">
                  Click on any lead record in the table on the left to inspect its detailed specifications.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
