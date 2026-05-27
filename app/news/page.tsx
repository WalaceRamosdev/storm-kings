'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getNews, News } from '@/lib/mockData';
import { Calendar, User, ArrowRight } from 'lucide-react';

export default function NewsPage() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  useEffect(() => {
    // Only get published news
    const list = getNews().filter(n => n.published);
    setNewsList(list);
  }, []);

  const categories = ['ALL', 'Anúncios', 'Resultados', 'Seletivas', 'Novidades'];

  const filteredNews = activeCategory === 'ALL'
    ? newsList
    : newsList.filter(n => n.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center md:text-left mb-12">
          <h2 className="font-display text-xs uppercase tracking-widest text-storm-blue font-bold">Informativos & Atualizações</h2>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-1">
            Notícias & Blog
          </h1>
          <p className="text-storm-silver/50 text-sm mt-3 max-w-xl font-light">
            Fique por dentro das últimas contratações, resultados de torneios, seletivas abertas e comunicados oficiais da Storm Kings.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-white/5 pb-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all rounded ${
                activeCategory === c
                  ? 'bg-storm-blue text-storm-950 font-black shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                  : 'bg-white/5 border border-white/10 text-storm-silver/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {c === 'ALL' ? 'Todas' : c}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredNews.map((n) => (
            <GlowCard key={n.id} glowColor="blue" className="flex flex-col h-full justify-between p-0 overflow-hidden">
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={n.imageUrl}
                  alt={n.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-storm-blue text-storm-950 text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {n.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta data */}
                  <div className="flex gap-4 text-[10px] font-mono text-storm-silver/40 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(n.createdAt).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {n.author}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide line-clamp-2 leading-tight group-hover:text-storm-blue transition-colors">
                    {n.title}
                  </h3>
                  
                  <p className="text-storm-silver/50 text-xs mt-3 line-clamp-3 font-light leading-relaxed">
                    {n.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5">
                  <Link href={`/news/${n.id}`}>
                    <GlowButton variant="secondary" size="sm" className="w-full">
                      Ler Artigo Completo
                    </GlowButton>
                  </Link>
                </div>
              </div>
            </GlowCard>
          ))}

          {filteredNews.length === 0 && (
            <div className="col-span-full text-center py-12 text-storm-silver/30 font-mono text-xs">
              Nenhum artigo publicado nesta categoria.
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
