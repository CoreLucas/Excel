import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { materials } from '../content/materials';
import { withBase } from '../content';
import { PageHeader } from '../components/PageHeader';
import { Pill } from '../components/Badges';
import { DownloadSheetIcon, InfoIcon } from '../components/Icons';

type KindFilter = 'all' | 'practice' | 'original' | 'complement';

const kindLabels = {
  original: 'Com gabarito',
  practice: 'Para praticar',
  complement: 'Apoio extra',
} as const;

const sectionNames: Record<string, string> = {
  'Seção 1': 'Primeiros passos e contas',
  'Seção 2': 'Projeto Recibo (RPA)',
  'Seção 3': 'Organização e controle',
};

const sections = ['Todas', 'Seção 1', 'Seção 2', 'Seção 3'];

export const MaterialsPage: React.FC = () => {
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [sectionFilter, setSectionFilter] = useState('Todas');

  const downloadable = useMemo(
    () => materials.filter((material) => material.id !== 'm-license'),
    [],
  );

  const filtered = useMemo(
    () =>
      downloadable.filter((material) => {
        if (kindFilter !== 'all' && material.kind !== kindFilter) return false;
        if (sectionFilter !== 'Todas' && material.sectionLabel !== sectionFilter) return false;
        return true;
      }),
    [downloadable, kindFilter, sectionFilter],
  );

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Fase 1 · Arquivos para baixar"
        title="Planilhas para treinar no seu Excel"
        lead="Aqui ficam todas as planilhas das aulas. Os arquivos marcados como Para praticar vêm prontos para você preencher; os arquivos Com gabarito já trazem o resultado pronto para conferir."
        actions={<Link className="btn btn-ghost" to="/fase-1">Voltar às aulas</Link>}
      />

      <div className="materials-tip-banner">
        <InfoIcon size={16} />
        <p>
          Dica: depois de baixar uma planilha, salve uma cópia com outro nome (ex.: adicionando
          &ldquo;-meu&rdquo;) antes de mexer, assim você sempre tem o arquivo limpo guardado.
        </p>
      </div>

      <section className="filter-bar" aria-label="Filtrar planilhas">
        <label className="field field-compact">
          <span>Tipo</span>
          <select
            className="select"
            value={kindFilter}
            onChange={(event) => setKindFilter(event.target.value as KindFilter)}
          >
            <option value="all">Todos os arquivos</option>
            <option value="practice">Para praticar (em branco)</option>
            <option value="original">Com gabarito (pronto)</option>
            <option value="complement">Apoio extra</option>
          </select>
        </label>
        <label className="field field-compact">
          <span>Assunto</span>
          <select
            className="select"
            value={sectionFilter}
            onChange={(event) => setSectionFilter(event.target.value)}
          >
            {sections.map((section) => (
              <option key={section} value={section}>
                {section === 'Todas' ? 'Todos os assuntos' : (sectionNames[section] ?? section)}
              </option>
            ))}
          </select>
        </label>
        <Pill tone="outline">{filtered.length} planilhas</Pill>
      </section>

      <div className="material-grid">
        {filtered.map((material) => (
          <article key={material.id} className="material-card">
            <div className="material-card-head">
              <span className={`material-kind material-kind-${material.kind}`}>
                {kindLabels[material.kind]}
              </span>
              <span className="material-section">
                {sectionNames[material.sectionLabel] ?? material.sectionLabel}
              </span>
            </div>
            <h3>{material.title}</h3>
            <p>{material.description}</p>
            {material.sheets.length > 0 && (
              <p className="material-sheets">
                Abas dentro do arquivo: {material.sheets.join(' · ')}
              </p>
            )}
            <a
              className="btn btn-primary btn-sm material-download"
              href={withBase(material.href)}
              target="_blank"
              rel="noreferrer"
              download
            >
              <DownloadSheetIcon size={15} /> Baixar planilha (.xlsx)
            </a>
          </article>
        ))}
      </div>

      <p className="page-source-note">
        Arquivos originais de Wesley Victor sob licença MIT. Mais detalhes em{' '}
        <Link to="/fontes">Fontes e créditos</Link>.
      </p>
    </div>
  );
};
