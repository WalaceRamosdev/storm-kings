'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import {
  getPlayers, savePlayers, Player,
  getTeams, saveTeams, Team,
  getTournaments, saveTournaments, Tournament, Match,
  getNews, saveNews, News,
  getApplications, saveApplications, TryoutApplication
} from '@/lib/mockData';
import {
  Settings, Users, Trophy, Newspaper, FileText, Check, X,
  Trash2, CheckCircle, Save, AlertCircle
} from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'applications' | 'players' | 'teams' | 'tournaments' | 'matches' | 'news'>('dashboard');
  
  // States to hold localStorage data
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [applications, setApplications] = useState<TryoutApplication[]>([]);

  // Action Success message
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // New Player Form State
  const [newPlayerNickname, setNewPlayerNickname] = useState('');
  const [newPlayerRole, setNewPlayerRole] = useState<'Entry Fragger' | 'Lurker' | 'Support' | 'Sniper' | 'IGL'>('Entry Fragger');
  const [newPlayerKD, setNewPlayerKD] = useState('1.0');
  const [newPlayerWinrate, setNewPlayerWinrate] = useState('50.0');

  // New Team Form State
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamDesc, setNewTeamDesc] = useState('');

  // New Tournament Form State
  const [newTourName, setNewTourName] = useState('');
  const [newTourPrize, setNewTourPrize] = useState('');
  const [newTourBanner, setNewTourBanner] = useState('');
  const [newTourFormat, setNewTourFormat] = useState<'Grupos + Bracket' | 'Eliminação Única'>('Grupos + Bracket');

  // Score editing State
  const [selectedTourId, setSelectedTourId] = useState('');
  const [selectedMatchId, setSelectedMatchId] = useState('');
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  // New News Post State
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostExcerpt, setNewPostExcerpt] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'Anúncios' | 'Resultados' | 'Seletivas' | 'Novidades'>('Novidades');
  const [newPostImg, setNewPostImg] = useState('');

  useEffect(() => {
    // Load data from localStorage
    setPlayers(getPlayers());
    setTeams(getTeams());
    setTournaments(getTournaments());
    setNews(getNews());
    setApplications(getApplications());

    // Set default tournament select for score updates
    const tours = getTournaments();
    if (tours.length > 0) {
      setSelectedTourId(tours[0].id);
    }
  }, []);

  const triggerFeedback = (type: 'success' | 'error', text: string) => {
    setFeedbackMsg({ type, text });
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  // 1. Applications Operations (Approve/Reject)
  const handleApproveApp = (app: TryoutApplication) => {
    // Add to teams list
    const newTeam: Team = {
      id: `t_${Date.now()}`,
      name: app.teamName,
      logo: app.logo,
      description: `Inscrito via seletiva por ${app.captainName}. Lineup: ${app.lineup}`,
      captainId: `p_${Date.now()}`,
      wins: 0,
      losses: 0,
      rank: teams.length + 1,
      trophies: 0,
      members: [
        { id: `p_${Date.now()}`, nickname: app.captainName, role: 'Capitão', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80' }
      ],
      history: []
    };

    const updatedTeams = [...teams, newTeam];
    saveTeams(updatedTeams);
    setTeams(updatedTeams);

    // Update Application Status
    const updatedApps = applications.map(a => {
      if (a.id === app.id) return { ...a, status: 'APPROVED' as const };
      return a;
    });
    saveApplications(updatedApps);
    setApplications(updatedApps);

    triggerFeedback('success', `Time "${app.teamName}" aprovado e adicionado aos times oficiais!`);
  };

  const handleRejectApp = (appId: string) => {
    const updatedApps = applications.map(a => {
      if (a.id === appId) return { ...a, status: 'REJECTED' as const };
      return a;
    });
    saveApplications(updatedApps);
    setApplications(updatedApps);
    triggerFeedback('success', 'Inscrição rejeitada.');
  };

  // 2. Players Operations
  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayerNickname) return;

    const newP: Player = {
      id: `p_${Date.now()}`,
      discordId: `${newPlayerNickname.toLowerCase()}#${Math.floor(1000 + Math.random() * 9000)}`,
      username: `${newPlayerNickname.toLowerCase()}_sk`,
      nickname: newPlayerNickname,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      tag: newPlayerRole === 'IGL' ? 'IGL' : 'Player',
      role: newPlayerRole,
      description: 'Atleta recém-contratado para as divisões da Storm Kings.',
      kdRatio: parseFloat(newPlayerKD) || 1.0,
      winRate: parseFloat(newPlayerWinrate) || 50.0,
      matchesPlayed: 0,
      mvps: 0,
      trophies: 0,
      globalRank: players.length + 1,
      verified: false,
      rankTier: 'BRONZE',
      history: []
    };

    const updated = [...players, newP];
    savePlayers(updated);
    setPlayers(updated);
    
    setNewPlayerNickname('');
    setNewPlayerKD('1.0');
    setNewPlayerWinrate('50.0');
    triggerFeedback('success', `Jogador ${newP.nickname} adicionado com sucesso!`);
  };

  const handleToggleVerifyPlayer = (id: string) => {
    const updated = players.map(p => {
      if (p.id === id) return { ...p, verified: !p.verified };
      return p;
    });
    savePlayers(updated);
    setPlayers(updated);
    triggerFeedback('success', 'Status de verificação do jogador alterado.');
  };

  const handleBanPlayer = (id: string) => {
    const updated = players.filter(p => p.id !== id);
    savePlayers(updated);
    setPlayers(updated);
    triggerFeedback('success', 'Jogador removido/banido do ecossistema.');
  };

  // 3. Teams Operations
  const handleAddTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName) return;

    const newT: Team = {
      id: `t_${Date.now()}`,
      name: newTeamName,
      logo: 'https://images.unsplash.com/photo-1614064642199-35741470f69a?w=150&auto=format&fit=crop&q=80',
      description: newTeamDesc || 'Nova equipe oficial do cenário competitivo.',
      captainId: '',
      wins: 0,
      losses: 0,
      rank: teams.length + 1,
      trophies: 0,
      members: [],
      history: []
    };

    const updated = [...teams, newT];
    saveTeams(updated);
    setTeams(updated);

    setNewTeamName('');
    setNewTeamDesc('');
    triggerFeedback('success', `Equipe ${newT.name} registrada!`);
  };

  // 4. Tournaments Operations
  const handleAddTournament = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTourName) return;

    const newTour: Tournament = {
      id: `tour_${Date.now()}`,
      name: newTourName,
      banner: newTourBanner || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
      status: 'UPCOMING',
      prize: newTourPrize || 'A definir',
      startDate: new Date().toISOString().split('T')[0],
      endDate: "",
      format: newTourFormat,
      teamCount: 4,
      groupCount: newTourFormat === 'Grupos + Bracket' ? 1 : 0,
      groups: newTourFormat === 'Grupos + Bracket' ? [
        {
          id: `g_${Date.now()}`,
          name: 'Grupo A',
          entries: teams.slice(0, 4).map(t => ({
            teamId: t.id,
            teamName: t.name,
            teamLogo: t.logo,
            played: 0, won: 0, lost: 0, points: 0, roundDiff: 0
          }))
        }
      ] : [],
      brackets: {
        semis: [
          {
            id: `m_s1_${Date.now()}`,
            teamAId: teams[0]?.id || 't1', teamAName: teams[0]?.name || 'Storm Kings Alpha', teamALogo: teams[0]?.logo || '',
            teamBId: teams[1]?.id || 't2', teamBName: teams[1]?.name || 'Storm Kings Academy', teamBLogo: teams[1]?.logo || '',
            scoreA: 0, scoreB: 0, status: 'PENDING', round: 'Semifinal', startTime: '2026-06-01 19:00'
          },
          {
            id: `m_s2_${Date.now()}`,
            teamAId: teams[2]?.id || 't3', teamAName: teams[2]?.name || 'Apex Predators', teamALogo: teams[2]?.logo || '',
            teamBId: teams[3]?.id || 't4', teamBName: teams[3]?.name || 'Nexus Esports', teamBLogo: teams[3]?.logo || '',
            scoreA: 0, scoreB: 0, status: 'PENDING', round: 'Semifinal', startTime: '2026-06-01 21:00'
          }
        ],
        final: [
          {
            id: `m_f1_${Date.now()}`,
            teamAId: 't_pending_3', teamAName: 'A Definir', teamBId: 't_pending_4', teamBName: 'A Definir', teamALogo: '', teamBLogo: '',
            scoreA: 0, scoreB: 0, status: 'PENDING', round: 'Final', startTime: '2026-06-03 20:00'
          }
        ]
      }
    };

    const updated = [...tournaments, newTour];
    saveTournaments(updated);
    setTournaments(updated);

    setNewTourName('');
    setNewTourPrize('');
    setNewTourBanner('');
    triggerFeedback('success', `Campeonato ${newTour.name} criado com sucesso!`);
  };

  // 5. Match Scores Update (Updates groups standings and brackets automatically!)
  const handleUpdateMatchScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTourId || !selectedMatchId) return;

    const updatedTours = tournaments.map(tour => {
      if (tour.id !== selectedTourId) return tour;

      // Find match and update score
      let foundMatch: Match | undefined;
      const findAndUpdateInBracket = (matchesList?: Match[]) => {
        if (!matchesList) return;
        matchesList.forEach(m => {
          if (m.id === selectedMatchId) {
            m.scoreA = scoreA;
            m.scoreB = scoreB;
            m.status = 'COMPLETED';
            m.winnerId = scoreA > scoreB ? m.teamAId : m.teamBId;
            foundMatch = m;
          }
        });
      };

      findAndUpdateInBracket(tour.brackets.oitavas);
      findAndUpdateInBracket(tour.brackets.quartas);
      findAndUpdateInBracket(tour.brackets.semis);
      findAndUpdateInBracket(tour.brackets.final);

      // If a match was found and completed, we check if it is part of groups and update group standings too!
      // (For this mock dashboard, we simulate group updates by incrementing points in the group entries)
      if (foundMatch) {
        const winnerId = foundMatch.winnerId;
        const loserId = winnerId === foundMatch.teamAId ? foundMatch.teamBId : foundMatch.teamAId;
        const roundsWinner = Math.max(scoreA, scoreB);
        const roundsLoser = Math.min(scoreA, scoreB);
        const roundDifference = roundsWinner - roundsLoser;

        tour.groups.forEach(g => {
          g.entries.forEach(entry => {
            if (entry.teamId === winnerId) {
              entry.played += 1;
              entry.won += 1;
              entry.points += 3;
              entry.roundDiff += roundDifference;
            } else if (entry.teamId === loserId) {
              entry.played += 1;
              entry.lost += 1;
              entry.roundDiff -= roundDifference;
            }
          });
        });

        // Bracket advancement logic simulation
        // If semis are completed, fill the final!
        if (foundMatch.round === 'Semifinal') {
          const semis = tour.brackets.semis || [];
          const finalMatch = tour.brackets.final?.[0];
          
          if (finalMatch && semis.every(s => s.status === 'COMPLETED')) {
            finalMatch.teamAId = semis[0].winnerId || '';
            finalMatch.teamAName = semis[0].winnerId === semis[0].teamAId ? semis[0].teamAName : semis[0].teamBName;
            finalMatch.teamALogo = semis[0].winnerId === semis[0].teamAId ? semis[0].teamALogo : semis[0].teamBLogo;

            finalMatch.teamBId = semis[1].winnerId || '';
            finalMatch.teamBName = semis[1].winnerId === semis[1].teamAId ? semis[1].teamAName : semis[1].teamBName;
            finalMatch.teamBLogo = semis[1].winnerId === semis[1].teamAId ? semis[1].teamALogo : semis[1].teamBLogo;
          }
        }
      }

      return tour;
    });

    saveTournaments(updatedTours);
    setTournaments(updatedTours);
    setSelectedMatchId('');
    setScoreA(0);
    setScoreB(0);
    triggerFeedback('success', 'Resultado da partida atualizado em tempo real!');
  };

  // 6. News Operations
  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle || !newPostContent) return;

    const newN: News = {
      id: `news_${Date.now()}`,
      title: newPostTitle,
      excerpt: newPostExcerpt || newPostContent.substring(0, 120) + '...',
      content: newPostContent,
      imageUrl: newPostImg || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
      published: true,
      author: 'Admin Storm Kings',
      createdAt: new Date().toISOString().split('T')[0],
      category: newPostCategory
    };

    const updated = [...news, newN];
    saveNews(updated);
    setNews(updated);

    setNewPostTitle('');
    setNewPostExcerpt('');
    setNewPostContent('');
    setNewPostImg('');
    triggerFeedback('success', 'Nova notícia publicada com sucesso!');
  };


  // Get active matches in selected tournament
  const getSelectedTourMatches = (): Match[] => {
    const tour = tournaments.find(t => t.id === selectedTourId);
    if (!tour) return [];
    
    const list: Match[] = [];
    const collectPending = (arr?: Match[]) => {
      if (arr) list.push(...arr.filter(m => m.status !== 'COMPLETED' && m.teamAName !== 'A Definir' && m.teamBName !== 'A Definir'));
    };
    
    collectPending(tour.brackets.quartas);
    collectPending(tour.brackets.semis);
    collectPending(tour.brackets.final);
    return list;
  };

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Painel Staff</h2>
            <h1 className="font-display text-4xl font-black text-white uppercase tracking-tight mt-1">
              Controle Geral
            </h1>
          </div>

          {/* Feedback Display */}
          {feedbackMsg && (
            <div className={`flex items-center gap-2 border rounded px-4 py-2 text-xs font-mono animate-bounce ${
              feedbackMsg.type === 'success' ? 'bg-green-950/20 border-green-500/20 text-green-400' : 'bg-red-950/20 border-red-500/20 text-red-500'
            }`}>
              {feedbackMsg.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{feedbackMsg.text}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Admin Sidebar Navigation */}
          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-display uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'dashboard'
                  ? 'bg-storm-blue text-storm-950 border-storm-blue font-black shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 border-white/5 text-storm-silver/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" /> Dashboard
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded text-sm font-display uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'applications'
                  ? 'bg-storm-blue text-storm-950 border-storm-blue font-black shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 border-white/5 text-storm-silver/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3"><FileText className="w-4 h-4" /> Inscrições</span>
              {applications.filter(a => a.status === 'PENDING').length > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold ${activeTab === 'applications' ? 'bg-storm-950 text-storm-blue' : 'bg-storm-blue text-storm-950'}`}>
                  {applications.filter(a => a.status === 'PENDING').length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('players')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-display uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'players'
                  ? 'bg-storm-blue text-storm-950 border-storm-blue font-black shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 border-white/5 text-storm-silver/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" /> Jogadores
            </button>
            <button
              onClick={() => setActiveTab('teams')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-display uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'teams'
                  ? 'bg-storm-blue text-storm-950 border-storm-blue font-black shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 border-white/5 text-storm-silver/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" /> Times
            </button>
            <button
              onClick={() => setActiveTab('tournaments')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-display uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'tournaments'
                  ? 'bg-storm-blue text-storm-950 border-storm-blue font-black shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 border-white/5 text-storm-silver/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" /> Campeonatos
            </button>
            <button
              onClick={() => setActiveTab('matches')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-display uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'matches'
                  ? 'bg-storm-blue text-storm-950 border-storm-blue font-black shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 border-white/5 text-storm-silver/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" /> Grupos & Placares
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-display uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'news'
                  ? 'bg-storm-blue text-storm-950 border-storm-blue font-black shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 border-white/5 text-storm-silver/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Newspaper className="w-4 h-4" /> Notícias
            </button>
          </div>

          {/* Admin Body Content */}
          <div className="lg:col-span-3">
            
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <GlowCard className="text-center p-6" glowOnHover={false}>
                    <Users className="w-6 h-6 text-storm-blue mx-auto mb-2" />
                    <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Jogadores Ativos</span>
                    <span className="text-3xl font-black text-white font-display mt-1">{players.length}</span>
                  </GlowCard>
                  <GlowCard className="text-center p-6" glowOnHover={false}>
                    <Trophy className="w-6 h-6 text-storm-blue mx-auto mb-2" />
                    <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Competições</span>
                    <span className="text-3xl font-black text-white font-display mt-1">{tournaments.length}</span>
                  </GlowCard>
                  <GlowCard className="text-center p-6" glowOnHover={false}>
                    <FileText className="w-6 h-6 text-storm-blue mx-auto mb-2" />
                    <span className="block text-[10px] text-storm-silver/40 uppercase font-mono">Solicitações Pendentes</span>
                    <span className="text-3xl font-black text-white font-display mt-1">{applications.filter(a => a.status === 'PENDING').length}</span>
                  </GlowCard>
                </div>

                <GlowCard glowColor="default">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-4">Informação de Deploy</h3>
                  <p className="text-xs text-storm-silver/65 leading-relaxed font-light">
                    Esta plataforma está configurada para salvar dados persistentes no cliente através de <code>localStorage</code>. No ambiente de produção, este painel administrativo conecta-se ao servidor <strong>NestJS</strong> e banco <strong>PostgreSQL</strong> via API. A estrutura de schema Prisma já foi gerada e está pronta no diretório root.
                  </p>
                </GlowCard>
              </div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <div className="space-y-6">
                <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide">Solicitações de Seletiva</h3>
                
                <div className="space-y-4">
                  {applications.map((app) => (
                    <GlowCard key={app.id} glowColor="default" className="p-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                        <div className="flex items-start gap-4">
                          <img src={app.logo} alt="" className="w-12 h-12 rounded border border-white/10 object-cover" />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-display text-lg font-bold text-white uppercase tracking-wide">{app.teamName}</h4>
                              <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                                app.status === 'PENDING' ? 'bg-yellow-600/20 text-yellow-500' :
                                app.status === 'APPROVED' ? 'bg-green-600/20 text-green-500' : 'bg-red-600/20 text-red-500'
                              }`}>
                                {app.status}
                              </span>
                            </div>
                            <p className="text-xs text-storm-silver/50 font-mono mt-1">Capitão: {app.captainName} • Discord: {app.discordTag}</p>
                            <p className="text-xs text-storm-silver/70 font-mono mt-3 leading-relaxed bg-white/5 p-3 rounded border border-white/5">
                              {app.lineup}
                            </p>
                          </div>
                        </div>

                        {app.status === 'PENDING' && (
                          <div className="flex gap-2 w-full sm:w-auto">
                            <button
                              onClick={() => handleApproveApp(app)}
                              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 bg-green-600 hover:bg-green-500 text-white font-mono font-bold text-xs rounded uppercase transition-colors"
                            >
                              <Check className="w-4 h-4" /> Aprovar
                            </button>
                            <button
                              onClick={() => handleRejectApp(app.id)}
                              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs rounded uppercase transition-colors"
                            >
                              <X className="w-4 h-4" /> Rejeitar
                            </button>
                          </div>
                        )}
                      </div>
                    </GlowCard>
                  ))}

                  {applications.length === 0 && (
                    <p className="text-center text-xs text-storm-silver/35 font-mono py-12">Nenhuma inscrição pendente.</p>
                  )}
                </div>
              </div>
            )}

            {/* Players Tab */}
            {activeTab === 'players' && (
              <div className="space-y-8">
                {/* Form to Add Player */}
                <GlowCard glowColor="default">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-4">Adicionar Jogador</h3>
                  <form onSubmit={handleAddPlayer} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">NICKNAME *</label>
                      <input
                        type="text"
                        required
                        value={newPlayerNickname}
                        onChange={(e) => setNewPlayerNickname(e.target.value)}
                        placeholder="Ex: Ghost"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">FUNÇÃO *</label>
                      <select
                        value={newPlayerRole}
                        onChange={(e: any) => setNewPlayerRole(e.target.value)}
                        className="w-full bg-storm-950 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                      >
                        <option value="Entry Fragger">Entry Fragger</option>
                        <option value="Lurker">Lurker</option>
                        <option value="Support">Support</option>
                        <option value="Sniper">Sniper</option>
                        <option value="IGL">IGL</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">K/D RATIO</label>
                      <input
                        type="number"
                        step="0.01"
                        value={newPlayerKD}
                        onChange={(e) => setNewPlayerKD(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                      />
                    </div>

                    <GlowButton type="submit" variant="primary" className="py-2.5 text-xs w-full">
                      Salvar Jogador
                    </GlowButton>
                  </form>
                </GlowCard>

                {/* Players List with verification/banning actions */}
                <div className="glass-panel rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="text-storm-silver/50 border-b border-white/5 font-display uppercase">
                        <th className="px-6 py-4">Jogador</th>
                        <th className="px-6 py-4">Função</th>
                        <th className="px-6 py-4 text-center">Verificado</th>
                        <th className="px-6 py-4 text-center">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {players.map(p => (
                        <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 flex items-center gap-3">
                            <img src={p.avatar} className="w-8 h-8 rounded-full object-cover border border-white/5" />
                            <div>
                              <strong className="text-white font-bold block">{p.nickname}</strong>
                              <span className="text-[10px] text-storm-silver/40">{p.discordId}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-storm-silver">{p.role}</td>
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => handleToggleVerifyPlayer(p.id)}
                              className={`p-1.5 rounded-full border ${p.verified ? 'border-storm-blue/30 bg-storm-blue/10 text-storm-blue' : 'border-white/10 text-storm-silver/30'}`}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => handleBanPlayer(p.id)}
                              className="p-1.5 border border-red-500/20 text-red-500 bg-red-950/10 hover:bg-red-500 hover:text-white rounded transition-colors"
                              title="Banir Jogador"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Teams Tab */}
            {activeTab === 'teams' && (
              <div className="space-y-8">
                {/* Form to Add Team */}
                <GlowCard glowColor="default">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-4">Registrar Nova Equipe</h3>
                  <form onSubmit={handleAddTeam} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Nome da Equipe *</label>
                        <input
                          type="text"
                          required
                          value={newTeamName}
                          onChange={(e) => setNewTeamName(e.target.value)}
                          placeholder="Ex: Storm Kings Beta"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Descrição</label>
                        <input
                          type="text"
                          value={newTeamDesc}
                          onChange={(e) => setNewTeamDesc(e.target.value)}
                          placeholder="Ex: Lineup secundária de desenvolvimento..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>
                    </div>
                    <GlowButton type="submit" variant="primary" className="py-2.5 text-xs w-full sm:w-auto">
                      Registrar Equipe
                    </GlowButton>
                  </form>
                </GlowCard>

                {/* Teams List */}
                <div className="glass-panel rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="text-storm-silver/50 border-b border-white/5 font-display uppercase">
                        <th className="px-6 py-4">Logo & Nome</th>
                        <th className="px-6 py-4">Vitórias</th>
                        <th className="px-6 py-4">Derrotas</th>
                        <th className="px-6 py-4 text-center">Títulos</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teams.map(t => (
                        <tr key={t.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 flex items-center gap-3">
                            <img src={t.logo} className="w-8 h-8 rounded border border-white/5 object-cover" />
                            <strong className="text-white font-bold">{t.name}</strong>
                          </td>
                          <td className="px-6 py-4 text-green-500 font-bold">{t.wins}</td>
                          <td className="px-6 py-4 text-red-500 font-bold">{t.losses}</td>
                          <td className="px-6 py-4 text-center font-bold text-storm-gold flex items-center justify-center gap-1">
                            <Trophy className="w-3.5 h-3.5" /> {t.trophies}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tournaments Tab */}
            {activeTab === 'tournaments' && (
              <div className="space-y-8">
                {/* Form to Add Tournament */}
                <GlowCard glowColor="default">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-4">Adicionar Campeonato</h3>
                  <form onSubmit={handleAddTournament} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Nome do Torneio *</label>
                        <input
                          type="text"
                          required
                          value={newTourName}
                          onChange={(e) => setNewTourName(e.target.value)}
                          placeholder="Ex: Copa Storm de Inverno"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Premiação *</label>
                        <input
                          type="text"
                          required
                          value={newTourPrize}
                          onChange={(e) => setNewTourPrize(e.target.value)}
                          placeholder="Ex: R$ 25.000,00"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Banner URL (Imagem)</label>
                        <input
                          type="text"
                          value={newTourBanner}
                          onChange={(e) => setNewTourBanner(e.target.value)}
                          placeholder="Ex: https://images.unsplash.com/..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Formato *</label>
                        <select
                          value={newTourFormat}
                          onChange={(e: any) => setNewTourFormat(e.target.value)}
                          className="w-full bg-storm-950 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        >
                          <option value="Grupos + Bracket">Grupos + Bracket ( Champions League Style )</option>
                          <option value="Eliminação Única">Mata-mata Direto</option>
                        </select>
                      </div>
                    </div>

                    <GlowButton type="submit" variant="primary" className="py-2.5 text-xs w-full sm:w-auto">
                      Criar Torneio
                    </GlowButton>
                  </form>
                </GlowCard>

                {/* Tournaments List */}
                <div className="glass-panel rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="text-storm-silver/50 border-b border-white/5 font-display uppercase">
                        <th className="px-6 py-4">Torneio</th>
                        <th className="px-6 py-4">Formato</th>
                        <th className="px-6 py-4">Premiação</th>
                        <th className="px-6 py-4 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tournaments.map(tour => (
                        <tr key={tour.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 font-bold text-white">{tour.name}</td>
                          <td className="px-6 py-4 text-storm-silver">{tour.format}</td>
                          <td className="px-6 py-4 text-storm-gold font-bold">{tour.prize}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              tour.status === 'LIVE' ? 'bg-red-600/20 text-red-500' :
                              tour.status === 'UPCOMING' ? 'bg-storm-blue/20 text-storm-blue' : 'bg-zinc-700/20 text-zinc-400'
                            }`}>
                              {tour.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Matches & Group Stage Placards Tab */}
            {activeTab === 'matches' && (
              <div className="space-y-8">
                <GlowCard glowColor="default">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-4">Atualizar Resultados</h3>
                  <form onSubmit={handleUpdateMatchScore} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Tournament select */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Campeonato</label>
                        <select
                          value={selectedTourId}
                          onChange={(e) => {
                            setSelectedTourId(e.target.value);
                            setSelectedMatchId('');
                          }}
                          className="w-full bg-storm-950 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        >
                          {tournaments.map(t => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* Match select */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Partida Pendente</label>
                        <select
                          required
                          value={selectedMatchId}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSelectedMatchId(val);
                            const activeMatches = getSelectedTourMatches();
                            const m = activeMatches.find(x => x.id === val);
                            if (m) {
                              setScoreA(m.scoreA);
                              setScoreB(m.scoreB);
                            }
                          }}
                          className="w-full bg-storm-950 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        >
                          <option value="">Selecione uma partida...</option>
                          {getSelectedTourMatches().map(m => (
                            <option key={m.id} value={m.id}>{m.round}: {m.teamAName} vs {m.teamBName}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {selectedMatchId && (
                      <div className="bg-white/5 rounded-lg border border-white/5 p-6 space-y-4">
                        <h4 className="font-display font-bold text-center text-white uppercase tracking-wider text-xs">
                          Editar Placar do Jogo
                        </h4>

                        <div className="flex justify-center items-center gap-6">
                          <div className="text-center space-y-2">
                            <span className="block font-display font-bold uppercase text-xs text-storm-silver/70 max-w-[120px] truncate">
                              {getSelectedTourMatches().find(m => m.id === selectedMatchId)?.teamAName}
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={scoreA}
                              onChange={(e) => setScoreA(parseInt(e.target.value) || 0)}
                              className="w-20 text-center text-xl font-bold bg-storm-950 border border-white/10 rounded px-3 py-2 text-white"
                            />
                          </div>

                          <span className="text-xl font-black text-storm-silver/30 font-display">VS</span>

                          <div className="text-center space-y-2">
                            <span className="block font-display font-bold uppercase text-xs text-storm-silver/70 max-w-[120px] truncate">
                              {getSelectedTourMatches().find(m => m.id === selectedMatchId)?.teamBName}
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={scoreB}
                              onChange={(e) => setScoreB(parseInt(e.target.value) || 0)}
                              className="w-20 text-center text-xl font-bold bg-storm-950 border border-white/10 rounded px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                          <GlowButton type="submit" variant="primary" className="flex items-center gap-2">
                            <Save className="w-4 h-4" /> Registrar Placar
                          </GlowButton>
                        </div>
                      </div>
                    )}
                  </form>
                </GlowCard>
              </div>
            )}

            {/* News Tab */}
            {activeTab === 'news' && (
              <div className="space-y-8">
                {/* Form to publish news */}
                <GlowCard glowColor="default">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-4">Escrever Notícia</h3>
                  <form onSubmit={handleAddNews} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Título *</label>
                        <input
                          type="text"
                          required
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          placeholder="Ex: Storm Kings anunciam nova contratação de Sniper"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Categoria *</label>
                        <select
                          value={newPostCategory}
                          onChange={(e: any) => setNewPostCategory(e.target.value)}
                          className="w-full bg-storm-950 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        >
                          <option value="Novidades">Novidades</option>
                          <option value="Anúncios">Anúncios</option>
                          <option value="Resultados">Resultados</option>
                          <option value="Seletivas">Seletivas</option>
                        </select>
                      </div>

                      <div className="sm:col-span-3 space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Resumo (Excerpt)</label>
                        <input
                          type="text"
                          value={newPostExcerpt}
                          onChange={(e) => setNewPostExcerpt(e.target.value)}
                          placeholder="Resumo breve do artigo..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>

                      <div className="sm:col-span-3 space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Imagem URL (Foto de Capa)</label>
                        <input
                          type="text"
                          value={newPostImg}
                          onChange={(e) => setNewPostImg(e.target.value)}
                          placeholder="Ex: https://images.unsplash.com/..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono"
                        />
                      </div>

                      <div className="sm:col-span-3 space-y-1.5">
                        <label className="block text-[10px] font-mono text-storm-silver/50 uppercase">Conteúdo do Artigo (Suporta Negrito com ** e Listas com *)*</label>
                        <textarea
                          required
                          rows={6}
                          value={newPostContent}
                          onChange={(e) => setNewPostContent(e.target.value)}
                          placeholder="Escreva o texto completo do blog..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-storm-blue transition-colors font-mono resize-none"
                        />
                      </div>
                    </div>

                    <GlowButton type="submit" variant="primary" className="py-2.5 text-xs w-full sm:w-auto">
                      Publicar Comunicado
                    </GlowButton>
                  </form>
                </GlowCard>
              </div>
            )}

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
