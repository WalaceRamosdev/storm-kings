'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils'; // wait, let's make sure we have a lib/utils.ts, or define simple class merger

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlowButton({
  variant = 'primary',
  size = 'md',
  children,
  className,
  glowColor = 'rgba(0, 240, 255, 0.4)',
  ...props
}: GlowButtonProps) {
  const baseStyles = "relative font-display font-bold uppercase tracking-wider transition-all duration-300 select-none overflow-hidden active:scale-95";
  
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variants = {
    primary: "bg-storm-blue text-storm-950 hover:bg-white hover:text-storm-950 shadow-[0_0_15px_rgba(0,240,255,0.2)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] clip-path-slant",
    secondary: "border border-white/20 text-white hover:border-storm-blue hover:text-storm-blue hover:bg-storm-blue/5 backdrop-blur-sm",
    danger: "bg-red-600 text-white hover:bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.5)]",
    ghost: "text-storm-silver/70 hover:text-white hover:bg-white/5",
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={cn(baseStyles, sizes[size], variants[variant], className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]" />
      )}
    </motion.button>
  );
}
