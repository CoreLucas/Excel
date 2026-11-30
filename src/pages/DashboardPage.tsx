import React from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { modulesByPhase } from '../content/modules';
import { lessonById, lessons } from '../content/lessons';
import { printForLesson } from '../content/prints';
import { exercises } from '../content/exercises';
import { LessonPrint } from '../components/LessonPrint';
import { Pill } from '../components/Badges';
import {
  ArrowRightIcon,
  ClockIcon,
  PlayIcon,
  WorkbookFileIcon,
} from '../components/Icons';

export const DashboardPage: React.FC = () => {
  const { state } = useProgress();
  const phase1Modules = modulesByPhase('fase-1');
  const lastVisited = state.lastVisitedLessonId ? lessonById(state.lastVisitedLessonId) : undefined;
  const startLesson = lastVisited ?? lessons[0];
  const firstLesson = lessons[0];
  const solvedCount = Object.values(state.exerciseResults).filter((result) => result.solved).length;
  const homePrint = printForLesson('1-3')[0];

  return (
    <div className="page-stack home-page">
      <section className="hero">
        <div className="hero-main">
          <p className="eyebrow">Excel para iniciantes · 16 aulas curtas</p>
          <h1>
            Aprenda Excel <em>fazendo</em>, sem complicação.
          </h1>
          <p className="hero-lead">
            Cada aula tem uma explicação curta, um print do Excel e uma prática. Você começa do zero
            e avança no seu ritmo.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to={`/aula/${startLesson.id}`}>
              <PlayIcon size={15} />
              {lastVisited ? `Continuar na Aula ${lastVisited.code}` : `Começar pela Aula ${firstLesson.code}`}
            </Link>
            <Link className="btn btn-ghost" to="/fase-1">
              Ver as 16 aulas
            </Link>
          </div>
          <div className="hero-meta">
            <span><ClockIcon size={15} /> Aulas de 15 a 30 min</span>
            <span><WorkbookFileIcon size={15} /> Planilhas prontas para baixar</span>
            {solvedCount > 0 && (
              <span className="hero-progress">
                <strong>{solvedCount}</strong> de {exercises.length} exercícios feitos
              </span>
            )}
          </div>
        </div>

        <aside className="hero-sheet" aria-label="Exemplo simples de planilha">
          <div className="hero-sheet-top">
            <span className="hero-sheet-dot" aria-hidden />
            <span>gastos-do-mes.xlsx</span>
            <span className="hero-sheet-fx">fx =SOMA(B2:B3)</span>
          </div>
          <div className="hero-sheet-grid hero-sheet-demo">
            <div className="hero-sheet-cell hero-sheet-head" />
            <div className="hero-sheet-cell hero-sheet-head">Coluna A</div>
            <div className="hero-sheet-cell hero-sheet-head">Coluna B</div>

            <div className="hero-sheet-cell hero-sheet-row-num">1</div>
            <div className="hero-sheet-cell hero-sheet-col-title">Gasto</div>
            <div className="hero-sheet-cell hero-sheet-col-title">Valor</div>

            <div className="hero-sheet-cell hero-sheet-row-num">2</div>
            <div className="hero-sheet-cell">Mercado</div>
            <div className="hero-sheet-cell hero-sheet-num">R$ 120,00</div>

            <div className="hero-sheet-cell hero-sheet-row-num">3</div>
            <div className="hero-sheet-cell">Padaria</div>
            <div className="hero-sheet-cell hero-sheet-num">R$ 30,00</div>

            <div className="hero-sheet-cell hero-sheet-row-num">4</div>
            <div className="hero-sheet-cell hero-sheet-total">Total</div>
            <div className="hero-sheet-cell hero-sheet-num hero-sheet-total">R$ 150,00</div>
          </div>
          <div className="hero-sheet-foot">
            <span>Cada quadradinho é uma célula (ex.: B2)</span>
            <Link to="/aula/1-1">Entender a tela <ArrowRightIcon size={13} /></Link>
          </div>
        </aside>
      </section>

      <section className="home-start">
        <div className="home-start-copy">
          <p className="eyebrow">Veja um exemplo real</p>
          <h2>Uma tabela pronta no Excel</h2>
          <p>
            Este print é da Aula 1.3: título, cabeçalho, bordas e valores em reais. Clique na
            imagem para ampliar.
          </p>
          <Link className="text-link" to="/aula/1-3">
            Ver a Aula 1.3 <ArrowRightIcon size={14} />
          </Link>
        </div>
        {homePrint && (
          <div className="home-start-print">
            <LessonPrint print={homePrint} compact />
          </div>
        )}
      </section>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">O caminho completo</p>
            <h2>4 blocos, 16 aulas</h2>
            <p className="section-lead">
              A Fase 1 vai do primeiro clique até uma planilha completa, com fórmulas, projetos e
              impressão.
            </p>
          </div>
          <Link className="text-link" to="/fase-1">
            Ver todas as aulas <ArrowRightIcon size={14} />
          </Link>
        </div>
        <div className="module-grid module-grid-compact">
          {phase1Modules.map((module) => (
            <Link
              key={module.id}
              to={`/fase-1#${module.id}`}
              className="module-card module-card-compact"
            >
              <div className="module-card-top">
                <span className="module-number">0{module.order}</span>
                <Pill tone="outline">{module.lessonIds.length} aulas</Pill>
              </div>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <span className="module-card-link">
                Ver aulas <ArrowRightIcon size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-note">
        <p>
          <strong>Fases 2, 3 e 4:</strong> estão em preparação. Por enquanto, o curso completo é a
          Fase 1.
        </p>
        <Link className="text-link" to="/fase-2">
          Ver o que vem depois <ArrowRightIcon size={14} />
        </Link>
      </section>
    </div>
  );
};