import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';
import { ProgressProvider } from './context/ProgressContext';
import { lessons } from './content/lessons';

const renderRoute = (route: string) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
});

describe('Navegacao e 4 fases', () => {
  it('exibe o convite para comecar sem area de professor ou progresso', () => {
    renderRoute('/');
    expect(screen.getByRole('heading', { name: /Aprenda Excel/i })).toBeInTheDocument();
    expect(screen.getByText(/Começar pela Aula/i)).toBeInTheDocument();
    expect(screen.getByText(/Primeiros passos e visual da planilha/i)).toBeInTheDocument();
    expect(screen.getByText(/Fases 2, 3 e 4/i)).toBeInTheDocument();
    expect(screen.queryByText(/Área do professor/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Progresso da trilha/i)).not.toBeInTheDocument();
  });

  it('mostra as aulas na Fase 1 e aviso de construcao nas Fases 2 a 4', () => {
    renderRoute('/fase-1');
    expect(screen.getByText(/Conhecendo a tela do Excel/i)).toBeInTheDocument();
    cleanup();

    for (const route of ['/fase-2', '/fase-3', '/fase-4']) {
      renderRoute(route);
      expect(screen.getByText(/Esta fase será adicionada em seguida/i)).toBeInTheDocument();
      cleanup();
    }
  });

  it('nao possui rotas de professor, progresso ou diagnostico', () => {
    for (const route of ['/professor', '/progresso', '/diagnostico']) {
      renderRoute(route);
      expect(screen.getByText(/Essa página não existe/i)).toBeInTheDocument();
      cleanup();
    }
  });

  it('renderiza todas as 16 aulas com fluxo direto de estudo', () => {
    for (const lesson of lessons) {
      renderRoute(`/aula/${lesson.id}`);
      expect(screen.getByRole('heading', { name: lesson.title })).toBeInTheDocument();
      expect(screen.getByText(/Passo 1 · Entenda/i)).toBeInTheDocument();
      expect(screen.queryByText(/Marcar aula como concluída/i)).not.toBeInTheDocument();
      cleanup();
    }
  });

  it('renderiza projetos, planilhas e fontes sem erros', () => {
    renderRoute('/projetos');
    expect(screen.getByText(/Projetos para treinar tudo junto/i)).toBeInTheDocument();
    cleanup();

    renderRoute('/projetos/proj-rpa');
    expect(screen.getByRole('heading', { name: /Recibo de Pagamento Autônomo/i })).toBeInTheDocument();
    cleanup();

    renderRoute('/materiais');
    expect(screen.getByText(/Planilhas para treinar no seu Excel/i)).toBeInTheDocument();
    cleanup();

    renderRoute('/fontes');
    expect(screen.getByText(/De onde veio o material deste site/i)).toBeInTheDocument();
  });
});
