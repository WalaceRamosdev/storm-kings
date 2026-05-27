'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import { Trophy, Award, Star, History, Flame, ShieldAlert, Crosshair, Users } from 'lucide-react';

export default function HallOfFamePage() {
  const champions = [
    {
      year: '2025/2026',
      title: 'Storm Invitational 2026',
      team: 'Storm Kings Alpha',
      lineup: 'Ghost, Kaiser, Vixen, Apex, Bolt',
      logo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80',
      description: 'Campanha invicta histórica no primeiro torneio da temporada. Derrotaram a equipe Apex Predators na final por 3-1.',
    },
    {
      year: '2025',
      title: 'Copa Elite FPS 2025',
      team: 'Storm Kings Alpha',
      lineup: 'Ghost, Kaiser, Vixen, Apex, SupportX',
      logo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80',
      description: 'Primeiro grande título nacional sob o escudo da Storm Kings. Final eletrizante de 5 mapas decidida na prorrogação.',
    },
    {
      year: '2024',
      title: 'Challenger Cup 2024',
      team: 'Storm Kings Academy',
      lineup: 'Shadow, Neon, Frost, Rogue, Viper',
      logo: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=150&auto=format&fit=crop&q=80',
      description: 'A lineup de desenvolvimento surpreendeu o cenário nacional, conquistando a copa de acesso e garantindo a vaga profissional.',
    }
  ];

  const records = [
    {
      title: 'Maior Taxa de Vitória (Season III)',
      value: '78.4%',
      holder: 'Storm Kings Alpha',
      icon: Flame,
    },
    {
      title: 'Maior K/D em um Único Torneio',
      value: '1.48',
      holder: 'Kaiser (Sniper)',
      icon: Crosshair,
    },
    {
      title: 'Sequência de Vitórias (Mapas)',
      value: '18 Partidas',
      holder: 'Storm Kings Alpha',
      icon: Trophy,
    },
    {
      title: 'Maior Pontuação de MVP',
      value: '52 Prêmios',
      holder: 'Ghost (IGL)',
      icon: Award,
    }
  ];

  const seasons = [
    { name: 'Temporada I (2024)', champion: 'Storm Academy', mvp: 'Shadow', eventsCount: 4 },
    { name: 'Temporada II (2024)', champion: 'Storm Alpha', mvp: 'Kaiser', eventsCount: 6 },
    { name: 'Temporada III (2025)', champion: 'Storm Alpha', mvp: 'Ghost', eventsCount: 8 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Galeria de Lendas</h2>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-1">
            Hall da Fama
          </h1>
          <p className="text-storm-silver/50 text-sm mt-3 max-w-xl font-light">
            Eternizando as maiores conquistas, os recordes extraordinários e as lendas competitivas que ajudaram a escrever a história da Storm Kings.
          </p>
        </div>

        {/* Records Row */}
        <section className="mb-20">
          <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider mb-8 flex items-center gap-2">
            <Award className="w-5 h-5 text-storm-blue" /> Recordes Lendários
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {records.map((r, i) => {
              const Icon = r.icon;
              return (
                <GlowCard key={i} glowColor="gold" className="text-center relative">
                  <div className="w-10 h-10 rounded-full bg-storm-gold/10 border border-storm-gold/30 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-5 h-5 text-storm-gold" />
                  </div>
                  <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">{r.title}</span>
                  <span className="block text-2xl font-black text-white font-display uppercase tracking-tight mt-2 text-glow-gold">
                    {r.value}
                  </span>
                  <span className="block text-xs font-mono text-storm-silver/60 mt-1">{r.holder}</span>
                </GlowCard>
              );
            })}
          </div>
        </section>

        {/* Champions Row */}
        <section className="mb-20">
          <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider mb-8 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-storm-blue" /> Campeões Históricos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {champions.map((c, i) => (
              <GlowCard key={i} glowColor="blue" className="flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-4 mb-6">
                    <img
                      src={c.logo}
                      alt={c.team}
                      className="w-16 h-16 rounded border border-white/10 object-cover"
                    />
                    <span className="bg-storm-blue/10 border border-storm-blue/20 text-storm-blue text-[10px] font-mono font-bold px-2.5 py-1 rounded">
                      {c.year}
                    </span>
                  </div>

                  <span className="text-[10px] text-storm-silver/40 font-mono uppercase tracking-widest block">Torneio</span>
                  <h4 className="font-display text-xl font-black text-white uppercase mt-0.5 tracking-wide">{c.title}</h4>
                  
                  <span className="text-[10px] text-storm-silver/40 font-mono uppercase tracking-widest block mt-4">Escalação</span>
                  <p className="text-xs font-mono text-storm-blue font-bold mt-0.5">{c.lineup}</p>

                  <p className="text-storm-silver/50 text-xs font-light mt-4 leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="border-t border-white/5 mt-6 pt-4 flex items-center gap-2 text-xs text-storm-silver/40 font-mono">
                  <Star className="w-3.5 h-3.5 fill-storm-gold/20 text-storm-gold" />
                  <span>Time: {c.team}</span>
                </div>
              </GlowCard>
            ))}
          </div>
        </section>

        {/* Seasons Table */}
        <section>
          <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider mb-8 flex items-center gap-2">
            <History className="w-5 h-5 text-storm-blue" /> Temporadas Anteriores
          </h3>

          <div className="glass-panel rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-storm-silver/50 border-b border-white/5 font-display uppercase text-xs">
                  <th className="px-6 py-4">Temporada</th>
                  <th className="px-6 py-4">Campeão Principal</th>
                  <th className="px-6 py-4 text-center">MVP do Ano</th>
                  <th className="px-6 py-4 text-center">Eventos Realizados</th>
                </tr>
              </thead>
              <tbody>
                {seasons.map((s, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-display font-bold text-white uppercase tracking-wide">
                      {s.name}
                    </td>
                    <td className="px-6 py-4 font-mono text-storm-silver">
                      {s.champion}
                    </td>
                    <td className="px-6 py-4 text-center font-mono text-storm-blue font-bold">
                      {s.mvp}
                    </td>
                    <td className="px-6 py-4 text-center font-mono text-storm-silver/50">
                      {s.eventsCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
