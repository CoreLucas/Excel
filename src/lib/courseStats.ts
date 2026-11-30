import type { CourseProject, Lesson, ProgressState } from '../types/course';
import { exercises } from '../content/exercises';

export const lessonExerciseStats = (state: ProgressState, lesson: Lesson) => {
  const lessonExercises = exercises.filter((exercise) => exercise.lessonId === lesson.id);
  const solved = lessonExercises.filter(
    (exercise) => state.exerciseResults[exercise.id]?.solved,
  ).length;
  return {
    total: lessonExercises.length,
    solved,
    allSolved: lessonExercises.length > 0 && solved === lessonExercises.length,
  };
};

export const projectStats = (state: ProgressState, project: CourseProject) => {
  const done = state.projectChecklists[project.id]?.length ?? 0;
  const total = project.steps.length;
  return {
    total,
    done,
    percent: total > 0 ? Math.round((done / total) * 100) : 0,
  };
};
