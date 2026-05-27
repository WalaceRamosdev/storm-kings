'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ArrowRight, Trophy, Users, ShieldAlert, Crosshair, Calendar } from 'lucide-react';
import Link from 'next/link';
import GlowButton from '../ui/GlowButton';

interface Particle {
id: number;
x: number;
y: number;
size: number;
duration: number;
}

export default function Hero() {
const [particles, setParticles] = useState<Particle[]>([]);
const lightningControls = useAnimation();
const isMounted = useRef(false); // Flag para controlar montagem

useEffect(() => {
isMounted.current = true;

// Gera partículas apenas no cliente para evitar hydration mismatch
const generated: Particle[] = Array.from({ length: 25 }).map((_, i) => ({
id: i,
x: Math.random() * 100,
y: Math.random() * 100,
size: Math.random() * 2 + 1,
duration: Math.random() * 8 + 6,
}));
setParticles(generated);

const triggerLightning = async () => {
// Loop verifica se o componente ainda está montado antes de cada iteração
while (isMounted.current) {
const delay = Math.random() * 12000 + 8000;

// Usa Promise com verificação de montagem para o timeout também
await new Promise<void>((resolve) => {
const timer = setTimeout(() => {
if (isMounted.current) resolve();
else clearTimeout(timer); // Limpa se desmontar durante o wait
}, delay);
});

// Só executa a animação se ainda estiver montado
if (isMounted.current) {
try {
await lightningControls.start({
opacity: [0.05, 0.6, 0.1, 0.4, 0.05],
transition: { duration: 0.6, ease: 'linear' },
});
} catch (e) {
// Ignora erros de animação se o componente desmontar no meio do frame
console.warn('Animação interrompida:', e);
}
}
}
};

triggerLightning();

// Cleanup: executa quando o componente sai da tela
return () => {
isMounted.current = false;
};
}, [lightningControls]);

return (
<section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-storm-950 px-4 pt-12 pb-20">
{/* Cinematic grid background */}
<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?ixlib=rb-0.3.5&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1600&fit=max')] opacity-5 mix-blend-color-dodge bg-cover bg-center pointer-events-none" />
<div className="absolute inset-0 bg-radial-gradient from-transparent via-storm-950 to-storm-950 pointer-events-none" />

{/* Neon glow spot */}
<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-storm-blue/5 blur-[120px] pointer-events-none" />

{/* Lightning simulation overlay */}
<motion.div
animate={lightningControls}
initial={{ opacity: 0.05 }}
className="absolute inset-0 bg-storm-blue/20 pointer-events-none mix-blend-screen"
/>

{/* Floating Particles */}
<div className="absolute inset-0 overflow-hidden pointer-events-none">
{particles.map((p) => (
<motion.div
key={p.id}
className="absolute bg-storm-blue rounded-full opacity-40 shadow-[0_0_8px_#00f0ff]"
style={{
left: `${p.x}%`,
top: `${p.y}%`,
width: `${p.size}px`,
height: `${p.size}px`,
}}
animate={{
y: ['0vh', '-100vh'],
opacity: [0, 0.5, 0],
}}
transition={{
duration: p.duration,
repeat: Infinity,
ease: 'linear',
}}
/>
))}
</div>

<div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
{/* Verification / Competitive Tag */}
<motion.div
initial={{ opacity: 0, y: 15 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-storm-blue/30 bg-storm-blue/5 text-storm-blue font-display text-xs font-bold uppercase tracking-widest mb-6"
>
<Crosshair className="w-4 h-4 animate-spin-slow" />
FOCADA TOTALMENTE NO COMPETITIVO
</motion.div>

{/* Cinematic Title */}
<motion.div
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, delay: 0.1 }}
className="space-y-2"
>
<h2 className="text-storm-silver/60 font-display tracking-[0.4em] text-xs sm:text-sm md:text-base uppercase font-bold">
A elite do FPS estratégico
</h2>
<h1 className="text-5xl sm:text-7xl md:text-9xl font-black text-white font-display uppercase tracking-tight leading-none">
STORM <span className="text-transparent bg-clip-text bg-gradient-to-r from-storm-blue via-white to-storm-blue text-glow">KINGS</span>
</h1>
</motion.div>

{/* Subtitle */}
<motion.p
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, delay: 0.2 }}
className="text-storm-silver/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mt-6 mb-10 font-light leading-relaxed"
>
Domine o campo de batalha, conquiste troféus oficiais e faça parte da maior guilda competitiva de FPS. Inscreva sua lineup e desafie os melhores.
</motion.p>

{/* Action Buttons */}
<motion.div
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.8, delay: 0.3 }}
className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mb-20"
>
<Link href="/seletivas" className="w-full sm:w-auto">
<GlowButton variant="primary" size="lg" className="w-full">
<span className="flex items-center gap-2 justify-center">
Participar da Guilda
<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
</span>
</GlowButton>
</Link>
<Link href="/championships" className="w-full sm:w-auto">
<GlowButton variant="secondary" size="lg" className="w-full">
Ver Campeonatos
</GlowButton>
</Link>
</motion.div>

{/* Global Stats Grid */}
<motion.div
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, delay: 0.4 }}
className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/5 pt-10 w-full"
>
<div className="flex flex-col items-center">
<Users className="w-6 h-6 text-storm-blue mb-3 opacity-80" />
<span className="text-3xl md:text-4xl font-black text-white font-display tracking-tight">1.240+</span>
<span className="text-[10px] text-storm-silver/50 uppercase tracking-widest font-mono mt-1">Jogadores</span>
</div>

<div className="flex flex-col items-center">
<Trophy className="w-6 h-6 text-storm-blue mb-3 opacity-80" />
<span className="text-3xl md:text-4xl font-black text-white font-display tracking-tight">38</span>
<span className="text-[10px] text-storm-silver/50 uppercase tracking-widest font-mono mt-1">Campeonatos</span>
</div>

<div className="flex flex-col items-center">
<Crosshair className="w-6 h-6 text-storm-blue mb-3 opacity-80" />
<span className="text-3xl md:text-4xl font-black text-white font-display tracking-tight">15.402</span>
<span className="text-[10px] text-storm-silver/50 uppercase tracking-widest font-mono mt-1">Partidas</span>
</div>

<div className="flex flex-col items-center">
<Calendar className="w-6 h-6 text-storm-blue mb-3 opacity-80" />
<span className="text-3xl md:text-4xl font-black text-white font-display tracking-tight">12</span>
<span className="text-[10px] text-storm-silver/50 uppercase tracking-widest font-mono mt-1">Times Ativos</span>
</div>
</motion.div>
</div>

<div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-storm-950 to-transparent pointer-events-none" />
</section>
);
}
