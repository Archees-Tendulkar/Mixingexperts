export interface Product {
  id: string;
  name: string;
  series: string;
  category: string;
  tagline: string;
  description: string;
  viscosityRange: { min: number; max: number; label: string };
  volumeRange: { min: number; max: number; label: string };
  densityRange: { min: number; max: number; label: string };
  applications: string[];
  impellerTypes: string[];
  techSpecs: Record<string, string>;
  features: string[];
  image: string;
  datasheet: string;
}

export interface Industry {
  id: string;
  name: string;
  icon: string;
  challenges: string;
  solutions: string;
  metric: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface Certification {
  name: string;
  body: string;
  desc: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "sigma-mixer",
    name: "Heavy-Duty Z-Blade Sigma Mixer / Kneader",
    series: "Series SM-3000",
    category: "High Viscosity Mixers",
    tagline: "Horizontal kneaders for compounding extremely viscous materials up to 10 Million cPs.",
    description: "Designed for intensive kneading of high-viscosity pastes, rubbers, and sealants. Features counter-rotating Z-shaped blades operating at differential speeds. Heavily used in pigment flushing, catalyst compounding for crude oil refining, and silicone compounding.",
    viscosityRange: { min: 50000, max: 10000000, label: "50,000 - 10,000,000 cPs" },
    volumeRange: { min: 2, max: 5000, label: "2L (R&D scale) to 5,000L" },
    densityRange: { min: 1000, max: 3500, label: "1,000 - 3,500 kg/m³" },
    applications: ["Crude Oil Refining Catalysts", "Pigment Flush / Masterbatches", "Hot Melt Adhesives", "Silicone Rubber", "Chewing Gum Base"],
    impellerTypes: ["Tangential Sigma Blades", "Kneading Z-Blades", "Duplex Dispersion Blades"],
    techSpecs: {
      "Useful Volume": "2L to 5,000 Litres",
      "Drive Power": "Up to 275 HP (205 kW)",
      "Discharge Type": "Hydraulic Tilting / Bottom Extrusion Screw",
      "Heating/Cooling": "Limpet/Dimple Jacket up to 350°C",
      "MOC (Material of Construction)": "SS304, SS316, Hastelloy C-276, Wear-resistant Hardfacing"
    },
    features: [
      "Heavy-duty spur/helical gear drivetrain built for extreme startup torque loads.",
      "Custom nitrogen-purged shaft seals to prevent product contamination and dust leaks.",
      "Extruder discharge screw options for seamless product transfer and block forming.",
      "Heating and vacuum chambers for solvent recovery during compounding."
    ],
    image: "/assets/sigma_kneader.png",
    datasheet: "datasheet_sigma_sm.pdf"
  },
  {
    id: "plough-shear-mixer",
    name: "High-Speed Plough Shear Mixer",
    series: "Series PSM-6000",
    category: "Blenders & Powder Mixers",
    tagline: "Rapid solid-solid and solid-liquid fluidization blending for powders and wet granulations.",
    description: "Utilizes shovel-shaped plough shares mounted on a horizontal shaft to create a 3D fluidized bed effect. Equipped with high-speed shear choppers to break down agglomerates and inject liquids uniformly.",
    viscosityRange: { min: 1, max: 80000, label: "Dry Powders to High Shear Wet Granulations" },
    volumeRange: { min: 5, max: 25000, label: "5L to 25,000L" },
    densityRange: { min: 200, max: 2800, label: "200 - 2,800 kg/m³" },
    applications: ["Agrochemical Formulations", "Detergent Powders", "Metal Powders compounding", "Food Premixes & Spices", "Friction Materials (Brake Pads)"],
    impellerTypes: ["Plough Shovels", "Beveled Paddles", "High-speed Choppers (3000 RPM)"],
    techSpecs: {
      "Mixing Vessel Capacity": "5L to 25,000 Litres",
      "Chopper Power": "4 kW to 18.5 kW per unit",
      "Mixing Drivetrain": "7.5 kW to 220 kW",
      "Discharge Rate": "Fast discharge within 10-30 seconds",
      "MOC": "SS304, SS316L, Wear-resistant Plate, Tungsten Plating"
    },
    features: [
      "Fluidized bed mixing achieves perfect homogeneity within 2-5 minutes.",
      "High-speed choppers effectively disperse sticky binders and liquid additives.",
      "Pneumatically operated full-bottom bomb-bay discharge doors prevent segregation.",
      "Available in ATEX explosion-proof certified configurations."
    ],
    image: "/assets/ribbon_blender.png", // using ribbon blender image if psm not available or just ribbon
    datasheet: "datasheet_plough_psm.pdf"
  },
  {
    id: "ribbon-blender",
    name: "Industrial Ribbon Blender",
    series: "Series RB-15000",
    category: "Blenders & Powder Mixers",
    tagline: "Precision solid blending with dual-spiral counter-current flow.",
    description: "The standard B2B powder blending solution. The double-spiral inner and outer ribbons move powder back and forth in opposing axial directions, ensuring high blending accuracy (1:100,000 ratio) with minimal shear.",
    viscosityRange: { min: 1, max: 30000, label: "Dry Powders & Semi-Wet Pastes" },
    volumeRange: { min: 10, max: 25000, label: "10L to 25,000L" },
    densityRange: { min: 300, max: 2200, label: "300 - 2,200 kg/m³" },
    applications: ["Pharmaceutical Excipients", "Food Flavours & Instant Mixes", "Ceramic Powders", "Dry Construction Plasters", "Chemical Blending"],
    impellerTypes: ["Double Spiral Ribbon", "Paddle-Ribbon combo"],
    techSpecs: {
      "Useful Volume": "10 to 25,000 Litres",
      "Shaft Seals": "Air-purged glands, mechanical seal options",
      "Blend CV": "< 4-5% Coefficient of Variation",
      "Vessel Shape": "U-Trough / Cylindrical for vacuum drying",
      "MOC": "SS316L, SS304, Mild Steel"
    },
    features: [
      "Optimized ribbon-to-trough clearances (2-3mm) minimize residual product.",
      "Liquid addition manifold with atomizing nozzles for uniform binder coating.",
      "Heavy-duty solid shafts capable of restarting under full load conditions.",
      "Sanitary finish options (up to Ra < 0.4 microns) for pharmaceutical codes."
    ],
    image: "/assets/ribbon_blender.png",
    datasheet: "datasheet_ribbon_rb.pdf"
  },
  {
    id: "liquid-agitator",
    name: "Engineered Liquid Agitator / Reactor",
    series: "Series LA-800",
    category: "Agitators",
    tagline: "Custom-designed reactors and agitated vessels for complex liquid processes.",
    description: "High-performance liquid agitators customized with flow-optimized impellers to handle blending, gas induction, solid suspension, and heat transfer. Fully designed using CFD flow calculations.",
    viscosityRange: { min: 1, max: 50000, label: "1 - 50,000 cPs" },
    volumeRange: { min: 50, max: 100000, label: "50L to 100,000L" },
    densityRange: { min: 800, max: 2000, label: "800 - 2,000 kg/m³" },
    applications: ["Chemical Synthesis & Emulsions", "Pharmaceutical Holding Tanks", "Biofuels & Fermentation", "Paints, Pigments & Resins", "Water Treatment"],
    impellerTypes: ["H-300 High Efficiency Hydrofoil", "Pitched Blade Turbine", "Anchor / Gate Agitator", "Rushton Dispersing Turbine"],
    techSpecs: {
      "Vessel Pressure": "Full vacuum up to 40 Bar",
      "Shaft Speeds": "10 to 1500 RPM (VFD controlled)",
      "Motor Power": "0.37 kW to 110 kW",
      "Seals": "Single/Double Cartridge Mechanical Seals, Magnetic Coupling",
      "MOC": "SS316L, Hastelloy C-276, Titanium cladding, Teflon lining"
    },
    features: [
      "Energy-saving hydrofoils minimize power consumption by generating axial flow.",
      "Shaft critical speed calculations prevent shaft flexing and bearing stress.",
      "ASME Sec VIII pressure-rated jackets (limpet, dimple, plain) for thermal control.",
      "Sterile designs featuring electropolishing and gap-free weld joints."
    ],
    image: "/assets/top_entry_agitator.png",
    datasheet: "datasheet_agitator_la.pdf"
  },
  {
    id: "rotary-vacuum-dryer",
    name: "Rotary Vacuum Dryer / Reactor",
    series: "Series RVD-1000",
    category: "Reactors & Process Vessels",
    tagline: "Critical drying and solvent recovery under vacuum for thermal-sensitive powders.",
    description: "A complete process equipment combining heat transfer, vacuum drying, and low-speed powder mixing. The heated shell and internal shaft with specialized scraper blades dry materials uniformly at low temperatures.",
    viscosityRange: { min: 1, max: 100000, label: "Wet Cakes, Slurries to Dry Powders" },
    volumeRange: { min: 100, max: 15000, label: "100L to 15,000L" },
    densityRange: { min: 500, max: 2500, label: "500 - 2,500 kg/m³" },
    applications: ["Pharmaceutical API Drying", "Organic Chemical Cakes", "Dyestuffs & Pigments drying", "Metal Slurries solvent recovery", "Food Powders"],
    impellerTypes: ["Helical Ribbon Scrapers", "Plough Scraper Blades"],
    techSpecs: {
      "Vacuum Level": "Down to 1 Torr (absolute)",
      "Jacket Pressure": "Up to 6 Bar (Steam / Oil)",
      "Heating Medium": "Steam, Hot Water, Thermic Oil",
      "Condenser System": "Integrated shell-and-tube solvent recovery condenser",
      "MOC": "SS316L, Hastelloy, Carbon Steel"
    },
    features: [
      "Low temperature drying prevents thermal degradation of active ingredients.",
      "Dual mechanical shaft seals optimized for continuous vacuum containment.",
      "Vessel heating jackets are insulated and clad in mirror-finish stainless steel.",
      "Bag filter assembly prevents fine dust carryover to the vacuum pump."
    ],
    image: "/assets/hero_reactor.png",
    datasheet: "datasheet_dryer_rvd.pdf"
  },
  {
    id: "aseptic-magnetic-mixer",
    name: "Aseptic Bottom-Entry Magnetic Mixer",
    series: "Series MM-100",
    category: "Agitators",
    tagline: "Hermetically sealed, zero-leakage mixing for sterile biological formulation.",
    description: "Eliminates mechanical seals completely using a magnetic drive coupling. Since the torque is transferred through a solid metal weld-plate, it guarantees zero leakage, zero seal wear dust, and absolute contamination prevention.",
    viscosityRange: { min: 1, max: 1000, label: "1 - 1,000 cPs" },
    volumeRange: { min: 10, max: 20000, label: "10L to 20,000L" },
    densityRange: { min: 800, max: 1200, label: "800 - 1,200 kg/m³" },
    applications: ["Injectable Solutions (WFI)", "Vaccine Formulation Tanks", "Blood Fractionation holding", "Cell Culture Media", "Sterile Bio-Reactors"],
    impellerTypes: ["Magnetic Levitating Impeller", "Open Wing Magnetic Impeller"],
    techSpecs: {
      "Operating Speeds": "50 to 500 RPM",
      "Sanitary standards": "ASME BPE, FDA, USP Class VI compliant",
      "Bearing Material": "FDA-compliant Silicon Carbide (SiC) slide bearings",
      "Surface Polish": "Ra < 0.28 µm mechanical + Electropolishing",
      "MOC": "SS316L, Electropolished"
    },
    features: [
      "Zero risk of cross-contamination - hermetically closed tank barrier.",
      "Levitating impeller design allows complete draining, washing, and sanitizing.",
      "Fully compatible with Clean-in-Place (CIP) and Steam-in-Place (SIP) sterilization.",
      "Integrates with ultra-low level mixing down to the last drop."
    ],
    image: "/assets/magnetic_mixer.png",
    datasheet: "datasheet_magnetic_mm.pdf"
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: "pharma",
    name: "Pharmaceuticals & Biotech",
    icon: "Capsule",
    challenges: "Strict sterile codes, ASME BPE electropolishing compliance, USP Class VI seals, and complete documentation validation.",
    solutions: "Magnetic Mixers (Series MM-100), Jacketed Mixing Reactors (Series RVD), and High Shear Emulsifiers with sanitary seals.",
    metric: "99.99% cross-contamination protection and FDA validation dossiers."
  },
  {
    id: "chemicals",
    name: "Specialty Chemicals & Polymers",
    icon: "Flask",
    challenges: "Extreme viscous ranges up to 10M cPs, high pressures/temperatures up to 350°C, corrosive media, and ATEX flameproof requirements.",
    solutions: "Z-Blade Sigma Mixers (Series SM-3000) with hardfacing, Plough Shear Mixers, and Heavy-Duty Top-Entry Agitators.",
    metric: "Capable of handling viscosities up to 10 Million centipoise."
  },
  {
    id: "catalysts",
    name: "Catalysts & Petroleum Refining",
    icon: "Flame",
    challenges: "Heavy compound kneading, abrasive raw minerals, uniform catalyst impregnation, and mechanical stress under high shear loads.",
    solutions: "Heavy-Duty Masticator Blade Kneaders, Z-Blade Sigma Mixers with bottom discharge extruder screws.",
    metric: "High torque drivetrains powered by up to 275 HP motors."
  },
  {
    id: "food",
    name: "Food, Flavors & Detergents",
    icon: "ChefHat",
    challenges: "Uniform addition of flavors/liquids, micro-dosage homogeneity without product degradation, and hygienic washdown designs.",
    solutions: "Ribbon Blenders (Series RB) with liquid spray manifolds, Plough Shear Mixers, and High Shear Batch Homogenizers.",
    metric: "3-A Sanitary standard compliance and Coefficient of Variation under 3%."
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-pharma",
    client: "Major Vaccine Manufacturer",
    industry: "Pharmaceuticals",
    title: "Absolute Contamination Prevention in Sterile Formulation",
    challenge: "Traditional mechanical seals on top-entry API agitators shed carbon dust, risking contamination. Seal leaks costed an average of USD 18,000 per downtime batch event.",
    solution: "Replaced conventional agitators with Series MM-100 Bottom-Entry Magnetic Mixers. The solid weld-plate hermetic seal eliminated dynamic seal wear entirely.",
    result: "Achieved zero contamination incidents across 36 consecutive manufacturing runs. Reduced validation times by 40% and cut seal maintenance budgets to zero."
  },
  {
    id: "case-catalyst",
    client: "Crude Oil Refining Catalyst Plant",
    industry: "Catalysts",
    title: "High Viscosity Kneading of Crude Catalyst Pastes",
    challenge: "Kneading catalyst paste (viscosity reaching 6 Million cPs) caused motor overload tripping and uneven dispersion of active metals.",
    solution: "Designed a custom Series SM-3000 Sigma Mixer with high-torque 275 HP motor, tangential Z-blades, and hydraulic tilting discharge.",
    result: "Reduced batch cycle time from 8 hours to 3 hours (62.5% productivity gain) while securing 100% uniform active metal distribution."
  },
  {
    id: "case-chemical",
    client: "Agrochemical Formulation Plant",
    industry: "Specialty Chemicals",
    title: "Liquid Injection Coating on Powder Granules",
    challenge: "Inefficient powder blending in ribbon mixers caused active chemical liquids to pool, forming wet lumps and inconsistent active concentration.",
    solution: "Supplied a Series PSM-6000 High-Speed Plough Shear Mixer equipped with high-speed shear choppers and liquid atomization nozzles.",
    result: "Achieved fluidization bed blending. Homogenous distribution of active chemical coating within 3 minutes with zero wet lumps."
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "ISO 9001:2015", body: "Quality Management System", desc: "Covers design, manufacturing, and supply of industrial mixers, blenders, and vessels." },
  { name: "ASME 'U' Stamp", body: "American Society of Mechanical Engineers", desc: "Authorized manufacturer of high-pressure coded vessels (Sec VIII Div 1)." },
  { name: "CE / PED 2014/68/EU", body: "European Pressure Equipment Directive", desc: "Certified design capability for exporting process equipment to European member states." },
  { name: "ATEX / IECEx", body: "Explosion Proof Equipment Directive", desc: "Certified motors, gearboxes, and electrical parts for safe use in hazardous gas/dust zones." }
];
