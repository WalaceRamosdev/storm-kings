'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getTournaments, Tournament } from '@/lib/mockData';
import { Calendar, Trophy, Zap, Award } from 'lucide-react';

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);

  useEffect(() => {
    setTournaments(getTournaments());
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Eventos Oficiais</h2>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-1">
            Campeonatos & Arena
          </h1>
          <p className="text-storm-silver/50 text-sm mt-3 max-w-xl font-light">
            Acompanhe o andamento das competições internas e oficiais da Storm Kings. Veja grupos, placares e chaves eliminatórias.
          </p>
        </div>

        {/* Tournaments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tournaments.map((tour) => (
            <div key={tour.id} className="relative group overflow-hidden rounded-xl border border-white/5 bg-storm-900 flex flex-col md:flex-row h-full">
              {/* Tournament Banner */}
              <div className="relative w-full md:w-2/5 h-48 md:h-auto overflow-hidden">
                <img
                  src={tour.banner}
                  alt={tour.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-storm-900 via-storm-900/60 to-transparent" />
                <span className={`absolute top-4 left-4 px-3 py-1 text-[9px] font-bold font-mono tracking-widest rounded uppercase ${
                  tour.status === 'LIVE' ? 'bg-red-600 text-white animate-pulse' :
                  tour.status === 'UPCOMING' ? 'bg-storm-blue text-storm-950' : 'bg-zinc-700 text-zinc-300'
                }`}>
                  {tour.status === 'LIVE' ? 'Ao Vivo' : tour.status === 'UPCOMING' ? 'Inscrições Abertas' : 'Encerrado'}
                </span>
              </div>

              {/* Tournament Info */}
              <div className="p-6 md:w-3/5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-storm-blue font-mono uppercase tracking-widest font-bold">{tour.format}</span>
                  <h4 className="font-display text-xl font-bold text-white uppercase mt-1 leading-tight group-hover:text-storm-blue transition-colors">
                    {tour.name}
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div>
                      <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Premiação</span>
                      <span className="text-sm font-bold text-storm-gold font-display">{tour.prize}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Início</span>
                      <span className="text-sm font-bold text-white font-mono">{new Date(tour.startDate).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5">
                  <Link href={`/championships/${tour.id}`}>
                    <GlowButton variant="secondary" size="sm" className="w-full">
                      Ver Tabela e Chaves
                    </GlowButton>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
