export interface Player {
  id: string;
  discordId: string;
  username: string;
  nickname: string;
  avatar: string;
  tag: string;
  role: 'Capitão' | 'Entry Fragger' | 'Lurker' | 'Support' | 'Sniper' | 'IGL';
  description: string;
  kdRatio: number;
  winRate: number;
  matchesPlayed: number;
  mvps: number;
  trophies: number;
  globalRank: number;
  verified: boolean;
  rankTier: 'BRONZE' | 'SILVER' | 'GOLD' | 'ELITE' | 'STORM_ELITE' | 'KINGS_DIVISION';
  history: {
    event: string;
    result: string;
    date: string;
  }[];
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  description: string;
  captainId: string;
  wins: number;
  losses: number;
  rank: number;
  trophies: number;
  members: {
    id: string;
    nickname: string;
    role: string;
    avatar: string;
  }[];
  history: {
    opponent: string;
    result: 'W' | 'L';
    score: string;
    event: string;
  }[];
}

export interface GroupEntry {
  teamId: string;
  teamName: string;
  teamLogo: string;
  played: number;
  won: number;
  lost: number;
  points: number;
  roundDiff: number; // Saldo de rounds
}

export interface TournamentGroup {
  id: string;
  name: string; // Ex: "Grupo A"
  entries: GroupEntry[];
}

export interface Match {
  id: string;
  teamAId: string;
  teamAName: string;
  teamALogo: string;
  teamBId: string;
  teamBName: string;
  teamBLogo: string;
  scoreA: number;
  scoreB: number;
  status: 'PENDING' | 'LIVE' | 'COMPLETED';
  round: string; // Ex: "Quartas", "Semifinal", "Final", "Grupo A"
  winnerId?: string;
  startTime: string;
}

export interface Tournament {
  id: string;
  name: string;
  banner: string;
  status: 'UPCOMING' | 'LIVE' | 'COMPLETED';
  prize: string;
  startDate: string;
  endDate: string;
  format: 'Grupos + Bracket' | 'Eliminação Única' | 'Pontos Corridos';
  teamCount: number;
  groupCount: number;
  groups: TournamentGroup[];
  brackets: {
    oitavas?: Match[];
    quartas?: Match[];
    semis?: Match[];
    final?: Match[];
  };
}

export interface News {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  published: boolean;
  author: string;
  createdAt: string;
  category: 'Anúncios' | 'Resultados' | 'Seletivas' | 'Novidades';
}

