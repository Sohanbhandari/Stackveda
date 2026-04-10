import React, { useMemo, useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { VisualizationEngine } from './components/VisualizationEngine';
import { PlaybackControls } from './components/PlaybackControls';
import { NarrationPanel } from './components/NarrationPanel';
import { AlgorithmProvider, useAlgorithmContext } from './utils/context/AlgorithmContext';
import { useAlgorithm } from './hooks/useAlgorithm';
import { QuizModule } from './components/QuizModule';
import { HomeHero } from './components/HomeHero';

const AppContent: React.FC = () => {
  const { 
    selectedConcept, 
    updateProgress, 
    progress, 
    globalSpeed, 
    setGlobalSpeed,
    currentConcept
  } = useAlgorithmContext();
  
  const [showQuiz, setShowQuiz] = useState(false);

  // Default to empty steps if no concept is selected
  const initialSteps = useMemo(() => currentConcept?.steps || [], [currentConcept]);

  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    isPlaying,
    speed,
    setSpeed,
    nextStep,
    prevStep,
    reset,
    togglePlay,
    setSteps,
    setCurrentStepIndex
  } = useAlgorithm(
    { 
      initialSteps,
      initialIndex: selectedConcept ? (progress[selectedConcept]?.lastStep || 0) : 0,
      initialSpeed: globalSpeed,
      onComplete: () => {
        if (selectedConcept) {
          updateProgress(selectedConcept, { completed: true });
          setShowQuiz(true);
        }
      },
      onStepChange: (index) => {
        if (selectedConcept) {
          updateProgress(selectedConcept, { lastStep: index });
        }
      }
    }
  );

  useEffect(() => {
    setSpeed(globalSpeed);
  }, [globalSpeed, setSpeed]);

  useEffect(() => {
    setSteps(initialSteps);
    if (selectedConcept) {
      setCurrentStepIndex(progress[selectedConcept]?.lastStep || 0);
    }
  }, [initialSteps, setSteps, setCurrentStepIndex, selectedConcept, progress]);

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Navbar />
      <Sidebar />
      
      <main className="lg:pl-64 pt-16 min-h-screen flex flex-col">
        {!selectedConcept ? (
          <HomeHero />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
            {/* Left Panel: Narration */}
            <section className="lg:col-span-4 border-r border-outline-variant/15 bg-surface-container-low overflow-y-auto">
              {currentStep && (
                <NarrationPanel 
                  step={currentStep} 
                  currentIndex={currentStepIndex} 
                  pseudocode={currentConcept?.pseudocode || []}
                />
              )}
            </section>

            {/* Right Panel: Visualization */}
            <section className="lg:col-span-8 bg-background relative flex flex-col items-center">
              {currentStep && (
                <VisualizationEngine state={currentStep.visualState} type={currentConcept?.type || 'array'} />
              )}
              
              <PlaybackControls 
                isPlaying={isPlaying}
                onTogglePlay={togglePlay}
                onNext={nextStep}
                onPrev={prevStep}
                onReset={reset}
                currentStep={currentStepIndex}
                totalSteps={totalSteps}
                speed={speed}
                onSpeedChange={(v) => {
                  setSpeed(v);
                  setGlobalSpeed(v);
                }}
              />
            </section>
          </div>
        )}

        {showQuiz && selectedConcept && currentConcept && (
          <QuizModule 
            conceptId={selectedConcept} 
            questions={currentConcept.quiz}
            onComplete={(score: number) => {
              updateProgress(selectedConcept, { quizScore: score });
              setShowQuiz(false);
              reset();
            }} 
          />
        )}
        
        <footer className="mt-auto py-8 px-8 border-t border-white/5 bg-slate-950/40 text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="text-xl font-bold text-brand-gradient font-sacred">StackVeda</div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
              Ancient Wisdom. Modern Algorithms.
            </p>
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent mt-2" />
          </div>
        </footer>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AlgorithmProvider>
      <AppContent />
    </AlgorithmProvider>
  );
};

export default App;
