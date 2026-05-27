'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, X, Trophy, Mail } from 'lucide-react';


export default function Footer() {
  return (
    <footer className="bg-storm-950 border-t border-white/5 relative z-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-black tracking-widest text-white uppercase">
                STORM <span className="text-storm-blue">KINGS</span>
              </span>
              <Shield className="w-5 h-5 text-storm-blue" />
            </div>
            <p className="text-storm-silver/50 text-sm max-w-sm">
              Fundada em 2024, a Storm Kings é uma organização de elite de esportes eletrônicos focada em excelência, desenvolvimento de novos talentos e domínio estratégico nos principais FPS mundiais.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-storm-silver/50 hover:text-storm-blue transition-colors">
                <X className="w-5 h-5" />
              </a>
              {/*<a href="#" className="text-storm-silver/50 hover:text-storm-blue transition-colors">
                <Youtube className="w-5 h-5" />
              </a>*/}
              <a href="#" className="text-storm-silver/50 hover:text-storm-blue transition-colors">
                <Trophy className="w-5 h-5" />
              </a>
              <a href="#" className="text-storm-silver/50 hover:text-storm-blue transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Quick */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm text-storm-silver/50">
              <li>
                <Link href="/players" className="hover:text-storm-blue transition-colors">Jogadores</Link>
              </li>
              <li>
                <Link href="/teams" className="hover:text-storm-blue transition-colors">Times Oficiais</Link>
              </li>
              <li>
                <Link href="/championships" className="hover:text-storm-blue transition-colors">Campeonatos</Link>
              </li>
              <li>
                <Link href="/ranking" className="hover:text-storm-blue transition-colors">Ranking Global</Link>
              </li>
            </ul>
          </div>

          {/* Links Legal/Newsletter */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">Contato & Suporte</h4>
            <ul className="space-y-2 text-sm text-storm-silver/50">
              <li>
                <Link href="/seletivas" className="hover:text-storm-blue transition-colors">Inscrição Seletiva</Link>
              </li>
              <li>
                <span className="block">contato@stormkings.com.br</span>
              </li>
              <li>
                <span className="block">Discord: discord.gg/stormkings</span>
              </li>
              <li>
                <Link href="/admin" className="hover:text-storm-blue text-xs text-storm-blue/50 block mt-2">Painel de Controle</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-storm-silver/30 font-mono">
          <p>© {new Date().getFullYear()} Storm Kings Organization. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-storm-blue transition-colors">Termos de Serviço</a>
            <a href="#" className="hover:text-storm-blue transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
