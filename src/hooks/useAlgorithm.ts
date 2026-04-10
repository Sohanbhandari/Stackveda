import { useState, useEffect, useCallback, useRef } from 'react';
import { Step, AlgorithmType } from '../utils/types';

interface UseAlgorithmProps {
  initialSteps: Step[];
  initialIndex?: number;
  initialSpeed?: number;
  onComplete?: () => void;
  onStepChange?: (index: number) => void;
}

export const useAlgorithm = ({ 
  initialSteps, 
  initialIndex = 0, 
  initialSpeed = 1.5, 
  onComplete,
  onStepChange
}: UseAlgorithmProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);
  const [steps, setSteps] = useState<Step[]>(initialSteps);
  
  const timerRef = useRef<any>(null);

  const totalSteps = steps.length;
  const currentStep = steps[currentStepIndex];

  const nextStep = useCallback(() => {
    setCurrentStepIndex((prev) => {
      if (prev < totalSteps - 1) {
        const next = prev + 1;
        if (onStepChange) onStepChange(next);
        return next;
      }
      setIsPlaying(false);
      if (onComplete) onComplete();
      return prev;
    });
  }, [totalSteps, onComplete, onStepChange]);

  const prevStep = useCallback(() => {
    setCurrentStepIndex((prev) => {
      const next = Math.max(0, prev - 1);
      if (onStepChange) onStepChange(next);
      return next;
    });
  }, [onStepChange]);

  const reset = useCallback(() => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  useEffect(() => {
    if (isPlaying && currentStepIndex < totalSteps - 1) {
      timerRef.current = setTimeout(() => {
        nextStep();
      }, (1 / speed) * 1000);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentStepIndex, speed, totalSteps, nextStep]);

  return {
    currentStepIndex,
    currentStep,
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
  };
};
