"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Mail, Phone, MessageCircle, Send, X } from 'lucide-react';

const LinkedinIcon = () => (
  <svg className="w-5 h-5 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export function ContactModal() {
  const { isLeadModalOpen, closeLeadModal } = useAppStore();

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) closeLeadModal();
  };

  const simpleMethods = [
    {
      name: 'Email Us',
      icon: <Mail className="w-5 h-5 text-[#EA4335]" />,
      desc: 'silentloomai@gmail.com',
      href: 'mailto:silentloomai@gmail.com',
    },
    {
      name: 'Telegram',
      icon: <Send className="w-5 h-5 text-[#229ED9]" />,
      desc: '@SilentLoomAi (Placeholder)',
      href: '#',
    },
    {
      name: 'LinkedIn',
      icon: <LinkedinIcon />,
      desc: 'Company Page (Placeholder)',
      href: '#',
    }
  ];

  return (
    <AnimatePresence>
      {isLeadModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-[100] flex justify-center items-center p-4 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full max-w-[600px] bg-[#121214] border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-white/5 relative shrink-0">
              <button 
                onClick={closeLeadModal}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6 text-[#9A9A9A] hover:text-white" />
              </button>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Connect With Us</h2>
              <p className="text-[#9A9A9A] text-sm md:text-base">Select your preferred channel below. We respond silently, but instantly.</p>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 md:p-8 overflow-y-auto flex-1 flex flex-col gap-4">
              
              {/* Consolidated WhatsApp Card */}
              <div className="rounded-2xl border border-[#CFA75E]/30 bg-gradient-to-br from-[#CFA75E]/5 to-transparent p-5">
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  <h3 className="font-semibold text-[#EDEDED] text-lg">WhatsApp</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a href="https://wa.me/918005326206" target="_blank" rel="noopener noreferrer" className="block p-3 rounded-xl border border-white/10 hover:border-[#25D366]/50 hover:bg-[#25D366]/5 transition-all">
                    <div className="text-sm font-medium text-white mb-0.5">Krishna</div>
                    <div className="text-xs text-[#9A9A9A]">+91 80053 26206</div>
                  </a>
                  <a href="https://wa.me/919260956206" target="_blank" rel="noopener noreferrer" className="block p-3 rounded-xl border border-white/10 hover:border-[#25D366]/50 hover:bg-[#25D366]/5 transition-all">
                    <div className="text-sm font-medium text-white mb-0.5">Shreyansh</div>
                    <div className="text-xs text-[#9A9A9A]">+91 92609 56206</div>
                  </a>
                </div>
              </div>

              {/* Consolidated Call Card */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="w-5 h-5 text-[#EDEDED]" />
                  <h3 className="font-semibold text-[#EDEDED] text-lg">Direct Call</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a href="tel:+918005326206" className="block p-3 rounded-xl border border-white/5 hover:border-white/20 hover:bg-white/[0.04] transition-all">
                    <div className="text-sm font-medium text-white mb-0.5">Krishna</div>
                    <div className="text-xs text-[#9A9A9A]">+91 80053 26206</div>
                  </a>
                  <a href="tel:+919260956206" className="block p-3 rounded-xl border border-white/5 hover:border-white/20 hover:bg-white/[0.04] transition-all">
                    <div className="text-sm font-medium text-white mb-0.5">Shreyansh</div>
                    <div className="text-xs text-[#9A9A9A]">+91 92609 56206</div>
                  </a>
                </div>
              </div>

              {/* Remaining Single Methods */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {simpleMethods.map((method, i) => (
                  <motion.a
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={i}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex flex-col p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04] transition-all"
                  >
                    <div className="mb-3">{method.icon}</div>
                    <h3 className="font-medium text-sm text-[#EDEDED] mb-1">{method.name}</h3>
                    <p className="text-[10px] text-[#9A9A9A] leading-tight truncate">{method.desc}</p>
                  </motion.a>
                ))}
              </div>

            </div>
            
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
