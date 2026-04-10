import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VisualState } from '../utils/types';

interface Props {
  state: VisualState;
  type: string;
}

export const VisualizationEngine: React.FC<Props> = ({ state, type }) => {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-8 relative min-h-[400px]">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          {type === 'binary-search' && (
            <motion.div 
              layout
              className="flex flex-wrap justify-center gap-3"
            >
              {state.nodes.map((node) => (
                <motion.div
                  key={node.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: node.status === 'hidden' ? 0.2 : 1, 
                    scale: node.status === 'active' ? 1.1 : 1,
                    backgroundColor: node.status === 'active' ? 'rgba(83, 221, 252, 0.2)' : 
                                    node.status === 'success' ? 'rgba(34, 197, 94, 0.2)' :
                                    node.status === 'fail' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(25, 37, 64, 1)'
                  }}
                  className={`
                    w-14 h-16 rounded-xl border flex flex-col items-center justify-center transition-colors duration-300
                    ${node.status === 'active' ? 'border-primary ring-2 ring-primary/20' : 
                      node.status === 'success' ? 'border-green-500' :
                      node.status === 'fail' ? 'border-red-500' : 'border-outline-variant/30'}
                  `}
                >
                  <span className={`text-lg font-bold ${node.status === 'active' ? 'text-primary' : 'text-on-surface'}`}>
                    {node.value}
                  </span>
                  {node.label && (
                    <span className="absolute -top-6 text-[10px] font-bold uppercase tracking-widest text-primary">
                      {node.label}
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {type === 'stack' && (
            <motion.div className="flex flex-col-reverse items-center gap-2 border-b-4 border-outline-variant/30 px-8 pb-2 rounded-b-xl min-w-[150px]">
              {state.nodes.map((node, i) => (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  className={`
                    w-32 h-12 rounded-lg border flex items-center justify-center font-bold text-lg
                    ${node.status === 'active' ? 'bg-primary/20 border-primary text-primary' : 'bg-surface-container-highest border-outline-variant/30'}
                  `}
                >
                  {node.value}
                </motion.div>
              ))}
              {state.nodes.length === 0 && (
                <div className="h-48 flex items-center justify-center text-outline text-xs uppercase tracking-widest">
                  Empty Stack
                </div>
              )}
            </motion.div>
          )}

          {type === 'linked-list' && (
            <motion.div className="flex items-center gap-4">
              {state.nodes.map((node, i) => (
                <React.Fragment key={node.id}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`
                      w-16 h-16 rounded-2xl border-2 flex flex-col items-center justify-center
                      ${node.status === 'active' ? 'border-primary bg-primary/10' : 'border-outline-variant/30 bg-surface-container-low'}
                    `}
                  >
                    <span className="font-bold">{node.value}</span>
                    {node.label && <span className="text-[10px] text-primary font-bold uppercase mt-1">{node.label}</span>}
                  </motion.div>
                  {i < state.nodes.length - 1 && (
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: 40 }}
                      className="h-1 bg-outline-variant/30 relative"
                    >
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-l-8 border-l-outline-variant/30" />
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          )}

          {type === 'binary-tree' && (
            <div className="relative w-full h-[300px] flex items-center justify-center">
              {state.nodes.map((node) => {
                const { x = 0, y = 0 } = node.metadata || {};
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ 
                      left: `calc(50% + ${x * 60}px)`, 
                      top: `${y * 80}px`,
                      position: 'absolute'
                    }}
                    className={`
                      w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-500
                      ${node.status === 'active' ? 'border-primary bg-primary/20 text-primary scale-110 glow-primary' : 
                        node.status === 'success' ? 'border-secondary bg-secondary/10 text-secondary' : 'border-outline-variant/30 bg-surface-container-low'}
                    `}
                  >
                    {node.value}
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
