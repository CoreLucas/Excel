import React, { useMemo, useState } from 'react';
import { LabShell } from './LabShell';
import { FormulaBar } from '../FormulaBar';

type PasteMode = 'formulas' | 'values' | 'formats' | 'transpose';

const source = [
  { product: 'Caderno', qty: 2, price: 10 },
  { product: 'Caneta', qty: 3, price: 4.5 },
  { product: 'Mochila', qty: 1, price: 120 },
];

const modes: { key: PasteMode; label: string; description: string }[] = [
  {
    key: 'formulas',
    label: 'Fórmulas',
    description: 'Leva a expressão e ajusta as referências relativas para o novo lugar.',
  },
  {
    key: 'values',
    label: 'Valores',
    description: 'Leva apenas o resultado calculado. A ligação com a origem desaparece.',
  },
  {
    key: 'formats',
    label: 'Formatos',
    description: 'Leva cor, borda e formato de número, sem tocar no conteúdo.',
  },
  {
    key: 'transpose',
    label: 'Transpor',
    description: 'Inverte linhas e colunas. Útil para reorganizar títulos.',
  },
];

const brl = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export const PasteSpecialLab: React.FC = () => {
  const [mode, setMode] = useState<PasteMode>('values');
  const [pasted, setPasted] = useState(false);
  const [sourcePrice, setSourcePrice] = useState(10);

  const rows = source.map((row, index) => ({
    ...row,
    price: index === 0 ? sourcePrice : row.price,
    total: row.qty * (index === 0 ? sourcePrice : row.price),
  }));

  const activeMode = modes.find((item) => item.key === mode) ?? modes[0];

  const pasteLabel = useMemo(() => {
    if (mode === 'values') return 'Números congelados';
    if (mode === 'formulas') return 'Fórmulas ajustadas';
    if (mode === 'formats') return 'Aparência copiada';
    return 'Linhas e colunas invertidas';
  }, [mode]);

  return (
    <LabShell
      title="Bancada de Colar Especial"
      intro="Altere o preço do caderno, escolha uma forma de colar e compare o que chega ao destino. A diferença entre valor e fórmula fica visível na barra fx."
      note="Os valores são de exemplo. O arquivo 11 mostra as mesmas opções aplicadas à tabela de vendas original."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Opção ativa</p>
          <h4>{activeMode.label}</h4>
          <p>{activeMode.description}</p>
          <p className="lab-tip">
            Colar como valor é uma via de mão única: depois de salvar, a fórmula não volta.
          </p>
        </div>
      }
    >
      <div className="paste-lab">
        <div className="paste-source">
          <div className="paste-panel-head">
            <span>Origem</span>
            <label className="inline-field">
              Preço do caderno
              <input
                type="number"
                min={1}
                step={1}
                value={sourcePrice}
                onChange={(event) => setSourcePrice(Number(event.target.value) || 1)}
              />
            </label>
          </div>
          <table className="demo-table has-borders">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Qtd.</th>
                <th>Preço</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.product}>
                  <td>{row.product}</td>
                  <td className="num">{row.qty}</td>
                  <td className="num">{brl(row.price)}</td>
                  <td className="num">{brl(row.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="paste-formula-note">
            A coluna Total contém <code>=C2*D2</code> e segue para as linhas de baixo.
          </p>
        </div>

        <div className="paste-controls" role="group" aria-label="Modo de colagem">
          {modes.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`chip ${mode === item.key ? 'is-active' : ''}`}
              onClick={() => {
                setMode(item.key);
                setPasted(false);
              }}
            >
              {item.label}
            </button>
          ))}
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setPasted(true)}>
            Colar Especial
          </button>
        </div>

        <div className={`paste-target ${pasted ? 'is-filled' : ''}`}>
          <div className="paste-panel-head">
            <span>Destino</span>
            <span className="paste-state">{pasted ? pasteLabel : 'Área vazia'}</span>
          </div>
          {!pasted ? (
            <p className="paste-placeholder">
              Escolha uma opção e clique em Colar Especial para ver o resultado.
            </p>
          ) : mode === 'formats' ? (
            <div className="paste-format-preview">
              <p>O conteúdo original permanece.</p>
              <span className="paste-formatted-cell">R$ 20,00</span>
              <p className="paste-small">A célula recebeu cor, borda e formato de moeda, mas o valor não veio da origem.</p>
            </div>
          ) : mode === 'transpose' ? (
            <table className="demo-table has-borders">
              <tbody>
                <tr>
                  <th>Produto</th>
                  {rows.map((row) => (
                    <td key={row.product}>{row.product}</td>
                  ))}
                </tr>
                <tr>
                  <th>Qtd.</th>
                  {rows.map((row) => (
                    <td key={row.product} className="num">
                      {row.qty}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th>Total</th>
                  {rows.map((row) => (
                    <td key={row.product} className="num">
                      {brl(row.total)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          ) : (
            <table className="demo-table has-borders">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Qtd.</th>
                  <th>Preço</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.product}>
                    <td>{row.product}</td>
                    <td className="num">{row.qty}</td>
                    <td className="num">{brl(row.price)}</td>
                    <td className={`num ${mode === 'values' ? 'is-frozen' : ''}`}>
                      {brl(row.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {pasted && mode !== 'formats' && mode !== 'transpose' && (
          <FormulaBar
            address="H2"
            value={mode === 'values' ? brl(rows[0].total) : '=F2*G2'}
            label={mode === 'values' ? 'valor colado, sem fórmula' : 'fórmula ajustada'}
          />
        )}

        <p className="lab-feedback" aria-live="polite">
          {!pasted
            ? 'A origem tem fórmulas. O destino pode receber a fórmula, o número ou apenas o formato.'
            : mode === 'values'
              ? 'O destino mostra o resultado atual. Se você alterar o preço na origem depois de colar como valor, o destino não acompanha.'
              : mode === 'formulas'
                ? 'A fórmula foi ajustada para a nova posição. Mudou a origem, o destino recalculou.'
                : mode === 'formats'
                  ? 'O conteúdo não foi copiado. Apenas a aparência viajou.'
                  : 'A tabela foi girada. Confira se as referências continuam apontando para as células certas.'}
        </p>
      </div>
    </LabShell>
  );
};