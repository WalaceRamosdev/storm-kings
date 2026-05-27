'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  glowColor?: 'blue' | 'gold' | 'default';
  onClick?: () => void;
}

export default function GlowCard({
  children,
  className,
  glowOnHover = true,
  glowColor = 'default',
  onClick,
}: GlowCardProps) {
  const colorClasses = {
    default: "hover:border-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.03)]",
    blue: "hover:border-storm-blue/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.08)]",
    gold: "hover:border-storm-gold/30 hover:shadow-[0_0_30px_rgba(255,215,0,0.08)]",
  };

  const CardWrapper = onClick ? motion.div : 'div';
  const motionProps = onClick ? {
    whileHover: { y: -4 },
    transition: { duration: 0.2 },
    onClick,
  } : {};

  return (
    <CardWrapper
      {...motionProps}
      className={cn(
        "glass-panel rounded-xl p-6 transition-all duration-300 relative overflow-hidden group",
        onClick && "cursor-pointer",
        glowOnHover && colorClasses[glowColor],
        className
      )}
    >
      {/* Dynamic neon line at top on hover */}
      {glowOnHover && (
        <span className={cn(
          "absolute top-0 left-0 w-full h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left",
          glowColor === 'blue' ? "bg-storm-blue shadow-[0_0_8px_#00f0ff]" :
          glowColor === 'gold' ? "bg-storm-gold shadow-[0_0_8px_#ffd700]" :
          "bg-white"
        )} />
      )}
      {children}
    </CardWrapper>
  );
}
