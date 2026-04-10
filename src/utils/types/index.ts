export type AlgorithmType = 'binary-search' | 'stack' | 'linked-list' | 'binary-tree';

export interface VisualState {
  nodes: {
    id: string | number;
    value: any;
    status: 'default' | 'highlight' | 'active' | 'success' | 'fail' | 'hidden';
    label?: string;
    metadata?: Record<string, any>;
  }[];
  pointers?: {
    id: string;
    from: string | number;
    to: string | number;
    label?: string;
  }[];
  metadata?: Record<string, any>;
}

export interface Step {
  id: number;
  title: string;
  narration: string;
  pseudocodeLine: number;
  visualState: VisualState;
  complexity: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Concept {
  id: AlgorithmType;
  name: string;
  type: string;
  complexity: string;
  description: string;
  pseudocode: string[];
  steps: Step[];
  quiz: QuizQuestion[];
}

export interface AlgorithmProgress {
  conceptId: AlgorithmType;
  lastStep: number;
  completed: boolean;
  quizScore?: number;
  playbackSpeed?: number;
}
