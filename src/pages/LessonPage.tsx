import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { exerciseById } from '../content/exercises';
import { lessonById, lessons, nextLessonOf, previousLessonOf } from '../content/lessons';
import { printForLesson } from '../content/prints';
import { LessonLab } from '../components/labs';
import { ExerciseCard } from '../components/ExerciseCard';
import { FormulaBar } from '../components/FormulaBar';
import { LessonPrint } from '../components/LessonPrint';
import { MaterialLinks } from '../components/MaterialLinks';
import {
  AlertIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  InfoIcon,
} from '../components/Icons';

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = lessonId ? lessonById(lessonId) : undefined;
  const { setLastVisited } = useProgress();

  useEffect(() => {
    if (lesson) setLastVisited(lesson.id);
  }, [lesson, setLastVisited]);

  if (!lesson) {
    return (
      <div className="empty-state">
        <p className="eyebrow">Aula não encontrada</p>
        <h1>Essa aula não existe.</h1>
        <p>Volte para a lista da Fase 1 e escolha uma aula para estudar.</p>
        <Link className="btn btn-primary" to="/fase-1">Ver aulas da Fase 1</Link>
      </div>
    );
  }

  const exercises = lesson.exerciseIds
    .map((id) => exerciseById(id))
    .filter((exercise): exercise is NonNullable<typeof exercise> => Boolean(exercise));
  const previous = previousLessonOf(lesson.id);
  const next = nextLessonOf(lesson.id);
  const prints = printForLesson(lesson.id);
  const lessonNumber = lessons.findIndex((item) => item.id === lesson.id) + 1;

  return (
    <div className="page-stack lesson-page">
      <nav className="breadcrumb" aria-label="Você está aqui">
        <Link to="/fase-1">Fase 1 · Fundamentos</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">Aula {lesson.code}</span>
      </nav>

      <header className="lesson-header lesson-header-simple">
        <div className="lesson-header-main">
          <div className="lesson-header-meta">
            <span className="lesson-code">Aula {lesson.code} · {lessonNumber} de {lessons.length}</span>
            <span className="lesson-minutes">
              <ClockIcon size={14} /> ~{lesson.estimatedMinutes} min
            </span>
          </div>
          <h1>{lesson.title}</h1>
          <p className="lesson-subtitle">{lesson.subtitle}</p>
        </div>
      </header>

      <section className="lesson-hero" aria-label="Resumo da aula e print do Excel">
        <div className="lesson-hero-copy">
          <p className="eyebrow">O que você vai aprender</p>
          <p className="lesson-objective-text">{lesson.objective}</p>
          <p className="lesson-context-text">{lesson.context}</p>
          {prints.length > 0 && (
            <span className="print-hint">Clique no print para ampliar</span>
          )}
        </div>
        {prints.length > 0 && (
          <div className="lesson-hero-print">
            {prints.map((print) => (
              <LessonPrint key={print.src} print={print} compact />
            ))}
          </div>
        )}
      </section>

      <section className="lesson-section" aria-labelledby="explicacao">
        <div className="section-head">
          <div>
            <p className="eyebrow">Passo 1 · Entenda</p>
            <h2 id="explicacao">Entenda em 4 partes</h2>
            <p className="section-lead">
              Leia a primeira ideia. Abra o detalhe quando quiser o exemplo completo.
            </p>
          </div>
        </div>
        <div className="lesson-blocks">
          {lesson.explanation.map((block, index) => {
            const extraParagraphs = block.paragraphs.slice(1);
            const hasExtra =
              extraParagraphs.length > 0 ||
              Boolean(block.list) ||
              Boolean(block.table) ||
              Boolean(block.note);

            return (
              <article key={block.title} className="lesson-block lesson-block-compact">
                <div className="lesson-block-index">{String(index + 1).padStart(2, '0')}</div>
                <div className="lesson-block-body">
                  <h3>{block.title}</h3>
                  {block.paragraphs[0] && <p>{block.paragraphs[0]}</p>}
                  {block.codeOrFormula && (
                    <FormulaBar address="fx" value={block.codeOrFormula} label="exemplo" />
                  )}
                  {hasExtra && (
                    <details className="lesson-block-more">
                      <summary>Ver exemplo completo</summary>
                      {extraParagraphs.map((paragraph, paragraphIndex) => (
                        <p key={`${paragraphIndex}-${paragraph}`}>{paragraph}</p>
                      ))}
                      {block.list && (
                        <ul className="lesson-list-bullets">
                          {block.list.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {block.table && (
                        <div className="table-wrap">
                          <table className="demo-table has-borders">
                            <thead>
                              <tr>
                                {block.table.headers.map((header, headerIndex) => (
                                  <th key={`${headerIndex}-${header}`}>{header}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {block.table.rows.map((row) => (
                                <tr key={row.join('|')}>
                                  {row.map((cell, cellIndex) => (
                                    <td key={`${cellIndex}-${cell}`}>{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {block.note && (
                        <p className="lesson-note">
                          <InfoIcon size={16} />
                          <span>{block.note}</span>
                        </p>
                      )}
                    </details>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="lesson-section lesson-section-lab" aria-labelledby="laboratorio">
        <p className="eyebrow lesson-step-eyebrow" id="laboratorio">Passo 2 · Teste aqui</p>
        <LessonLab type={lesson.labType} />
      </section>

      <section className="lesson-section" aria-labelledby="pratica">
        <div className="section-head">
          <div>
            <p className="eyebrow">Passo 3 · Pratique no Excel</p>
            <h2 id="pratica">{lesson.guidedPractice.title}</h2>
            <p className="section-lead">{lesson.guidedPractice.intro}</p>
          </div>
        </div>
        <div className="practice-download-box">
          <MaterialLinks ids={lesson.materialIds} compact />
        </div>
        <ol className="practice-steps">
          {lesson.guidedPractice.steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="lesson-section" id="exercicios" aria-labelledby="exercicios-titulo">
        <div className="section-head">
          <div>
            <p className="eyebrow">Passo 4 · Confira se aprendeu</p>
            <h2 id="exercicios-titulo">Quiz rápido da aula</h2>
            <p className="section-lead">
              Responda as 3 perguntas. Se errar, peça uma dica e tente de novo.
            </p>
          </div>
        </div>
        <div className="exercise-list">
          {exercises.map((exercise, index) => (
            <ExerciseCard key={exercise.id} exercise={exercise} index={index} />
          ))}
        </div>
      </section>

      <details className="lesson-recap">
        <summary>
          <span className="lesson-recap-title">Resumo rápido e erros comuns</span>
          <span className="lesson-recap-hint">Abrir para revisar</span>
        </summary>
        <div className="summary-grid">
          <article className="summary-card">
            <p className="eyebrow">Em poucas palavras</p>
            <h2>Para não esquecer</h2>
            <ul className="summary-points">
              {lesson.summaryPoints.map((point) => (
                <li key={point}><CheckIcon size={15} /> {point}</li>
              ))}
            </ul>
          </article>
          <article className="mistakes-card">
            <p className="eyebrow">Atenção</p>
            <h2>Erros mais comuns</h2>
            <ul className="mistakes-list">
              {lesson.commonMistakes.map((mistake) => (
                <li key={mistake}><AlertIcon size={15} /> {mistake}</li>
              ))}
            </ul>
          </article>
        </div>
      </details>

      <nav className="lesson-pager" aria-label="Navegação entre aulas">
        {previous ? (
          <Link className="pager-link" to={`/aula/${previous.id}`}>
            <ArrowLeftIcon size={15} />
            <div>
              <span>Aula anterior</span>
              <strong>{previous.code} · {previous.title}</strong>
            </div>
          </Link>
        ) : (
          <Link className="pager-link" to="/fase-1">
            <ArrowLeftIcon size={15} />
            <div>
              <span>Voltar</span>
              <strong>Todas as aulas da Fase 1</strong>
            </div>
          </Link>
        )}
        {next ? (
          <Link className="pager-link pager-link-next" to={`/aula/${next.id}`}>
            <div>
              <span>Próxima aula</span>
              <strong>{next.code} · {next.title}</strong>
            </div>
            <ArrowRightIcon size={15} />
          </Link>
        ) : (
          <Link className="pager-link pager-link-next" to="/fase-1">
            <div>
              <span>Fim da Fase 1</span>
              <strong>Ver todas as aulas</strong>
            </div>
            <ArrowRightIcon size={15} />
          </Link>
        )}
      </nav>
    </div>
  );
};