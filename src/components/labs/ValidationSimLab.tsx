import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { AlertIcon, CheckIcon, InfoIcon } from '../Icons';

type AlertStyle = 'parar' | 'aviso' | 'informacoes';

const fuels = ['Diesel', 'Etanol', 'Gasolina', 'GNV', 'Flex', 'Outro'];

const alertLabels: Record<AlertStyle, { title: string; text: string }> = {
  parar: {
    title: 'Parar',
    text: 'Bloqueia mesmo! Não deixa gravar enquanto você não corrigir.',
  },
  aviso: {
    title: 'Aviso',
    text: 'Mostra uma pergunta ("Tem certeza?") e deixa passar se você confirmar.',
  },
  informacoes: {
    title: 'Informações',
    text: 'Só dá um toque amigável e grava mesmo assim.',
  },
};

export const ValidationSimLab: React.FC = () => {
  const [model, setModel] = useState('Fiat');
  const [fuel, setFuel] = useState('Gasolina');
  const [style, setStyle] = useState<AlertStyle>('parar');
  const [saved, setSaved] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [pendingConfirm, setPendingConfirm] = useState(false);
  const [focused, setFocused] = useState<'model' | 'fuel' | null>(null);

  const modelValid = model.trim().length >= 5;
  const fuelValid = fuel !== 'Outro';

  const trySave = () => {
    if (!modelValid || !fuelValid) {
      if (style === 'parar') {
        setBlocked(true);
        setSaved(false);
        setPendingConfirm(false);
        return;
      }
      if (style === 'aviso') {
        setPendingConfirm(true);
        setSaved(false);
        setBlocked(false);
        return;
      }
      setSaved(true);
      setBlocked(false);
      setPendingConfirm(false);
      return;
    }
    setSaved(true);
    setBlocked(false);
    setPendingConfirm(false);
  };

  return (
    <LabShell
      title="Testar regras e avisos antes de gravar"
      intro="Digite um modelo curtinho (com menos de 5 letras) ou escolha Outro combustível. Depois mude o estilo de alerta e clique em Salvar linha."
      note="Simulação de como a Validação de Dados do Excel reage na hora que alguém digita algo fora da regra."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Estilo escolhido</p>
          <h4>{alertLabels[style].title}</h4>
          <p>{alertLabels[style].text}</p>
          <p className="lab-tip">
            A regra protege o que é digitado daqui para frente — não apaga dados antigos.
          </p>
        </div>
      }
    >
      <div className="validation-lab">
        <div className="validation-style" role="group" aria-label="Estilo de alerta">
          {(['parar', 'aviso', 'informacoes'] as AlertStyle[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`chip ${style === key ? 'is-active' : ''}`}
              onClick={() => {
                setStyle(key);
                setSaved(false);
                setBlocked(false);
                setPendingConfirm(false);
              }}
            >
              {alertLabels[key].title}
            </button>
          ))}
        </div>

        <div className="validation-form">
          <label className="field">
            <span>Modelo do carro (pelo menos 5 letras)</span>
            <input
              className={`input ${focused === 'model' ? 'is-focused' : ''}`}
              value={model}
              onChange={(event) => {
                setModel(event.target.value);
                setSaved(false);
                setBlocked(false);
                setPendingConfirm(false);
              }}
              onFocus={() => setFocused('model')}
              onBlur={() => setFocused(null)}
              placeholder="Ex.: Fiat Argo"
            />
          </label>

          <label className="field">
            <span>Combustível (lista pronta)</span>
            <select
              className={`select ${focused === 'fuel' ? 'is-focused' : ''}`}
              value={fuel}
              onChange={(event) => {
                setFuel(event.target.value);
                setSaved(false);
                setBlocked(false);
                setPendingConfirm(false);
              }}
              onFocus={() => setFocused('fuel')}
              onBlur={() => setFocused(null)}
            >
              {fuels.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        {focused && (
          <div className="input-message" role="status">
            <InfoIcon size={15} />
            <span>
              {focused === 'model'
                ? 'Mensagem ao clicar: digite o nome completo do modelo (mínimo 5 caracteres).'
                : 'Mensagem ao clicar: escolha um dos combustíveis da lista.'}
            </span>
          </div>
        )}

        <div className="lab-button-row">
          <button type="button" className="btn btn-primary btn-sm" onClick={trySave}>
            Salvar linha
          </button>
        </div>

        {pendingConfirm && (
          <div className="feedback feedback-note" role="alert">
            <p className="feedback-title">
              <AlertIcon size={15} /> Aviso: valor fora da regra. Deseja salvar mesmo assim?
            </p>
            <div className="lab-button-row">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSaved(true);
                  setPendingConfirm(false);
                }}
              >
                Sim, continuar
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setBlocked(true);
                  setPendingConfirm(false);
                }}
              >
                Não, vou corrigir
              </button>
            </div>
          </div>
        )}

        {blocked && (
          <div className="feedback feedback-error" role="alert">
            <p className="feedback-title">
              <AlertIcon size={15} /> Entrada bloqueada
            </p>
            <p>
              {!modelValid && 'O modelo tem menos de 5 letras. '}
              {!fuelValid && 'O combustível escolhido está fora da lista permitida. '}
              Corrija antes de salvar.
            </p>
          </div>
        )}

        {saved && (
          <div className="feedback feedback-ok" role="status">
            <p className="feedback-title">
              <CheckIcon size={15} /> Salvo na tabela
            </p>
            <p>
              {modelValid && fuelValid
                ? 'Tudo certo! Os dois campos seguem as regras.'
                : 'Gravado mesmo fora da regra porque o estilo escolhido permite continuar.'}
            </p>
          </div>
        )}
      </div>
    </LabShell>
  );
};
