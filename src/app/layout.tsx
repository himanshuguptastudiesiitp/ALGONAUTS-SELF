import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { OfflineIndicator } from "@/components/features/offline-indicator";
import { Providers, HtmlLangUpdater } from "@/components/providers";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DriveLegal AI — Traffic Law Intelligence Platform",
  description:
    "India's first AI-powered traffic law intelligence platform. Geo-fenced legal lookup, automated challan calculator, multilingual legal advisor, and offline-first architecture.",
  keywords: [
    "traffic laws",
    "challan calculator",
    "Motor Vehicle Act",
    "road safety",
    "India",
    "DriveLegal",
  ],
  authors: [{ name: "Team ALGO-NAUTS" }],
  openGraph: {
    title: "DriveLegal AI",
    description: "AI-Powered Traffic Law Intelligence Platform for India",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1a2e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="font-sans antialiased bg-surface-900 text-surface-50 min-h-screen">
        <Providers>
          <HtmlLangUpdater />
          <div className="flex min-h-screen">
            {/* Desktop Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 md:ml-64 pb-20 md:pb-0">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {children}
              </div>
            </main>
          </div>

          {/* Mobile Bottom Navigation */}
          <MobileNav />

          {/* Offline Status Indicator */}
          <OfflineIndicator />
        </Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}


