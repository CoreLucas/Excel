import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { FormulaBar } from '../FormulaBar';

interface OrderRow {
  item: string;
  qty: number;
  price: number;
  discount: number;
}

const initialRows: OrderRow[] = [
  { item: 'Caderno', qty: 2, price: 10, discount: 0.05 },
  { item: 'Caneta', qty: 3, price: 4.5, discount: 0 },
  { item: 'Mochila', qty: 1, price: 120, discount: 0.1 },
];

const brl = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export const ReferenceDragLab: React.FC = () => {
  const [rows, setRows] = useState(initialRows);
  const [selected, setSelected] = useState(0);

  const update = (index: number, field: keyof OrderRow, value: string) => {
    setRows((current) =>
      current.map((row, rowIndex) => {
        if (rowIndex !== index) return row;
        if (field === 'item') return { ...row, item: value };
        return { ...row, [field]: Number(value) };
      }),
    );
  };

  const totals = rows.map((row) => row.qty * row.price - row.qty * row.price * row.discount);
  const total = totals.reduce((sum, value) => sum + value, 0);
  const selectedRow = rows[selected];
  const formula = `=C${4 + selected}*D${4 + selected}-C${4 + selected}*D${4 + selected}*E${4 + selected}`;

  return (
    <LabShell
      title="Fórmula reativa do pedido"
      intro="Altere quantidade, preço ou desconto e veja o resultado mudar. A fórmula usa referências de célula, não números digitados."
      note="Valores de exemplo para demonstrar a reatividade. O arquivo 08 traz o Pedido 9120 com a mesma estrutura de fórmula."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">Por que reage</p>
          <p>
            A fórmula guarda o endereço das células. Quando você altera C4, D4 ou E4, o Excel
            recalcula o resultado daquela linha.
          </p>
          <p className="lab-tip">
            Você também pode escrever mais curto assim: <code>=C4*D4*(1-E4)</code> — o resultado é o mesmo!
          </p>
        </div>
      )}
    >
      <div className="reference-lab">
        <FormulaBar address={`F${4 + selected}`} value={formula} label="fórmula da linha selecionada" />

        <div className="data-editor" role="table" aria-label="Pedido editável">
          <div className="data-editor-head" role="row">
            <span role="columnheader">Item</span>
            <span role="columnheader">Qtd.</span>
            <span role="columnheader">Preço</span>
            <span role="columnheader">Desconto</span>
            <span role="columnheader">Total</span>
          </div>
          {rows.map((row, index) => (
            <div
              key={index}
              className={`data-editor-row ${selected === index ? 'is-selected' : ''}`}
              role="row"
            >
              <button
                type="button"
                className="data-editor-item"
                onClick={() => setSelected(index)}
                aria-label={`Selecionar linha ${index + 1}`}
              >
                {row.item}
              </button>
              <input
                type="number"
                min={0}
                value={row.qty}
                onChange={(event) => update(index, 'qty', event.target.value)}
                aria-label={`Quantidade de ${row.item}`}
              />
              <input
                type="number"
                min={0}
                step={0.5}
                value={row.price}
                onChange={(event) => update(index, 'price', event.target.value)}
                aria-label={`Preço de ${row.item}`}
              />
              <input
                type="number"
                min={0}
                max={1}
                step={0.01}
                value={row.discount}
                onChange={(event) => update(index, 'discount', event.target.value)}
                aria-label={`Desconto de ${row.item}`}
              />
              <strong>{brl(totals[index])}</strong>
            </div>
          ))}
          <div className="data-editor-total">
            <span>Total do pedido</span>
            <strong>{brl(total)}</strong>
          </div>
        </div>

        <p className="lab-feedback">
          A linha selecionada é a {selected + 1}. Ao copiar a fórmula para a linha de baixo, as
          referências relativas se ajustam: C{4 + selected} vira C{5 + selected}, e assim por diante.
          O valor de {selectedRow.item} está em destaque.
        </p>
      </div>
    </LabShell>
  );
};