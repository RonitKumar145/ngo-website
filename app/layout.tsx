import type { Metadata } from "next";
import { Source_Serif_4, Public_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { VolunteerProvider } from "@/components/context/VolunteerContext";
import "./globals.css";

/**
 * Global Font Configurations
 * Using next/font/google for optimized zero-CLS font loading.
 * - Source Serif 4: Used for headlines and section titles (--font-source-serif)
 * - Public Sans: Used for body text, navigation links, and labels (--font-public-sans)
 */
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-serif",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NGO Website",
  description: "Community-focused nonprofit working to connect people, opportunity and meaningful local action.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /**
     * suppressHydrationWarning is added to <html> and <body> to prevent React hydration
     * mismatch warnings caused by browser extensions (e.g. Grammarly, translation tools)
     * injecting DOM attributes before React finishes initial client hydration.
     */
    <html lang="en" className={`${sourceSerif.variable} ${publicSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Google Material Symbols stylesheet for UI icons */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body
        className="bg-background text-on-background font-sans antialiased min-h-screen flex flex-col justify-between"
        suppressHydrationWarning
      >
        {/* VolunteerProvider manages global modal visibility & navbar heart state across all pages */}
        <VolunteerProvider>
          <Navbar />
          {children}
          <Footer />
        </VolunteerProvider>
      </body>
    </html>
  );
}
