import React, { useMemo, useState } from 'react';
import type { ExerciseQuestion } from '../types/course';
import { useProgress } from '../context/ProgressContext';
import {
  answerFromStorage,
  isAnswerCorrect,
  type ExerciseAnswer,
} from '../lib/progress';
import { SheetGrid } from './SheetGrid';
import { CheckIcon, InfoIcon } from './Icons';

const kindLabels: Record<ExerciseQuestion['kind'], string> = {
  'multiple-choice': 'Escolha a opção',
  'true-false': 'Verdadeiro ou falso',
  'formula-complete': 'Escreva a fórmula',
  'error-spot': 'Ache o motivo do erro',
  'order-steps': 'Coloque na ordem',
  'match-pairs': 'Ligue os pares',
};

const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

const seedFrom = (value: string): number => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 100000;
  }
  return hash;
};

const shuffle = <T,>(items: T[], seed: number): T[] => {
  const copy = [...items];
  let value = seed || 1;
  for (let index = copy.length - 1; index > 0; index -= 1) {
    value = (value * 9301 + 49297) % 233280;
    const swapIndex = Math.floor((value / 233280) * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
};

const columnsFor = (count: number): string[] =>
  Array.from({ length: count }, (_, index) => String.fromCharCode(65 + index));

const initialAnswerFor = (exercise: ExerciseQuestion, stored?: string): ExerciseAnswer | undefined => {
  const parsed = answerFromStorage(stored);
  if (parsed !== undefined) return parsed;
  if (exercise.kind === 'order-steps') {
    return shuffle(exercise.stepsInOrder, seedFrom(exercise.id));
  }
  if (exercise.kind === 'match-pairs') return {};
  return undefined;
};

const isReady = (exercise: ExerciseQuestion, answer: ExerciseAnswer | undefined): boolean => {
  if (answer === undefined) return false;
  if (exercise.kind === 'formula-complete') return typeof answer === 'string' && answer.trim().length > 0;
  if (exercise.kind === 'match-pairs') {
    if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return false;
    return exercise.pairs.every((pair) => Boolean(answer[pair.left]));
  }
  if (exercise.kind === 'order-steps') {
    return Array.isArray(answer) && answer.length === exercise.stepsInOrder.length;
  }
  return true;
};

export const ExerciseCard: React.FC<{ exercise: ExerciseQuestion; index?: number }> = ({
  exercise,
  index,
}) => {
  const { state, recordExercise } = useProgress();
  const saved = state.exerciseResults[exercise.id];
  const [answer, setAnswer] = useState<ExerciseAnswer | undefined>(() =>
    initialAnswerFor(exercise, saved?.lastAnswer),
  );
  const [submitted, setSubmitted] = useState(Boolean(saved?.solved));
  const [correct, setCorrect] = useState(Boolean(saved?.solved));
  const [hintsShown, setHintsShown] = useState(0);
  const [showExplanation, setShowExplanation] = useState(Boolean(saved?.solved));

  const rightOptions = useMemo(() => {
    if (exercise.kind !== 'match-pairs') return [];
    return shuffle(
      exercise.pairs.map((pair) => pair.right),
      seedFrom(exercise.id) + 17,
    );
  }, [exercise]);

  const contextColumns = exercise.kind === 'multiple-choice' || exercise.kind === 'formula-complete'
    ? exercise.contextGrid?.headers.map((_, columnIndex) => String.fromCharCode(65 + columnIndex))
    : undefined;

  const handleCheck = () => {
    const solved = isAnswerCorrect(exercise, answer as ExerciseAnswer);
    recordExercise(exercise, solved, answer);
    setSubmitted(true);
    setCorrect(solved);
    if (solved) setShowExplanation(true);
  };

  const handleRetry = () => {
    setSubmitted(false);
    setCorrect(false);
    setShowExplanation(false);
  };

  const setOrderStep = (from: number, to: number) => {
    if (exercise.kind !== 'order-steps' || !Array.isArray(answer)) return;
    if (to < 0 || to >= answer.length) return;
    const next = [...answer];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setAnswer(next);
  };

  const handleMatchChange = (left: string, right: string) => {
    if (exercise.kind !== 'match-pairs') return;
    const current = answer && typeof answer === 'object' && !Array.isArray(answer) ? answer : {};
    setAnswer({ ...current, [left]: right });
  };

  return (
    <article className={`exercise ${submitted && correct ? 'is-solved' : ''}`} aria-labelledby={`ex-title-${exercise.id}`}>
      <header className="exercise-head">
        <div className="exercise-meta">
          {typeof index === 'number' && <span className="exercise-number">Pergunta {index + 1}</span>}
          <span className="exercise-kind">{kindLabels[exercise.kind]}</span>
          {saved?.solved && (
            <span className="exercise-solved">
              <CheckIcon size={13} /> acertou
            </span>
          )}
        </div>
        <h4 id={`ex-title-${exercise.id}`} className="exercise-prompt">
          {exercise.prompt}
        </h4>
        {exercise.kind === 'formula-complete' && (
          <p className="exercise-target">
            Onde você vai digitar: célula <code>{exercise.cellTarget}</code>
          </p>
        )}
        {(exercise.kind === 'multiple-choice' || exercise.kind === 'formula-complete') &&
          exercise.contextGrid && (
            <div className="exercise-grid">
              <SheetGrid
                columns={contextColumns ?? columnsFor(exercise.contextGrid.headers.length)}
                rows={exercise.contextGrid.rows}
                compact
                caption="Tabela de exemplo da pergunta"
              />
              <p className="exercise-grid-caption">
                Colunas: {exercise.contextGrid.headers.join(' · ')}
              </p>
            </div>
          )}
        {exercise.kind === 'error-spot' && (
          <div className="exercise-broken">
            <span>Fórmula digitada</span>
            <code>{exercise.brokenFormula}</code>
          </div>
        )}
      </header>

      <div className="exercise-body">
        {(exercise.kind === 'multiple-choice' || exercise.kind === 'error-spot') && (
          <div className="exercise-options" role="group" aria-label="Alternativas">
            {exercise.options.map((option, optionIndex) => {
              const selected = answer === optionIndex;
              const isRight = submitted && optionIndex === exercise.correctIndex;
              const isWrong = submitted && selected && optionIndex !== exercise.correctIndex;
              return (
                <button
                  key={option}
                  type="button"
                  className={[
                    'option',
                    selected ? 'is-selected' : '',
                    isRight ? 'is-correct' : '',
                    isWrong ? 'is-wrong' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => !submitted && setAnswer(optionIndex)}
                  disabled={submitted}
                  aria-pressed={selected}
                >
                  <span className="option-letter">{letters[optionIndex]}</span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
        )}

        {exercise.kind === 'true-false' && (
          <div className="exercise-options exercise-options-inline" role="group" aria-label="Verdadeiro ou falso">
            {[true, false].map((value) => {
              const selected = answer === value;
              const isRight = submitted && value === exercise.correctAnswer;
              const isWrong = submitted && selected && value !== exercise.correctAnswer;
              return (
                <button
                  key={String(value)}
                  type="button"
                  className={[
                    'option option-tf',
                    selected ? 'is-selected' : '',
                    isRight ? 'is-correct' : '',
                    isWrong ? 'is-wrong' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => !submitted && setAnswer(value)}
                  disabled={submitted}
                  aria-pressed={selected}
                >
                  {value ? 'Verdadeiro' : 'Falso'}
                </button>
              );
            })}
          </div>
        )}

        {exercise.kind === 'formula-complete' && (
          <label className="formula-input-label">
            <span>Sua fórmula</span>
            <input
              type="text"
              className="input input-formula"
              value={typeof answer === 'string' ? answer : ''}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder={exercise.placeholder}
              disabled={submitted}
              spellCheck={false}
              autoComplete="off"
            />
            <span className="formula-input-hint">
              Pode escrever com letras minúsculas ou maiúsculas, com ou sem o sinal =.
            </span>
          </label>
        )}

        {exercise.kind === 'order-steps' && Array.isArray(answer) && (
          <ol className="order-list">
            {answer.map((step, stepIndex) => (
              <li key={step} className="order-item">
                <span className="order-index">{stepIndex + 1}</span>
                <span className="order-text">{step}</span>
                <span className="order-controls">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setOrderStep(stepIndex, stepIndex - 1)}
                    disabled={submitted || stepIndex === 0}
                    aria-label={`Mover "${step}" para cima`}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setOrderStep(stepIndex, stepIndex + 1)}
                    disabled={submitted || stepIndex === answer.length - 1}
                    aria-label={`Mover "${step}" para baixo`}
                  >
                    ↓
                  </button>
                </span>
              </li>
            ))}
          </ol>
        )}

        {exercise.kind === 'match-pairs' && (
          <div className="match-list">
            {exercise.pairs.map((pair) => {
              const current =
                answer && typeof answer === 'object' && !Array.isArray(answer)
                  ? answer[pair.left]
                  : '';
              return (
                <label key={pair.left} className="match-row">
                  <span className="match-left">{pair.left}</span>
                  <select
                    className="select"
                    value={current ?? ''}
                    onChange={(event) => handleMatchChange(pair.left, event.target.value)}
                    disabled={submitted}
                  >
                    <option value="">Escolha a descrição...</option>
                    {rightOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              );
            })}
          </div>
        )}
      </div>

      <div className="exercise-actions">
        {!submitted ? (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleCheck}
            disabled={!isReady(exercise, answer)}
          >
            Conferir resposta
          </button>
        ) : (
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleRetry}>
            {correct ? 'Responder de novo' : 'Tentar novamente'}
          </button>
        )}

        {hintsShown < exercise.hints.length && !submitted && (
          <button
            type="button"
            className="btn btn-text btn-sm"
            onClick={() => setHintsShown((value) => value + 1)}
          >
            Pedir uma dica
          </button>
        )}

        {!correct && submitted && (
          <button
            type="button"
            className="btn btn-text btn-sm"
            onClick={() => setShowExplanation((value) => !value)}
          >
            {showExplanation ? 'Esconder explicação' : 'Ver explicação'}
          </button>
        )}
      </div>

      {hintsShown > 0 && (
        <div className="hint-list" aria-live="polite">
          <p className="hint-title">
            <InfoIcon size={15} /> Dicas
          </p>
          <ul>
            {exercise.hints.slice(0, hintsShown).map((hint) => (
              <li key={hint}>{hint}</li>
            ))}
          </ul>
        </div>
      )}

      <div aria-live="polite">
        {submitted && correct && (
          <div className="feedback feedback-ok">
            <p className="feedback-title">
              <CheckIcon size={16} /> Resposta correta!
            </p>
            <p>{exercise.explanation}</p>
          </div>
        )}
        {submitted && !correct && (
          <div className="feedback feedback-error">
            <p className="feedback-title">Ainda não é essa</p>
            <p>
              Sem problemas! Você pode pedir uma dica, ver a explicação ou tentar outra opção.
            </p>
          </div>
        )}
        {showExplanation && !correct && (
          <div className="feedback feedback-note">
            <p className="feedback-title">Explicação</p>
            <p>{exercise.explanation}</p>
          </div>
        )}
      </div>
    </article>
  );
};
