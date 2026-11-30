import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { FormulaBar } from '../FormulaBar';

const brl = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export const ConsolidationLab: React.FC = () => {
  const [september, setSeptember] = useState(4895);
  const [october, setOctober] = useState(5210);
  const [linked, setLinked] = useState(false);
  const [activeSheet, setActiveSheet] = useState<'set' | 'out' | 'ano'>('ano');

  const frozenSeptember = 4895;
  const frozenOctober = 5210;

  const setValue = linked ? september : frozenSeptember;
  const outValue = linked ? october : frozenOctober;
  const annual = setValue + outValue;

  const monthlyNet = (value: number) => value - value * 0.11;

  return (
    <LabShell
      title="Consolidação anual com e sem referências"
      intro="Altere o total de setembro ou outubro e compare as duas formas de montar a aba anual: digitando os valores ou referenciando as abas mensais."
      note="Modelo simplificado para mostrar a ligação entre abas. No projeto RPA, a aba anual traz quatro indicadores e usa o mesmo princípio."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Referência entre abas</p>
          <code className="aside-formula">='RPA-Set2018'!E10</code>
          <p>
            O apóstrofe é necessário porque o nome da aba tem hífen. Depois vem o ponto de exclamação
            e o endereço da célula.
          </p>
          <p className="lab-tip">
            Se a aba for renomeada ou excluída, a referência pode quebrar. Confira depois de
            reorganizar as planilhas.
          </p>
        </div>
      }
    >
      <div className="consolidation-lab">
        <div className="lab-button-row">
          <button
            type="button"
            className={`chip ${!linked ? 'is-active' : ''}`}
            onClick={() => setLinked(false)}
          >
            Valores digitados na anual
          </button>
          <button
            type="button"
            className={`chip ${linked ? 'is-active' : ''}`}
            onClick={() => setLinked(true)}
          >
            Referências entre abas
          </button>
        </div>

        <div className="sheet-tabs" role="tablist" aria-label="Abas do projeto">
          {[
            { key: 'set' as const, label: 'RPA-Set2018' },
            { key: 'out' as const, label: 'RPA-Out2018' },
            { key: 'ano' as const, label: 'RPA-Ano2018' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeSheet === tab.key}
              className={`sheet-tab ${activeSheet === tab.key ? 'is-active' : ''}`}
              onClick={() => setActiveSheet(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeSheet === 'ano' ? (
          <table className="demo-table has-borders">
            <thead>
              <tr>
                <th>Mês</th>
                <th>Serviços</th>
                <th>INSS descontado</th>
                <th>Líquido</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Setembro</td>
                <td className="num">{brl(setValue)}</td>
                <td className="num">{brl(setValue * 0.11)}</td>
                <td className="num">{brl(monthlyNet(setValue))}</td>
              </tr>
              <tr>
                <td>Outubro</td>
                <td className="num">{brl(outValue)}</td>
                <td className="num">{brl(outValue * 0.11)}</td>
                <td className="num">{brl(monthlyNet(outValue))}</td>
              </tr>
              <tr className="is-total">
                <th>Total</th>
                <td className="num">{brl(annual)}</td>
                <td className="num">{brl(annual * 0.11)}</td>
                <td className="num">{brl(monthlyNet(annual))}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <div className="month-sheet">
            <p className="eyebrow">Total de serviços da aba mensal</p>
            <label className="field field-compact">
              <span>{activeSheet === 'set' ? 'Setembro' : 'Outubro'} (E10)</span>
              <input
                type="number"
                min={0}
                step={50}
                value={activeSheet === 'set' ? september : october}
                onChange={(event) => {
                  const value = Number(event.target.value) || 0;
                  if (activeSheet === 'set') setSeptember(value);
                  else setOctober(value);
                }}
              />
            </label>
            <p className="month-sheet-hint">
              Altere este valor e volte para a aba RPA-Ano2018. Com referências, o total anual
              acompanha. Com valores digitados, ele fica parado.
            </p>
          </div>
        )}

        <FormulaBar
          address="C5"
          value={linked ? "='RPA-Set2018'!E10" : brl(frozenSeptember)}
          label={linked ? 'referência entre abas' : 'valor digitado'}
        />

        <p className="lab-feedback" aria-live="polite">
          {linked
            ? 'A aba anual está ligada às folhas mensais. Qualquer alteração em setembro ou outubro aparece no total do ano.'
            : 'A aba anual guarda números fixos. Se um mês mudar, o total anual continuará mostrando os valores antigos até alguém editar a célula.'}
        </p>
      </div>
    </LabShell>
  );
};