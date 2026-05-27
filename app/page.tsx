'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import FeaturedSection from '@/components/home/FeaturedSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-storm-950 overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedSection />
      </main>
      <Footer />
    </div>
  );
}
