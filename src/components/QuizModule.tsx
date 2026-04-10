import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Award, ArrowRight } from 'lucide-react';
import { AlgorithmType } from '../utils/types';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

const quizData: Record<AlgorithmType, Question[]> = {
  'binary-search': [
    {
      id: 1,
      text: 'What is the time complexity of Binary Search in the average case?',
      options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
      correctAnswer: 1
    },
    {
      id: 2,
      text: 'Binary Search requires the array to be:',
      options: ['Sorted', 'Unsorted', 'Circular', 'Empty'],
      correctAnswer: 0
    },
    {
      id: 3,
      text: 'If the target is smaller than the middle element, where do we search next?',
      options: ['Right half', 'Left half', 'Nowhere', 'Middle'],
      correctAnswer: 1
    }
  ],
  'stack': [
    {
      id: 1,
      text: 'Which principle does a Stack follow?',
      options: ['FIFO', 'LIFO', 'LILO', 'Random'],
      correctAnswer: 1
    }
  ],
  'linked-list': [],
  'binary-tree': []
};

interface Props {
  conceptId: AlgorithmType;
  questions: Question[];
  onComplete: (score: number) => void;
}

export const QuizModule: React.FC<Props> = ({ conceptId, questions, onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selectedOption === questions[currentIdx].correctAnswer) {
      setScore(score + 1);
    }

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  if (questions.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-xl flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg glass-panel rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-surface-bright">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>

        {!showResult ? (
          <>
            <div className="mb-8">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Question {currentIdx + 1} of {questions.length}</span>
              <h3 className="text-xl font-bold text-on-surface mt-2">{questions[currentIdx].text}</h3>
            </div>

            <div className="space-y-3 mb-8">
              {questions[currentIdx].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedOption(i)}
                  className={`
                    w-full px-6 py-4 rounded-2xl text-left transition-all duration-200 border
                    ${selectedOption === i 
                      ? 'bg-primary/10 border-primary text-primary ring-1 ring-primary/30' 
                      : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white'}
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs ${selectedOption === i ? 'border-primary' : 'border-outline-variant'}`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    {option}
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={selectedOption === null}
              className="w-full btn-primary disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-2"
            >
              Next <ArrowRight size={18} />
            </button>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-20 h-20 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 glow-holographic">
              <Award size={40} className="text-brand-saffron" />
            </div>
            <h2 className="text-3xl font-bold text-brand-gradient font-sacred mb-2">Veda Wisdom Attained!</h2>
            <p className="text-slate-300 mb-8">
              Enlightenment Level: <span className="text-brand-saffron font-bold text-xl">{score} / {questions.length}</span>
            </p>
            
            <button
              onClick={() => onComplete(score)}
              className="btn-primary w-full"
            >
              Back to Visualizer
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
