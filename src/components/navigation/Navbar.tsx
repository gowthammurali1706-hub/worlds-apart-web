'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Volume2, VolumeX } from 'lucide-react';

interface NavbarProps {
  activeSection?: string;
  isAudioPlaying?: boolean;
  toggleAudio?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection = 'welcome',
  isAudioPlaying = false,
  toggleAudio,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const discordUrl = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || 'https://discord.gg/MKTYwmcWXE';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#03050a]/92 backdrop-blur-xl border-b border-cyan-500/20 py-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.9)]'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Brand Identity */}
        <div
          onClick={() => scrollTo('welcome')}
          className="group flex items-center gap-2.5 cursor-pointer select-none"
        >
          <div className="w-3.5 h-3.5 rotate-45 border border-cyan-400 bg-cyan-950/70 shadow-[0_0_12px_#38bdf8] group-hover:scale-125 transition-transform" />
          <span className="font-headline text-2xl sm:text-3xl tracking-wider text-white">
            WORLDS{' '}
            <span className="text-[#38bdf8] glow-text-cyan group-hover:text-cyan-200 transition-colors">
              APART
            </span>
          </span>
        </div>

        {/* Primary Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-[0.2em] uppercase text-slate-400">
          <button
            onClick={() => scrollTo('welcome')}
            className={`hover:text-cyan-300 transition-colors ${
              activeSection === 'welcome' ? 'text-cyan-300 font-semibold drop-shadow-[0_0_8px_#38bdf8]' : ''
            }`}
          >
            CIVILIZATIONS
          </button>

          <button
            onClick={() => scrollTo('process')}
            className={`hover:text-cyan-300 transition-colors ${
              activeSection === 'process' ? 'text-cyan-300 font-semibold drop-shadow-[0_0_8px_#38bdf8]' : ''
            }`}
          >
            PROCESS
          </button>

          <button
            onClick={() => scrollTo('application')}
            className={`hover:text-cyan-300 transition-colors ${
              activeSection === 'application' ? 'text-cyan-300 font-semibold drop-shadow-[0_0_8px_#38bdf8]' : ''
            }`}
          >
            APPLICATION
          </button>

          <a
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 border border-cyan-500/50 hover:border-cyan-300 text-cyan-200 hover:text-white hover:bg-cyan-950/40 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all text-xs font-mono tracking-widest rounded-sm"
          >
            DISCORD
          </a>
        </nav>

        {/* Audio Toggle & Mobile CTA */}
        <div className="flex items-center gap-3">
          {toggleAudio && (
            <button
              onClick={toggleAudio}
              title={isAudioPlaying ? 'Mute Atmosphere' : 'Play Atmosphere'}
              className="p-2 rounded-lg border border-cyan-500/30 bg-cyan-950/30 hover:border-cyan-400 text-cyan-300 hover:text-white transition-all shadow-[0_0_12px_rgba(56,189,248,0.25)]"
            >
              {isAudioPlaying ? <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>
          )}

          <button
            onClick={() => scrollTo('application')}
            className="md:hidden px-3.5 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-slate-950 text-xs font-mono uppercase tracking-wider font-extrabold shadow-[0_0_15px_rgba(56,189,248,0.5)] rounded"
          >
            APPLY
          </button>
        </div>
      </div>
    </header>
  );
};
