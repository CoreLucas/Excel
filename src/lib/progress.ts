import type { ExerciseQuestion, ProgressState } from '../types/course';

export const PROGRESS_KEY = 'caderno-excel:estudo:v2';

export type ExerciseAnswer = string | number | boolean | string[] | Record<string, string>;

export const createEmptyProgress = (): ProgressState => ({
  exerciseResults: {},
  projectChecklists: {},
});

export const sanitizeProgress = (raw: unknown): ProgressState => {
  const base = createEmptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const candidate = raw as Partial<ProgressState>;

  return {
    ...base,
    exerciseResults:
      candidate.exerciseResults && typeof candidate.exerciseResults === 'object'
        ? candidate.exerciseResults
        : {},
    projectChecklists:
      candidate.projectChecklists && typeof candidate.projectChecklists === 'object'
        ? candidate.projectChecklists
        : {},
    lastVisitedLessonId:
      typeof candidate.lastVisitedLessonId === 'string'
        ? candidate.lastVisitedLessonId
        : undefined,
  };
};

export const loadProgress = (): ProgressState => {
  if (typeof window === 'undefined') return createEmptyProgress();
  try {
    const stored = window.localStorage.getItem(PROGRESS_KEY);
    if (!stored) return createEmptyProgress();
    return sanitizeProgress(JSON.parse(stored));
  } catch {
    return createEmptyProgress();
  }
};

export const persistProgress = (state: ProgressState): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Armazenamento cheio ou bloqueado: a sessão continua funcionando em memória.
  }
};

export const normalizeFormula = (value: string): string =>
  value
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '')
    .replace(/^=/, '')
    .replace(/;/g, ',');

export const isAnswerCorrect = (exercise: ExerciseQuestion, answer: ExerciseAnswer): boolean => {
  switch (exercise.kind) {
    case 'multiple-choice':
    case 'error-spot':
      return Number(answer) === exercise.correctIndex;
    case 'true-false':
      return Boolean(answer) === exercise.correctAnswer;
    case 'formula-complete': {
      if (typeof answer !== 'string') return false;
      const normalized = normalizeFormula(answer);
      return exercise.acceptedAnswers.some(
        (accepted) => normalizeFormula(accepted) === normalized,
      );
    }
    case 'order-steps': {
      if (!Array.isArray(answer)) return false;
      return (
        answer.length === exercise.stepsInOrder.length &&
        answer.every((step, index) => step === exercise.stepsInOrder[index])
      );
    }
    case 'match-pairs': {
      if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return false;
      return exercise.pairs.every((pair) => answer[pair.left] === pair.right);
    }
    default:
      return false;
  }
};

export const answerToStorage = (answer: ExerciseAnswer): string => {
  if (typeof answer === 'string') return answer;
  try {
    return JSON.stringify(answer);
  } catch {
    return String(answer);
  }
};

export const answerFromStorage = (value?: string): ExerciseAnswer | undefined => {
  if (!value) return undefined;
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (/^\d+$/.test(value)) return Number(value);
  if (value.startsWith('[') || value.startsWith('{')) {
    try {
      return JSON.parse(value) as ExerciseAnswer;
    } catch {
      return value;
    }
  }
  return value;
};
