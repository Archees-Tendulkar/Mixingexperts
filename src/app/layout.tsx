import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RFQModal from "@/components/RFQModal";
import AIAssistant from "@/components/AIAssistant";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Unique Mixers & Furnaces | High-End B2B Process Engineering",
  description: "ASME coded, high-viscosity Z-blade sigma mixers, plough shear blenders, and sterile bottom-entry magnetic agitators designed for pharmaceuticals, chemical reactors, and catalysts.",
  keywords: ["Z-Blade Sigma Mixer", "Plough Shear Mixer", "Ribbon Blender", "Magnetic Mixer", "ASME coded pressure vessels", "CFD Process Simulation"],
  authors: [{ name: "Unique Mixers Engineering" }],
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ManufacturingBusiness",
              "name": "Unique Mixers & Furnaces",
              "image": "https://uniquemixers.com/assets/manufacturing_facility.png",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Plot No. A-244, Road No. 33, Wagle Industrial Estate",
                "addressLocality": "Thane (W)",
                "postalCode": "400604",
                "addressRegion": "Maharashtra",
                "addressCountry": "IN"
              },
              "telephone": "+91-22-2582-2345",
              "url": "https://uniquemixers.com",
              "sameAs": [
                "https://www.linkedin.com/company/unique-mixers",
                "https://wa.me/919833669922"
              ]
            })
          }}
        />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <AIAssistant />
        <RFQModal />
      </body>
    </html>
  );
}

