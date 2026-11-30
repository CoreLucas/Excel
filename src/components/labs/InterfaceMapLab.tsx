import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { SheetGrid } from '../SheetGrid';

const parts = [
  {
    id: 'faixa',
    label: 'Faixa de Opções',
    title: 'Faixa de Opções',
    text: 'É a área de comandos no topo. As guias organizam os comandos por assunto: Página Inicial, Inserir, Fórmulas, Dados, Revisão e Exibição.',
    tip: 'Pressione Alt para ver as letras de acesso de cada guia.',
  },
  {
    id: 'comandos',
    label: 'Comandos',
    title: 'Comandos e grupos',
    text: 'Dentro de cada guia, os comandos ficam agrupados. O grupo Fonte reúne negrito, itálico, cor e tamanho; o grupo Número reúne os formatos de exibição.',
    tip: 'A faixa muda conforme o objeto selecionado. Selecione uma imagem para ver a guia de formato de imagem.',
  },
  {
    id: 'nome',
    label: 'Caixa de Nome',
    title: 'Caixa de Nome',
    text: 'Mostra o endereço da célula ou do intervalo selecionado. Também aceita um endereço digitado para levar você direto até a célula.',
    tip: 'Clique nela, digite B2 e pressione Enter.',
  },
  {
    id: 'formula',
    label: 'Barra de fórmulas',
    title: 'Barra de fórmulas',
    text: 'Mostra o conteúdo real da célula. Se a célula exibe R$ 1.250,00, a barra mostra 1250. Se exibe o resultado, a barra mostra a fórmula.',
    tip: 'O botão fx abre a caixa de inserção de função.',
  },
  {
    id: 'pasta',
    label: 'Pasta de trabalho',
    title: 'Pasta de trabalho',
    text: 'É o arquivo .xlsx inteiro. Pode conter várias planilhas, cada uma com seus dados, fórmulas e formatação.',
    tip: 'O nome do arquivo aparece na barra de título.',
  },
  {
    id: 'celula',
    label: 'Célula',
    title: 'Célula',
    text: 'É o encontro de uma coluna com uma linha. A célula B2 fica na coluna B com a linha 2. O conteúdo fica armazenado nela, não na tela.',
    tip: 'O endereço aparece na Caixa de Nome quando a célula está selecionada.',
  },
  {
    id: 'abas',
    label: 'Abas das planilhas',
    title: 'Abas das planilhas',
    text: 'Cada aba é uma planilha da pasta. Clique para trocar de folha. O menu de contexto da aba permite renomear, copiar, mover, colorir e ocultar.',
    tip: 'Shift+F11 cria uma nova aba; Ctrl+PageDown avança para a próxima.',
  },
  {
    id: 'zoom',
    label: 'Zoom',
    title: 'Zoom',
    text: 'Controla apenas a visualização, não o tamanho real da planilha nem a impressão. Fica no canto inferior direito.',
    tip: 'Use o controle deslizante ou os botões de mais e menos.',
  },
];

export const InterfaceMapLab: React.FC = () => {
  const [activeId, setActiveId] = useState('faixa');
  const active = parts.find((part) => part.id === activeId) ?? parts[0];

  return (
    <LabShell
      title="Mapa clicável da interface"
      intro="Clique em cada área marcada para reconhecer o nome e a função. O desenho é uma simplificação didática; não é o Excel real."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">Área selecionada</p>
          <h4>{active.title}</h4>
          <p>{active.text}</p>
          <p className="lab-tip">{active.tip}</p>
        </div>
      )}
    >
      <div className="excel-mock" aria-label="Representação da janela do Excel">
        <div className="excel-titlebar">
          <span className="excel-dots" aria-hidden>
            <i /><i /><i />
          </span>
          <button type="button" className="mock-region" onClick={() => setActiveId('pasta')}>
            Pasta de Trabalho — 01 - Interface do Excel.xlsx
            <span className="mock-marker">1</span>
          </button>
        </div>

        <div className="excel-ribbon">
          <div className="excel-tabs">
            {['Arquivo', 'Página Inicial', 'Inserir', 'Fórmulas', 'Dados', 'Revisão', 'Exibição'].map((tab) => (
              <span key={tab} className={tab === 'Página Inicial' ? 'is-active' : ''}>
                {tab}
              </span>
            ))}
          </div>
          <button type="button" className="mock-region excel-commands" onClick={() => setActiveId('faixa')}>
            <span className="mock-command-group">Fonte</span>
            <span className="mock-command-group">Alinhamento</span>
            <span className="mock-command-group">Número</span>
            <span className="mock-command-group">Estilos</span>
            <span className="mock-command-group">Células</span>
            <span className="mock-marker">2</span>
          </button>
          <button type="button" className="mock-region excel-commands excel-commands-small" onClick={() => setActiveId('comandos')}>
            <span className="mock-command">N</span>
            <span className="mock-command">I</span>
            <span className="mock-command">S</span>
            <span className="mock-command">A</span>
            <span className="mock-marker">3</span>
          </button>
        </div>

        <div className="excel-formula-row">
          <button type="button" className="mock-region mock-namebox" onClick={() => setActiveId('nome')}>
            B2
            <span className="mock-marker">4</span>
          </button>
          <span className="mock-fx">fx</span>
          <button type="button" className="mock-region mock-formulabar" onClick={() => setActiveId('formula')}>
            Bom dia!
            <span className="mock-marker">5</span>
          </button>
        </div>

        <div className="excel-grid-area">
          <SheetGrid
            columns={['A', 'B', 'C', 'D']}
            rows={[
              ['', 'Bom dia!', '', ''],
              ['', '', '', ''],
              ['', '', '', ''],
            ]}
            selected={{ row: 0, col: 1 }}
            compact
            caption="Grade da interface"
          />
          <button type="button" className="mock-region mock-cell-note" onClick={() => setActiveId('celula')}>
            <span className="mock-marker">6</span>
          </button>
        </div>

        <div className="excel-bottom">
          <button type="button" className="mock-region excel-sheets" onClick={() => setActiveId('abas')}>
            <span className="is-active">Planilha1</span>
            <span>Planilha2</span>
            <span className="mock-plus">+</span>
            <span className="mock-marker">7</span>
          </button>
          <button type="button" className="mock-region mock-zoom" onClick={() => setActiveId('zoom')}>
            100%
            <span className="mock-marker">8</span>
          </button>
        </div>
      </div>
      <div className="lab-chip-row" aria-label="Lista de áreas">
        {parts.map((part) => (
          <button
            key={part.id}
            type="button"
            className={`chip ${activeId === part.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(part.id)}
          >
            {part.label}
          </button>
        ))}
      </div>
    </LabShell>
  );
};