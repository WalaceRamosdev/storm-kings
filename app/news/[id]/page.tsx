'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlowCard from '@/components/ui/GlowCard';
import GlowButton from '@/components/ui/GlowButton';
import { getNews, News } from '@/lib/mockData';
import { ChevronLeft, Calendar, User, Share2 } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function NewsDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const [article, setArticle] = useState<News | null>(null);

  useEffect(() => {
    const list = getNews();
    const found = list.find((n) => n.id === id);
    if (found) {
      setArticle(found);
    }
  }, [id]);

  if (!article) {
    return (
      <div className="flex flex-col min-h-screen bg-storm-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <p className="text-storm-silver/50 mb-4">Notícia não encontrada</p>
          <GlowButton variant="secondary" onClick={() => router.push('/news')}>
            Voltar para Notícias
          </GlowButton>
        </div>
        <Footer />
      </div>
    );
  }

  // Formatting paragraph spacing for content
  const formattedContent = article.content.split('\n\n').map((paragraph, index) => {
    // If paragraph starts with a list item '*'
    if (paragraph.trim().startsWith('*')) {
      const listItems = paragraph.split('\n').map((item, idx) => (
        <li key={idx} className="list-disc ml-6 mt-1 text-storm-silver/70">
          {item.replace(/^\*\s*/, '')}
        </li>
      ));
      return <ul key={index} className="space-y-1 my-4">{listItems}</ul>;
    }
    // Else, check for basic bold markdown '**text**'
    const parts = paragraph.split(/(\*\*.*?\*\*)/g);
    const renderedParts = parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} className="font-bold text-white">{part.slice(2, -2)}</strong>;
      }
      return part;
    });

    return (
      <p key={index} className="text-sm sm:text-base text-storm-silver/70 font-light leading-relaxed mb-4">
        {renderedParts}
      </p>
    );
  });

  return (
    <div className="flex flex-col min-h-screen bg-storm-950">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link href="/news" className="inline-flex items-center gap-1 text-xs text-storm-silver/50 hover:text-storm-blue font-bold uppercase tracking-wider font-display mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Voltar para Notícias
        </Link>

        {/* Article Header */}
        <article className="space-y-6">
          <div className="space-y-4">
            <span className="inline-block bg-storm-blue/10 border border-storm-blue/20 text-storm-blue text-xs font-mono font-bold px-3 py-1 rounded uppercase tracking-wider">
              {article.category}
            </span>

            <h1 className="font-display text-3xl sm:text-5xl font-black text-white uppercase tracking-wide leading-tight">
              {article.title}
            </h1>

            {/* Meta metadata details */}
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-storm-silver/40 border-y border-white/5 py-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-storm-blue" />
                {new Date(article.createdAt).toLocaleDateString('pt-BR')}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-storm-blue" />
                {article.author}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-64 sm:h-96 w-full rounded-xl overflow-hidden border border-white/5 bg-storm-900">
            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
          </div>

          {/* Article Text Content */}
          <div className="prose prose-invert max-w-none pt-4">
            {formattedContent}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
