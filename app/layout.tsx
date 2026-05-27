import type { Metadata } from 'next';
import { Inter, Rajdhani } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const rajdhani = Rajdhani({
  variable: '--font-rajdhani',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Storm Kings | Elite FPS Esports Organization',
  description:
    'Plataforma oficial da Storm Kings, organização profissional e competitiva de FPS. Participe de campeonatos, confira rankings e junte-se à elite.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${rajdhani.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning={true}
        className="min-h-full flex flex-col bg-storm-950 text-storm-silver font-sans selection:bg-storm-blue/30 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
