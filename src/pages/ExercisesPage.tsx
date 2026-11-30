import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { exercises } from '../content/exercises';
import { lessons } from '../content/lessons';
import { modules } from '../content/modules';
import { PageHeader } from '../components/PageHeader';
import { ExerciseCard } from '../components/ExerciseCard';
import { Pill } from '../components/Badges';
import { ArrowRightIcon } from '../components/Icons';

const firstLesson = lessons[0];

export const ExercisesPage: React.FC = () => {
  const [moduleFilter, setModuleFilter] = useState<string>(firstLesson.moduleId);
  const [lessonFilter, setLessonFilter] = useState<string>(firstLesson.id);

  const lessonOptions = useMemo(
    () =>
      lessons.filter(
        (lesson) => moduleFilter === 'all' || lesson.moduleId === moduleFilter,
      ),
    [moduleFilter],
  );

  const filtered = useMemo(
    () =>
      exercises.filter((exercise) => {
        const lesson = lessons.find((item) => item.id === exercise.lessonId);
        if (!lesson) return false;
        if (moduleFilter !== 'all' && lesson.moduleId !== moduleFilter) return false;
        if (lessonFilter !== 'all' && exercise.lessonId !== lessonFilter) return false;
        return true;
      }),
    [moduleFilter, lessonFilter],
  );

  const selectedLesson = lessons.find((lesson) => lesson.id === lessonFilter);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Fase 1 · Revisão rápida"
        title="Pratique por aula"
        lead="Escolha uma aula abaixo para responder as 3 perguntas dela. O ideal é praticar logo depois de estudar."
        actions={<Link className="btn btn-ghost" to="/fase-1">Voltar para a Fase 1</Link>}
      />

      <section className="filter-bar" aria-label="Filtrar perguntas">
        <label className="field field-compact">
          <span>Bloco</span>
          <select
            className="select"
            value={moduleFilter}
            onChange={(event) => {
              const nextModule = event.target.value;
              setModuleFilter(nextModule);
              const nextLesson = lessons.find(
                (lesson) => nextModule === 'all' || lesson.moduleId === nextModule,
              );
              setLessonFilter(nextModule === 'all' ? 'all' : nextLesson?.id ?? 'all');
            }}
          >
            <option value="all">Todos os blocos</option>
            {modules.map((module) => (
              <option key={module.id} value={module.id}>
                {module.order}. {module.shortTitle}
              </option>
            ))}
          </select>
        </label>

        <label className="field field-compact field-lesson">
          <span>Aula</span>
          <select
            className="select"
            value={lessonFilter}
            onChange={(event) => setLessonFilter(event.target.value)}
          >

            {lessonOptions.map((lesson) => (
              <option key={lesson.id} value={lesson.id}>
                {lesson.code} — {lesson.title}
              </option>
            ))}
          </select>
        </label>

        <Pill tone="outline">{filtered.length} perguntas</Pill>
      </section>

      {selectedLesson && (
        <div className="exercise-lesson-head">
          <div>
            <p className="eyebrow">Aula {selectedLesson.code}</p>
            <h2>{selectedLesson.title}</h2>
          </div>
          <Link className="text-link" to={`/aula/${selectedLesson.id}`}>
            Estudar a aula <ArrowRightIcon size={14} />
          </Link>
        </div>
      )}

      <div className="exercise-list exercise-list-wide">
        {filtered.map((exercise) => {
          const lesson = lessons.find((item) => item.id === exercise.lessonId);
          return (
            <div key={exercise.id} className="exercise-with-context">
              {lessonFilter === 'all' && (
                <p className="exercise-context">
                  Aula {lesson?.code} — {lesson?.title}
                </p>
              )}
              <ExerciseCard exercise={exercise} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
