import React from 'react';
import { Settings, User, Bell } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-8 h-18">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-10 h-10 bg-gradient-to-br from-brand-gold via-brand-saffron to-brand-gold rounded-xl flex items-center justify-center transition-all duration-500 glow-holographic group-hover:rotate-12">
          <span className="text-slate-950 font-sacred font-bold text-2xl">S</span>
        </div>
        <div className="text-3xl font-bold text-brand-gradient font-sacred tracking-tight">
          StackVeda
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        {['Explore', 'Community', 'Visualizer', 'Resources'].map((item) => (
          <button 
            key={item}
            className={`text-sm font-bold font-headline tracking-tight transition-all duration-300 ${
              item === 'Visualizer' ? 'text-primary' : 'text-slate-400 hover:text-white'
            }`}
          >
            {item}
            {item === 'Visualizer' && <div className="h-0.5 w-full bg-primary mt-0.5" />}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-white transition-colors">
          <Bell size={20} />
        </button>
        <button className="p-2 text-slate-400 hover:text-white transition-colors">
          <Settings size={20} />
        </button>
        <div className="h-9 w-9 rounded-full bg-surface-bright flex items-center justify-center border border-outline-variant/30 overflow-hidden ml-2">
          <User size={20} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
};
