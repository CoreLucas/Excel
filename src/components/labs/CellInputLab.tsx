import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { FormulaBar } from '../FormulaBar';

const initialText = '= a comida da minha avó';

export const CellInputLab: React.FC = () => {
  const [text, setText] = useState(initialText);
  const [width, setWidth] = useState(120);
  const [wrap, setWrap] = useState(false);
  const [apostrophe, setApostrophe] = useState(false);
  const [typed, setTyped] = useState(false);

  const looksLikeFormula = text.startsWith('=');
  const showsError = looksLikeFormula && !apostrophe;
  const display = apostrophe && looksLikeFormula ? text.slice(1) : text;

  return (
    <LabShell
      title="Simulador de digitação na célula"
      intro="Digite um texto, ajuste a largura e teste a quebra de linha e o apóstrofe. O objetivo é ver como o Excel interpreta o conteúdo antes de confirmar."
      note="Simulação didática: o Excel real tem dezenas de outros comportamentos. Aqui trabalhamos apenas texto, largura, quebra e apóstrofe."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">O que observar</p>
          <h4>{showsError ? 'O Excel tentaria calcular' : 'Conteúdo tratado como texto'}</h4>
          <p>
            {showsError
              ? 'Um texto que começa com = é interpretado como fórmula. Para guardar o sinal como texto, use apóstrofe.'
              : apostrophe && looksLikeFormula
                ? 'Com o apóstrofe, o sinal de igual fica como texto. Ele não aparece na célula, mas aparece na barra de fórmulas.'
                : 'O conteúdo é exibido como texto. A quebra automática e a largura mudam apenas a apresentação.'}
          </p>
          <p className="lab-tip">
            No arquivo 02, E6 tem um texto longo e E7 começa com “=”. São os dois casos desta aula.
          </p>
        </div>
      )}
    >
      <div className="cell-lab">
        <div className="cell-lab-toolbar">
          <label className="switch">
            <input type="checkbox" checked={apostrophe} onChange={(event) => setApostrophe(event.target.checked)} />
            <span>Usar apóstrofe (&apos;)</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={wrap} onChange={(event) => setWrap(event.target.checked)} />
            <span>Quebrar texto automaticamente</span>
          </label>
          <label className="range-control">
            <span>Largura da coluna</span>
            <input
              type="range"
              min={70}
              max={300}
              step={10}
              value={width}
              onChange={(event) => setWidth(Number(event.target.value))}
              aria-label="Largura da coluna"
            />
            <output>{width}px</output>
          </label>
        </div>

        <div className="cell-lab-canvas">
          <div className="cell-lab-column" style={{ width }}>
            <span className="cell-lab-letter">E</span>
            <div
              className={`cell-lab-cell ${wrap ? 'is-wrapped' : ''} ${showsError ? 'is-error' : ''}`}
              style={{ width }}
            >
              {showsError ? '#NAME?' : display}
            </div>
          </div>
          <div className="cell-lab-neighbor">
            <span className="cell-lab-letter">F</span>
            <div className="cell-lab-cell">Próxima coluna</div>
          </div>
        </div>

        <FormulaBar
          address="E7"
          value={showsError ? '#NAME?' : `${apostrophe && looksLikeFormula ? "'" : ''}${display}`}
          label={showsError ? 'erro de fórmula' : 'texto'}
        />

        <label className="field">
          <span>Conteúdo digitado</span>
          <input
            className="input"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setTyped(true);
            }}
            placeholder="Digite um texto para a célula"
          />
        </label>

        <p className="lab-feedback" aria-live="polite">
          {!typed
            ? 'Altere o texto acima para testar outros casos.'
            : showsError
              ? 'Sem apóstrofe, o sinal de igual faz o Excel tentar calcular. O resultado é um erro.'
              : wrap
                ? 'Com a quebra automática, o texto ocupa várias linhas dentro da célula. A altura da linha se ajusta.'
                : 'Sem quebra, o texto que passa da largura é cortado ou invade a célula vizinha, dependendo do conteúdo dela.'}
        </p>
      </div>
    </LabShell>
  );
};