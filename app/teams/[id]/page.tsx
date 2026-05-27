'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getTeams, saveTeams, Team } from '@/lib/mockData';
import { Trophy, ChevronLeft, Upload, Users, ShieldAlert, Award, Calendar, CheckCircle } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TeamProfilePage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const [team, setTeam] = useState<Team | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  useEffect(() => {
    const list = getTeams();
    const found = list.find((t) => t.id === id);
    if (found) {
      setTeam(found);
    }
  }, [id]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !team) return;

    // Validate size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setUploadStatus('Erro: arquivo deve ter menos de 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      
      // Update team in list and save to localStorage
      const allTeams = getTeams();
      const updatedTeams = allTeams.map(t => {
        if (t.id === team.id) {
          return { ...t, logo: base64String };
        }
        return t;
      });
      
      saveTeams(updatedTeams);
      setTeam({ ...team, logo: base64String });
      setUploadStatus('Logo atualizado com sucesso!');
      
      // Auto-clear success message after 3 seconds
      setTimeout(() => setUploadStatus(null), 3000);
    };
    reader.readAsDataURL(file);
  };

  if (!team) {
    return (
      <div className="flex flex-col min-h-screen bg-storm-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <p className="text-storm-silver/50 mb-4">Time não encontrado</p>
          <GlowButton variant="secondary" onClick={() => router.push('/teams')}>
            Voltar para Times
          </GlowButton>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link href="/teams" className="inline-flex items-center gap-1 text-xs text-storm-silver/50 hover:text-storm-blue font-bold uppercase tracking-wider font-display mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Voltar para Times
        </Link>

        {/* Team Profile Header */}
        <GlowCard glowColor="blue" className="mb-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Logo Upload Section */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative group overflow-hidden w-32 h-32 md:w-36 md:h-36 rounded-xl border-2 border-white/10 bg-black/40 flex items-center justify-center">
                {team.logo ? (
                  <img
                    src={team.logo}
                    alt={team.name}
                    className="w-full h-full object-cover group-hover:opacity-40 transition-opacity"
                  />
                ) : (
                  <Users className="w-12 h-12 text-storm-silver/30" />
                )}
                
                {/* Upload Hover Overlay */}
                <label className="absolute inset-0 flex flex-col items-center justify-center bg-storm-950/80 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-storm-blue">
                  <Upload className="w-6 h-6 mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Alterar</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {uploadStatus && (
                <span className={`text-[10px] font-mono text-center max-w-[150px] ${uploadStatus.includes('Erro') ? 'text-red-500' : 'text-green-400'}`}>
                  {uploadStatus}
                </span>
              )}
            </div>

            {/* Info details */}
            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="flex flex-col md:flex-row md:items-baseline gap-3">
                <h1 className="font-display text-3xl sm:text-5xl font-black text-white uppercase tracking-wide">
                  {team.name}
                </h1>
                <span className="text-xs font-mono font-bold text-storm-blue uppercase tracking-widest bg-storm-blue/5 border border-storm-blue/20 px-3 py-1 rounded self-center">
                  RANK #{team.rank}
                </span>
              </div>

              <p className="text-storm-silver/70 text-sm font-light leading-relaxed max-w-2xl">
                {team.description}
              </p>

              <div className="flex justify-center md:justify-start gap-6 border-t border-white/5 pt-4 text-xs font-mono text-storm-silver/50">
                <span>VITÓRIAS: <strong className="text-green-500 font-bold">{team.wins}</strong></span>
                <span>DERROTAS: <strong className="text-red-500 font-bold">{team.losses}</strong></span>
                <span>TÍTULOS: <strong className="text-storm-gold font-bold">{team.trophies}</strong></span>
              </div>
            </div>
          </div>
        </GlowCard>

        {/* Team Members & History Roster */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Roster Column */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">
              Elenco Oficial
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {team.members.map((member) => (
                <GlowCard key={member.id} glowColor="default" className="p-4" glowOnHover={true}>
                  <div className="flex items-center gap-4">
                    <img
                      src={member.avatar}
                      alt={member.nickname}
                      className="w-12 h-12 rounded-full border border-white/10 object-cover"
                    />
                    <div>
                      <h4 className="font-display font-bold text-white uppercase tracking-wide">{member.nickname}</h4>
                      <p className="text-[10px] text-storm-blue font-mono uppercase tracking-wider">{member.role}</p>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>

          {/* Matches History Column */}
          <div className="space-y-6">
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">
              Histórico Recente
            </h3>

            <div className="space-y-4">
              {team.history.map((h, i) => (
                <div key={i} className="glass-panel rounded-xl p-4 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-storm-silver/40 font-mono block uppercase">{h.event}</span>
                    <h5 className="font-display font-bold text-white uppercase mt-0.5">vs {h.opponent}</h5>
                    <span className="text-xs font-mono text-storm-silver/60">{h.score}</span>
                  </div>
                  <span className={`px-2 py-1 text-[10px] font-mono font-bold rounded uppercase ${
                    h.result === 'W' ? 'bg-green-950/30 border border-green-500/20 text-green-500' : 'bg-red-950/30 border border-red-500/20 text-red-500'
                  }`}>
                    {h.result === 'W' ? 'Vitória' : 'Derrota'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
