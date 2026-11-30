import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { projectById } from '../content/projects';
import { lessonsByModule } from '../content/lessons';
import { moduleById } from '../content/modules';
import { projectStats } from '../lib/courseStats';
import { FormulaBar } from '../components/FormulaBar';
import { Pill } from '../components/Badges';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  InfoIcon,
  ProjectBoardIcon,
} from '../components/Icons';

export const ProjectPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectId ? projectById(projectId) : undefined;
  const { state, toggleProjectStep } = useProgress();

  if (!project) {
    return (
      <div className="empty-state">
        <p className="eyebrow">Projeto não encontrado</p>
        <h1>Esse projeto não está aqui.</h1>
        <Link className="btn btn-primary" to="/projetos">Ver projetos</Link>
      </div>
    );
  }

  const stats = projectStats(state, project);
  const module = moduleById(project.moduleId);
  const relatedLessons = lessonsByModule(project.moduleId);
  const checked = state.projectChecklists[project.id] ?? [];

  return (
    <div className="page-stack project-page">
      <nav className="breadcrumb" aria-label="Você está aqui">
        <Link to="/projetos">Projetos</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">{project.title}</span>
      </nav>

      <header className="project-header">
        <div>
          <div className="lesson-header-meta">
            <span className="lesson-code">Projeto prático</span>
            {project.featured && <Pill tone="amber">principal</Pill>}
            <span className="lesson-minutes"><ClockIcon size={14} /> ~{project.estimatedMinutes} min</span>
          </div>
          <h1>{project.title}</h1>
          <p className="lesson-subtitle">{project.subtitle}</p>
          <p className="project-context">{project.context}</p>
        </div>
        <aside className="project-progress-panel">
          <p className="eyebrow">Checklist opcional</p>
          <div className="project-progress-big">
            {stats.done}/{stats.total}
          </div>
          <p>passos marcados</p>
          <p className="project-module-note">{module?.shortTitle}</p>
        </aside>
      </header>

      {project.legalNotice && (
        <div className="legal-notice">
          <p className="legal-notice-title"><InfoIcon size={17} /> Aviso de treino</p>
          <p>{project.legalNotice}</p>
        </div>
      )}

      <section className="project-brief">
        <div>
          <p className="eyebrow">O que você vai fazer</p>
          <p className="project-objective">{project.objective}</p>
        </div>
        <div>
          <p className="eyebrow">O que você precisa</p>
          <ul className="plain-list">
            {project.materialsNeeded.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="etapas">
        <div className="section-head">
          <div>
            <p className="eyebrow">Passo a passo</p>
            <h2 id="etapas">Monte no seu Excel nesta ordem</h2>
            <p className="section-lead">
              Clique nos números ao lado se quiser ir marcando o que já terminou para não se perder.
            </p>
          </div>
        </div>

        <ol className="project-steps">
          {project.steps.map((step, index) => {
            const done = checked.includes(step.id);
            return (
              <li key={step.id} className={`project-step ${done ? 'is-done' : ''}`}>
                <div className="project-step-head">
                  <button
                    type="button"
                    className={`step-check ${done ? 'is-checked' : ''}`}
                    onClick={() => toggleProjectStep(project.id, step.id)}
                    aria-pressed={done}
                    aria-label={`${done ? 'Desmarcar' : 'Marcar'} etapa ${index + 1}: ${step.title}`}
                  >
                    {done ? <CheckIcon size={16} /> : <span>{index + 1}</span>}
                  </button>
                  <div>
                    <p className="project-step-sheet">Aba: {step.sheet}</p>
                    <h3>{step.title}</h3>
                  </div>
                </div>
                <ul className="project-step-instructions">
                  {step.instructions.map((instruction) => (
                    <li key={instruction}>{instruction}</li>
                  ))}
                </ul>
                {step.formulasExpected && step.formulasExpected.length > 0 && (
                  <div className="formula-table-wrap">
                    <table className="demo-table formula-table">
                      <thead>
                        <tr>
                          <th>Célula</th>
                          <th>Excel em Português</th>
                          <th>Excel em Inglês</th>
                          <th>O que mostra</th>
                        </tr>
                      </thead>
                      <tbody>
                        {step.formulasExpected.map((formula) => (
                          <tr key={`${step.id}-${formula.cell}`}>
                            <td className="mono">{formula.cell}</td>
                            <td><code>{formula.ptFormula}</code></td>
                            <td><code>{formula.enFormula}</code></td>
                            <td>{formula.result}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">Conferência final</p>
            <h2>Como saber se deu tudo certo</h2>
          </div>
        </div>
        <ul className="evaluation-list">
          {project.evaluationCriteria.map((criterion) => (
            <li key={criterion}>{criterion}</li>
          ))}
        </ul>
      </section>

      {relatedLessons.length > 0 && (
        <section className="project-related">
          <div>
            <p className="eyebrow">Aulas ligadas a este projeto</p>
            <h2>Se quiser revisar antes</h2>
          </div>
          <ul className="related-lessons">
            {relatedLessons.map((lesson) => (
              <li key={lesson.id}>
                <Link to={`/aula/${lesson.id}`}>
                  <span>{lesson.code}</span>
                  {lesson.title}
                  <ArrowRightIcon size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="project-footer-actions">
        <Link className="btn btn-ghost" to="/projetos">
          <ArrowLeftIcon size={15} /> Todos os projetos
        </Link>
        <Link className="btn btn-primary" to="/materiais">
          <ProjectBoardIcon size={16} /> Baixar planilhas (.xlsx)
        </Link>
      </div>

      <div className="project-formula-example">
        <p className="eyebrow">Exemplo de fórmula usada aqui</p>
        <FormulaBar
          address={project.id === 'proj-rpa' ? 'F5' : 'A1'}
          value={project.id === 'proj-rpa' ? '=E5*$D$13' : '=SOMA(E5:E9)'}
          label="fórmula de exemplo"
        />
      </div>
    </div>
  );
};
