import React, { useState } from 'react';
import { LabShell } from './LabShell';

const expressions = [
  { expression: '=2*6/3', result: '4', steps: ['2 × 6 = 12', '12 ÷ 3 = 4'] },
  { expression: '=3+2*4', result: '11', steps: ['2 × 4 = 8', '3 + 8 = 11'] },
  { expression: '=(3+2)*4', result: '20', steps: ['3 + 2 = 5', '5 × 4 = 20'] },
  { expression: '=60/(3+2)*4', result: '48', steps: ['3 + 2 = 5', '60 ÷ 5 = 12', '12 × 4 = 48'] },
  { expression: '=60/((3+2)*4)', result: '3', steps: ['3 + 2 = 5', '5 × 4 = 20', '60 ÷ 20 = 3'] },
  { expression: '=2^3*3^2', result: '72', steps: ['2³ = 8', '3² = 9', '8 × 9 = 72'] },
  { expression: '=((2^3)*3)^2', result: '576', steps: ['2³ = 8', '8 × 3 = 24', '24² = 576'] },
];

export const PrecedenceLab: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const item = expressions[index];

  const selectExpression = (nextIndex: number) => {
    setIndex(nextIndex);
    setRevealed(false);
  };

  return (
    <LabShell
      title="Bancada de precedência"
      intro="Escolha uma das sete expressões do arquivo 07, tente prever o resultado e depois revele o passo a passo."
      note="As expressões são exatamente as do arquivo 07 - Operações aritméticas elementares.xlsx."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">Ordem de cálculo</p>
          <ol className="mini-steps">
            <li>Parênteses</li>
            <li>Potência</li>
            <li>Multiplicação e divisão, da esquerda para a direita</li>
            <li>Soma e subtração, da esquerda para a direita</li>
          </ol>
          <p className="lab-tip">
            Se a sua conta deu outro resultado, provavelmente a ordem foi aplicada fora da sequência.
          </p>
        </div>
      )}
    >
      <div className="precedence-lab">
        <div className="precedence-expressions" role="group" aria-label="Expressões">
          {expressions.map((expression, expressionIndex) => (
            <button
              key={expression.expression}
              type="button"
              className={`chip chip-mono ${index === expressionIndex ? 'is-active' : ''}`}
              onClick={() => selectExpression(expressionIndex)}
            >
              {expression.expression}
            </button>
          ))}
        </div>

        <div className="precedence-stage">
          <p className="eyebrow">Expressão selecionada</p>
          <code className="precedence-formula">{item.expression}</code>
          {!revealed ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setRevealed(true)}>
              Revelar resolução
            </button>
          ) : (
            <>
              <ol className="precedence-steps">
                {item.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="precedence-result">
                Resultado <strong>{item.result}</strong>
              </p>
            </>
          )}
        </div>

        <p className="lab-feedback">
          Tente explicar em voz alta por que a multiplicação ou a divisão acontece antes da soma.
          Se você consegue justificar a ordem, não precisa decorar os resultados.
        </p>
      </div>
    </LabShell>
  );
};