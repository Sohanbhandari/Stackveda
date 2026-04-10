import React from 'react';
import { Step } from '../utils/types';
import { Code, BookOpen, CheckCircle2 } from 'lucide-react';

interface Props {
  step: Step;
  currentIndex: number;
  pseudocode: string[];
}

export const NarrationPanel: React.FC<Props> = ({ step, currentIndex, pseudocode }) => {

  return (
    <div className="p-8 space-y-8 h-full overflow-y-auto custom-scrollbar">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-primary font-bold font-headline text-2xl tracking-tight">{step.title}</span>
          <span className="bg-primary/10 text-primary-fixed px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
            {step.complexity}
          </span>
        </div>
        <p className="text-on-surface-variant text-sm leading-relaxed opacity-80">
          Learn the mechanics of efficiency through automated visual logic.
        </p>
      </div>

      {/* Progress */}
      <div className="bg-surface-container-highest/50 p-4 rounded-2xl border border-white/5 flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-[10px] text-outline uppercase tracking-widest font-black">Progress</span>
          <span className="text-on-surface font-headline font-bold text-sm">Step {currentIndex + 1}</span>
        </div>
        <div className="flex-1 h-1.5 bg-surface-bright rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ease-out" 
            style={{ width: `${((currentIndex + 1) / 10) * 100}%` }}
          />
        </div>
      </div>

      {/* Pseudocode */}
      <div className="bg-surface-container-highest rounded-2xl overflow-hidden border border-white/5">
        <div className="bg-surface-bright/50 px-4 py-2 border-b border-white/5 flex items-center justify-between">
          <span className="text-[10px] font-black text-outline uppercase tracking-widest flex items-center gap-2">
            <Code size={12} />
            Pseudocode
          </span>
        </div>
        <div className="p-5 font-mono text-xs space-y-1.5">
          {pseudocode.map((line, i) => (
            <div 
              key={i} 
              className={`
                transition-all duration-300 rounded px-2 py-0.5
                ${step.pseudocodeLine === i ? 'bg-primary/20 text-primary ring-1 ring-primary/30 font-bold translate-x-1' : 'text-on-surface-variant opacity-40'}
              `}
            >
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* Narration Story */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-brand-saffron">
          <BookOpen size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest font-sacred">Ancient Lore</span>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-primary relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-5">
            <CheckCircle2 size={40} />
          </div>
          <p className="text-sm text-on-surface leading-relaxed font-medium">
            {step.narration}
          </p>
        </div>
      </div>
    </div>
  );
};
