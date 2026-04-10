import React, { createContext, useContext, useState, useEffect } from 'react';
import { AlgorithmType, AlgorithmProgress, Concept } from '../types';

// Importing JSON data
import binarySearchData from '../../data/binary-search.json';
import stackData from '../../data/stack.json';
import linkedListData from '../../data/linked-list.json';
import binaryTreeData from '../../data/binary-tree.json';

const allConcepts: Record<AlgorithmType, Concept> = {
  'binary-search': binarySearchData as Concept,
  'stack': stackData as Concept,
  'linked-list': linkedListData as Concept,
  'binary-tree': binaryTreeData as Concept,
};

interface AlgorithmContextType {
  selectedConcept: AlgorithmType | null;
  setSelectedConcept: (concept: AlgorithmType | null) => void;
  progress: Record<AlgorithmType, AlgorithmProgress>;
  updateProgress: (conceptId: AlgorithmType, updates: Partial<AlgorithmProgress>) => void;
  globalSpeed: number;
  setGlobalSpeed: (speed: number) => void;
  currentConcept: Concept | null;
}

const AlgorithmContext = createContext<AlgorithmContextType | undefined>(undefined);

export const AlgorithmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedConcept, setSelectedConcept] = useState<AlgorithmType | null>(() => {
    const saved = localStorage.getItem('dsa-last-concept');
    return (saved as AlgorithmType) || 'binary-search';
  });
  
  const [globalSpeed, setGlobalSpeed] = useState<number>(() => {
    const saved = localStorage.getItem('dsa-global-speed');
    return saved ? parseFloat(saved) : 1.5;
  });

  const [progress, setProgress] = useState<Record<AlgorithmType, AlgorithmProgress>>(() => {
    const saved = localStorage.getItem('dsa-progress');
    return saved ? JSON.parse(saved) : {
      'binary-search': { conceptId: 'binary-search', lastStep: 0, completed: false },
      'stack': { conceptId: 'stack', lastStep: 0, completed: false },
      'linked-list': { conceptId: 'linked-list', lastStep: 0, completed: false },
      'binary-tree': { conceptId: 'binary-tree', lastStep: 0, completed: false },
    };
  });

  useEffect(() => {
    localStorage.setItem('dsa-progress', JSON.stringify(progress));
    if (selectedConcept) localStorage.setItem('dsa-last-concept', selectedConcept);
    localStorage.setItem('dsa-global-speed', globalSpeed.toString());
  }, [progress, selectedConcept, globalSpeed]);

  const updateProgress = (conceptId: AlgorithmType, updates: Partial<AlgorithmProgress>) => {
    setProgress((prev) => ({
      ...prev,
      [conceptId]: { ...prev[conceptId], ...updates },
    }));
  };

  const currentConcept = selectedConcept ? allConcepts[selectedConcept] : null;

  return (
    <AlgorithmContext.Provider value={{ 
      selectedConcept, 
      setSelectedConcept, 
      progress, 
      updateProgress,
      globalSpeed,
      setGlobalSpeed,
      currentConcept
    }}>
      {children}
    </AlgorithmContext.Provider>
  );
};

export const useAlgorithmContext = () => {
  const context = useContext(AlgorithmContext);
  if (!context) throw new Error('useAlgorithmContext must be used within AlgorithmProvider');
  return context;
};
