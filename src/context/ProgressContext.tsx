import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ExerciseQuestion, ProgressState } from '../types/course';
import {
  answerToStorage,
  createEmptyProgress,
  loadProgress,
  persistProgress,
} from '../lib/progress';

interface ProgressContextValue {
  state: ProgressState;
  recordExercise: (exercise: ExerciseQuestion, solved: boolean, answer: unknown) => void;
  toggleProjectStep: (projectId: string, stepId: string) => void;
  setLastVisited: (lessonId: string) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    persistProgress(state);
  }, [state]);

  const recordExercise = useCallback(
    (exercise: ExerciseQuestion, solved: boolean, answer: unknown) => {
      setState((current) => {
        const previous = current.exerciseResults[exercise.id];
        return {
          ...current,
          exerciseResults: {
            ...current.exerciseResults,
            [exercise.id]: {
              attempts: (previous?.attempts ?? 0) + 1,
              solved: previous?.solved || solved,
              lastAnswer: answerToStorage(answer as never),
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [],
  );

  const toggleProjectStep = useCallback((projectId: string, stepId: string) => {
    setState((current) => {
      const done = current.projectChecklists[projectId] ?? [];
      const next = done.includes(stepId)
        ? done.filter((id) => id !== stepId)
        : [...done, stepId];
      return {
        ...current,
        projectChecklists: { ...current.projectChecklists, [projectId]: next },
      };
    });
  }, []);

  const setLastVisited = useCallback((lessonId: string) => {
    setState((current) =>
      current.lastVisitedLessonId === lessonId
        ? current
        : { ...current, lastVisitedLessonId: lessonId },
    );
  }, []);

  const resetProgress = useCallback(() => {
    setState(createEmptyProgress());
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      recordExercise,
      toggleProjectStep,
      setLastVisited,
      resetProgress,
    }),
    [state, recordExercise, toggleProjectStep, setLastVisited, resetProgress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgress = (): ProgressContextValue => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress precisa estar dentro de ProgressProvider.');
  }
  return context;
};
