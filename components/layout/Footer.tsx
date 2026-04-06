"use client";

import React from 'react';

export function Footer() {
  return (
    <footer className="pt-[120px] pb-10 border-t border-white/5 bg-[radial-gradient(ellipse_at_bottom,rgba(30,10,60,0.3)_0%,transparent_60%)] relative z-10 overflow-hidden">
      <div className="w-full max-w-[1200px] mx-auto px-[5%] flex flex-col items-center">
        
        <div className="flex flex-col items-center mb-20">
          <img 
            src="/logo.svg" 
            alt="SilentLoom Ai Logo" 
            className="h-[100px] w-auto mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]" 
          />
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-center">
            SilentLoom Ai
          </h2>
          <p className="text-[#9A9A9A] text-lg text-center">
            Silent systems that run your business.
          </p>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#how-it-works" className="text-[#9A9A9A] font-medium text-sm hover:text-white transition-colors">Process</a>
            <a href="#features" className="text-[#9A9A9A] font-medium text-sm hover:text-white transition-colors">Features</a>
            <a href="#founders" className="text-[#9A9A9A] font-medium text-sm hover:text-white transition-colors">Founders</a>
            <a href="#pricing" className="text-[#9A9A9A] font-medium text-sm hover:text-white transition-colors">Pricing</a>
            <a href="#" className="text-[#9A9A9A] font-medium text-sm hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[#9A9A9A] font-medium text-sm hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div className="text-[#9A9A9A] text-sm">
            <p>&copy; 2026 SilentLoom Ai. All rights reserved.</p>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
