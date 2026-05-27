'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getPlayers, Player } from '@/lib/mockData';
import { UserCheck, Shield } from 'lucide-react';

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [filterRole, setFilterRole] = useState<string>('ALL');

  useEffect(() => {
    setPlayers(getPlayers());
  }, []);

  const roles = ['ALL', 'IGL', 'Sniper', 'Entry Fragger', 'Lurker', 'Support'];

  const filteredPlayers = filterRole === 'ALL'
    ? players
    : players.filter(p => p.role === filterRole);

  const rankTierColors = {
    BRONZE: 'text-amber-700',
    SILVER: 'text-zinc-400',
    GOLD: 'text-yellow-500 text-glow-gold',
    ELITE: 'text-indigo-400',
    STORM_ELITE: 'text-purple-400',
    KINGS_DIVISION: 'text-storm-blue text-glow',
  };

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Lineups Oficiais</h2>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-1">
            Nossos Jogadores
          </h1>
          <p className="text-storm-silver/50 text-sm mt-3 max-w-xl font-light">
            Conheça os atletas profissionais e criadores que representam o escudo da Storm Kings nos principais cenários mundiais de FPS.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-white/5 pb-6">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setFilterRole(r)}
              className={`px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all rounded ${
                filterRole === r
                  ? 'bg-storm-blue text-storm-950 font-black shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                  : 'bg-white/5 border border-white/10 text-storm-silver/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {r === 'ALL' ? 'Todos' : r}
            </button>
          ))}
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPlayers.map((p) => (
            <GlowCard key={p.id} glowColor="blue">
              <div className="flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative mb-6">
                  <img
                    src={p.avatar}
                    alt={p.nickname}
                    className="w-24 h-24 rounded-full border border-white/10 object-cover"
                  />
                  {p.verified && (
                    <span className="absolute bottom-0 right-0 bg-storm-blue text-storm-950 p-1.5 rounded-full border-2 border-storm-950">
                      <UserCheck className="w-4 h-4 stroke-[3px]" />
                    </span>
                  )}
                </div>

                <span className="text-[10px] text-storm-blue font-mono font-bold uppercase tracking-widest bg-storm-blue/5 border border-storm-blue/20 px-2 py-0.5 rounded">
                  {p.role}
                </span>

                <h4 className="font-display text-2xl font-black text-white uppercase mt-3 tracking-wide">{p.nickname}</h4>
                <span className="text-xs text-storm-silver/40 font-mono">{p.discordId}</span>

                <p className="text-storm-silver/50 text-xs mt-3 font-light line-clamp-2 h-8 px-4">
                  {p.description}
                </p>

                {/* Stats */}
                <div className="w-full border-y border-white/5 my-6 py-4 grid grid-cols-3 gap-2">
                  <div>
                    <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">K/D</span>
                    <span className="text-sm font-black text-white font-mono">{p.kdRatio}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">WINRATE</span>
                    <span className="text-sm font-black text-white font-mono">{p.winRate}%</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">TROFÉUS</span>
                    <span className="text-sm font-black text-storm-gold font-mono flex items-center justify-center gap-0.5">
                      <Shield className="w-3 h-3 fill-storm-gold/20 text-storm-gold" /> {p.trophies}
                    </span>
                  </div>
                </div>

                <div className="w-full flex justify-between items-center bg-white/5 border border-white/10 rounded px-4 py-2 text-xs mb-6">
                  <span className="font-mono text-storm-silver/50">RANK</span>
                  <span className={`font-display font-bold uppercase tracking-wider ${rankTierColors[p.rankTier]}`}>
                    {p.rankTier.replace('_', ' ')}
                  </span>
                </div>

                <Link href={`/players/${p.id}`} className="w-full">
                  <GlowButton variant="secondary" size="sm" className="w-full">
                    Visualizar Perfil
                  </GlowButton>
                </Link>
              </div>
            </GlowCard>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
