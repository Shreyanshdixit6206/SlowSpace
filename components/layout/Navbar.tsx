"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/useAppStore';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { openLeadModal } = useAppStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-xl border-b border-white/5 ${
        scrolled ? 'py-4 bg-[#0B0B0C]/90 shadow-2xl' : 'py-6 bg-[#0B0B0C]/60'
      }`}
    >
      <div className="w-full max-w-[1200px] mx-auto px-[5%] flex justify-between items-center">
        <a href="#" className="flex items-center gap-3">
          <img src="/logo.svg" alt="SilentLoom Ai Logo" className="h-9 w-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
          <span className="text-xl font-bold tracking-tight text-[#EDEDED]">SilentLoom Ai</span>
        </a>
        
        <div className="hidden md:flex gap-8 items-center">
          {[
            { name: 'Process', href: '#how-it-works' },
            { name: 'Features', href: '#features' },
            { name: 'Founders', href: '#founders' },
            { name: 'Pricing', href: '#pricing' }
          ].map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[#9A9A9A] text-sm font-medium hover:text-[#EDEDED] relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#EDEDED] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>
        
        <Button variant="outline" onClick={openLeadModal} className="hidden sm:inline-flex">
          Book a Call
        </Button>
      </div>
    </motion.nav>
  );
}
