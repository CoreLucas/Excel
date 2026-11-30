import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => (
  <div className="not-found">
    <p className="eyebrow">Página não encontrada</p>
    <h1>Essa página não existe.</h1>
    <p>
      Pode ser um endereço antigo. Você pode voltar para a página inicial ou ir direto para as aulas
      da Fase 1.
    </p>
    <div className="not-found-actions">
      <Link className="btn btn-primary" to="/">Voltar ao início</Link>
      <Link className="btn btn-ghost" to="/fase-1">Ver aulas da Fase 1</Link>
    </div>
  </div>
);
