'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getTournaments, Tournament, Match, GroupEntry } from '@/lib/mockData';
import { ChevronLeft, Trophy, Calendar, Users, Award, Play } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TournamentDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [activeTab, setActiveTab] = useState<'groups' | 'brackets'>('groups');

  useEffect(() => {
    const list = getTournaments();
    const found = list.find((t) => t.id === id);
    if (found) {
      setTournament(found);
      // default tab if groups don't exist
      if (found.groups.length === 0) {
        setActiveTab('brackets');
      }
    }
  }, [id]);

  if (!tournament) {
    return (
      <div className="flex flex-col min-h-screen bg-storm-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <p className="text-storm-silver/50 mb-4">Campeonato não encontrado</p>
          <GlowButton variant="secondary" onClick={() => router.push('/championships')}>
            Voltar para Campeonatos
          </GlowButton>
        </div>
        <Footer />
      </div>
    );
  }

  // Sort function for group tables
  const sortGroupEntries = (entries: GroupEntry[]) => {
    return [...entries].sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      return b.roundDiff - a.roundDiff;
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link href="/championships" className="inline-flex items-center gap-1 text-xs text-storm-silver/50 hover:text-storm-blue font-bold uppercase tracking-wider font-display mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Voltar para Campeonatos
        </Link>

        {/* Tournament Header */}
        <div className="relative rounded-xl overflow-hidden border border-white/5 bg-storm-900 mb-10">
          <div className="h-48 md:h-64 relative">
            <img src={tournament.banner} alt={tournament.name} className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-storm-900 via-storm-900/40 to-transparent" />
            <span className={`absolute top-6 left-6 px-3 py-1.5 text-xs font-mono font-bold rounded uppercase tracking-wider ${
              tournament.status === 'LIVE' ? 'bg-red-600 text-white animate-pulse' :
              tournament.status === 'UPCOMING' ? 'bg-storm-blue text-storm-950 font-black' : 'bg-zinc-700 text-zinc-300'
            }`}>
              {tournament.status === 'LIVE' ? 'Ao Vivo' : tournament.status === 'UPCOMING' ? 'Inscrições Abertas' : 'Encerrado'}
            </span>
          </div>

          <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <span className="text-xs text-storm-blue font-mono font-bold uppercase tracking-widest">{tournament.format}</span>
                <h1 className="font-display text-3xl sm:text-4xl font-black text-white uppercase tracking-wide mt-1">
                  {tournament.name}
                </h1>
              </div>

              {/* Quick stats details */}
              <div className="flex flex-wrap gap-6 text-xs font-mono text-storm-silver/65">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-storm-gold" />
                  <span>PREMIAÇÃO: <strong className="text-white font-bold">{tournament.prize}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-storm-blue" />
                  <span>INÍCIO: <strong className="text-white font-bold">{new Date(tournament.startDate).toLocaleDateString('pt-BR')}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-4 border-b border-white/5 pb-4 mb-10 font-display">
          {tournament.groups.length > 0 && (
            <button
              onClick={() => setActiveTab('groups')}
              className={`pb-2 text-sm uppercase tracking-widest font-bold transition-all relative ${
                activeTab === 'groups' ? 'text-storm-blue text-glow' : 'text-storm-silver/50 hover:text-white'
              }`}
            >
              Fase de Grupos
              {activeTab === 'groups' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-storm-blue shadow-[0_0_8px_#00f0ff]" />
              )}
            </button>
          )}

          <button
            onClick={() => setActiveTab('brackets')}
            className={`pb-2 text-sm uppercase tracking-widest font-bold transition-all relative ${
              activeTab === 'brackets' ? 'text-storm-blue text-glow' : 'text-storm-silver/50 hover:text-white'
            }`}
          >
            Fase Eliminatória (Brackets)
            {activeTab === 'brackets' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-storm-blue shadow-[0_0_8px_#00f0ff]" />
            )}
          </button>
        </div>

        {/* Content Render based on active tab */}
        {activeTab === 'groups' && tournament.groups.length > 0 && (
          <div className="space-y-12">
            {tournament.groups.map((group) => (
              <div key={group.id} className="glass-panel rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5 bg-white/5">
                  <h3 className="text-storm-blue font-display font-bold tracking-widest uppercase">
                    {group.name}
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-storm-silver/50 border-b border-white/5 font-display uppercase text-xs">
                        <th className="px-6 py-3.5">#</th>
                        <th className="px-6 py-3.5">Time</th>
                        <th className="px-6 py-3.5 text-center">PT</th>
                        <th className="px-6 py-3.5 text-center">J</th>
                        <th className="px-6 py-3.5 text-center">V</th>
                        <th className="px-6 py-3.5 text-center">D</th>
                        <th className="px-6 py-3.5 text-center">SR (Rounds)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortGroupEntries(group.entries).map((entry, index) => (
                        <tr key={entry.teamId} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 font-mono text-storm-silver/50">
                            {index + 1}
                          </td>
                          <td className="px-6 py-4 font-bold text-white flex items-center gap-3">
                            {entry.teamLogo && (
                              <img src={entry.teamLogo} alt="" className="w-6 h-6 rounded object-cover border border-white/10" />
                            )}
                            <span>{entry.teamName}</span>
                            {index < 2 && (
                              <span className="w-1.5 h-1.5 rounded-full bg-storm-blue shadow-[0_0_8px_#00f0ff] ml-1" title="Classificado para Playoffs" />
                            )}
                          </td>
                          <td className="px-6 py-4 text-center font-bold text-storm-blue font-mono">
                            {entry.points}
                          </td>
                          <td className="px-6 py-4 text-center font-mono text-storm-silver/70">
                            {entry.played}
                          </td>
                          <td className="px-6 py-4 text-center font-mono text-green-500/80">
                            {entry.won}
                          </td>
                          <td className="px-6 py-4 text-center font-mono text-red-500/80">
                            {entry.lost}
                          </td>
                          <td className="px-6 py-4 text-center font-mono text-storm-silver">
                            {entry.roundDiff > 0 ? `+${entry.roundDiff}` : entry.roundDiff}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'brackets' && (
          <div className="space-y-12">
            {/* Playoff bracket layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-white/5 border border-white/5 rounded-xl p-8 overflow-x-auto min-w-[700px] md:min-w-0">
              
              {/* Quartas (if exist) */}
              <div className="space-y-10">
                <h4 className="text-center font-display text-xs uppercase font-bold tracking-widest text-storm-silver/50 mb-4">Quartas de Final</h4>
                {tournament.brackets.quartas && tournament.brackets.quartas.length > 0 ? (
                  tournament.brackets.quartas.map((m) => <BracketMatch key={m.id} match={m} />)
                ) : (
                  <div className="text-center text-xs text-storm-silver/30 font-mono py-8 border border-dashed border-white/5 rounded-lg">Fase não aplicável</div>
                )}
              </div>

              {/* Semifinais */}
              <div className="space-y-10">
                <h4 className="text-center font-display text-xs uppercase font-bold tracking-widest text-storm-silver/50 mb-4">Semifinais</h4>
                {tournament.brackets.semis && tournament.brackets.semis.map((m) => (
                  <BracketMatch key={m.id} match={m} />
                ))}
              </div>

              {/* Final */}
              <div className="space-y-10">
                <h4 className="text-center font-display text-xs uppercase font-bold tracking-widest text-storm-blue font-bold mb-4">Grande Final</h4>
                {tournament.brackets.final && tournament.brackets.final.map((m) => (
                  <div key={m.id} className="relative">
                    <div className="absolute inset-0 bg-storm-blue/5 rounded-xl blur pointer-events-none" />
                    <BracketMatch match={m} isFinal={true} />
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

// Sub-component for bracket matches
function BracketMatch({ match, isFinal = false }: { match: Match; isFinal?: boolean }) {
  const isACompleted = match.status === 'COMPLETED';
  const isAWon = isACompleted && match.scoreA > match.scoreB;
  const isBWon = isACompleted && match.scoreB > match.scoreA;

  return (
    <div className={`relative border rounded-lg p-3 text-xs bg-storm-950 transition-all duration-300 ${
      isFinal ? 'border-storm-blue/50 shadow-[0_0_15px_rgba(0,240,255,0.1)]' : 'border-white/10 hover:border-white/20'
    }`}>
      {/* Date/Status Header */}
      <div className="flex justify-between items-center text-[9px] font-mono text-storm-silver/40 mb-2.5 uppercase">
        <span>{match.round}</span>
        <span className={match.status === 'LIVE' ? 'text-red-500 animate-pulse font-bold' : ''}>
          {match.status === 'LIVE' ? 'AO VIVO' : match.status === 'COMPLETED' ? 'FINALIZADO' : 'PENDENTE'}
        </span>
      </div>

      {/* Lineup Team A */}
      <div className={`flex justify-between items-center py-1.5 px-2 rounded ${isAWon ? 'bg-white/5 font-bold' : ''}`}>
        <div className="flex items-center gap-2">
          {match.teamALogo ? (
            <img src={match.teamALogo} alt="" className="w-5 h-5 rounded object-cover" />
          ) : (
            <div className="w-5 h-5 rounded bg-white/5 border border-white/10" />
          )}
          <span className={isAWon ? 'text-white' : 'text-storm-silver/70'}>{match.teamAName}</span>
        </div>
        <span className={`font-mono text-sm ${isAWon ? 'text-storm-blue font-black' : 'text-storm-silver/50'}`}>
          {match.status !== 'PENDING' ? match.scoreA : '-'}
        </span>
      </div>

      {/* Divider */}
      <div className="h-[1px] bg-white/5 my-1" />

      {/* Lineup Team B */}
      <div className={`flex justify-between items-center py-1.5 px-2 rounded ${isBWon ? 'bg-white/5 font-bold' : ''}`}>
        <div className="flex items-center gap-2">
          {match.teamBLogo ? (
            <img src={match.teamBLogo} alt="" className="w-5 h-5 rounded object-cover" />
          ) : (
            <div className="w-5 h-5 rounded bg-white/5 border border-white/10" />
          )}
          <span className={isBWon ? 'text-white' : 'text-storm-silver/70'}>{match.teamBName}</span>
        </div>
        <span className={`font-mono text-sm ${isBWon ? 'text-storm-blue font-black' : 'text-storm-silver/50'}`}>
          {match.status !== 'PENDING' ? match.scoreB : '-'}
        </span>
      </div>
    </div>
  );
}
