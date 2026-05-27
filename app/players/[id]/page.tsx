'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getPlayers, Player } from '@/lib/mockData';
import { UserCheck, Shield, ChevronLeft, Calendar, Crosshair, Award, Zap } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function PlayerProfilePage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const [player, setPlayer] = useState<Player | null>(null);

  useEffect(() => {
    const list = getPlayers();
    const found = list.find((p) => p.id === id);
    if (found) {
      setPlayer(found);
    }
  }, [id]);

  if (!player) {
    return (
      <div className="flex flex-col min-h-screen bg-storm-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <p className="text-storm-silver/50 mb-4">Jogador não encontrado</p>
          <GlowButton variant="secondary" onClick={() => router.push('/players')}>
            Voltar para Jogadores
          </GlowButton>
        </div>
        <Footer />
      </div>
    );
  }

  const rankTierColors = {
    BRONZE: 'text-amber-700 border-amber-800/30 bg-amber-950/10',
    SILVER: 'text-zinc-400 border-zinc-500/20 bg-zinc-900/10',
    GOLD: 'text-yellow-500 text-glow-gold border-yellow-500/20 bg-yellow-500/5',
    ELITE: 'text-indigo-400 border-indigo-500/20 bg-indigo-950/10',
    STORM_ELITE: 'text-purple-400 border-purple-500/20 bg-purple-950/10',
    KINGS_DIVISION: 'text-storm-blue text-glow border-storm-blue/30 bg-storm-blue/5',
  };

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link href="/players" className="inline-flex items-center gap-1 text-xs text-storm-silver/50 hover:text-storm-blue font-bold uppercase tracking-wider font-display mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Voltar para Jogadores
        </Link>

        {/* Profile Card Header */}
        <GlowCard glowColor="blue" className="mb-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="relative">
              <img
                src={player.avatar}
                alt={player.nickname}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-white/10 object-cover"
              />
              {player.verified && (
                <span className="absolute bottom-1 right-1 bg-storm-blue text-storm-950 p-2 rounded-full border-4 border-storm-900" title="Verificado">
                  <UserCheck className="w-5 h-5 stroke-[3px]" />
                </span>
              )}
            </div>

            {/* Info details */}
            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="flex flex-col md:flex-row md:items-center gap-3">
                <h1 className="font-display text-4xl sm:text-5xl font-black text-white uppercase tracking-wide">
                  {player.nickname}
                </h1>
                <span className={`inline-block px-3 py-1 text-xs font-display font-bold uppercase tracking-widest border rounded self-center ${rankTierColors[player.rankTier]}`}>
                  {player.rankTier.replace('_', ' ')}
                </span>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 text-xs font-mono">
                <span className="bg-white/5 border border-white/10 px-3 py-1 rounded text-storm-blue">
                  {player.role}
                </span>
                <span className="bg-white/5 border border-white/10 px-3 py-1 rounded text-storm-silver/50">
                  {player.discordId}
                </span>
                <span className="bg-white/5 border border-white/10 px-3 py-1 rounded text-storm-gold font-bold">
                  RANKING GLOBAL: #{player.globalRank}
                </span>
              </div>

              <p className="text-storm-silver/70 text-sm font-light leading-relaxed max-w-2xl">
                {player.description}
              </p>
            </div>
          </div>
        </GlowCard>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="glass-panel border border-white/5 rounded-xl p-6 text-center space-y-2">
            <Crosshair className="w-6 h-6 text-storm-blue mx-auto opacity-70" />
            <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">K/D Ratio</span>
            <span className="text-3xl font-black text-white font-mono">{player.kdRatio}</span>
          </div>

          <div className="glass-panel border border-white/5 rounded-xl p-6 text-center space-y-2">
            <Zap className="w-6 h-6 text-storm-blue mx-auto opacity-70" />
            <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Win Rate</span>
            <span className="text-3xl font-black text-white font-mono">{player.winRate}%</span>
          </div>

          <div className="glass-panel border border-white/5 rounded-xl p-6 text-center space-y-2">
            <Calendar className="w-6 h-6 text-storm-blue mx-auto opacity-70" />
            <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Partidas</span>
            <span className="text-3xl font-black text-white font-mono">{player.matchesPlayed}</span>
          </div>

          <div className="glass-panel border border-white/5 rounded-xl p-6 text-center space-y-2">
            <Award className="w-6 h-6 text-storm-gold mx-auto opacity-70" />
            <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Troféns</span>
            <span className="text-3xl font-black text-storm-gold font-mono">{player.trophies}</span>
          </div>
        </div>

        {/* Competitive History */}
        <GlowCard glowColor="default">
          <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider mb-6 pb-3 border-b border-white/5">
            Histórico Competitivo
          </h3>
          <div className="relative border-l border-white/10 pl-6 ml-2 space-y-8">
            {player.history.map((h, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-storm-blue ring-4 ring-storm-950" />
                <span className="text-xs text-storm-silver/40 font-mono block">{h.date}</span>
                <h4 className="font-display text-lg font-bold text-white uppercase mt-0.5">{h.event}</h4>
                <p className="text-sm text-storm-blue font-bold font-mono mt-1">{h.result}</p>
              </div>
            ))}
          </div>
        </GlowCard>
      </main>

      <Footer />
    </div>
  );
}
