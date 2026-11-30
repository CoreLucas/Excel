import { beforeEach, describe, expect, it } from 'vitest';
import {
  PROGRESS_KEY,
  answerFromStorage,
  answerToStorage,
  createEmptyProgress,
  isAnswerCorrect,
  loadProgress,
  normalizeFormula,
  persistProgress,
  sanitizeProgress,
} from './progress';
import { exerciseById } from '../content/exercises';
import { phases } from '../content/phases';
import { modulesByPhase } from '../content/modules';
import type { ExerciseQuestion } from '../types/course';

const requireExercise = (id: string): ExerciseQuestion => {
  const exercise = exerciseById(id);
  if (!exercise) throw new Error('Exercicio ausente: ' + id);
  return exercise;
};

describe('estrutura das 4 fases', () => {
  it('define as 4 fases na ordem esperada com Fase 1 ativa', () => {
    expect(phases.map((p) => p.title)).toEqual([
      'Fundamentos Básicos',
      'Tratamento dos Dados',
      'Análise dos Dados',
      'Criação dos Gráficos',
    ]);
    expect(phases[0].status).toBe('ativa');
    expect(phases.slice(1).every((p) => p.status === 'em-breve')).toBe(true);
    expect(modulesByPhase('fase-1')).toHaveLength(4);
  });
});

describe('normalizeFormula', () => {
  it('ignora caixa, espacos, igual inicial e ponto e virgula', () => {
    expect(normalizeFormula(' = SOMA( C5 ; C8 ) ')).toBe('SOMA(C5,C8)');
    expect(normalizeFormula('=sum(c5:c8)')).toBe('SUM(C5:C8)');
  });
});

describe('isAnswerCorrect', () => {
  it('valida multipla escolha e identificacao de erro', () => {
    expect(isAnswerCorrect(requireExercise('ex-1-1-a'), 1)).toBe(true);
    expect(isAnswerCorrect(requireExercise('ex-1-1-a'), 0)).toBe(false);
    expect(isAnswerCorrect(requireExercise('ex-2-2-b'), 0)).toBe(true);
    expect(isAnswerCorrect(requireExercise('ex-2-2-b'), 2)).toBe(false);
  });

  it('valida verdadeiro ou falso', () => {
    expect(isAnswerCorrect(requireExercise('ex-1-1-c'), true)).toBe(true);
    expect(isAnswerCorrect(requireExercise('ex-1-1-c'), false)).toBe(false);
  });

  it('aceita variacoes de formula em portugues e ingles', () => {
    const exercise = requireExercise('ex-3-2-b');
    expect(isAnswerCorrect(exercise, '=SOMA(C5:C8)')).toBe(true);
    expect(isAnswerCorrect(exercise, '=sum(c5:c8)')).toBe(true);
    expect(isAnswerCorrect(exercise, ' = soma( c5 : c8 ) ')).toBe(true);
    expect(isAnswerCorrect(exercise, '=SOMA(C5:C9)')).toBe(false);
    expect(isAnswerCorrect(exercise, 42)).toBe(false);
  });

  it('valida referencia entre abas com apostrofes', () => {
    const exercise = requireExercise('ex-2-4-c');
    expect(isAnswerCorrect(exercise, "='Pedido 9120'!F8")).toBe(true);
    expect(isAnswerCorrect(exercise, "='Pedido 9120'!F9")).toBe(false);
  });

  it('valida ordenacao completa', () => {
    const exercise = requireExercise('ex-4-2-c');
    if (exercise.kind !== 'order-steps') throw new Error('Tipo inesperado');
    expect(isAnswerCorrect(exercise, exercise.stepsInOrder)).toBe(true);
    expect(isAnswerCorrect(exercise, [...exercise.stepsInOrder].reverse())).toBe(false);
    expect(isAnswerCorrect(exercise, exercise.stepsInOrder.slice(0, 2))).toBe(false);
  });

  it('valida relacao de conceitos', () => {
    const exercise = requireExercise('ex-1-1-b');
    if (exercise.kind !== 'match-pairs') throw new Error('Tipo inesperado');
    const answer = Object.fromEntries(
      exercise.pairs.map((pair) => [pair.left, pair.right]),
    );
    expect(isAnswerCorrect(exercise, answer)).toBe(true);
    expect(
      isAnswerCorrect(exercise, { ...answer, [exercise.pairs[0].left]: 'errado' }),
    ).toBe(false);
  });
});

describe('sanitizeProgress', () => {
  it('devolve o estado vazio para entradas invalidas', () => {
    expect(sanitizeProgress(null)).toEqual(createEmptyProgress());
    expect(sanitizeProgress('texto')).toEqual(createEmptyProgress());
    expect(sanitizeProgress(42)).toEqual(createEmptyProgress());
  });

  it('mantem apenas dados com formato esperado', () => {
    const sanitized = sanitizeProgress({
      exerciseResults: {
        'ex-1-1-a': { attempts: 2, solved: true, updatedAt: '2026-01-01T00:00:00.000Z' },
      },
      projectChecklists: { 'proj-rpa': ['rpa-1'] },
      lastVisitedLessonId: '1-1',
    });

    expect(sanitized.exerciseResults['ex-1-1-a'].solved).toBe(true);
    expect(sanitized.projectChecklists['proj-rpa']).toEqual(['rpa-1']);
    expect(sanitized.lastVisitedLessonId).toBe('1-1');
  });
});

describe('persistencia no navegador', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('grava e le os dados de estudo', () => {
    const state = {
      ...createEmptyProgress(),
      lastVisitedLessonId: '1-1',
    };
    persistProgress(state);
    expect(window.localStorage.getItem(PROGRESS_KEY)).toContain('1-1');
    expect(loadProgress()).toEqual(state);
  });

  it('ignora JSON invalido e volta ao estado vazio', () => {
    window.localStorage.setItem(PROGRESS_KEY, '{invalido');
    expect(loadProgress()).toEqual(createEmptyProgress());
  });
});

describe('respostas armazenadas', () => {
  it('converte numeros, booleanos, listas e textos', () => {
    expect(answerToStorage(2)).toBe('2');
    expect(answerFromStorage('2')).toBe(2);
    expect(answerToStorage(true)).toBe('true');
    expect(answerFromStorage('true')).toBe(true);
    expect(answerToStorage(['a', 'b'])).toBe('["a","b"]');
    expect(answerFromStorage('["a","b"]')).toEqual(['a', 'b']);
    expect(answerFromStorage(undefined)).toBeUndefined();
    expect(answerFromStorage('=SOMA(A1:A3)')).toBe('=SOMA(A1:A3)');
  });
});
