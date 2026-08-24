'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, ShieldCheck, Radio, Crown } from 'lucide-react';

const Logo3DScene = dynamic(
  () => import('../3d/Logo3DScene').then((m) => m.Logo3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[460px] flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-full border-2 border-sky-500/40 border-t-cyan-400 animate-spin" />
        <span className="text-xs font-mono text-cyan-300 tracking-widest uppercase">
          INITIALIZING 3D LOGO EMBLEM...
        </span>
      </div>
    ),
  }
);

interface WelcomeSectionProps {
  onApplyClick: () => void;
  onProcessClick: () => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  onApplyClick,
  onProcessClick,
}) => {
  return (
    <section
      id="welcome"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 sm:px-10 lg:px-12 z-10 overflow-hidden"
    >
      {/* Intense Glowing Cyan/Blue Ambient Backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-600/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[550px] h-[550px] bg-blue-600/18 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* ========================================================================= */}
        {/* LEFT SIDE: Bold WORLDS APART Title & Civilization Lore */}
        {/* ========================================================================= */}
        <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6 z-10">
          {/* Top Meta Status Row */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#080d1a] border border-cyan-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(56,189,248,0.25)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 -ml-4" />
            <span className="text-xs font-mono tracking-widest text-cyan-300 uppercase font-semibold">
              CASE N° 0901 — OPEN WHITELIST
            </span>
          </div>

          {/* Giant Bold Headline in Left Side */}
          <div className="space-y-0 select-none">
            <h1 className="font-headline text-7xl sm:text-8xl md:text-9xl xl:text-[10rem] leading-[0.82] text-[#f8fafc] tracking-tight glow-text-bone drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]">
              WORLDS
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#93c5fd] drop-shadow-[0_0_40px_rgba(56,189,248,0.6)]">
                APART
              </span>
            </h1>
          </div>

          {/* Subtitle in Refined Italic Serif */}
          <p className="font-serif-italic text-xl sm:text-2xl text-slate-200 max-w-xl leading-relaxed drop-shadow-md">
            A civilization SMP built on law, war, and diplomacy.
            <br />
            Found a nation, sign a treaty, break one — the world remembers.
          </p>

          {/* Tactical Features Strip */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-lg py-1">
            <div className="p-3 rounded-xl bg-[#080e1e]/90 border border-cyan-500/20 backdrop-blur-sm">
              <div className="flex items-center gap-1.5 text-cyan-400 mb-1">
                <Crown className="w-3.5 h-3.5" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Politics</span>
              </div>
              <p className="text-xs font-bold text-white">Player Nations</p>
            </div>

            <div className="p-3 rounded-xl bg-[#080e1e]/90 border border-cyan-500/20 backdrop-blur-sm">
              <div className="flex items-center gap-1.5 text-cyan-400 mb-1">
                <Radio className="w-3.5 h-3.5" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Immersion</span>
              </div>
              <p className="text-xs font-bold text-white">Proximity Voice</p>
            </div>

            <div className="p-3 rounded-xl bg-[#080e1e]/90 border border-cyan-500/20 backdrop-blur-sm">
              <div className="flex items-center gap-1.5 text-cyan-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Vetting</span>
              </div>
              <p className="text-xs font-bold text-white">100% Whitelist</p>
            </div>
          </div>

          {/* Action CTA with Glowing Blue Gradient */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2 w-full">
            <button
              onClick={onApplyClick}
              className="group px-9 py-4 bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-slate-950 font-mono text-xs sm:text-sm uppercase tracking-widest font-extrabold transition-all duration-300 shadow-[0_0_40px_rgba(56,189,248,0.6)] hover:shadow-[0_0_60px_rgba(56,189,248,0.9)] hover:-translate-y-0.5 active:scale-95 flex items-center gap-3 rounded-xl border border-cyan-300"
            >
              <span>FILE YOUR APPLICATION</span>
              <span className="group-hover:translate-x-1.5 transition-transform text-slate-950 font-black">→</span>
            </button>

            <span className="text-xs font-mono text-cyan-300/70 uppercase tracking-widest">
              Reviewed within 48 hours
            </span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT SIDE: Exact Recreated 3D Logo Emblem (Rotating Continuously) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-[560px] aspect-square flex items-center justify-center">
            {/* Glowing Cyan Radial Ambient Aura */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-blue-600/25 to-sky-400/20 rounded-full blur-[90px] -z-10" />

            {/* Recreated 3D Rotating Logo Emblem */}
            <Logo3DScene />
          </div>
        </div>
      </div>
    </section>
  );
};
