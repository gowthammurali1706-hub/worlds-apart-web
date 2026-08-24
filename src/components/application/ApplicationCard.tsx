'use client';

import React, { useRef, useEffect } from 'react';
import { ApplicationQuestion } from '@/lib/types';
import { QuestionVisual } from './QuestionVisual';
import { ArrowRight, ArrowLeft, Send, Check, AlertCircle } from 'lucide-react';

interface ApplicationCardProps {
  question: ApplicationQuestion;
  value: string | number | boolean;
  onChange: (val: any) => void;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
  currentIndex: number;
  totalQuestions: number;
  isSubmitting?: boolean;
  error?: string | null;
}

export const ApplicationCard: React.FC<ApplicationCardProps> = ({
  question,
  value,
  onChange,
  onNext,
  onPrev,
  isFirst,
  isLast,
  totalQuestions,
  isSubmitting = false,
  error = null,
}) => {
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    // Only focus if preventScroll is supported to prevent jumping to bottom on initial load
    if (inputRef.current && question.type !== 'yes_no') {
      try {
        inputRef.current.focus({ preventScroll: true });
      } catch (e) {
        // ignore
      }
    }
  }, [question.id, question.type]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && question.type !== 'textarea') {
      e.preventDefault();
      onNext();
    }
  };

  return (
    <div
      className={`w-full max-w-2xl bg-[#070a14]/95 backdrop-blur-2xl rounded-2xl border ${
        error
          ? 'border-red-500/80 shadow-[0_0_30px_rgba(239,68,68,0.3)]'
          : 'border-cyan-500/35 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_35px_-5px_rgba(56,189,248,0.3)]'
      } p-6 sm:p-8 flex flex-col justify-between relative select-text`}
      style={{ minHeight: '620px' }}
    >
      {/* Top Section: Themed Visual Badge */}
      <div>
        <QuestionVisual
          theme={question.visualTheme}
          questionNumber={question.id}
          category={question.category}
        />

        {/* Center Section: Question Header & Subtitle */}
        <div className="mt-6 mb-4 space-y-2 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono tracking-widest text-cyan-400 font-bold uppercase drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">
              QUESTION {question.id.toString().padStart(2, '0')} OF {totalQuestions}
            </span>
            <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 px-2.5 py-0.5 rounded border border-cyan-500/30">
              {question.category}
            </span>
          </div>

          <h2 className="font-headline text-3xl sm:text-4xl text-[#f8fafc] leading-tight tracking-wide">
            {question.title}
          </h2>

          {question.subtitle && (
            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              {question.subtitle}
            </p>
          )}

          {question.hint && (
            <p className="text-cyan-300/80 text-xs font-mono italic">
              Hint: {question.hint}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Section: Inputs & Navigation */}
      <div className="mt-4 space-y-6">
        {/* Input Types */}
        <div className="w-full">
          {/* 1. Single Line Text & Email Input */}
          {(question.type === 'text' || question.type === 'email') && (
            <div className="relative">
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                type={question.type === 'email' ? 'email' : 'text'}
                value={String(value || '')}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={question.placeholder || (question.type === 'email' ? 'e.g. yourname@gmail.com' : 'Enter your response...')}
                className="w-full px-5 py-4 rounded-xl bg-[#0b1020] border border-cyan-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 text-white placeholder-slate-500 text-base font-medium outline-none transition-all duration-200"
              />
            </div>
          )}

          {/* 2. Number Input */}
          {question.type === 'number' && (
            <div className="relative">
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                type="number"
                value={value !== undefined ? String(value) : ''}
                onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
                onKeyDown={handleKeyDown}
                placeholder={question.placeholder || 'Enter number...'}
                className="w-full px-5 py-4 rounded-xl bg-[#0b1020] border border-cyan-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 text-white placeholder-slate-500 text-base font-medium outline-none transition-all duration-200"
              />
            </div>
          )}

          {/* 3. Textarea Input */}
          {question.type === 'textarea' && (
            <div className="relative">
              <textarea
                ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                rows={isLast ? 5 : 4}
                value={String(value || '')}
                onChange={(e) => onChange(e.target.value)}
                placeholder={question.placeholder || 'Type your detailed response here...'}
                className="w-full px-5 py-4 rounded-xl bg-[#0b1020] border border-cyan-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 text-white placeholder-slate-500 text-sm sm:text-base font-normal leading-relaxed outline-none transition-all duration-200 resize-none"
              />
              <div className="text-right text-[11px] font-mono text-slate-500 mt-1">
                {String(value || '').length} characters
              </div>
            </div>
          )}

          {/* 4. YES / NO Buttons */}
          {question.type === 'yes_no' && (
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onChange('YES')}
                className={`py-5 px-6 rounded-xl font-headline text-2xl tracking-wider transition-all duration-300 flex items-center justify-center gap-3 border ${
                  value === 'YES'
                    ? 'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 border-cyan-300 text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.7)] scale-[1.02] font-black'
                    : 'bg-[#0b1020] border-cyan-500/30 text-slate-300 hover:border-cyan-400 hover:text-white'
                }`}
              >
                {value === 'YES' && <Check className="w-5 h-5 text-slate-950 font-bold" />}
                <span>YES</span>
              </button>

              <button
                type="button"
                onClick={() => onChange('NO')}
                className={`py-5 px-6 rounded-xl font-headline text-2xl tracking-wider transition-all duration-300 flex items-center justify-center gap-3 border ${
                  value === 'NO'
                    ? 'bg-gradient-to-r from-slate-900 to-blue-950 border-cyan-500 text-white shadow-[0_0_25px_rgba(0,0,0,0.8)] scale-[1.02]'
                    : 'bg-[#0b1020] border-cyan-500/30 text-slate-300 hover:border-cyan-400 hover:text-white'
                }`}
              >
                <span>NO</span>
              </button>
            </div>
          )}
        </div>

        {/* Error Notification */}
        {error && (
          <div className="flex items-center gap-2 text-red-400 text-xs font-mono bg-red-950/40 p-2.5 rounded-lg border border-red-500/30">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Bottom Actions Bar (NEXT on bottom-left) */}
        <div className="pt-4 border-t border-cyan-500/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onNext}
              disabled={isSubmitting}
              className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-xs font-mono tracking-widest uppercase transition-all duration-300 bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-slate-950 shadow-[0_0_25px_rgba(56,189,248,0.5)] hover:shadow-[0_0_40px_rgba(56,189,248,0.8)] border border-cyan-300 disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5 active:scale-95 font-bold"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-slate-950/40 border-t-slate-950 animate-spin" />
                  <span>TRANSMITTING...</span>
                </>
              ) : isLast ? (
                <>
                  <span>SUBMIT APPLICATION</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              ) : (
                <>
                  <span>NEXT</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform font-bold" />
                </>
              )}
            </button>

            <span className="text-[11px] font-mono text-slate-500 hidden sm:inline-block">
              {question.type === 'textarea' ? 'Shift+Enter for newline' : 'Press Enter ↵'}
            </span>
          </div>

          {!isFirst && (
            <button
              type="button"
              onClick={onPrev}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-cyan-500/20 bg-cyan-950/20 hover:bg-cyan-900/30 hover:border-cyan-400 text-cyan-300 hover:text-white text-xs font-mono tracking-wider transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>PREVIOUS</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
