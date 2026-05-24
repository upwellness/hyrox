import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const thai = IBM_Plex_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-rox",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ROXENGINE — แพลตฟอร์มสำหรับนักกีฬา Hyrox & Hybrid Performance",
  description:
    "ระบบเดียวจบ ครอบคลุมเทรน อาหาร body composition อาหารเสริม recovery แผนวันแข่ง และคอมมูนิตี้ Hyrox สร้างมาเพื่อนักกีฬาสาย hybrid",
  openGraph: {
    title: "ROXENGINE — Hybrid Performance OS",
    description:
      "Race-time predictor ระดับสถานี + brick-day fueling + body comp ↔ performance loop",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="th"
      className={`${thai.variable} ${inter.variable} ${mono.variable} antialiased`}
    >
      <body
        className="min-h-screen rox-bg-gradient text-rox-text-hi"
        style={{
          fontFamily:
            "var(--font-thai), var(--font-inter), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
