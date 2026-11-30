import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../content/projects';
import { moduleById } from '../content/modules';
import { PageHeader } from '../components/PageHeader';
import { Pill } from '../components/Badges';
import { ArrowRightIcon, ClockIcon, ProjectBoardIcon } from '../components/Icons';

export const ProjectsPage: React.FC = () => {
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const others = projects.filter((project) => project.id !== featured.id);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Fase 1 · Prática completa"
        title="Projetos para treinar tudo junto"
        lead="Depois de ver as aulas separadas, você pode montar planilhas completas do começo ao fim, seguindo um passo a passo fácil de conferir."
        actions={<Link className="btn btn-ghost" to="/fase-1">Ver aulas da Fase 1</Link>}
      />

      {featured && (
        <section className="project-feature">
          <div className="project-feature-copy">
            <div className="project-feature-meta">
              <Pill tone="amber">Projeto principal</Pill>
              <span className="lesson-minutes"><ClockIcon size={14} /> ~{featured.estimatedMinutes} min</span>
            </div>
            <h2>{featured.title}</h2>
            <p className="project-feature-sub">{featured.subtitle}</p>
            <p>{featured.context}</p>
            <div className="project-feature-actions">
              <Link className="btn btn-primary" to={`/projetos/${featured.id}`}>
                Abrir passo a passo <ArrowRightIcon size={15} />
              </Link>
              <Link className="btn btn-ghost" to="/materiais">
                Baixar planilhas
              </Link>
            </div>
            <p className="project-legal">
              Nota: as taxas de 11% e 20% usadas no exemplo são apenas de treino (referentes a 2018).
              Não use em pagamentos reais sem conferir os valores atuais.
            </p>
          </div>
          <div className="project-feature-side">
            <p className="eyebrow">O que você vai montar</p>
            <ul className="project-feature-list">
              {featured.requirements.slice(0, 5).map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">Mais projetos</p>
            <h2>Outros treinos práticos</h2>
          </div>
        </div>
        <div className="project-grid">
          {others.map((project) => {
            const module = moduleById(project.moduleId);
            return (
              <article key={project.id} className="project-card">
                <div className="project-card-top">
                  <span className="project-icon"><ProjectBoardIcon size={20} /></span>
                  <Pill tone="outline">{project.steps.length} passos</Pill>
                </div>
                <p className="eyebrow">{module?.shortTitle}</p>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <div className="project-card-meta">
                  <span><ClockIcon size={14} /> ~{project.estimatedMinutes} min</span>
                </div>
                <Link className="text-link" to={`/projetos/${project.id}`}>
                  Abrir passo a passo <ArrowRightIcon size={14} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
