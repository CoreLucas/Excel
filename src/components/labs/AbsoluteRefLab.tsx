import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { FormulaBar } from '../FormulaBar';

const hours = [2.5, 2, 1.5, 3];
const price = 3;

export const AbsoluteRefLab: React.FC = () => {
  const [absolute, setAbsolute] = useState(false);

  const reference = absolute ? '$C$7' : 'C7';
  const results = hours.map((duration, index) => {
    if (absolute) return duration * price;
    if (index === 0) return duration * price;
    return 0;
  });

  return (
    <LabShell
      title="Arraste com e sem cifrão"
      intro="O preço por hora está em C7. Alterne entre a referência relativa e a absoluta e veja o que acontece quando a fórmula é copiada para as linhas de baixo."
      note="Demonstração com preço de R$ 3,00 por hora. No arquivo 09, o preço também está em C7 e as horas são convertidas com (D10-C10)*24."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">A regra</p>
          <p>
            Sem cifrão, a referência C7 anda junto com a fórmula: vira C8, C9, C10. Com $C$7, coluna
            e linha ficam travadas.
          </p>
          <p className="lab-tip">
            F4 alterna entre C7, $C7, C$7 e $C$7 enquanto o cursor está dentro da referência.
          </p>
        </div>
      )}
    >
      <div className="absolute-lab">
        <div className="lab-button-row">
          <button
            type="button"
            className={`chip ${!absolute ? 'is-active' : ''}`}
            onClick={() => setAbsolute(false)}
          >
            Referência relativa: C7
          </button>
          <button
            type="button"
            className={`chip ${absolute ? 'is-active' : ''}`}
            onClick={() => setAbsolute(true)}
          >
            Referência absoluta: $C$7
          </button>
        </div>

        <div className="absolute-price">
          <span>Preço por hora (C7)</span>
          <strong>R$ 3,00</strong>
        </div>

        <div className="absolute-table" role="table" aria-label="Lan House">
          <div className="absolute-head" role="row">
            <span role="columnheader">Cliente</span>
            <span role="columnheader">Horas</span>
            <span role="columnheader">Fórmula</span>
            <span role="columnheader">Valor</span>
          </div>
          {hours.map((duration, index) => (
            <div key={duration + String(index)} className="absolute-row" role="row">
              <span>{['Albert Einstein', 'Nicola Tesla', 'Marie Curie', 'Carl Sagan'][index]}</span>
              <span className="mono">{duration.toString().replace('.', ',')} h</span>
              <code>{`=E${10 + index}*${reference}`}</code>
              <strong className={results[index] === 0 ? 'is-zero' : ''}>
                {results[index] === 0 ? 'R$ 0,00' : `R$ ${results[index].toFixed(2).replace('.', ',')}`}
              </strong>
            </div>
          ))}
        </div>

        <FormulaBar
          address="F10"
          value={`=E10*${reference}`}
          label={absolute ? 'referência travada' : 'referência relativa'}
        />

        <p className="lab-feedback" aria-live="polite">
          {absolute
            ? 'Com $C$7, todas as linhas continuam usando o preço de C7. É o comportamento correto para arrastar a fórmula.'
            : 'Sem cifrão, a primeira linha funciona, mas as seguintes passam a apontar para C8, C9 e C10, que não têm o preço. O valor cai para zero.'}
        </p>
      </div>
    </LabShell>
  );
};