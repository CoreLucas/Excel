import React, { useMemo, useState } from 'react';
import { LabShell } from './LabShell';
import { FormulaBar } from '../FormulaBar';

type FormatKey =
  | 'geral'
  | 'numero'
  | 'moeda'
  | 'contabil'
  | 'porcentagem'
  | 'fracao'
  | 'cientifico'
  | 'texto'
  | 'cep'
  | 'cpf'
  | 'hora';

const formats: { key: FormatKey; label: string; hint: string }[] = [
  { key: 'geral', label: 'Geral', hint: 'Sem tratamento específico.' },
  { key: 'numero', label: 'Número', hint: 'Duas casas e separador de milhar.' },
  { key: 'moeda', label: 'Moeda', hint: 'Símbolo R$ junto do valor.' },
  { key: 'contabil', label: 'Contábil', hint: 'Símbolo alinhado à esquerda.' },
  { key: 'porcentagem', label: 'Porcentagem', hint: 'Multiplica a exibição por 100.' },
  { key: 'fracao', label: 'Fração', hint: 'Mostra o valor como fração.' },
  { key: 'cientifico', label: 'Científico', hint: 'Notação com potência de 10.' },
  { key: 'texto', label: 'Texto', hint: 'Trata o conteúdo como texto.' },
  { key: 'cep', label: 'CEP', hint: 'Máscara 00000-000.' },
  { key: 'cpf', label: 'CPF', hint: 'Máscara 000.000.000-00.' },
  { key: 'hora', label: 'Hora', hint: 'Interpreta a fração do dia.' },
];

const values = [
  { label: '125000', value: 125000 },
  { label: '0,5', value: 0.5 },
  { label: '8,5', value: 8.5 },
  { label: '12000000000', value: 12000000000 },
  { label: '38415513', value: 38415513 },
  { label: '12345678910', value: 12345678910 },
];

const br = (value: number, digits = 2) =>
  new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

const fraction = (value: number): string => {
  const whole = Math.floor(value);
  const decimal = value - whole;
  if (Math.abs(decimal - 0.5) < 0.001) return `${whole} 1/2`;
  if (Math.abs(decimal - 0.25) < 0.001) return `${whole} 1/4`;
  if (Math.abs(decimal - 0.75) < 0.001) return `${whole} 3/4`;
  return br(value);
};

const formatValue = (value: number, format: FormatKey): string => {
  switch (format) {
    case 'numero':
      return br(value);
    case 'moeda':
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    case 'contabil':
      return `R$ ${br(value)}`;
    case 'porcentagem':
      return new Intl.NumberFormat('pt-BR', {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    case 'fracao':
      return fraction(value);
    case 'cientifico':
      return value.toExponential(2).replace('.', ',');
    case 'texto':
      return String(value);
    case 'cep': {
      const digits = String(Math.trunc(value)).padStart(8, '0').slice(-8);
      return `${digits.slice(0, 5)}-${digits.slice(5)}`;
    }
    case 'cpf': {
      const digits = String(Math.trunc(value)).padStart(11, '0').slice(-11);
      return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
    }
    case 'hora': {
      const totalMinutes = Math.round(value * 24 * 60);
      const hours = Math.floor(totalMinutes / 60) % 24;
      const minutes = totalMinutes % 60;
      return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    }
    case 'geral':
    default:
      return String(value).replace('.', ',');
  }
};

export const NumberFormatsLab: React.FC = () => {
  const [valueIndex, setValueIndex] = useState(0);
  const [format, setFormat] = useState<FormatKey>('geral');

  const selectedValue = values[valueIndex];
  const displayed = useMemo(() => formatValue(selectedValue.value, format), [selectedValue, format]);
  const activeFormat = formats.find((item) => item.key === format) ?? formats[0];

  return (
    <LabShell
      title="Laboratório de formatos de número"
      intro="Escolha um valor e um formato. Compare o valor armazenado com o que aparece na célula e observe quando o formato muda o tipo do dado."
      note="Os formatos de CEP, CPF e Hora fazem mais sentido com valores específicos. Testar combinações estranhas também ensina: o formato não corrige um dado que não combina com ele."
      aside={(
        <div className="lab-explain">
          <p className="eyebrow">Formato ativo</p>
          <h4>{activeFormat.label}</h4>
          <p>{activeFormat.hint}</p>
          <p className="lab-tip">
            A barra de fórmulas mostra o valor armazenado. A célula mostra a formatação.
          </p>
        </div>
      )}
    >
      <div className="formats-lab">
        <div className="formats-lab-values" role="group" aria-label="Valores de exemplo">
          {values.map((item, index) => (
            <button
              key={item.label}
              type="button"
              className={`chip ${valueIndex === index ? 'is-active' : ''}`}
              onClick={() => setValueIndex(index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="formats-lab-display">
          <div className="formats-lab-cell">
            <span className="cell-coord">B2</span>
            <strong className={format === 'texto' ? 'is-text' : ''}>{displayed}</strong>
          </div>
          <FormulaBar address="B2" value={String(selectedValue.value).replace('.', ',')} label="número guardado lá dentro" />
        </div>

        <div className="formats-lab-options" role="group" aria-label="Formatos">
          {formats.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`chip ${format === item.key ? 'is-active' : ''}`}
              onClick={() => setFormat(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="lab-feedback" aria-live="polite">
          {format === 'texto'
            ? 'Atenção: o formato Texto muda o tipo do dado. Um número tratado como texto deixa de ser somado automaticamente.'
            : format === 'porcentagem' && selectedValue.value === 0.5
              ? '0,5 aparece como 50,00%, mas o número lá dentro continua sendo 0,5 para as contas.'
              : `Número guardado: ${String(selectedValue.value).replace('.', ',')}. Aparência com ${activeFormat.label}: ${displayed}.`}
        </p>
      </div>
    </LabShell>
  );
};