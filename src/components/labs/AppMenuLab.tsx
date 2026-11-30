import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { LinkIcon } from '../Icons';

type Screen = 'menu' | 'lancamentos' | 'relatorios';

const screens: { key: Screen; label: string; description: string }[] = [
  {
    key: 'menu',
    label: 'Menu',
    description: 'A tela inicial concentra os botões. É a camada de navegação, não a área de dados.',
  },
  {
    key: 'lancamentos',
    label: 'Lançamentos',
    description: 'Aqui entram as movimentações de estoque. O botão Menu volta para a tela inicial.',
  },
  {
    key: 'relatorios',
    label: 'Relatórios',
    description: 'A aba de relatórios consulta os lançamentos e apresenta os totais.',
  },
];

const movements = [
  ['Entrada', 'Palete de papel A4', '120', '12/09/2018'],
  ['Saída', 'Caixa de arquivo', '35', '13/09/2018'],
  ['Entrada', 'Toner preto', '48', '14/09/2018'],
];

export const AppMenuLab: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('menu');
  const [cleanArea, setCleanArea] = useState(true);
  const [activeButton, setActiveButton] = useState<Screen>('menu');

  const goTo = (next: Screen) => {
    setScreen(next);
    setActiveButton(next);
  };

  const active = screens.find((item) => item.key === screen) ?? screens[0];

  return (
    <LabShell
      title="Menu navegável do Gerenciador de Estoques"
      intro="Clique nos botões para trocar de tela. É uma simulação dos hiperlinks internos criados com Ctrl+K no arquivo 01."
      note="A aparência é uma simplificação. No Excel, os botões são formas com hiperlink e as abas ficam na parte inferior da janela."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Tela ativa</p>
          <h4>{active.label}</h4>
          <p>{active.description}</p>
          <p className="lab-tip">
            Um link interno aponta para uma aba ou célula do mesmo arquivo. Teste sempre com o arquivo
            salvo, porque links para abas renomeadas podem parar de funcionar.
          </p>
        </div>
      }
    >
      <div className="menu-lab">
        <div className="lab-button-row">
          <label className="switch">
            <input
              type="checkbox"
              checked={cleanArea}
              onChange={(event) => setCleanArea(event.target.checked)}
            />
            <span>Ocultar colunas auxiliares a partir de R</span>
          </label>
        </div>

        <div className="app-window">
          <div className="app-window-bar">
            <span className="app-window-title">GERENCIADOR DE ESTOQUES</span>
            <span className="app-window-dots" aria-hidden>
              <i /><i /><i />
            </span>
          </div>

          <div className="app-window-body">
            {screen === 'menu' ? (
              <div className="app-menu-screen">
                <div className="app-logo" aria-hidden>
                  <span className="app-logo-box" />
                  <span className="app-logo-box" />
                  <span className="app-logo-box" />
                </div>
                <p className="app-menu-title">Controle de estoque</p>
                <p className="app-menu-sub">Escolha uma área para começar</p>
                <div className="app-menu-buttons">
                  {(['lancamentos', 'relatorios'] as Screen[]).map((key) => {
                    const item = screens.find((candidate) => candidate.key === key);
                    return (
                      <button
                        key={key}
                        type="button"
                        className="app-menu-button"
                        onClick={() => goTo(key)}
                      >
                        {item?.label}
                        <LinkIcon size={15} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="app-data-screen">
                <div className="app-data-head">
                  <button
                    type="button"
                    className={`app-menu-button app-menu-button-small ${activeButton === 'menu' ? 'is-active' : ''}`}
                    onClick={() => goTo('menu')}
                  >
                    Menu
                  </button>
                  <p>{active.label}</p>
                  {screen === 'relatorios' && <span className="app-badge">Atualizado</span>}
                </div>

                {screen === 'lancamentos' ? (
                  <table className="demo-table has-borders">
                    <thead>
                      <tr>
                        <th>Tipo</th>
                        <th>Item</th>
                        <th>Qtd.</th>
                        <th>Data</th>
                      </tr>
                    </thead>
                    <tbody>
                      {movements.map((row) => (
                        <tr key={row[1] + row[3]}>
                          <td>{row[0]}</td>
                          <td>{row[1]}</td>
                          <td className="num">{row[2]}</td>
                          <td className="num">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="app-report">
                    <div className="app-report-card">
                      <span>Entradas</span>
                      <strong>168</strong>
                    </div>
                    <div className="app-report-card">
                      <span>Saídas</span>
                      <strong>35</strong>
                    </div>
                    <div className="app-report-card">
                      <span>Saldo</span>
                      <strong>133</strong>
                    </div>
                    <p className="app-report-note">
                      Relatório calculado a partir da aba de lançamentos. Nenhum total foi digitado à
                      mão.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="app-window-tabs">
            {screens.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`app-window-tab ${screen === item.key ? 'is-active' : ''}`}
                onClick={() => goTo(item.key)}
              >
                {item.label}
              </button>
            ))}
            {cleanArea && <span className="app-hidden-cols">colunas R+ ocultas</span>}
          </div>
        </div>

        <p className="lab-feedback" aria-live="polite">
          {screen === 'menu'
            ? 'O menu não guarda dados. Ele apenas direciona para as abas de trabalho.'
            : 'Você chegou por um link interno. O botão Menu faz o caminho de volta sem usar as guias inferiores.'}
        </p>
      </div>
    </LabShell>
  );
};