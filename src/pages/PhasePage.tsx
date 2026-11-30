import React from 'react';
import { Link } from 'react-router-dom';
import type { PhaseId } from '../types/course';
import { phaseById, phases } from '../content/phases';
import { modulesByPhase } from '../content/modules';
import { lessonsByModule } from '../content/lessons';
import { PageHeader } from '../components/PageHeader';
import { Pill } from '../components/Badges';
import { ArrowRightIcon, ClockIcon, PlayIcon } from '../components/Icons';

export const PhasePage: React.FC<{ phaseId: PhaseId }> = ({ phaseId }) => {
  const phase = phaseById(phaseId) ?? phases[0];
  const modules = modulesByPhase(phase.id);

  if (phase.status !== 'ativa') {
    return (
      <div className="page-stack">
        <PageHeader
          eyebrow={`Fase ${phase.order} de 4 · Em preparação`}
          title={phase.title}
          lead={phase.description}
          actions={<Link className="btn btn-ghost" to="/fase-1">Voltar para a Fase 1</Link>}
        />
        <section className="upcoming-phase-box">
          <div className="upcoming-phase-copy">
            <Pill tone="amber">Em construção</Pill>
            <h2>Esta fase será adicionada em seguida</h2>
            <p>
              No momento, o curso completo é a <strong>Fase 1: Fundamentos Básicos</strong>. Assim
              que você terminar o básico, esta página receberá as aulas desta etapa.
            </p>
            {phase.topicsPreview && phase.topicsPreview.length > 0 && (
              <div className="upcoming-topics">
                <h3>O que você vai aprender aqui:</h3>
                <ul className="lesson-list-bullets">
                  {phase.topicsPreview.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/fase-1">
                Ir para a Fase 1 <ArrowRightIcon size={15} />
              </Link>
              <Link className="btn btn-ghost" to="/">
                Voltar ao início
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={`Fase 1 de 4 · ${modules.length} blocos · 16 aulas`}
        title={phase.title}
        lead={phase.description}
        actions={
          <Link className="btn btn-primary" to="/aula/1-1">
            <PlayIcon size={15} /> Começar pela Aula 1.1
          </Link>
        }
      />

      <div className="module-sections">
        {modules.map((module) => {
          const moduleLessons = lessonsByModule(module.id);
          return (
            <section key={module.id} id={module.id} className="module-section">
              <header className="module-section-head module-section-head-simple">
                <div className="module-section-number">0{module.order}</div>
                <div className="module-section-copy">
                  <div className="module-section-title-row">
                    <h2>{module.title}</h2>
                    <Pill tone="outline">{moduleLessons.length} aulas</Pill>
                  </div>
                  <p>{module.description}</p>
                </div>
              </header>

              <ol className="lesson-list">
                {moduleLessons.map((lesson, index) => (
                  <li key={lesson.id} className="lesson-row">
                    <div className="lesson-row-index">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="lesson-row-main">
                      <div className="lesson-row-meta">
                        <span className="lesson-code">Aula {lesson.code}</span>
                        <span className="lesson-minutes">
                          <ClockIcon size={13} /> ~{lesson.estimatedMinutes} min
                        </span>
                      </div>
                      <h3>
                        <Link to={`/aula/${lesson.id}`}>{lesson.title}</Link>
                      </h3>
                      <p>{lesson.subtitle}</p>
                    </div>
                    <Link
                      to={`/aula/${lesson.id}`}
                      className="lesson-row-action"
                      aria-label={`Estudar aula ${lesson.code}: ${lesson.title}`}
                    >
                      Estudar
                      <ArrowRightIcon size={15} />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>

      <section className="next-phase-banner next-phase-banner-compact">
        <div>
          <p className="eyebrow">Depois da Fase 1</p>
          <h2>Fase 2: Tratamento dos Dados</h2>
          <p>
            Limpar planilhas bagunçadas, filtrar informações e arrumar textos. A prévia já está no
            site.
          </p>
        </div>
        <Link className="btn btn-ghost" to="/fase-2">
          Ver prévia <ArrowRightIcon size={15} />
        </Link>
      </section>
    </div>
  );
};