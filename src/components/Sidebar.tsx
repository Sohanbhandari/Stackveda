import React from 'react';
import { useAlgorithmContext } from '../utils/context/AlgorithmContext';
import { AlgorithmType } from '../utils/types';
import { 
  Search, 
  Layers, 
  Link as LinkIcon, 
  Share2, 
  LayoutDashboard,
  CheckCircle2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const concepts: { id: AlgorithmType; name: string; icon: any }[] = [
  { id: 'binary-search', name: 'Binary Search', icon: Search },
  { id: 'stack', name: 'Stack Operations', icon: Layers },
  { id: 'linked-list', name: 'Linked List', icon: LinkIcon },
  { id: 'binary-tree', name: 'Tree Traversal', icon: Share2 },
];

export const Sidebar: React.FC = () => {
  const { selectedConcept, setSelectedConcept, progress } = useAlgorithmContext();

  return (
    <aside className="fixed left-0 top-16 bottom-0 hidden lg:flex flex-col h-screen w-64 border-r border-white/5 bg-slate-900/80 font-body">
      <div className="p-6">
        <h2 className="text-xl font-bold text-brand-gradient font-sacred tracking-tight">Digital Gurukul</h2>
        <p className="text-[10px] uppercase tracking-widest text-brand-saffron font-black opacity-80">Ancient Wisdom. Modern Algorithms.</p>
      </div>
      
      <nav className="flex-1 px-2 space-y-1">
        <button 
          onClick={() => setSelectedConcept(null)}
          className={cn(
            "flex items-center gap-3 w-full px-4 py-3 transition-all rounded-lg",
            !selectedConcept ? "bg-primary/10 text-primary" : "text-slate-400 hover:bg-white/5 hover:text-white"
          )}
        >
          <LayoutDashboard size={18} />
          <span className="text-sm font-medium">Dashboard</span>
        </button>

        <div className="py-2 px-4">
          <p className="text-[10px] uppercase tracking-widest text-outline font-bold mb-4">Concepts</p>
          <div className="space-y-1">
            {concepts.map((concept) => {
              const Icon = concept.icon;
              const isActive = selectedConcept === concept.id;
              const isCompleted = progress[concept.id].completed;
              
              return (
                <button
                  key={concept.id}
                  onClick={() => setSelectedConcept(concept.id)}
                  className={cn(
                    "flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all duration-200 group",
                    isActive 
                      ? "bg-primary/10 text-primary border-l-4 border-primary" 
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={cn("transition-colors", isActive ? "text-primary" : "group-hover:text-white")} />
                    <span className="text-sm font-medium">{concept.name}</span>
                  </div>
                  {isCompleted && <CheckCircle2 size={14} className="text-primary" />}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="p-6 mt-auto">
        <div className="bg-surface-bright/30 rounded-2xl p-4 border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Total Progress</span>
            <span className="text-[10px] font-bold text-primary">60%</span>
          </div>
          <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
            <div className="h-full w-[60%] bg-gradient-to-r from-primary to-secondary glow-primary" />
          </div>
        </div>
      </div>
    </aside>
  );
};
