import React, { useMemo, useState } from 'react';
import { LabShell } from './LabShell';

const initialRows = [
  { label: 'Janeiro', values: [120, 480, 910] },
  { label: 'Fevereiro', values: [95, 620, 870] },
  { label: 'Março', values: [140, 550, 1020] },
  { label: 'Abril', values: [88, 390, 760] },
  { label: 'Maio', values: [210, 710, 980] },
  { label: 'Junho', values: [75, 300, 640] },
];

const iconFor = (value: number, inverted: boolean) => {
  if (value <= 320) return inverted ? '▲' : '▼';
  if (value <= 550) return '●';
  return inverted ? '▼' : '▲';
};

export const ConditionalFormatLab: React.FC = () => {
  const [rows, setRows] = useState(initialRows);
  const [lowRule, setLowRule] = useState(true);
  const [highRule, setHighRule] = useState(true);
  const [icons, setIcons] = useState(false);
  const [bars, setBars] = useState(false);
  const [inverted, setInverted] = useState(false);
  const [reference, setReference] = useState(900);

  const maxAverage = useMemo(
    () =>
      Math.max(
        ...rows.map((row) => Math.round((row.values[0] + row.values[1] + row.values[2]) / 3)),
      ),
    [rows],
  );

  const updateValue = (rowIndex: number, colIndex: number, raw: string) => {
    const value = Number(raw) || 0;
    setRows((current) =>
      current.map((row, index) =>
        index === rowIndex
          ? { ...row, values: row.values.map((cell, cellIndex) => (cellIndex === colIndex ? value : cell)) }
          : row,
      ),
    );
  };

  return (
    <LabShell
      title="Bancada de formatação condicional"
      intro="Ligue as regras e altere os valores. A cor, o ícone e a barra mudam, mas os números continuam iguais e prontos para calcular."
      note="Simulação das três regras do arquivo 04: valores até 100, valores acima da referência, conjunto de ícones e barra de dados."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Regras ativas</p>
          <ul className="mini-check">
            <li className={lowRule ? 'is-done' : ''}>Valor menor ou igual a 100</li>
            <li className={highRule ? 'is-done' : ''}>Valor maior que a referência</li>
            <li className={icons ? 'is-done' : ''}>Conjunto de ícones</li>
            <li className={bars ? 'is-done' : ''}>Barra de dados</li>
          </ul>
          <label className="inline-field">
            Referência (F19)
            <input
              type="number"
              min={0}
              step={50}
              value={reference}
              onChange={(event) => setReference(Number(event.target.value) || 0)}
            />
          </label>
          <p className="lab-tip">
            A formatação condicional não altera o valor da célula. O número usado no cálculo continua
            sendo o mesmo.
          </p>
        </div>
      }
    >
      <div className="conditional-lab">
        <div className="conditional-controls">
          <label className="switch">
            <input type="checkbox" checked={lowRule} onChange={(event) => setLowRule(event.target.checked)} />
            <span>Destacar até 100</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={highRule} onChange={(event) => setHighRule(event.target.checked)} />
            <span>Destacar acima da referência</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={icons} onChange={(event) => setIcons(event.target.checked)} />
            <span>Ícones</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={bars} onChange={(event) => setBars(event.target.checked)} />
            <span>Barras</span>
          </label>
          <label className="switch">
            <input
              type="checkbox"
              checked={inverted}
              onChange={(event) => setInverted(event.target.checked)}
              disabled={!icons}
            />
            <span>Inverter ordem dos ícones</span>
          </label>
        </div>

        <table className="demo-table has-borders conditional-table">
          <thead>
            <tr>
              <th>Mês</th>
              <th>Janeiro</th>
              <th>Fevereiro</th>
              <th>Março</th>
              <th>Média</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => {
              const average = Math.round((row.values[0] + row.values[1] + row.values[2]) / 3);
              return (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, colIndex) => {
                    const isLow = lowRule && value <= 100;
                    const isHigh = highRule && value > reference;
                    return (
                      <td
                        key={colIndex}
                        className={`num conditional-cell ${isLow ? 'is-low' : ''} ${isHigh ? 'is-high' : ''}`}
                      >
                        <input
                          type="number"
                          value={value}
                          onChange={(event) => updateValue(rowIndex, colIndex, event.target.value)}
                          aria-label={`${row.label}, coluna ${colIndex + 1}`}
                        />
                        {icons && colIndex === 1 && (
                          <span className={`conditional-icon ${inverted ? 'is-inverted' : ''}`}>
                            {iconFor(value, inverted)}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td className="num conditional-cell conditional-average">
                    {bars && (
                      <span
                        className="data-bar"
                        style={{ width: `${Math.max(8, (average / maxAverage) * 100)}%` }}
                        aria-hidden
                      />
                    )}
                    <span className="conditional-average-value">{average}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="conditional-legend">
          <span><i className="legend-swatch is-low" /> até 100</span>
          <span><i className="legend-swatch is-high" /> acima de {reference}</span>
          {icons && <span>Ícones: {inverted ? 'ordem invertida' : 'ordem padrão'} (320 e 550)</span>}
          {bars && <span>Barra proporcional à média da coluna</span>}
        </div>

        <p className="lab-feedback" aria-live="polite">
          {!lowRule && !highRule && !icons && !bars
            ? 'Sem regras, a tabela volta à aparência neutra. O conteúdo nunca mudou.'
            : 'As regras são avaliações sobre o valor. Altere um número para 99, 101 ou acima da referência e veja a formatação reagir.'}
        </p>
      </div>
    </LabShell>
  );
};