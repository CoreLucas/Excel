import React, { useState } from 'react';
import { LabShell } from './LabShell';

const rows = [
  ['Maria Silva', '12/05/2018', '123,40', 'Atendimento atencioso'],
  ['Carlos Barreto', '14/05/2018', '98,00', 'Boa comida'],
  ['Bianca Ferreira', '15/05/2018', '210,75', 'Ambiente agradável'],
  ['Alex Trindade', '18/05/2018', '75,50', 'Voltaria'],
];

export const FormatBasicLab: React.FC = () => {
  const [titleBold, setTitleBold] = useState(false);
  const [headerFill, setHeaderFill] = useState(false);
  const [borders, setBorders] = useState(false);
  const [currency, setCurrency] = useState(false);
  const [gridlines, setGridlines] = useState(true);

  const applyFinal = () => {
    setTitleBold(true);
    setHeaderFill(true);
    setBorders(true);
    setCurrency(true);
    setGridlines(false);
  };

  const reset = () => {
    setTitleBold(false);
    setHeaderFill(false);
    setBorders(false);
    setCurrency(false);
    setGridlines(true);
  };

  return (
    <LabShell
      title="Antes e depois da formatação"
      intro="Ligue e desligue os recursos para ver o efeito na leitura da tabela. A situação inicial é a mesma pesquisa de satisfação do arquivo 03."
      note="Os valores são de exemplo para a demonstração visual. O que importa é a diferença entre depender da grade e usar formatação real."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">Checklist do resultado</p>
          <ul className="mini-check">
            <li className={titleBold ? 'is-done' : ''}>Título com destaque</li>
            <li className={headerFill ? 'is-done' : ''}>Cabeçalho com contraste</li>
            <li className={borders ? 'is-done' : ''}>Bordas reais na tabela</li>
            <li className={currency ? 'is-done' : ''}>Valores em moeda</li>
            <li className={!gridlines ? 'is-done' : ''}>Grade desligada</li>
          </ul>
          <p className="lab-tip">
            No arquivo 03, compare as abas Situação Inicial e Resultado Final depois de testar aqui.
          </p>
        </div>
      )}
    >
      <div className="format-lab">
        <div className="format-lab-controls">
          <label className="switch">
            <input type="checkbox" checked={titleBold} onChange={(event) => setTitleBold(event.target.checked)} />
            <span>Título em negrito</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={headerFill} onChange={(event) => setHeaderFill(event.target.checked)} />
            <span>Cabeçalho destacado</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={borders} onChange={(event) => setBorders(event.target.checked)} />
            <span>Bordas</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={currency} onChange={(event) => setCurrency(event.target.checked)} />
            <span>Formato de moeda</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={gridlines} onChange={(event) => setGridlines(event.target.checked)} />
            <span>Linhas de grade</span>
          </label>
        </div>

        <div className={`format-lab-canvas ${gridlines ? 'has-grid' : ''}`}>
          <p className={`format-lab-title ${titleBold ? 'is-bold' : ''}`}>
            Resultado da pesquisa de satisfação
          </p>
          <table className={`demo-table ${borders ? 'has-borders' : ''}`}>
            <thead>
              <tr>
                {['Cliente', 'Data', 'Valor gasto', 'Comentário'].map((header) => (
                  <th key={header} className={headerFill ? 'is-filled' : ''}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td className="num">{row[1]}</td>
                  <td className="num">{currency ? `R$ ${row[2]}` : row[2]}</td>
                  <td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lab-button-row">
          <button type="button" className="btn btn-primary btn-sm" onClick={applyFinal}>
            Aplicar resultado final
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            Voltar à situação inicial
          </button>
        </div>
        <p className="lab-feedback" aria-live="polite">
          {!gridlines && !borders
            ? 'Sem grade e sem bordas, a tabela perde os limites. É o teste que mostra por que as bordas importam.'
            : 'Alterne os recursos e observe como a hierarquia muda. O cabeçalho deve se distinguir dos dados sem competir com eles.'}
        </p>
      </div>
    </LabShell>
  );
};