'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { APPLICATION_QUESTIONS } from './questionsData';
import { ApplicationCard } from './ApplicationCard';
import { SubmissionModal } from './SubmissionModal';
import { ApplicationAnswers, SubmitApplicationResponse } from '@/lib/types';
import { Layers } from 'lucide-react';

export const ApplicationDossier: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<ApplicationAnswers>({});
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionResult, setSubmissionResult] = useState<SubmitApplicationResponse | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  // Load draft from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wa_dossier_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setAnswers(parsed);
        }
      }
    } catch (e) {
      console.warn('Could not read saved draft from localStorage');
    }
  }, []);

  // Auto-save draft
  useEffect(() => {
    try {
      if (Object.keys(answers).length > 0) {
        localStorage.setItem('wa_dossier_draft', JSON.stringify(answers));
      }
    } catch (e) {
      // ignore
    }
  }, [answers]);

  const currentQuestion = APPLICATION_QUESTIONS[currentIndex];
  const totalQuestions = APPLICATION_QUESTIONS.length;

  const handleValueChange = (val: any) => {
    setError(null);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.key]: val,
    }));
  };

  const validateCurrent = (): boolean => {
    const val = answers[currentQuestion.key];

    if (currentQuestion.required) {
      if (val === undefined || val === null || val === '') {
        setError('This field is required to proceed with your citizenship dossier.');
        return false;
      }
      if (currentQuestion.type === 'number') {
        const num = Number(val);
        if (isNaN(num) || num <= 0) {
          setError('Please provide a valid positive number.');
          return false;
        }
        if (currentQuestion.id === 3 && (num < 12 || num > 99)) {
          setError('Please enter a realistic age (12+).');
          return false;
        }
        if (currentQuestion.id === 5 && (num < 1 || num > 168)) {
          setError('Please enter a realistic hours/week estimate (1-168).');
          return false;
        }
      }
      if (currentQuestion.type === 'email') {
        const emailStr = String(val).trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailStr)) {
          setError('Please provide a valid email address (e.g. name@gmail.com).');
          return false;
        }
      }
      if (currentQuestion.type === 'textarea') {
        const text = String(val).trim();
        if (text.length < 10) {
          setError('Please provide a more detailed response (at least 10 characters).');
          return false;
        }
      }
    }

    setError(null);
    return true;
  };

  const handleNext = async () => {
    if (!validateCurrent()) return;

    if (currentIndex < totalQuestions - 1) {
      setDirection('next');
      setCurrentIndex((prev) => prev + 1);
    } else {
      // FINAL SUBMISSION (Question 24)
      await handleSubmitApplication();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setError(null);
      setDirection('prev');
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSubmitApplication = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });

      const data: SubmitApplicationResponse = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || 'Failed to submit application. Please verify all answers.');
        setIsSubmitting(false);
        return;
      }

      localStorage.removeItem('wa_dossier_draft');
      setSubmissionResult(data);
    } catch (err: any) {
      setError('A network error occurred while transmitting your dossier. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setAnswers({});
    setCurrentIndex(0);
  };

  return (
    <section
      id="application"
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center z-10 overflow-hidden"
    >
      {/* Background Glowing Ambient Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sky-900/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Header & Meta */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080e1e] border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.25)]">
          <Layers className="w-3.5 h-3.5" />
          IMMIGRATION DOSSIER FILE
        </div>

        <h2 className="font-headline text-5xl sm:text-7xl text-[#f8fafc] tracking-wide glow-text-bone">
          CITIZENSHIP APPLICATION
        </h2>

        <p className="font-serif-italic text-lg sm:text-xl text-slate-300 max-w-xl mx-auto">
          Every citizen is vetted. Answer with conviction and clarity.
        </p>

        {/* Global Progress Track */}
        <div className="pt-4 max-w-md mx-auto space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>
              PROGRESS: <span className="text-white font-bold">{currentIndex + 1}</span> / {totalQuestions}
            </span>
            <span className="text-cyan-400 font-bold font-mono drop-shadow-[0_0_8px_#38bdf8]">
              {Math.round(((currentIndex + 1) / totalQuestions) * 100)}%
            </span>
          </div>

          <div className="w-full h-2 bg-[#080d1a] rounded-full overflow-hidden border border-cyan-500/20 shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 shadow-[0_0_15px_#38bdf8]"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* 3D Physical Card Deck Arena */}
      <div className="relative w-full max-w-3xl flex items-center justify-center perspective-1600 py-6 min-h-[660px]">
        {/* Previous Completed Cards Stack in 3D Depth */}
        {APPLICATION_QUESTIONS.slice(0, currentIndex).map((prevQ, idx) => {
          const depth = currentIndex - idx;
          if (depth > 3) return null;

          return (
            <motion.div
              key={prevQ.id}
              onClick={() => {
                setDirection('prev');
                setCurrentIndex(idx);
              }}
              title={`Click to review Question ${prevQ.id}`}
              className="absolute w-full max-w-2xl bg-[#080c18]/90 rounded-2xl border border-cyan-500/25 cursor-pointer select-none pointer-events-auto shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
              style={{
                height: '620px',
                zIndex: 10 - depth,
              }}
              animate={{
                x: -depth * 34 - 18,
                y: -depth * 9,
                z: -depth * 65,
                rotateY: depth * 5.5,
                rotateZ: -depth * 1.8,
                scale: 1 - depth * 0.05,
                opacity: 0.65 - depth * 0.16,
                filter: `blur(${depth * 1.2}px)`,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="p-6 flex items-center justify-between text-xs font-mono text-cyan-300/80 border-b border-cyan-500/10">
                <span className="font-headline text-lg text-cyan-200">
                  QUESTION {prevQ.id.toString().padStart(2, '0')} // COMPLETED
                </span>
                <span className="text-emerald-400 font-mono font-bold">✓ SAVED</span>
              </div>
            </motion.div>
          );
        })}

        {/* Active Focused Card with Physical 3D Swoop Transitions */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentQuestion.id}
            custom={direction}
            variants={{
              enter: (dir: string) => ({
                x: dir === 'next' ? 360 : -360,
                y: 5,
                z: -100,
                rotateY: dir === 'next' ? 30 : -30,
                rotateZ: dir === 'next' ? -4 : 4,
                scale: 0.84,
                opacity: 0,
              }),
              center: {
                x: 0,
                y: 0,
                z: 0,
                rotateY: 0,
                rotateZ: 0,
                scale: 1,
                opacity: 1,
                transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
              },
              exit: (dir: string) => ({
                x: dir === 'next' ? 320 : -320,
                y: -12,
                z: -140,
                rotateY: dir === 'next' ? -26 : 26,
                rotateZ: dir === 'next' ? 7 : -7,
                scale: 0.86,
                opacity: 0.35,
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full flex items-center justify-center z-30"
          >
            <ApplicationCard
              question={currentQuestion}
              value={answers[currentQuestion.key] ?? ''}
              onChange={handleValueChange}
              onNext={handleNext}
              onPrev={handlePrev}
              isFirst={currentIndex === 0}
              isLast={currentIndex === totalQuestions - 1}
              currentIndex={currentIndex}
              totalQuestions={totalQuestions}
              isSubmitting={isSubmitting}
              error={error}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quick Jump Ribbon */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-1.5 max-w-xl">
        {APPLICATION_QUESTIONS.map((q, idx) => {
          const isDone = answers[q.key] !== undefined && answers[q.key] !== '';
          const isCurrent = idx === currentIndex;

          return (
            <button
              key={q.id}
              onClick={() => {
                setDirection(idx > currentIndex ? 'next' : 'prev');
                setCurrentIndex(idx);
              }}
              title={`Question ${q.id}: ${q.title}`}
              className={`w-6 h-6 rounded-md text-[10px] font-mono transition-all duration-200 flex items-center justify-center border ${
                isCurrent
                  ? 'bg-cyan-500 border-cyan-200 text-slate-950 shadow-[0_0_12px_#38bdf8] scale-110 font-bold'
                  : isDone
                  ? 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/60'
                  : 'bg-[#080d1a] border-cyan-500/15 text-slate-600 hover:text-slate-400'
              }`}
            >
              {q.id}
            </button>
          );
        })}
      </div>

      {/* Submission Confirmation Modal */}
      {submissionResult && submissionResult.success && (
        <SubmissionModal
          applicationId={submissionResult.applicationId || 'WA-OFFICIAL'}
          minecraftUsername={String(answers.q1_minecraft_username || '')}
          discordUsername={String(answers.q2_discord_username || '')}
          discordNotified={submissionResult.discordNotified}
          onReset={handleReset}
        />
      )}
    </section>
  );
};
