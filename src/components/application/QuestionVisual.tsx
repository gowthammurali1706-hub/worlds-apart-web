'use client';

import React from 'react';
import {
  User,
  Clock,
  Globe2,
  Sword,
  Shield,
  Flame,
  Scroll,
  Mic,
  Crown,
  Swords,
  Scale,
  Compass,
} from 'lucide-react';

interface QuestionVisualProps {
  theme: string;
  questionNumber: number;
  category: string;
}

export const QuestionVisual: React.FC<QuestionVisualProps> = ({
  theme,
  questionNumber,
  category,
}) => {
  const getIcon = () => {
    switch (theme) {
      case 'identity':
        return <User className="w-8 h-8 text-cyan-300" />;
      case 'clock':
        return <Clock className="w-8 h-8 text-sky-300" />;
      case 'globe':
        return <Globe2 className="w-8 h-8 text-cyan-300" />;
      case 'sword':
        return <Sword className="w-8 h-8 text-sky-300" />;
      case 'shield':
        return <Shield className="w-8 h-8 text-blue-300" />;
      case 'flame':
        return <Flame className="w-8 h-8 text-orange-400 animate-pulse" />;
      case 'scroll':
        return <Scroll className="w-8 h-8 text-amber-300" />;
      case 'microphone':
        return <Mic className="w-8 h-8 text-cyan-300" />;
      case 'crown':
        return <Crown className="w-8 h-8 text-amber-300" />;
      case 'war':
        return <Swords className="w-8 h-8 text-cyan-400" />;
      case 'diplomacy':
        return <Scale className="w-8 h-8 text-sky-300" />;
      case 'portal':
      default:
        return <Compass className="w-8 h-8 text-cyan-400" />;
    }
  };

  return (
    <div className="relative w-full h-36 sm:h-44 rounded-xl overflow-hidden bg-gradient-to-b from-cyan-950/40 via-[#070b16] to-[#0a0f20] border border-cyan-500/25 flex flex-col items-center justify-center select-none group">
      {/* Background Cyber Grid Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px]" />

      {/* Decorative Corner Brackets */}
      <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-cyan-500/50" />
      <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-cyan-500/50" />
      <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-cyan-500/50" />
      <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-cyan-500/50" />

      {/* Center Visual Badge with Hologram Ring */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-20 h-20 rounded-full border border-cyan-500/30 animate-[spin_12s_linear_infinite]" />
        <div className="absolute w-16 h-16 rounded-full border border-dashed border-sky-400/40 animate-[spin_8s_linear_infinite_reverse]" />
        <div className="relative w-14 h-14 rounded-xl bg-cyan-950/70 border border-cyan-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.35)]">
          {getIcon()}
        </div>
      </div>

      {/* Hologram Metadata Tags */}
      <div className="absolute bottom-2 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-cyan-400/80">
        <span className="tracking-widest">
          SYS.DOSSIER // {category}
        </span>
        <span className="tracking-widest text-cyan-300 font-bold">
          NODE_{questionNumber.toString().padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};
