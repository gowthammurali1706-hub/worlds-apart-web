'use client';

import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle, Copy, MessageSquare, Shield, Sparkles, ExternalLink, RefreshCw } from 'lucide-react';

interface SubmissionModalProps {
  applicationId: string;
  minecraftUsername: string;
  discordUsername: string;
  discordNotified?: boolean;
  onReset: () => void;
}

export const SubmissionModal: React.FC<SubmissionModalProps> = ({
  applicationId,
  minecraftUsername,
  discordUsername,
  discordNotified = false,
  onReset,
}) => {
  const [copied, setCopied] = React.useState(false);
  const discordUrl = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || 'https://discord.gg/MKTYwmcWXE';

  useEffect(() => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#38bdf8', '#0284c7', '#2563eb', '#22d3ee', '#f8fafc'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  const copyId = () => {
    navigator.clipboard.writeText(applicationId);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      {/* Cyan Glow Aura */}
      <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-xl w-full bg-[#060a14] border border-cyan-500/40 rounded-3xl p-6 sm:p-10 shadow-[0_0_80px_rgba(2,132,199,0.45)] text-center space-y-6">
        {/* Animated Seal Icon */}
        <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
          <div className="absolute inset-0 bg-cyan-500/30 rounded-2xl rotate-45 animate-pulse" />
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-700 to-cyan-500 flex items-center justify-center border border-cyan-200 shadow-[0_0_30px_rgba(56,189,248,0.8)]">
            <CheckCircle className="w-9 h-9 text-slate-950 font-black" />
          </div>
        </div>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(56,189,248,0.3)]">
            <Shield className="w-3.5 h-3.5" />
            OFFICIAL RECEIPT // SEALED
          </div>
          <h2 className="font-headline text-4xl sm:text-5xl font-bold text-white tracking-wide glow-text-cyan">
            CITIZENSHIP DOSSIER FILED
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Your application has been registered into the high council archives.
          </p>
        </div>

        {/* Dossier Credential Card */}
        <div className="p-5 rounded-2xl bg-[#091022] border border-cyan-500/30 space-y-4 text-left">
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                APPLICATION IDENTIFIER
              </span>
              <div className="font-mono text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white tracking-wider">
                {applicationId}
              </div>
            </div>
            <button
              onClick={copyId}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-cyan-500/30 bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 text-xs font-mono transition-all shadow-[0_0_10px_rgba(56,189,248,0.2)]"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? 'COPIED!' : 'COPY ID'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div>
              <span className="text-slate-500 uppercase block">Minecraft User</span>
              <span className="text-white font-semibold">{minecraftUsername}</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block">Discord Handle</span>
              <span className="text-white font-semibold">{discordUsername}</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block">Application Status</span>
              <span className="text-cyan-400 font-semibold">Under Review</span>
            </div>
            <div>
              <span className="text-slate-500 uppercase block">Email Receipt</span>
              <span className="text-emerald-400 font-semibold">✓ Dispatched</span>
            </div>
          </div>
        </div>

        {/* Next Steps Checklist */}
        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-left text-xs font-mono text-slate-300 space-y-2">
          <div className="flex items-center gap-2 text-cyan-300 font-semibold">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>WHAT HAPPENS NEXT?</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            1. An official <strong>"Application Received — Under Review"</strong> email has been sent to your inbox.<br />
            2. Join our official Discord below while our staff reviews your dossier.<br />
            3. If selected, your <strong>Interview Appointment</strong> invitation will be delivered via email.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <a
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-slate-950 font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(56,189,248,0.6)] transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>JOIN OFFICIAL DISCORD</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onReset}
            className="w-full sm:w-auto py-4 px-5 rounded-xl border border-cyan-500/30 hover:bg-cyan-950/40 text-slate-400 hover:text-white text-xs font-mono transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>NEW APPLICATION</span>
          </button>
        </div>
      </div>
    </div>
  );
};
