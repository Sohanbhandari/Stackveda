import React from 'react';
import { Sparkles, Play, Target, Users, BookOpen } from 'lucide-react';

export const HomeHero: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-12 animate-fade-in">
      <div className="text-center max-w-3xl space-y-6">
        <h1 className="text-6xl font-bold text-brand-gradient font-sacred tracking-tight leading-tight">
          Enter StackVeda — the Digital Gurukul for Algorithms
        </h1>
        <p className="text-xl text-slate-300 font-body leading-relaxed max-w-2xl mx-auto">
          Where timeless Indian wisdom meets modern Data Structures. 
          Master complex logic through the lens of ancient storytelling and 
          interactive visualization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {[
          { 
            title: 'Ancient Folktales', 
            desc: 'Step-by-step narratives inspired by the Vedas',
            icon: Sparkles,
            color: 'text-brand-saffron'
          },
          { 
            title: 'Sage Persistence', 
            desc: 'Self-paced control to master every algorithmic step',
            icon: Play,
            color: 'text-brand-gold'
          },
          { 
            title: 'Tangible Dharma', 
            desc: 'Interactive visual aids bringing concepts to life',
            icon: Target,
            color: 'text-brand-cyan'
          },
          { 
            title: 'Gurukul Wisdom', 
            desc: 'Supporting diverse learning paths for all seekers',
            icon: Users,
            color: 'text-brand-gold'
          }
        ].map((feature, i) => (
          <div 
            key={i}
            className="p-6 rounded-3xl bg-surface-container-low border border-white/5 hover:border-primary/20 transition-all group"
          >
            <feature.icon className={`mb-4 ${feature.color} group-hover:scale-110 transition-transform`} size={32} />
            <h3 className="text-lg font-bold text-slate-100 mb-2">{feature.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-surface-bright/20 backdrop-blur-md border border-brand-gold/20 rounded-3xl p-8 max-w-4xl w-full relative overflow-hidden group">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl group-hover:bg-brand-saffron/20 transition-all duration-700" />
        <div className="flex items-center gap-4 mb-6">
          <BookOpen className="text-brand-saffron" size={28} />
          <h2 className="text-2xl font-bold text-brand-gradient font-sacred">Your Path to Mastery</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-300 text-sm leading-relaxed">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-saffron mt-1.5 shrink-0 shadow-[0_0_8px_#FF9933]" />
              <p><span className="text-brand-saffron font-bold">Divine Control:</span> Like a sage navigating the stars, use the start, pause, and reset controls to guide the algorithmic flow at your own spiritual pace.</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-saffron mt-1.5 shrink-0 shadow-[0_0_8px_#FF9933]" />
              <p><span className="text-brand-saffron font-bold">Seeker's Journey:</span> Select your concept, immerse in the narrative, and witness the manifestation of logic through sacred geometry.</p>
            </div>
          </div>
          <div className="bg-slate-950/40 rounded-2xl p-6 border border-white/5 italic text-slate-400">
            "As the Panchatantra wisdom teaches, the true learner does not merely observe, but guides the story until the truth is revealed in its simplest form."
          </div>
        </div>
      </div>
    </div>
  );
};
