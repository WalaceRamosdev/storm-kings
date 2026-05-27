'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import { getPlayers, Player } from '@/lib/mockData';
import { Trophy, Shield, Zap, Search, UserCheck } from 'lucide-react';

export default function RankingPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTier, setActiveTier] = useState<string>('ALL');

  useEffect(() => {
    // Sort players initially by trophies desc, then kdRatio desc, then winRate desc
    const sorted = [...getPlayers()].sort((a, b) => {
      if (b.trophies !== a.trophies) return b.trophies - a.trophies;
      if (b.kdRatio !== a.kdRatio) return b.kdRatio - a.kdRatio;
      return b.winRate - a.winRate;
    });
    setPlayers(sorted);
  }, []);

  const tiers = ['ALL', 'KINGS_DIVISION', 'STORM_ELITE', 'ELITE', 'GOLD', 'SILVER', 'BRONZE'];

  const filteredPlayers = players.filter((p) => {
    const matchesSearch = p.nickname.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = activeTier === 'ALL' || p.rankTier === activeTier;
    return matchesSearch && matchesTier;
  });

  const rankTierNames = {
    BRONZE: 'Bronze',
    SILVER: 'Prata',
    GOLD: 'Ouro',
    ELITE: 'Elite',
    STORM_ELITE: 'Storm Elite',
    KINGS_DIVISION: 'Kings Division',
  };

  const rankTierColors = {
    BRONZE: 'text-amber-700 font-bold',
    SILVER: 'text-zinc-400 font-bold',
    GOLD: 'text-yellow-500 font-bold text-glow-gold',
    ELITE: 'text-indigo-400 font-bold',
    STORM_ELITE: 'text-purple-400 font-bold',
    KINGS_DIVISION: 'text-storm-blue font-black text-glow',
  };

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Quadro de Líderes</h2>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-1">
            Ranking Global
          </h1>
          <p className="text-storm-silver/50 text-sm mt-3 max-w-xl font-light">
            A classificação oficial dos guerreiros da Storm Kings. O ranking é atualizado dinamicamente com base em vitórias, desempenho individual e títulos.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 border-b border-white/5 pb-6">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-storm-silver/40">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Buscar jogador..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 pl-10 text-sm text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
            />
          </div>

          {/* Tier buttons */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto">
            {tiers.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTier(t)}
                className={`px-3 py-1.5 font-display text-[10px] font-bold uppercase tracking-wider transition-all rounded ${
                  activeTier === t
                    ? 'bg-storm-blue text-storm-950 font-black shadow-[0_0_8px_rgba(0,240,255,0.2)]'
                    : 'bg-white/5 border border-white/10 text-storm-silver/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {t === 'ALL' ? 'Todos' : t.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="glass-panel rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[800px]">
              <thead>
                <tr className="text-storm-silver/50 border-b border-white/5 font-display uppercase text-xs">
                  <th className="px-6 py-4 text-center w-16">Pos</th>
                  <th className="px-6 py-4">Jogador</th>
                  <th className="px-6 py-4">Divisão</th>
                  <th className="px-6 py-4 text-center">K/D</th>
                  <th className="px-6 py-4 text-center">Win Rate</th>
                  <th className="px-6 py-4 text-center">MVP</th>
                  <th className="px-6 py-4 text-center">J</th>
                  <th className="px-6 py-4 text-center">Troféus</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlayers.map((p, idx) => (
                  <tr
                    key={p.id}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                  >
                    {/* Position */}
                    <td className="px-6 py-4 text-center font-mono text-base font-black">
                      {idx + 1 === 1 ? (
                        <span className="text-storm-gold text-glow-gold">★ 1</span>
                      ) : idx + 1 === 2 ? (
                        <span className="text-zinc-300">2</span>
                      ) : idx + 1 === 3 ? (
                        <span className="text-amber-600">3</span>
                      ) : (
                        <span className="text-storm-silver/40">{idx + 1}</span>
                      )}
                    </td>

                    {/* Nickname / Avatar */}
                    <td className="px-6 py-4 font-bold text-white">
                      <Link href={`/players/${p.id}`} className="flex items-center gap-3 hover:text-storm-blue transition-colors">
                        <img
                          src={p.avatar}
                          alt=""
                          className="w-8 h-8 rounded-full object-cover border border-white/10"
                        />
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1">
                            <span className="font-display text-base uppercase tracking-wide">{p.nickname}</span>
                            {p.verified && <UserCheck className="w-3.5 h-3.5 text-storm-blue" />}
                          </div>
                          <span className="text-[10px] text-storm-silver/40 font-mono font-normal lowercase">{p.discordId}</span>
                        </div>
                      </Link>
                    </td>

                    {/* Rank Tier */}
                    <td className="px-6 py-4">
                      <span className={`font-display uppercase tracking-widest text-xs ${rankTierColors[p.rankTier]}`}>
                        {rankTierNames[p.rankTier]}
                      </span>
                    </td>

                    {/* K/D Ratio */}
                    <td className="px-6 py-4 text-center font-mono font-bold text-white">
                      {p.kdRatio}
                    </td>

                    {/* Win Rate */}
                    <td className="px-6 py-4 text-center font-mono text-storm-silver/80">
                      {p.winRate}%
                    </td>

                    {/* MVP Count */}
                    <td className="px-6 py-4 text-center font-mono text-storm-silver/80">
                      {p.mvps}
                    </td>

                    {/* Matches Played */}
                    <td className="px-6 py-4 text-center font-mono text-storm-silver/50">
                      {p.matchesPlayed}
                    </td>

                    {/* Trophies */}
                    <td className="px-6 py-4 text-center font-mono text-storm-gold font-bold flex items-center justify-center gap-1 text-base">
                      <Trophy className="w-4 h-4 text-storm-gold fill-storm-gold/20" />
                      {p.trophies}
                    </td>
                  </tr>
                ))}

                {filteredPlayers.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-storm-silver/30 font-mono text-xs">
                      Nenhum jogador encontrado com os filtros atuais.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
