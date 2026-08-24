'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/navigation/Navbar';
import { WelcomeSection } from '@/components/hero/WelcomeSection';
import { ProcessSection } from '@/components/process/ProcessSection';
import { ApplicationDossier } from '@/components/application/ApplicationDossier';
import { ChevronDown, MessageSquare } from 'lucide-react';
import Link from 'next/link';

// Dynamically import 3D Opening Scene
const OpeningLogoScene = dynamic(
  () => import('@/components/3d/OpeningLogoScene').then((m) => m.OpeningLogoScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-sky-500/40 border-t-cyan-400 animate-spin" />
        <span className="text-xs font-mono text-cyan-300 tracking-widest uppercase">
          INITIALIZING 3D REALM...
        </span>
      </div>
    ),
  }
);

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('welcome');
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Ensure initial scroll starts at top on reload
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
    }
  }, []);

  // Track scroll for Opening Destruction Sequence & Fly-Through
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Destruction sequence occurs over the compact 1.2 screen heights
      const openingHeight = windowHeight * 1.2;
      const progress = Math.min(1, Math.max(0, scrollY / openingHeight));
      setScrollProgress(progress);

      // Section tracking
      const processEl = document.getElementById('process');
      const appEl = document.getElementById('application');

      if (appEl && scrollY >= appEl.offsetTop - 300) {
        setActiveSection('application');
      } else if (processEl && scrollY >= processEl.offsetTop - 300) {
        setActiveSection('process');
      } else {
        setActiveSection('welcome');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Atmospheric Sound Synthesizer (Zero external file dependencies)
  const toggleAudio = () => {
    if (isAudioPlaying) {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      setIsAudioPlaying(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(55, ctx.currentTime);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(110, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(220, ctx.currentTime);

        gainNode.gain.setValueAtTime(0.05, ctx.currentTime);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc1.start();
        osc2.start();

        setIsAudioPlaying(true);
      } catch (e) {
        console.warn('AudioContext not allowed yet:', e);
      }
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const discordUrl = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || 'https://discord.gg/MKTYwmcWXE';

  return (
    <main className="min-h-screen bg-[#030407] text-slate-100 overflow-x-hidden relative selection:bg-cyan-500 selection:text-black">
      {/* Top Fixed Navbar */}
      <Navbar
        activeSection={activeSection}
        isAudioPlaying={isAudioPlaying}
        toggleAudio={toggleAudio}
      />

      {/* ========================================================================= */}
      {/* 1. CINEMATIC 3D OPENING & LOGO DESTRUCTION FLY-THROUGH (NO BLACK GAP) */}
      {/* ========================================================================= */}
      <div id="opening" className="relative h-[130vh]">
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          {/* 3D WebGL Canvas with Inside Fly-Through Camera Transition */}
          <OpeningLogoScene scrollProgress={scrollProgress} />

          {/* Opening Overlay Headings & Scroll Cue */}
          <div
            className="absolute bottom-10 left-0 right-0 flex flex-col items-center justify-center gap-2.5 pointer-events-none transition-opacity duration-400"
            style={{ opacity: Math.max(0, 1 - scrollProgress * 2.2) }}
          >
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#070b16]/80 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(56,189,248,0.35)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[11px] font-mono tracking-[0.25em] text-cyan-200 uppercase font-semibold">
                SCROLL TO ENTER REALM
              </span>
            </div>

            <ChevronDown className="w-5 h-5 text-cyan-400 animate-bounce" />
          </div>

          {/* Quick Skip Intro Button */}
          {scrollProgress < 0.75 && (
            <button
              onClick={() => scrollTo('welcome')}
              className="absolute top-24 right-6 sm:right-10 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-[#070b16]/60 hover:bg-cyan-950/60 text-cyan-200 hover:text-white text-xs font-mono tracking-wider transition-all z-20 backdrop-blur-sm shadow-[0_0_15px_rgba(56,189,248,0.25)]"
            >
              SKIP INTRO ↓
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. WELCOME SECTION (Hero with Bold Left Title & Right 3D Rotating Logo) */}
      {/* ========================================================================= */}
      <WelcomeSection
        onApplyClick={() => scrollTo('application')}
        onProcessClick={() => scrollTo('process')}
      />

      {/* Glowing Light Blue Divider Shard */}
      <div className="max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent my-10 shadow-[0_0_12px_#38bdf8]" />

      {/* ========================================================================= */}
      {/* 3. THE PROCESS SECTION (4-Step Progressive Timeline) */}
      {/* ========================================================================= */}
      <ProcessSection />

      {/* Glowing Light Blue Divider Shard */}
      <div className="max-w-5xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent my-10 shadow-[0_0_12px_#38bdf8]" />

      {/* ========================================================================= */}
      {/* 4. INTERACTIVE 3D APPLICATION DOSSIER (All 24 Questions & Card Deck) */}
      {/* ========================================================================= */}
      <ApplicationDossier />

      {/* ========================================================================= */}
      {/* 5. FOOTER & BRAND IDENTITY */}
      {/* ========================================================================= */}
      <footer className="relative border-t border-cyan-500/20 bg-[#04060d] py-16 px-6 sm:px-10 mt-20 z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          {/* Logo & Manifesto */}
          <div className="space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-3.5 h-3.5 rotate-45 border border-cyan-400 bg-cyan-950/60 shadow-[0_0_10px_#38bdf8]" />
              <span className="font-headline text-2xl tracking-wider text-white">
                WORLDS <span className="text-[#38bdf8] glow-text-cyan">APART</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs font-mono max-w-sm">
              An unyielding civilization experiment. Every treaty sealed, every war chronicled.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-400">
            <button onClick={() => scrollTo('welcome')} className="hover:text-cyan-300 transition-colors">
              CIVILIZATIONS
            </button>
            <button onClick={() => scrollTo('process')} className="hover:text-cyan-300 transition-colors">
              PROCESS
            </button>
            <button onClick={() => scrollTo('application')} className="hover:text-cyan-300 transition-colors">
              APPLICATION
            </button>
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>DISCORD</span>
            </a>
            <Link
              href="/admin"
              className="text-slate-400 hover:text-cyan-300 border border-cyan-500/30 px-2.5 py-1 rounded transition-colors"
            >
              STAFF PORTAL
            </Link>
          </div>

          {/* Copyright */}
          <div className="text-xs font-mono text-slate-500">
            © {new Date().getFullYear()} WORLDS APART • ALL RIGHTS RESERVED
          </div>
        </div>
      </footer>
    </main>
  );
}