export interface TryoutApplication {
  id: string;
  teamName: string;
  logo: string;
  captainName: string;
  discordTag: string;
  lineup: string; // Descrição dos jogadores
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

// Initial Mock Data
export const INITIAL_PLAYERS: Player[] = [
  {
    id: 'p1',
    discordId: 'ghost#0001',
    username: 'ghost_sk',
    nickname: 'Ghost',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    tag: 'IGL',
    role: 'IGL',
    description: 'Líder estratégico da lineup principal da Storm Kings. Conhecido por calls cirúrgicas e mira consistente sob pressão.',
    kdRatio: 1.28,
    winRate: 68.5,
    matchesPlayed: 342,
    mvps: 48,
    trophies: 6,
    globalRank: 3,
    verified: true,
    rankTier: 'KINGS_DIVISION',
    history: [
      { event: 'Storm Invitational 2026', result: '1º Lugar (Campeão)', date: 'Mar 2026' },
      { event: 'Kings Masters Stage 1', result: '2º Lugar', date: 'Jan 2026' },
      { event: 'Copa Elite FPS', result: '1º Lugar (MVP)', date: 'Dez 2025' }
    ]
  },
  {
    id: 'p2',
    discordId: 'kaiser#0002',
    username: 'kaiser_fps',
    nickname: 'Kaiser',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
    tag: 'Sniper',
    role: 'Sniper',
    description: 'A mira de precisão dos Kings. Mestre com rifles de ferrolho e capaz de segurar bombs inteiros sozinho.',
    kdRatio: 1.35,
    winRate: 64.2,
    matchesPlayed: 289,
    mvps: 52,
    trophies: 4,
    globalRank: 7,
    verified: true,
    rankTier: 'STORM_ELITE',
    history: [
      { event: 'Storm Invitational 2026', result: '1º Lugar (Campeão)', date: 'Mar 2026' },
      { event: 'Kings Masters Stage 1', result: '2º Lugar', date: 'Jan 2026' }
    ]
  },
  {
    id: 'p3',
    discordId: 'vixen#0003',
    username: 'vixen_val',
    nickname: 'Vixen',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    tag: 'Entry Fragger',
    role: 'Entry Fragger',
    description: 'Agressividade pura. Cria espaço para o time com entradas velozes e flicks impressionantes de rifle.',
    kdRatio: 1.21,
    winRate: 62.8,
    matchesPlayed: 310,
    mvps: 35,
    trophies: 5,
    globalRank: 12,
    verified: true,
    rankTier: 'STORM_ELITE',
    history: [
      { event: 'Storm Invitational 2026', result: '1º Lugar (Campeão)', date: 'Mar 2026' },
      { event: 'Challenger Pro League', result: '1º Lugar', date: 'Nov 2025' }
    ]
  },
  {
    id: 'p4',
    discordId: 'apex#0004',
    username: 'apex_cs',
    nickname: 'Apex',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    tag: 'Lurker',
    role: 'Lurker',
    description: 'Especialista em flancos e leitura de jogo. Sempre posicionado nos momentos cruciais para decidir rounds.',
    kdRatio: 1.15,
    winRate: 60.1,
    matchesPlayed: 420,
    mvps: 29,
    trophies: 3,
    globalRank: 24,
    verified: false,
    rankTier: 'ELITE',
    history: [
      { event: 'Storm Invitational 2026', result: '1º Lugar (Campeão)', date: 'Mar 2026' }
    ]
  },
  {
    id: 'p5',
    discordId: 'bolt#0005',
    username: 'bolt_support',
    nickname: 'Bolt',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    tag: 'Support',
    role: 'Support',
    description: 'O motor utilitário da lineup. Domina pixels de fumaça, flashes e granadas táticas perfeitas.',
    kdRatio: 1.09,
    winRate: 66.3,
    matchesPlayed: 350,
    mvps: 18,
    trophies: 4,
    globalRank: 18,
    verified: true,
    rankTier: 'STORM_ELITE',
    history: [
      { event: 'Storm Invitational 2026', result: '1º Lugar (Campeão)', date: 'Mar 2026' }
    ]
  }
];

export const INITIAL_TEAMS: Team[] = [
  {
    id: 't1',
    name: 'Storm Kings Alpha',
    logo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80',
    description: 'Lineup principal da organização, focada nos grandes torneios de FPS nacionais e internacionais.',
    captainId: 'p1',
    wins: 145,
    losses: 42,
    rank: 1,
    trophies: 8,
    members: [
      { id: 'p1', nickname: 'Ghost', role: 'IGL / Capitão', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80' },
      { id: 'p2', nickname: 'Kaiser', role: 'Sniper', avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80' },
      { id: 'p3', nickname: 'Vixen', role: 'Entry Fragger', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' },
      { id: 'p4', nickname: 'Apex', role: 'Lurker', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { id: 'p5', nickname: 'Bolt', role: 'Support', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80' }
    ],
    history: [
      { opponent: 'Sentinelas do Vento', result: 'W', score: '13 - 8', event: 'Storm Invitational 2026' },
      { opponent: 'Nexus Esports', result: 'W', score: '2 - 1', event: 'Kings Masters Stage 1' },
      { opponent: 'Blackout Esports', result: 'L', score: '10 - 13', event: 'Kings Masters Stage 1' }
    ]
  },
  {
    id: 't2',
    name: 'Storm Kings Academy',
    logo: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=150&auto=format&fit=crop&q=80',
    description: 'Equipe de desenvolvimento e base, revelando os próximos grandes talentos do cenário.',
    captainId: 'p6',
    wins: 89,
    losses: 56,
    rank: 12,
    trophies: 2,
    members: [
      { id: 'p6', nickname: 'Shadow', role: 'IGL / Capitão', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80' },
      { id: 'p7', nickname: 'Neon', role: 'Entry', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { id: 'p8', nickname: 'Frost', role: 'Sniper', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' }
    ],
    history: [
      { opponent: 'Valkyries', result: 'W', score: '13 - 11', event: 'Challenger Pro League' },
      { opponent: 'Genesis Esports', result: 'L', score: '9 - 13', event: 'Challenger Pro League' }
    ]
  },
  {
    id: 't3',
    name: 'Apex Predators',
    logo: 'https://images.unsplash.com/photo-1614064642199-35741470f69a?w=150&auto=format&fit=crop&q=80',
    description: 'Organização rival de alto nível de FPS competitivo, sempre brigando no topo da tabela.',
    captainId: 'capt3',
    wins: 120,
    losses: 65,
    rank: 3,
    trophies: 5,
    members: [
      { id: 'capt3', nickname: 'Predator', role: 'IGL', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' }
    ],
    history: [
      { opponent: 'Storm Kings Alpha', result: 'L', score: '8 - 13', event: 'Storm Invitational 2026' }
    ]
  },
  {
    id: 't4',
    name: 'Nexus Esports',
    logo: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=150&auto=format&fit=crop&q=80',
    description: 'Equipe tática e com forte trabalho de equipe, conhecida por surpreender gigantes.',
    captainId: 'capt4',
    wins: 102,
    losses: 74,
    rank: 6,
    trophies: 3,
    members: [
      { id: 'capt4', nickname: 'Oracle', role: 'Support', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80' }
    ],
    history: [
      { opponent: 'Storm Kings Alpha', result: 'L', score: '1 - 2', event: 'Kings Masters Stage 1' }
    ]
  }
];

export const INITIAL_TOURNAMENTS: Tournament[] = [
  {
    id: 'tour1',
    name: 'Storm Invitational 2026',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
    status: 'COMPLETED',
    prize: 'R$ 50.000,00',
    startDate: '2026-03-01',
    endDate: '2026-03-15',
    format: 'Grupos + Bracket',
    teamCount: 8,
    groupCount: 2,
    groups: [
      {
        id: 'g1',
        name: 'Grupo A',
        entries: [
          { teamId: 't1', teamName: 'Storm Kings Alpha', teamLogo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80', played: 3, won: 3, lost: 0, points: 9, roundDiff: 24 },
          { teamId: 't4', teamName: 'Nexus Esports', teamLogo: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=150&auto=format&fit=crop&q=80', played: 3, won: 2, lost: 1, points: 6, roundDiff: 8 },
          { teamId: 't2', teamName: 'Storm Kings Academy', teamLogo: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=150&auto=format&fit=crop&q=80', played: 3, won: 1, lost: 2, points: 3, roundDiff: -12 },
          { teamId: 't_wild', teamName: 'Wildcats Esports', teamLogo: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=150&auto=format&fit=crop&q=80', played: 3, won: 0, lost: 3, points: 0, roundDiff: -20 }
        ]
      },
      {
        id: 'g2',
        name: 'Grupo B',
        entries: [
          { teamId: 't3', teamName: 'Apex Predators', teamLogo: 'https://images.unsplash.com/photo-1614064642199-35741470f69a?w=150&auto=format&fit=crop&q=80', played: 3, won: 3, lost: 0, points: 9, roundDiff: 18 },
          { teamId: 't_alpha', teamName: 'Alpha Prime', teamLogo: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=150&auto=format&fit=crop&q=80', played: 3, won: 2, lost: 1, points: 6, roundDiff: 4 },
          { teamId: 't_ghost', teamName: 'Ghost Fleet', teamLogo: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&auto=format&fit=crop&q=80', played: 3, won: 1, lost: 2, points: 3, roundDiff: -6 },
          { teamId: 't_shadow', teamName: 'Shadow Clan', teamLogo: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=150&auto=format&fit=crop&q=80', played: 3, won: 0, lost: 3, points: 0, roundDiff: -16 }
        ]
      }
    ],
    brackets: {
      semis: [
        {
          id: 'm1',
          teamAId: 't1', teamAName: 'Storm Kings Alpha', teamALogo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80',
          teamBId: 't_alpha', teamBName: 'Alpha Prime', teamBLogo: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=150&auto=format&fit=crop&q=80',
          scoreA: 2, scoreB: 0, status: 'COMPLETED', round: 'Semifinal', winnerId: 't1', startTime: '2026-03-12 18:00'
        },
        {
          id: 'm2',
          teamAId: 't3', teamAName: 'Apex Predators', teamALogo: 'https://images.unsplash.com/photo-1614064642199-35741470f69a?w=150&auto=format&fit=crop&q=80',
          teamBId: 't4', teamBName: 'Nexus Esports', teamBLogo: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=150&auto=format&fit=crop&q=80',
          scoreA: 2, scoreB: 1, status: 'COMPLETED', round: 'Semifinal', winnerId: 't3', startTime: '2026-03-12 21:00'
        }
      ],
      final: [
        {
          id: 'm3',
          teamAId: 't1', teamAName: 'Storm Kings Alpha', teamALogo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80',
          teamBId: 't3', teamBName: 'Apex Predators', teamBLogo: 'https://images.unsplash.com/photo-1614064642199-35741470f69a?w=150&auto=format&fit=crop&q=80',
          scoreA: 3, scoreB: 1, status: 'COMPLETED', round: 'Final', winnerId: 't1', startTime: '2026-03-15 19:00'
        }
      ]
    }
  },
  {
    id: 'tour2',
    name: 'Kings Masters Stage 2',
    banner: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&auto=format&fit=crop&q=80',
    status: 'LIVE',
    prize: 'R$ 100.000,00',
    startDate: '2026-05-20',
    endDate: '2026-06-05',
    format: 'Grupos + Bracket',
    teamCount: 8,
    groupCount: 2,
    groups: [
      {
        id: 'g2_1',
        name: 'Grupo A',
        entries: [
          { teamId: 't1', teamName: 'Storm Kings Alpha', teamLogo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80', played: 2, won: 2, lost: 0, points: 6, roundDiff: 14 },
          { teamId: 't3', teamName: 'Apex Predators', teamLogo: 'https://images.unsplash.com/photo-1614064642199-35741470f69a?w=150&auto=format&fit=crop&q=80', played: 2, won: 1, lost: 1, points: 3, roundDiff: 2 },
          { teamId: 't2', teamName: 'Storm Kings Academy', teamLogo: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=150&auto=format&fit=crop&q=80', played: 2, won: 1, lost: 1, points: 3, roundDiff: -4 },
          { teamId: 't4', teamName: 'Nexus Esports', teamLogo: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=150&auto=format&fit=crop&q=80', played: 2, won: 0, lost: 2, points: 0, roundDiff: -12 }
        ]
      }
    ],
    brackets: {
      quartas: [
        {
          id: 'mq1',
          teamAId: 't2', teamAName: 'Storm Kings Academy', teamALogo: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=150&auto=format&fit=crop&q=80',
          teamBId: 't4', teamBName: 'Nexus Esports', teamBLogo: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=150&auto=format&fit=crop&q=80',
          scoreA: 0, scoreB: 0, status: 'PENDING', round: 'Quartas', startTime: '2026-05-29 18:00'
        }
      ],
      semis: [
        {
          id: 'ms1',
          teamAId: 't1', teamAName: 'Storm Kings Alpha', teamALogo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&auto=format&fit=crop&q=80',
          teamBId: 't_pending_1', teamBName: 'A Definir', teamBLogo: '',
          scoreA: 0, scoreB: 0, status: 'PENDING', round: 'Semifinal', startTime: '2026-06-01 19:00'
        },
        {
          id: 'ms2',
          teamAId: 't3', teamAName: 'Apex Predators', teamALogo: 'https://images.unsplash.com/photo-1614064642199-35741470f69a?w=150&auto=format&fit=crop&q=80',
          teamBId: 't_pending_2', teamBName: 'A Definir', teamBLogo: '',
          scoreA: 0, scoreB: 0, status: 'PENDING', round: 'Semifinal', startTime: '2026-06-01 21:00'
        }
      ],
      final: [
        {
          id: 'mf1',
          teamAId: 't_pending_3', teamAName: 'A Definir', teamBId: 't_pending_4', teamBName: 'A Definir', teamALogo: '', teamBLogo: '',
          scoreA: 0, scoreB: 0, status: 'PENDING', round: 'Final', startTime: '2026-06-03 20:00'
        }
      ]
    }
  }
];

export const INITIAL_NEWS: News[] = [
  {
    id: 'n1',
    title: 'Storm Kings conquistam o Storm Invitational 2026 com atuação de gala!',
    excerpt: 'Lineup liderada por Ghost domina a grande final contra a Apex Predators e levanta o troféu do campeonato inaugural da temporada.',
    content: `Em uma noite histórica de FPS competitivo, a lineup da **Storm Kings Alpha** demonstrou superioridade tática absoluta na grande final do Storm Invitational 2026. A equipe superou a arqui-rival Apex Predators por 3 mapas a 1 em uma melhor de cinco repleta de momentos de alta tensão.

Com parciais de 13x8 no mapa de escolha da Storm (Bind), 13x11 na Breeze e 13x9 na Ascent, o time coroou uma campanha invicta durante todo o torneio, sem perder nenhuma partida na fase de grupos.

O grande destaque da final foi o jogador **Ghost (IGL)**, cujas calls e clutches em rodadas de eco desestabilizaram completamente a defesa adversária. Kaiser também brilhou com sua precisão lendária de sniper, registrando o recorde do torneio com 27 abates de mira telescópica em um único mapa.

"Este é apenas o primeiro passo do nosso ecossistema de elite. Treinamos forte para implementar novas estruturas táticas, e o resultado está aí", declarou o capitão Ghost na entrevista pós-jogo.

Com a vitória, a Storm Kings Alpha fatura a premiação principal de R$ 30.000,00 e consolida sua liderança absoluta no Ranking Global da organização.`,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
    published: true,
    author: 'Staff Storm Kings',
    createdAt: '2026-03-16',
    category: 'Resultados'
  },
  {
    id: 'n2',
    title: 'Inscrições abertas para a Seletiva Oficial de Novos Talentos - Storm Academy',
    excerpt: 'Procura-se novos talentos do FPS. Inscreva sua lineup completa e dispute vagas na equipe de base mais prestigiada do país.',
    content: `A organização **Storm Kings** tem o orgulho de anunciar a abertura de inscrições para sua Seletiva Oficial de Inverno. O nosso objetivo é encontrar e moldar a nova geração de cyber-atletas do cenário competitivo de FPS estratégico.

Se você tem um time dedicado, treina com seriedade e quer o apoio de uma das infraestruturas de esports mais avançadas do continente, esta é a sua chance. A equipe vencedora receberá:

1. Contrato oficial com a Storm Kings Academy.
2. Ajuda de custo mensal para todos os jogadores titulares.
3. Acesso à nossa comissão técnica, incluindo analistas e psicólogo de esports.
4. Uniforme oficial personalizado e patrocínios de periféricos.

**Como funciona a seletiva:**
* **Fase de Inscrição:** As equipes devem registrar a lineup completa no formulário oficial da nossa plataforma até o dia 10 de junho de 2026.
* **Fase de Qualificação:** Bracket em eliminação simples no formato MD1 (Melhor de 1).
* **Fase Final:** As 4 melhores equipes duelam em partidas MD3 transmitidas ao vivo nos nossos canais oficiais.

Acesse a página de **Seletivas** no menu principal, preencha as informações do seu time (capitão, tag, integrantes e ID do Discord) e prepare-se para tempestade!`,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80',
    published: true,
    author: 'Admin Storm Kings',
    createdAt: '2026-05-24',
    category: 'Seletivas'
  },
  {
    id: 'n3',
    title: 'Nova parceria tecnológica eleva infraestrutura dos times Storm Kings',
    excerpt: 'Parceiro global de tecnologia fornecerá servidores e processadores de última geração para os centros de treinamento oficiais.',
    content: `Os cyber-atletas da **Storm Kings** agora contarão com o que há de mais moderno em poder de processamento. Fechamos um patrocínio premium com a maior fabricante global de hardware competitivo para equipar nossa Gaming House oficial.

A partir de junho, todas as máquinas de treino estarão operando com taxas de quadros acima de 500 FPS em resoluções competitivas, eliminando qualquer tipo de latência e garantindo que o treinamento dos nossos jogadores reflita a máxima precisão de suas miras.

"Na elite competitiva, milissegundos separam a vitória da derrota. Ter um hardware de ponta nos permite focar 100% no nosso desempenho estratégico, sem preocupações com inconsistências técnicas", comentou o Sniper Kaiser.`,
    imageUrl: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&auto=format&fit=crop&q=80',
    published: true,
    author: 'Staff Storm Kings',
    createdAt: '2026-05-18',
    category: 'Novidades'
  }
];

export const INITIAL_APPLICATIONS: TryoutApplication[] = [
  {
    id: 'app1',
    teamName: 'Fallen Guardians',
    logo: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&auto=format&fit=crop&q=80',
    captainName: 'Arthur "Guardian" Lima',
    discordTag: 'guardian#1923',
    lineup: 'Guardian (IGL), SniperBoi, FlickLord, smokeMaker, flashGod',
    status: 'PENDING',
    createdAt: '2026-05-26 14:32'
  },
  {
    id: 'app2',
    teamName: 'Cyber Dragons',
    logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    captainName: 'Lucas "Dragon" Santos',
    discordTag: 'lucas_drag#5541',
    lineup: 'Dragon (Sniper/Capitão), CyberClutch, WallBang, SmokeQueen, Fx_Fragger',
    status: 'APPROVED',
    createdAt: '2026-05-25 11:20'
  }
];

// LocalStorage Helper functions for persistent UI updates
const IS_SERVER = typeof window === 'undefined';

function getStorageItem<T>(key: string, defaultValue: T): T {
  if (IS_SERVER) return defaultValue;
  const item = localStorage.getItem(key);
  if (!item) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(item) as T;
  } catch {
    return defaultValue;
  }
}

function setStorageItem<T>(key: string, value: T): void {
  if (!IS_SERVER) {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

export function getPlayers(): Player[] {
  return getStorageItem('sk_players', INITIAL_PLAYERS);
}

export function savePlayers(players: Player[]): void {
  setStorageItem('sk_players', players);
}

export function getTeams(): Team[] {
  return getStorageItem('sk_teams', INITIAL_TEAMS);
}

export function saveTeams(teams: Team[]): void {
  setStorageItem('sk_teams', teams);
}

export function getTournaments(): Tournament[] {
  return getStorageItem('sk_tournaments', INITIAL_TOURNAMENTS);
}

export function saveTournaments(tournaments: Tournament[]): void {
  setStorageItem('sk_tournaments', tournaments);
}

export function getNews(): News[] {
  return getStorageItem('sk_news', INITIAL_NEWS);
}

export function saveNews(news: News[]): void {
  setStorageItem('sk_news', news);
}

export function getApplications(): TryoutApplication[] {
  return getStorageItem('sk_applications', INITIAL_APPLICATIONS);
}

export function saveApplications(applications: TryoutApplication[]): void {
  setStorageItem('sk_applications', applications);
}
