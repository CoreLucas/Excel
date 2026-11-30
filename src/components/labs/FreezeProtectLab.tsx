import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { LockOpenIcon } from '../Icons';

const vehicles = [
  ['Fiat Argo', 'Gasolina', '2019', '7'],
  ['VW Gol', 'Flex', '2017', '9'],
  ['Ford Ka', 'Etanol', '2016', '10'],
  ['Renault Sandero', 'Flex', '2018', '8'],
  ['Chevrolet Onix', 'Gasolina', '2020', '6'],
  ['Toyota Corolla', 'Flex', '2015', '11'],
  ['Hyundai HB20', 'Flex', '2019', '7'],
  ['Jeep Renegade', 'Diesel', '2018', '8'],
];

export const FreezeProtectLab: React.FC = () => {
  const [frozen, setFrozen] = useState(true);
  const [unlocked, setUnlocked] = useState(true);
  const [protectedSheet, setProtectedSheet] = useState(false);
  const [message, setMessage] = useState('');

  const tryEdit = (row: number, column: string) => {
    if (!protectedSheet) {
      setMessage(`Você editou ${column}${row + 5}. A proteção está desligada.`);
      return;
    }
    if (unlocked) {
      setMessage(`Você editou ${column}${row + 5}. A célula de entrada estava desbloqueada.`);
      return;
    }
    setMessage(
      `A célula ${column}${row + 5} está bloqueada. Desbloqueie as entradas antes de proteger a planilha.`,
    );
  };

  return (
    <LabShell
      title="Congelar, desbloquear e proteger"
      intro="Role a tabela, congele o cabeçalho e tente editar uma célula com a proteção ativa. A ordem das ações muda o resultado."
      note="Simulação do fluxo dos arquivos 08 e 09. A senha e a proteção real ficam no Excel; aqui o objetivo é entender a sequência."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Ordem correta</p>
          <ol className="mini-steps">
            <li>Desbloquear as células de entrada.</li>
            <li>Manter as fórmulas bloqueadas.</li>
            <li>Ativar a proteção da planilha.</li>
          </ol>
          <p className="lab-tip">
            Se você proteger antes de desbloquear, até as células de digitação ficam travadas.
          </p>
        </div>
      }
    >
      <div className="freeze-lab">
        <div className="freeze-controls">
          <label className="switch">
            <input type="checkbox" checked={frozen} onChange={(event) => setFrozen(event.target.checked)} />
            <span>Congelar cabeçalho em A11</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={unlocked} onChange={(event) => setUnlocked(event.target.checked)} />
            <span>Desbloquear células de entrada</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={protectedSheet} onChange={(event) => setProtectedSheet(event.target.checked)} />
            <span>Proteger planilha</span>
          </label>
        </div>

        <div className="freeze-note-row">
          <span className={`lock-pill ${protectedSheet ? 'is-on' : ''}`}>
            <LockOpenIcon size={14} /> {protectedSheet ? 'Proteção ativa' : 'Sem proteção'}
          </span>
          <span className="freeze-hint">Role a área abaixo para testar o congelamento.</span>
        </div>

        <div className={`freeze-scroll ${frozen ? 'is-frozen' : ''}`} aria-label="Tabela com rolagem">
          <table className="demo-table has-borders freeze-table">
            <thead>
              <tr>
                <th>Veículo</th>
                <th>Combustível</th>
                <th>Ano</th>
                <th>Idade</th>
                <th>Editar</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((row, index) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td className="num">{row[2]}</td>
                  <td className="num">{row[3]}</td>
                  <td>
                    <div className="freeze-edit">
                      <button
                        type="button"
                        className={`cell-action ${protectedSheet && !unlocked ? 'is-locked' : ''}`}
                        onClick={() => tryEdit(index, 'B')}
                      >
                        Editar entrada
                      </button>
                      <button
                        type="button"
                        className="cell-action is-locked"
                        onClick={() => tryEdit(index, 'D')}
                      >
                        Editar idade
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="lab-feedback" aria-live="polite">
          {message ||
            (protectedSheet && !unlocked
              ? 'A planilha está protegida e as entradas continuam bloqueadas. É o erro de ordem mais comum.'
              : protectedSheet && unlocked
                ? 'As células de entrada estão desbloqueadas e a planilha está protegida. As fórmulas seguem travadas.'
                : 'A proteção está desligada. Qualquer célula aceita edição, inclusive as que contêm fórmulas.')}
        </p>

        <div className="freeze-print">
          <strong>Impressão</strong>
          <p>
            Para imprimir, defina a área, escolha a orientação e use Ajustar Planilha para uma página
            de largura. O roteiro completo está no material complementar da aula.
          </p>
        </div>
      </div>
    </LabShell>
  );
};