import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export function Button({ variant = 'primary', children, className, href, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-7 py-3.5 rounded-md text-[0.95rem] font-medium transition-all duration-400 focus:outline-none";
  
  const variants = {
    primary: "relative overflow-hidden bg-gradient-to-br from-[#3c1e5a] to-[#170a2b] text-white shadow-[0_4px_15px_rgba(20,5,40,0.4)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(60,30,90,0.3)]",
    secondary: "bg-transparent text-[#EDEDED] border border-white/15 hover:border-white/40 hover:bg-white/5",
    outline: "bg-transparent border border-white/5 px-5 py-2.5 text-[0.85rem] hover:border-[#EDEDED] text-[#EDEDED]"
  };

  const Component = href ? motion.a : motion.button;
  const hrefProps = href ? { href } : {};

  return (
    <Component 
      className={cn(baseStyles, variants[variant], className)}
      whileTap={{ scale: 0.98 }}
      {...hrefProps}
      {...(props as any)}
    >
      {/* Shine effect for primary button */}
      {variant === 'primary' && (
        <span className="absolute -inset-[100%] z-10 block animate-shine bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      )}
      <span className="relative z-20">{children}</span>
    </Component>
  );
}
