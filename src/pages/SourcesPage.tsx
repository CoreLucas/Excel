import React from 'react';
import { Link } from 'react-router-dom';
import { sourceRepository, withBase } from '../content';
import { materials } from '../content/materials';
import { lessons } from '../content/lessons';
import { projects } from '../content/projects';
import { modules } from '../content/modules';
import { PageHeader } from '../components/PageHeader';
import {
  AlertIcon,
  ArrowRightIcon,
  CheckIcon,
  InfoIcon,
  LinkIcon,
  SourceDocIcon,
} from '../components/Icons';

export const SourcesPage: React.FC = () => {
  const originFiles = Array.from(
    new Set([
      ...lessons.flatMap((lesson) => lesson.originFiles),
      ...projects.flatMap((project) => project.originFiles),
    ]),
  );

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Fontes e créditos"
        title="De onde veio o material deste site"
        lead="A Fase 1 (Fundamentos Básicos) adapta um repositório aberto e gratuito de Excel para uma leitura mais simples e direta. Os créditos e arquivos originais continuam preservados."
      />

      <section className="credits-card">
        <div className="credits-main">
          <p className="eyebrow">Repositório de origem</p>
          <h2>{sourceRepository.name}</h2>
          <p>
            Autor do repositório: <strong>{sourceRepository.author}</strong>. Licença{' '}
            <strong>{sourceRepository.license}</strong>, {sourceRepository.licenseYear}.
          </p>
          <p>
            O material didático do curso é creditado a {sourceRepository.courseAuthors}, do{' '}
            {sourceRepository.courseUrl}.
          </p>
          <div className="credits-actions">
            <a
              className="btn btn-primary"
              href={sourceRepository.url}
              target="_blank"
              rel="noreferrer"
            >
              <LinkIcon size={15} /> Abrir repositório no GitHub
            </a>
            <a
              className="btn btn-ghost"
              href={withBase('materials/original/LICENSE.txt')}
              target="_blank"
              rel="noreferrer"
            >
              <SourceDocIcon size={15} /> Ler a licença MIT
            </a>
          </div>
        </div>
        <div className="credits-stats">
          <div><strong>4</strong><span>fases planejadas</span></div>
          <div><strong>{lessons.length}</strong><span>aulas na Fase 1</span></div>
          <div><strong>{projects.length}</strong><span>projetos práticos</span></div>
          <div><strong>{materials.length - 1}</strong><span>planilhas .xlsx</span></div>
        </div>
      </section>

      <section className="source-columns">
        <article className="source-panel">
          <p className="eyebrow"><CheckIcon size={15} /> Preservado</p>
          <h2>O que veio do repositório</h2>
          <ul className="plain-list">
            <li>Os 22 arquivos .xlsx originais, com dados e fórmulas preservados.</li>
            <li>Os exemplos práticos da Seção 1, Projeto RPA (Seção 2) e Seção 3.</li>
            <li>O aviso de licença MIT e o crédito aos autores do material.</li>
          </ul>
        </article>
        <article className="source-panel">
          <p className="eyebrow"><InfoIcon size={15} /> Simplificado para estudar</p>
          <h2>O que foi adaptado neste site</h2>
          <ul className="plain-list">
            <li>Organização do site em 4 fases claras (Fundamentos, Tratamento, Análise e Gráficos).</li>
            <li>Reescrita dos textos em linguagem mais simples para iniciantes.</li>
            <li>Simuladores interativos na própria página e planilhas limpas para praticar.</li>
            <li>Correções de atalhos e avisos atualizados onde o material original era antigo.</li>
          </ul>
        </article>
      </section>

      <section className="source-corrections">
        <div>
          <p className="eyebrow"><AlertIcon size={15} /> Pontos ajustados</p>
          <h2>Pequenas correções importantes</h2>
        </div>
        <ul className="correction-list">
          <li>
            <strong>Ctrl+T:</strong> o material antigo associa Ctrl+T a ocultar colunas. Nas versões
            atuais do Excel, Ctrl+T cria uma Tabela. Para ocultar colunas pelo menu, clique com o
            botão direito na letra da coluna e escolha Ocultar.
          </li>
          <li>
            <strong>Taxas do Projeto RPA:</strong> 11% e 20% são exemplos didáticos de 2018 e não
            substituem a tabela vigente da Previdência.
          </li>
          <li>
            <strong>Impressão:</strong> o PDF original fala de impressão, mas não trazia planilha de
            apoio; criamos um arquivo extra para você treinar.
          </li>
        </ul>
      </section>

      <section className="source-files">
        <details>
          <summary>Ver arquivos de origem consultados ({originFiles.length})</summary>
          <ul>
            {originFiles.map((file) => (
              <li key={file}><code>{file}</code></li>
            ))}
          </ul>
        </details>
        <p>
          Os arquivos citados estão disponíveis para download em{' '}
          <Link to="/materiais">Planilhas (.xlsx)</Link>. Módulos cobertos na Fase 1:{' '}
          {modules.map((m) => m.shortTitle).join(', ')}.
        </p>
      </section>

      <section className="license-note">
        <SourceDocIcon size={24} />
        <div>
          <h2>Licença MIT</h2>
          <p>
            Copyright 2024 Wesley Victor. A licença permite usar, copiar, modificar e distribuir o
            material, preservando o aviso de copyright.
          </p>
        </div>
        <a
          className="btn btn-ghost"
          href={withBase('materials/original/LICENSE.txt')}
          target="_blank"
          rel="noreferrer"
        >
          Abrir licença <ArrowRightIcon size={14} />
        </a>
      </section>
    </div>
  );
};
