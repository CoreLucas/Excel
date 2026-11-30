export type OriginStatus =
  | 'original-adaptado'
  | 'adaptacao-didatica'
  | 'complemento-criado';

export type PhaseId = 'fase-1' | 'fase-2' | 'fase-3' | 'fase-4';

export type ModuleId = 'mod-1' | 'mod-2' | 'mod-3' | 'mod-4';

export interface CoursePhase {
  id: PhaseId;
  order: number;
  slug: string;
  title: string;
  shortTitle: string;
  status: 'ativa' | 'em-breve';
  summary: string;
  description: string;
  topicsPreview?: string[];
}

export type LabType =
  | 'interface-map'
  | 'cell-input'
  | 'format-basic'
  | 'number-formats'
  | 'hide-columns'
  | 'precedence-lab'
  | 'reference-drag'
  | 'absolute-ref'
  | 'paste-special'
  | 'rpa-calc'
  | 'consolidation'
  | 'app-menu'
  | 'autofill-sim'
  | 'conditional-format'
  | 'validation-sim'
  | 'freeze-protect';

export type ExerciseQuestion =
  | {
      id: string;
      lessonId: string;
      kind: 'multiple-choice';
      objective: string;
      prompt: string;
      contextGrid?: {
        headers: string[];
        rows: (string | number)[][];
      };
      options: string[];
      correctIndex: number;
      hints: string[];
      explanation: string;
      sourceRef: string;
    }
  | {
      id: string;
      lessonId: string;
      kind: 'true-false';
      objective: string;
      prompt: string;
      correctAnswer: boolean;
      hints: string[];
      explanation: string;
      sourceRef: string;
    }
  | {
      id: string;
      lessonId: string;
      kind: 'formula-complete';
      objective: string;
      prompt: string;
      cellTarget: string;
      prefix?: string;
      acceptedAnswers: string[];
      placeholder: string;
      contextGrid?: {
        headers: string[];
        rows: (string | number)[][];
      };
      hints: string[];
      explanation: string;
      sourceRef: string;
    }
  | {
      id: string;
      lessonId: string;
      kind: 'error-spot';
      objective: string;
      prompt: string;
      brokenFormula: string;
      options: string[];
      correctIndex: number;
      hints: string[];
      explanation: string;
      sourceRef: string;
    }
  | {
      id: string;
      lessonId: string;
      kind: 'order-steps';
      objective: string;
      prompt: string;
      stepsInOrder: string[];
      hints: string[];
      explanation: string;
      sourceRef: string;
    }
  | {
      id: string;
      lessonId: string;
      kind: 'match-pairs';
      objective: string;
      prompt: string;
      pairs: { left: string; right: string }[];
      hints: string[];
      explanation: string;
      sourceRef: string;
    };

export interface MaterialLink {
  id: string;
  title: string;
  kind: 'original' | 'practice' | 'complement';
  href: string;
  originalRepoPath: string;
  sheets: string[];
  description: string;
  sectionLabel: string;
}

export interface LessonBlock {
  title: string;
  paragraphs: string[];
  codeOrFormula?: string;
  note?: string;
  list?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Lesson {
  id: string;
  moduleId: ModuleId;
  code: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  prerequisites: string[];
  originStatus: OriginStatus;
  originFiles: string[];
  objective: string;
  context: string;
  explanation: LessonBlock[];
  demonstration: {
    title: string;
    summary: string;
    steps: { label: string; detail: string; formula?: string; result?: string }[];
  };
  guidedPractice: {
    title: string;
    intro: string;
    steps: string[];
  };
  labType: LabType;
  exerciseIds: string[];
  summaryPoints: string[];
  commonMistakes: string[];
  completionCriterion: string;
  materialIds: string[];
}

export interface CourseModule {
  id: ModuleId;
  phaseId: PhaseId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  sourceSection: string;
  lessonIds: string[];
}

export interface ProjectStep {
  id: string;
  title: string;
  sheet: string;
  instructions: string[];
  formulasExpected?: { cell: string; ptFormula: string; enFormula: string; result: string }[];
}

export interface CourseProject {
  id: string;
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  featured?: boolean;
  estimatedMinutes: number;
  originStatus: OriginStatus;
  originFiles: string[];
  context: string;
  objective: string;
  legalNotice?: string;
  materialsNeeded: string[];
  requirements: string[];
  steps: ProjectStep[];
  evaluationCriteria: string[];
}

export interface ExerciseResult {
  attempts: number;
  solved: boolean;
  lastAnswer?: string;
  updatedAt: string;
}

export interface ProgressState {
  exerciseResults: Record<string, ExerciseResult>;
  projectChecklists: Record<string, string[]>;
  lastVisitedLessonId?: string;
}