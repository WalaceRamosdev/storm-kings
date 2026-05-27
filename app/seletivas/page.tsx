'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getApplications, saveApplications, TryoutApplication } from '@/lib/mockData';
import { ShieldCheck, MessageSquare, AlertCircle, Users, CheckCircle, Upload } from 'lucide-react';

export default function SeletivasPage() {
  const [teamName, setTeamName] = useState('');
  const [captainName, setCaptainName] = useState('');
  const [discordTag, setDiscordTag] = useState('');
  const [lineup, setLineup] = useState('');
  const [logoBase64, setLogoBase64] = useState<string>('');
  const [logoName, setLogoName] = useState<string>('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg('Erro: A imagem do logo deve ter menos de 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setLogoBase64(reader.result as string);
      setLogoName(file.name);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Validate inputs
    if (!teamName || !captainName || !discordTag || !lineup) {
      setErrorMsg('Todos os campos obrigatórios (*) devem ser preenchidos.');
      return;
    }

    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const newApp: TryoutApplication = {
        id: `app_${Date.now()}`,
        teamName,
        logo: logoBase64 || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&auto=format&fit=crop&q=80',
        captainName,
        discordTag,
        lineup,
        status: 'PENDING',
        createdAt: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };

      const currentList = getApplications();
      saveApplications([newApp, ...currentList]);

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Reset fields
      setTeamName('');
      setCaptainName('');
      setDiscordTag('');
      setLineup('');
      setLogoBase64('');
      setLogoName('');
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Processo de Recrutamento</h2>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-1">
            Seletiva de Guilda
          </h1>
          <p className="text-storm-silver/50 text-sm mt-3 max-w-xl font-light">
            Sua chance de ingressar no ecossistema competitivo oficial da Storm Kings. Preencha os dados da sua lineup e aguarde a revisão da nossa comissão.
          </p>
        </div>

        {submitSuccess ? (
          <GlowCard glowColor="blue" className="text-center py-16 space-y-6">
            <div className="w-16 h-16 rounded-full bg-storm-blue/10 border border-storm-blue/30 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-storm-blue" />
            </div>
            <h2 className="font-display text-2xl font-black text-white uppercase tracking-wider">Inscrição Enviada!</h2>
            <p className="text-storm-silver/70 text-sm max-w-md mx-auto leading-relaxed">
              Os dados do seu time foram registrados com sucesso. Fique atento ao seu Discord, nossa comissão entrará em contato em breve para os próximos passos.
            </p>
            <GlowButton variant="secondary" size="md" onClick={() => setSubmitSuccess(false)} className="mt-4">
              Enviar Outra Inscrição
            </GlowButton>
          </GlowCard>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Info / Rule column */}
            <div className="space-y-6">
              <GlowCard glowColor="default" className="p-6 space-y-4">
                <h3 className="font-display text-base font-bold text-white uppercase tracking-wide flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-storm-blue" /> Requisitos
                </h3>
                <ul className="text-xs text-storm-silver/65 space-y-2 list-disc pl-4 font-light">
                  <li>Lineup completa de 5 jogadores titulares obrigatórios.</li>
                  <li>Capitão ativo no Discord para contato e briefings.</li>
                  <li>Disponibilidade para partidas em finais de semana.</li>
                  <li>Nenhum jogador na lineup com banimento VAC ou em plataformas competitivas parceiras.</li>
                </ul>
              </GlowCard>

              <GlowCard glowColor="default" className="p-6 space-y-4">
                <h3 className="font-display text-base font-bold text-white uppercase tracking-wide flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-storm-blue" /> Como funciona?
                </h3>
                <p className="text-xs text-storm-silver/65 leading-relaxed font-light">
                  Após o envio do formulário, os administradores avaliam a regularidade do time. Lineups aprovadas serão inseridas na chave qualificatória da Seletiva.
                </p>
              </GlowCard>
            </div>

            {/* Form column */}
            <div className="lg:col-span-2">
              <GlowCard glowColor="blue">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errorMsg && (
                    <div className="flex items-center gap-2 bg-red-950/20 border border-red-500/20 text-red-500 rounded p-4 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Team Name */}
                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-storm-silver/50 uppercase">Nome do Time *</label>
                      <input
                        type="text"
                        required
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="Ex: Fallen Guardians"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                      />
                    </div>

                    {/* Team Logo Upload */}
                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-storm-silver/50 uppercase">Logo do Time (Opcional)</label>
                      <label className="flex items-center gap-3 bg-white/5 border border-white/10 hover:border-storm-blue/50 hover:bg-white/10 rounded px-3 py-2 text-sm text-storm-silver/70 cursor-pointer transition-all">
                        <Upload className="w-4 h-4 text-storm-blue" />
                        <span className="font-mono truncate text-xs">
                          {logoName ? logoName : 'Carregar imagem'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Captain Name */}
                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-storm-silver/50 uppercase">Nome do Capitão *</label>
                      <input
                        type="text"
                        required
                        value={captainName}
                        onChange={(e) => setCaptainName(e.target.value)}
                        placeholder="Ex: Arthur Lima"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                      />
                    </div>

                    {/* Discord ID */}
                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-storm-silver/50 uppercase">Discord (Tag / ID) *</label>
                      <input
                        type="text"
                        required
                        value={discordTag}
                        onChange={(e) => setDiscordTag(e.target.value)}
                        placeholder="Ex: guardian#1923 ou guardian_discord"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                      />
                    </div>
                  </div>

                  {/* Lineup Roster */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-storm-silver/50 uppercase">Lineup Integrantes & Funções *</label>
                    <textarea
                      required
                      rows={5}
                      value={lineup}
                      onChange={(e) => setLineup(e.target.value)}
                      placeholder="Descreva a lineup e funções dos 5 jogadores titulares. Ex:
1. Guardian (IGL)
2. SniperBoi (Sniper)
3. FlickLord (Entry Fragger)..."
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-storm-blue transition-colors font-mono resize-none"
                    />
                  </div>

                  <div className="pt-4">
                    <GlowButton
                      type="submit"
                      variant="primary"
                      className="w-full flex justify-center items-center gap-2"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Registrando...' : 'Enviar Inscrição'}
                    </GlowButton>
                  </div>
                </form>
              </GlowCard>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
