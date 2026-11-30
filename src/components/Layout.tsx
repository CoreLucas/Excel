import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { lessonById } from '../content/lessons';
import {
  CloseIcon,
  ExerciseIcon,
  HomeIcon,
  LogoMark,
  MaterialsIcon,
  MenuIcon,
  ProjectBoardIcon,
  SourceDocIcon,
  TrailIcon,
} from './Icons';

const pageTitles: Record<string, string> = {
  '/': 'Início',
  '/fase-1': 'Fase 1 · Fundamentos Básicos',
  '/fase-2': 'Fase 2 · Tratamento dos Dados',
  '/fase-3': 'Fase 3 · Análise dos Dados',
  '/fase-4': 'Fase 4 · Criação dos Gráficos',
  '/trilha': 'Fase 1 · Fundamentos Básicos',
  '/exercicios': 'Exercícios',
  '/projetos': 'Projetos práticos',
  '/materiais': 'Planilhas para baixar',
  '/fontes': 'Fontes e créditos',
};

const activeFor = (pathname: string, to: string, end = false): boolean => {
  if (to === '/fase-1') {
    return pathname === '/fase-1' || pathname === '/trilha' || pathname.startsWith('/aula/');
  }
  if (to === '/projetos') return pathname === '/projetos' || pathname.startsWith('/projetos/');
  if (end) return pathname === to;
  return pathname === to || pathname.startsWith(`${to}/`);
};

export const Layout: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const lessonId = location.pathname.startsWith('/aula/')
    ? location.pathname.split('/')[2]
    : undefined;
  const currentLesson = lessonId ? lessonById(lessonId) : undefined;

  const title =
    (currentLesson ? `Aula ${currentLesson.code}` : pageTitles[location.pathname]) ??
    (location.pathname.startsWith('/projetos/')
      ? 'Projeto prático'
      : 'Caderno de Excel');

  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('drawer-locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('drawer-locked');
    };
  }, [drawerOpen]);

  const navContent = (
    <>
      <div className="sidebar-brand">
        <LogoMark className="brand-mark" />
        <div>
          <p className="brand-name">Caderno de Excel</p>
          <p className="brand-sub">Aprenda passo a passo</p>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Navegação principal">
        <p className="nav-eyebrow">Comece aqui</p>
        <NavLink
          to="/"
          end
          className={`nav-link ${activeFor(location.pathname, '/', true) ? 'is-active' : ''}`}
          aria-current={activeFor(location.pathname, '/', true) ? 'page' : undefined}
          onClick={() => setDrawerOpen(false)}
        >
          <HomeIcon size={18} />
          <span>Início</span>
        </NavLink>

        <NavLink
          to="/fase-1"
          className={`nav-link ${activeFor(location.pathname, '/fase-1') ? 'is-active' : ''}`}
          aria-current={activeFor(location.pathname, '/fase-1') ? 'page' : undefined}
          onClick={() => setDrawerOpen(false)}
        >
          <TrailIcon size={18} />
          <span>Aulas da Fase 1</span>
        </NavLink>

        <NavLink
          to="/exercicios"
          className={`nav-link ${activeFor(location.pathname, '/exercicios', true) ? 'is-active' : ''}`}
          aria-current={activeFor(location.pathname, '/exercicios', true) ? 'page' : undefined}
          onClick={() => setDrawerOpen(false)}
        >
          <ExerciseIcon size={18} />
          <span>Exercícios</span>
        </NavLink>

        <NavLink
          to="/projetos"
          className={`nav-link ${activeFor(location.pathname, '/projetos') ? 'is-active' : ''}`}
          aria-current={activeFor(location.pathname, '/projetos') ? 'page' : undefined}
          onClick={() => setDrawerOpen(false)}
        >
          <ProjectBoardIcon size={18} />
          <span>Projetos práticos</span>
        </NavLink>

        <p className="nav-eyebrow nav-eyebrow-spaced">Apoio</p>
        <NavLink
          to="/materiais"
          className={`nav-link ${activeFor(location.pathname, '/materiais', true) ? 'is-active' : ''}`}
          aria-current={activeFor(location.pathname, '/materiais', true) ? 'page' : undefined}
          onClick={() => setDrawerOpen(false)}
        >
          <MaterialsIcon size={18} />
          <span>Planilhas (.xlsx)</span>
        </NavLink>
        <NavLink
          to="/fontes"
          className={`nav-link ${activeFor(location.pathname, '/fontes', true) ? 'is-active' : ''}`}
          aria-current={activeFor(location.pathname, '/fontes', true) ? 'page' : undefined}
          onClick={() => setDrawerOpen(false)}
        >
          <SourceDocIcon size={18} />
          <span>Fontes e créditos</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-study-note">
          Sem pressa. Cada aula tem explicação, print e prática.
        </p>
      </div>
    </>
  );

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <aside className="sidebar" aria-label="Barra lateral">
        {navContent}
      </aside>

      {drawerOpen && (
        <button
          type="button"
          className="drawer-overlay"
          aria-label="Fechar menu"
          onClick={() => setDrawerOpen(false)}
        />
      )}
      {drawerOpen && (
        <aside className="drawer is-open" aria-label="Menu móvel">
          <button
            type="button"
            className="drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Fechar menu"
          >
            <CloseIcon size={20} />
          </button>
          {navContent}
        </aside>
      )}

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={drawerOpen}
            >
              <MenuIcon size={20} />
            </button>
            <div>
              <p className="topbar-kicker">Caderno de Excel</p>
              <p className="topbar-title">{title}</p>
            </div>
          </div>
          <div className="topbar-actions">
            <NavLink to="/fase-1" className="topbar-phase-pill">
              Fase 1 · 16 aulas
            </NavLink>
          </div>
        </header>

        <main id="conteudo" className="page">
          <Outlet />
        </main>

        <footer className="site-footer">
          <div>
            <p className="footer-brand">Caderno de Excel</p>
            <p>
              Baseado no curso aberto de Wesley Victor, com materiais de Nelio Alves e Bruno Arantes
              (Educandoweb). Licença MIT.
            </p>
          </div>
          <div className="footer-links">
            <NavLink to="/fase-1">Fase 1</NavLink>
            <NavLink to="/materiais">Planilhas</NavLink>
            <NavLink to="/fontes">Fontes e créditos</NavLink>
          </div>
        </footer>
      </div>
    </div>
  );
};