'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trophy, ArrowRight, UserCheck, Star, Users } from 'lucide-react';
import { getPlayers, getTeams, getTournaments, Player, Team, Tournament } from '@/lib/mockData';
import GlowCard from '../ui/GlowCard';
import GlowButton from '../ui/GlowButton';

export default function FeaturedSection() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);

  useEffect(() => {
    setPlayers(getPlayers().slice(0, 3));
    setTeams(getTeams().slice(0, 2));
    // get the live or upcoming tournament
    const tours = getTournaments();
    const active = tours.filter(t => t.status === 'LIVE' || t.status === 'UPCOMING');
    setTournaments(active.length > 0 ? active : tours.slice(0, 1));
  }, []);

  const rankTierColors = {
    BRONZE: 'text-amber-700',
    SILVER: 'text-zinc-400',
    GOLD: 'text-yellow-500 text-glow-gold',
    ELITE: 'text-indigo-400',
    STORM_ELITE: 'text-purple-400',
    KINGS_DIVISION: 'text-storm-blue text-glow',
  };

  return (
    <div className="bg-storm-950 py-20 border-t border-white/5 space-y-32">
      {/* Tournaments Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Eventos Ativos</h2>
            <h3 className="font-display text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-1">Campeonatos em Destaque</h3>
          </div>
          <Link href="/championships" className="text-storm-silver/50 hover:text-storm-blue transition-colors flex items-center gap-1 text-sm font-bold uppercase tracking-wider font-display">
            Ver Todos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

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
                  <h4 className="font-display text-xl font-bold text-white uppercase mt-1 leading-tight group-hover:text-storm-blue transition-colors">{tour.name}</h4>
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
                  <Link href={`/championships`}>
                    <GlowButton variant="secondary" size="sm" className="w-full">
                      Detalhes do Evento
                    </GlowButton>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Players Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Lineup de Elite</h2>
            <h3 className="font-display text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-1">Líderes de Desempenho</h3>
          </div>
          <Link href="/players" className="text-storm-silver/50 hover:text-storm-blue transition-colors flex items-center gap-1 text-sm font-bold uppercase tracking-wider font-display">
            Todos Jogadores <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {players.map((p) => (
            <GlowCard key={p.id} glowColor="blue">
              <div className="flex flex-col items-center text-center">
                {/* Avatar with verify ring */}
                <div className="relative mb-6">
                  <img
                    src={p.avatar}
                    alt={p.nickname}
                    className="w-24 h-24 rounded-full border-2 border-white/10 object-cover"
                  />
                  {p.verified && (
                    <span className="absolute bottom-0 right-0 bg-storm-blue text-storm-950 p-1.5 rounded-full border-2 border-storm-950" title="Verificado">
                      <UserCheck className="w-4 h-4 stroke-[3px]" />
                    </span>
                  )}
                </div>

                <span className="text-[10px] text-storm-blue font-mono font-bold uppercase tracking-widest bg-storm-blue/5 border border-storm-blue/20 px-2 py-0.5 rounded">
                  {p.role}
                </span>

                <h4 className="font-display text-2xl font-black text-white uppercase mt-3 tracking-wide">{p.nickname}</h4>
                <span className="text-xs text-storm-silver/40 font-mono">{p.discordId}</span>

                <div className="w-full border-t border-white/5 my-6 pt-4 grid grid-cols-3 gap-2">
                  <div>
                    <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">K/D RATIO</span>
                    <span className="text-sm font-black text-white font-mono">{p.kdRatio}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">WIN RATE</span>
                    <span className="text-sm font-black text-white font-mono">{p.winRate}%</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-storm-silver/40 uppercase font-mono">TROFÉUS</span>
                    <span className="text-sm font-black text-storm-gold font-mono">{p.trophies}</span>
                  </div>
                </div>

                <div className="w-full flex justify-between items-center bg-white/5 border border-white/10 rounded px-4 py-2 text-xs">
                  <span className="font-mono text-storm-silver/50">RATING GLOBAL</span>
                  <span className={`font-display font-bold uppercase tracking-wider ${rankTierColors[p.rankTier]}`}>
                    {p.rankTier.replace('_', ' ')}
                  </span>
                </div>

                <Link href={`/players/${p.id}`} className="w-full mt-6">
                  <GlowButton variant="secondary" size="sm" className="w-full">
                    Visualizar Perfil
                  </GlowButton>
                </Link>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* Teams Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Nossos Elencos</h2>
            <h3 className="font-display text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-1">Times Oficiais</h3>
          </div>
          <Link href="/teams" className="text-storm-silver/50 hover:text-storm-blue transition-colors flex items-center gap-1 text-sm font-bold uppercase tracking-wider font-display">
            Ver Elencos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teams.map((t) => (
            <GlowCard key={t.id} glowColor="blue">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <img
                  src={t.logo}
                  alt={t.name}
                  className="w-20 h-20 rounded-lg border border-white/10 object-cover"
                />
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2">
                    <h4 className="font-display text-2xl font-black text-white uppercase tracking-wide">{t.name}</h4>
                    <span className="text-[10px] text-storm-blue font-mono font-bold uppercase tracking-widest">RANK #{t.rank}</span>
                  </div>
                  <p className="text-storm-silver/50 text-sm mt-2 font-light">
                    {t.description}
                  </p>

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

                  <div className="mt-8 flex gap-4">
                    <Link href={`/teams/${t.id}`} className="flex-1">
                      <GlowButton variant="primary" size="sm" className="w-full">
                        Ver Lineup
                      </GlowButton>
                    </Link>
                  </div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>
    </div>
  );
}
