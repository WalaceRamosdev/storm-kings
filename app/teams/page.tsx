'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getTeams, Team } from '@/lib/mockData';
import { Trophy, ChevronRight, Activity } from 'lucide-react';

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    setTeams(getTeams());
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Nossos Elencos</h2>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-1">
            Nossos Times
          </h1>
          <p className="text-storm-silver/50 text-sm mt-3 max-w-xl font-light">
            Conheça as formações oficiais e lineups da Storm Kings que competem nos mais altos patamares do esporte eletrônico.
          </p>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teams.map((t) => (
            <GlowCard key={t.id} glowColor="blue">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                {/* Team Logo */}
                <div className="relative">
                  <img
                    src={t.logo}
                    alt={t.name}
                    className="w-20 h-20 rounded-lg border border-white/10 object-cover"
                  />
                  <span className="absolute -bottom-2 -right-2 bg-storm-blue text-storm-950 text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-storm-950">
                    RANK #{t.rank}
                  </span>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <h4 className="font-display text-2xl font-black text-white uppercase tracking-wide">{t.name}</h4>
                  <p className="text-storm-silver/50 text-sm mt-2 font-light line-clamp-2 h-10">
                    {t.description}
                  </p>

                  {/* Team stats summary */}
                  <div className="grid grid-cols-3 gap-4 border-t border-white/5 mt-6 pt-4 text-center sm:text-left">
                    <div>
                      <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">Vitórias</span>
                      <span className="text-base font-black text-white font-mono">{t.wins}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">Derrotas</span>
                      <span className="text-base font-black text-white font-mono">{t.losses}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">Títulos</span>
                      <span className="text-base font-black text-storm-gold font-mono flex items-center justify-center sm:justify-start gap-1">
                        <Trophy className="w-3.5 h-3.5 fill-storm-gold/20" /> {t.trophies}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <Link href={`/teams/${t.id}`} className="flex-1">
                      <GlowButton variant="primary" size="sm" className="w-full">
                        Ver Lineup Completa
                      </GlowButton>
                    </Link>
                  </div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
