import type { Lesson } from '../../types/course';
import { mod1Lessons } from './mod1';
import { mod2Lessons } from './mod2';
import { mod3Lessons } from './mod3';
import { mod4Lessons } from './mod4';

export const lessons: Lesson[] = [
  ...mod1Lessons,
  ...mod2Lessons,
  ...mod3Lessons,
  ...mod4Lessons,
];

export const lessonById = (id: string): Lesson | undefined =>
  lessons.find((lesson) => lesson.id === id);

export const lessonsByModule = (moduleId: string): Lesson[] =>
  lessons.filter((lesson) => lesson.moduleId === moduleId);

export const lessonIndex = (id: string): number =>
  lessons.findIndex((lesson) => lesson.id === id);

export const nextLessonOf = (id: string): Lesson | undefined => {
  const index = lessonIndex(id);
  if (index < 0) return undefined;
  return lessons[index + 1];
};

export const previousLessonOf = (id: string): Lesson | undefined => {
  const index = lessonIndex(id);
  if (index <= 0) return undefined;
  return lessons[index - 1];
};