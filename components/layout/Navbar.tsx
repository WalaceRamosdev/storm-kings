'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, Settings } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Jogadores', href: '/players' },
    { name: 'Times', href: '/teams' },
    { name: 'Campeonatos', href: '/championships' },
    { name: 'Ranking', href: '/ranking' },
    { name: 'Hall da Fama', href: '/hall-of-fame' },
    { name: 'Notícias', href: '/news' },
    { name: 'Seletivas', href: '/seletivas' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-storm-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-display text-2xl font-black tracking-widest text-white uppercase transition-all duration-300 group-hover:text-storm-blue">
              STORM <span className="text-storm-blue group-hover:text-white transition-all duration-300">KINGS</span>
            </span>
            <Shield className="w-5 h-5 text-storm-blue group-hover:rotate-12 transition-transform duration-300" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-2 text-xs font-display uppercase tracking-widest font-semibold transition-all duration-300 hover:text-white ${
                    isActive ? 'text-storm-blue text-glow' : 'text-storm-silver/65'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-storm-blue shadow-[0_0_8px_#00f0ff]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Admin Link */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/admin"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-display font-bold uppercase tracking-widest border rounded transition-all duration-300 ${
                pathname.startsWith('/admin')
                  ? 'border-storm-blue/50 text-storm-blue bg-storm-blue/10'
                  : 'border-white/10 text-storm-silver/50 hover:border-storm-blue/30 hover:text-storm-blue'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              Admin
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-storm-silver hover:text-white transition-colors"
            aria-label="Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/5 bg-storm-950 px-4 py-4 space-y-1"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2.5 text-sm font-display uppercase tracking-widest font-semibold rounded-md transition-colors ${
                    isActive
                      ? 'text-storm-blue bg-white/5'
                      : 'text-storm-silver/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-white/5">
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-display uppercase tracking-widest font-bold text-storm-blue hover:bg-storm-blue/10 rounded-md transition-colors"
              >
                <Settings className="w-4 h-4" />
                Painel Admin
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
