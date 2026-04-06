import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import React from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "SilentLoom Ai | Automation Agency",
  description: "Silent systems that run your business. We build AI automation that captures, qualifies, and converts leads silently and efficiently.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-bg-base text-text-primary overflow-x-hidden min-h-screen relative`}>
        {/* Ambient Velvet Backgrounds */}
        <div className="bg-gradient-velvet" />
        <div className="grain-overlay" />
        
        {children}
      </body>
    </html>
  );
}
