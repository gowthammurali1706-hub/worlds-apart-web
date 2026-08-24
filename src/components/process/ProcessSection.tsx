'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Eye, Mic, CheckCircle2, Shield, ArrowDown } from 'lucide-react';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  tag: string;
  icon: React.ReactNode;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'SUBMIT',
    description:
      "File the dossier below — your Minecraft and Discord identity, your intent, and which civilization you're seeking.",
    tag: 'DOSSIER TRANSMISSION',
    icon: <Send className="w-5 h-5 text-cyan-400" />,
  },
  {
    number: '02',
    title: 'REVIEW',
    description:
      'Staff reads every application. Incomplete or low-effort dossiers are returned, not rejected — you can refile.',
    tag: 'COUNCIL EVALUATION',
    icon: <Eye className="w-5 h-5 text-sky-300" />,
  },
  {
    number: '03',
    title: 'INTERVIEW',
    description:
      'A short voice call over Discord. We confirm you understand the rules and can operate proximity voice chat.',
    tag: 'VOICE VERIFICATION',
    icon: <Mic className="w-5 h-5 text-blue-400" />,
  },
  {
    number: '04',
    title: 'VERDICT',
    description:
      "Accepted, denied, or held for a second interview. You'll hear back either way — no application goes unanswered.",
    tag: 'CITIZENSHIP DECREE',
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
  },
];

export const ProcessSection: React.FC = () => {
  const [activeHover, setActiveHover] = useState<number | null>(null);

  return (
    <section id="process" className="relative py-24 px-6 sm:px-10 max-w-7xl mx-auto z-10">
      {/* Background Glowing Cyan Nebula */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-sky-900/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080e1e] border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.25)]">
          <Shield className="w-3.5 h-3.5" />
          IMMIGRATION PROTOCOL
        </div>

        <h2 className="font-headline text-6xl sm:text-7xl text-[#f8fafc] tracking-wide glow-text-bone">
          THE PROCESS
        </h2>

        <p className="font-serif-italic text-2xl sm:text-3xl text-cyan-200">
          Four Steps to Citizenship
        </p>

        <p className="text-slate-400 text-sm sm:text-base font-light italic max-w-xl mx-auto">
          &ldquo;Every applicant passes through the same review — no exceptions, no shortcuts.&rdquo;
        </p>
      </div>

      {/* Progressive Step Cards */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-[2px] bg-gradient-to-r from-blue-600/40 via-cyan-400/60 to-emerald-500/40 -translate-y-12 z-0 shadow-[0_0_12px_#38bdf8]" />

        {PROCESS_STEPS.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            onMouseEnter={() => setActiveHover(idx)}
            onMouseLeave={() => setActiveHover(null)}
            className="group relative z-10"
          >
            <div
              className={`h-full p-6 sm:p-7 rounded-2xl bg-[#080c18]/95 border transition-all duration-400 flex flex-col justify-between hover:-translate-y-2 ${
                activeHover === idx
                  ? 'border-cyan-400 shadow-[0_20px_50px_rgba(2,132,199,0.35),0_0_25px_rgba(56,189,248,0.3)]'
                  : 'border-cyan-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.7)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-headline text-4xl text-[#f8fafc]">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-300 transition-all shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                    {step.icon}
                  </div>
                </div>

                <div className="mb-2">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400">
                    {step.tag}
                  </span>
                  <h3 className="font-headline text-2xl text-white tracking-wide mt-0.5">
                    {step.title}
                  </h3>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed font-light mt-3">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-cyan-500/15 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-500">STAGE {idx + 1} / 4</span>
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 group-hover:shadow-[0_0_10px_#38bdf8] transition-all" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Downward Scroll Cue */}
      <div className="mt-16 text-center flex flex-col items-center justify-center gap-2 text-slate-500">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
          PROCEED TO DOSSIER BELOW
        </span>
        <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
      </div>
    </section>
  );
};
