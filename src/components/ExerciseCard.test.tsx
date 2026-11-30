import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { ExerciseCard } from './ExerciseCard';
import { ProgressProvider } from '../context/ProgressContext';
import { exerciseById } from '../content/exercises';

const renderExercise = (id: string) => {
  const exercise = exerciseById(id);
  if (!exercise) throw new Error('Exercicio ausente: ' + id);
  return render(
    <ProgressProvider>
      <ExerciseCard exercise={exercise} />
    </ProgressProvider>,
  );
};

afterEach(() => {
  cleanup();
});

beforeEach(() => {
  window.localStorage.clear();
});

describe('ExerciseCard', () => {
  it('mantem o botao de conferir desabilitado ate haver resposta', () => {
    renderExercise('ex-1-1-a');
    expect(screen.getByRole('button', { name: /Conferir resposta/i })).toBeDisabled();
  });

  it('corrige uma alternativa errada e permite tentar de novo', () => {
    renderExercise('ex-1-1-a');
    const group = screen.getByRole('group', { name: /Alternativas/i });
    const options = within(group).getAllByRole('button');

    fireEvent.click(options[0]);
    fireEvent.click(screen.getByRole('button', { name: /Conferir resposta/i }));

    expect(screen.getByText(/Ainda n/i)).toBeInTheDocument();
    expect(screen.getByText(/Ainda n/i).closest('.feedback-error')).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Tentar novamente/i }));
    fireEvent.click(options[1]);
    fireEvent.click(screen.getByRole('button', { name: /Conferir resposta/i }));

    expect(screen.getByText(/Resposta correta/i)).toBeInTheDocument();
  });

  it('aceita formula com variacao de caixa e espacos', () => {
    renderExercise('ex-2-4-c');
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: " ='Pedido 9120'!F8 " } });
    fireEvent.click(screen.getByRole('button', { name: /Conferir resposta/i }));
    expect(screen.getByText(/Resposta correta/i)).toBeInTheDocument();
  });

  it('grava o resultado no armazenamento local', () => {
    renderExercise('ex-1-1-c');
    fireEvent.click(screen.getByRole('button', { name: 'Verdadeiro' }));
    fireEvent.click(screen.getByRole('button', { name: /Conferir resposta/i }));

    const stored = window.localStorage.getItem('caderno-excel:estudo:v2') ?? '';
    expect(stored).toContain('ex-1-1-c');
    expect(stored).toContain('"solved":true');
  });

  it('mostra uma dica por vez', () => {
    renderExercise('ex-1-1-a');
    expect(screen.queryByText(/^Dicas$/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Pedir uma dica/i }));
    expect(screen.getByText(/^Dicas$/)).toBeInTheDocument();
  });
});