import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { SheetGrid } from '../SheetGrid';
import { FormulaBar } from '../FormulaBar';

const rows = [
  ['Marie Curie', '10/03/2018', '120', '15', '20', '115'],
  ['Benjamin Franklin', '12/03/2018', '95', '10', '12', '93'],
  ['Stephen Hawking', '15/03/2018', '140', '20', '25', '135'],
  ['Charles Darwin', '18/03/2018', '80', '8', '10', '78'],
  ['Carl Sagan', '22/03/2018', '160', '25', '30', '155'],
  ['Ada Lovelace', '25/03/2018', '110', '12', '15', '107'],
  ['Alan Turing', '28/03/2018', '130', '18', '20', '128'],
  ['Grace Hopper', '30/03/2018', '105', '14', '16', '103'],
  ['Linus Torvalds', '02/04/2018', '90', '9', '11', '88'],
];

export const HideColumnsLab: React.FC = () => {
  const [hidden, setHidden] = useState(true);

  return (
    <LabShell
      title="Coluna auxiliar oculta"
      intro="A coluna E (Desconto) está oculta, como a coluna G do arquivo 05. Alterne para ver que o total continua sendo calculado com ela."
      note="Valores de demonstração baseados na estrutura do arquivo 05. No original, a coluna oculta é G (Ponto por Tempo) e as linhas 13 a 18 também estão ocultas."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">Fórmula da coluna F</p>
          <code className="aside-formula">=C5+D5-E5</code>
          <p>
            O total soma os pontos e o bônus e subtrai o desconto. Se a coluna E for excluída, a
            fórmula quebra. Se for apenas oculta, continua funcionando.
          </p>
          <p className="lab-tip">
            Ocultar é diferente de excluir. Para reexibir, selecione as colunas vizinhas e escolha
            Reexibir.
          </p>
        </div>
      )}
    >
      <div className="hide-lab">
        <div className="lab-button-row">
          <button
            type="button"
            className={`chip ${hidden ? 'is-active' : ''}`}
            onClick={() => setHidden(true)}
          >
            Coluna E oculta
          </button>
          <button
            type="button"
            className={`chip ${!hidden ? 'is-active' : ''}`}
            onClick={() => setHidden(false)}
          >
            Coluna E visível
          </button>
        </div>

        <FormulaBar
          address="F5"
          value="=C5+D5-E5"
          label={hidden ? 'coluna E oculta' : 'coluna E visível'}
        />

        <SheetGrid
          columns={['A', 'B', 'C', 'D', 'E', 'F']}
          rows={rows}
          rowStart={5}
          hiddenColumns={hidden ? [4] : []}
          caption="Programa de pontos com coluna auxiliar"
          highlight={[
            { row: 0, col: 5, tone: 'green' },
            { row: 1, col: 5, tone: 'green' },
          ]}
        />

        <p className="lab-feedback" aria-live="polite">
          {hidden
            ? 'A coluna E não aparece, mas o total da coluna F continua usando o desconto. É o comportamento do arquivo 05 com a coluna G.'
            : 'Com a coluna visível, você consegue auditar o cálculo. Em uma planilha de trabalho, decida se a coluna auxiliar deve ficar à vista ou oculta.'}
        </p>
      </div>
    </LabShell>
  );
};