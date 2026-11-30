import React, { useMemo, useState } from 'react';
import { LabShell } from './LabShell';

type Scenario = 'number' | 'two-numbers' | 'date' | 'weekday' | 'geometric';

const scenarios: { key: Scenario; label: string; hint: string }[] = [
  { key: 'number', label: 'Um número', hint: 'Arraste simples copia; com Ctrl, incrementa.' },
  { key: 'two-numbers', label: 'Dois números', hint: '2 e 4 viram 6, 8, 10... sem precisar de Ctrl.' },
  { key: 'date', label: 'Uma data', hint: 'Arraste simples avança um dia; com Ctrl, repete.' },
  { key: 'weekday', label: 'Dia da semana', hint: 'A lista continua automaticamente.' },
  { key: 'geometric', label: 'Progressão geométrica', hint: 'Cada célula multiplica por 2.' },
];

const weekdays = [
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
  'domingo',
];

const pad = (value: number) => String(value).padStart(2, '0');

const addDays = (start: Date, days: number) => {
  const next = new Date(start.getTime());
  next.setDate(next.getDate() + days);
  return `${pad(next.getDate())}/${pad(next.getMonth() + 1)}/${next.getFullYear()}`;
};

export const AutofillSimLab: React.FC = () => {
  const [scenario, setScenario] = useState<Scenario>('number');
  const [ctrl, setCtrl] = useState(false);
  const [filled, setFilled] = useState(false);

  const cells = useMemo(() => {
    if (!filled) return ['', '', '', '', '', '', '', ''];
    if (scenario === 'number') {
      return Array.from({ length: 8 }, (_, index) => String(ctrl ? index + 1 : 1));
    }
    if (scenario === 'two-numbers') {
      return Array.from({ length: 8 }, (_, index) => String(2 + index * 2));
    }
    if (scenario === 'date') {
      const start = new Date(2018, 8, 1);
      return Array.from({ length: 8 }, (_, index) => addDays(start, ctrl ? 0 : index));
    }
    if (scenario === 'weekday') {
      return Array.from({ length: 8 }, (_, index) => weekdays[index % 7]);
    }
    return Array.from({ length: 8 }, (_, index) => String(2 ** (index + 1)));
  }, [scenario, ctrl, filled]);

  const active = scenarios.find((item) => item.key === scenario) ?? scenarios[0];

  return (
    <LabShell
      title="Simulador da alça de preenchimento"
      intro="Escolha o conteúdo inicial, decida se vai segurar Ctrl e arraste a alça. A série aparece nas oito células seguintes."
      note="O comportamento real depende do conteúdo, do formato e das listas personalizadas do Excel. Aqui estão os cinco casos mais usados na aula."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Caso selecionado</p>
          <h4>{active.label}</h4>
          <p>{active.hint}</p>
          <p className="lab-tip">
            Se a data estiver armazenada como texto, a alça não avança. O alinhamento da célula ajuda a
            perceber: data real fica à direita.
          </p>
        </div>
      }
    >
      <div className="autofill-lab">
        <div className="autofill-controls">
          <div className="chip-row" role="group" aria-label="Cenário de preenchimento">
            {scenarios.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`chip ${scenario === item.key ? 'is-active' : ''}`}
                onClick={() => {
                  setScenario(item.key);
                  setFilled(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={ctrl}
              onChange={(event) => {
                setCtrl(event.target.checked);
                setFilled(false);
              }}
              disabled={scenario === 'two-numbers' || scenario === 'weekday' || scenario === 'geometric'}
            />
            <span>Segurar Ctrl durante o arraste</span>
          </label>
        </div>

        <div className="autofill-sheet" aria-label="Série simulada">
          <div className="autofill-row">
            {cells.map((cell, index) => (
              <div key={index} className={`autofill-cell ${cell ? 'is-filled' : ''}`}>
                <span className="autofill-col">{String.fromCharCode(65 + index)}</span>
                <span className="autofill-value">{cell}</span>
              </div>
            ))}
            <span className={`autofill-handle ${filled ? 'is-used' : ''}`} aria-hidden />
          </div>
        </div>

        <div className="lab-button-row">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setFilled(true)}
            disabled={filled}
          >
            Arrastar a alça
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setFilled(false)}
            disabled={!filled}
          >
            Limpar série
          </button>
        </div>

        <p className="lab-feedback" aria-live="polite">
          {!filled
            ? 'A célula inicial está pronta. Arraste para ver o que o Excel faria.'
            : scenario === 'number'
              ? ctrl
                ? 'Com Ctrl, o 1 virou 1, 2, 3, 4... O Ctrl inverte o comportamento padrão.'
                : 'Sem Ctrl, o 1 foi copiado. Para incrementar, selecione dois números ou segure Ctrl.'
              : scenario === 'two-numbers'
                ? 'Com dois números selecionados, o Excel entende o passo 2 e continua a série sem Ctrl.'
                : scenario === 'date'
                  ? ctrl
                    ? 'Com Ctrl, a data foi repetida. É o comportamento inverso ao arraste simples.'
                    : 'Sem Ctrl, a data avançou um dia por célula.'
                  : scenario === 'weekday'
                    ? 'A lista de dias da semana continua até domingo e recomeça.'
                    : 'A progressão geométrica dobra a cada célula: 2, 4, 8, 16...'}
        </p>
      </div>
    </LabShell>
  );
};