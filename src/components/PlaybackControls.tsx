  import React from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  ArrowLeftToLine, 
  ArrowRightToLine 
} from 'lucide-react';

interface Props {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  currentStep: number;
  totalSteps: number;
  speed: number;
  onSpeedChange: (speed: number) => void;
}

export const PlaybackControls: React.FC<Props> = ({
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  onReset,
  currentStep,
  totalSteps,
  speed,
  onSpeedChange
}) => {
  return (
    <div className="w-full max-w-2xl glass-panel rounded-3xl p-4 mb-8 flex items-center gap-6 shadow-2xl border border-white/10">
      <div className="flex items-center gap-2">
        <button 
          onClick={onReset}
          className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          <ArrowLeftToLine size={20} />
        </button>
        <button 
          onClick={onPrev}
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-white/5 transition-colors"
        >
          <SkipBack size={20} />
        </button>
        <button 
          onClick={onTogglePlay}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-gold via-brand-saffron to-brand-gold flex items-center justify-center text-slate-950 shadow-lg shadow-brand-gold/20 hover:scale-105 active:scale-95 transition-transform"
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
        </button>
        <button 
          onClick={onNext}
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-white/5 transition-colors"
        >
          <SkipForward size={20} />
        </button>
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:bg-white/5 transition-colors">
          <ArrowRightToLine size={20} />
        </button>
      </div>

      <div className="h-8 w-px bg-white/10" />

      <div className="flex-1 flex items-center gap-8">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1 px-1">
            <span className="text-[10px] text-outline font-bold uppercase tracking-widest">Speed</span>
            <span className="text-[10px] text-brand-gold font-bold">{speed.toFixed(1)}x</span>
          </div>
          <input 
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={speed}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            className="w-full h-1 bg-surface-bright rounded-lg appearance-none cursor-pointer accent-brand-gold"
          />
        </div>
        
        <div className="bg-surface-bright/50 px-5 py-2 rounded-xl text-center min-w-[100px] border border-white/5">
          <p className="text-[10px] text-outline font-bold uppercase tracking-widest">Step</p>
          <p className="text-sm font-black text-on-surface font-headline">
            {currentStep + 1} <span className="text-outline font-medium">/</span> {totalSteps}
          </p>
        </div>
      </div>
    </div>
  );
};
