import React, { useState } from 'react';
import { LabShell } from './LabShell';
import { FormulaBar } from '../FormulaBar';

const brl = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const initialServices = [1500, 1395, 2000];

const providers = ['Albert Einstein', 'Thomas Edison', 'George Lucas'];

export const RpaCalcLab: React.FC = () => {
  const [services, setServices] = useState(initialServices);
  const [rate, setRate] = useState(11);
  const [companyRate, setCompanyRate] = useState(20);

  const rows = services.map((service, index) => ({
    provider: providers[index],
    service,
    discount: service * (rate / 100),
    company: service * (companyRate / 100),
    net: service - service * (rate / 100),
  }));

  const totals = rows.reduce(
    (sum, row) => ({
      service: sum.service + row.service,
      discount: sum.discount + row.discount,
      company: sum.company + row.company,
      net: sum.net + row.net,
    }),
    { service: 0, discount: 0, company: 0, net: 0 },
  );

  const updateService = (index: number, value: string) => {
    setServices((current) =>
      current.map((service, serviceIndex) =>
        serviceIndex === index ? Number(value) || 0 : service,
      ),
    );
  };

  return (
    <LabShell
      title="Calculadora do Recibo de Pagamento Autônomo"
      intro="Altere os valores dos serviços e as alíquotas para ver o recibo recalcular. As alíquotas ficam em células separadas e entram nas fórmulas com referência absoluta."
      note="Simulação didática com alíquotas históricas de 2018 (11% e 20%). Regras de INSS mudam. Não use este modelo em uma folha real sem conferir a legislação vigente."
      aside={
        <div className="lab-explain">
          <p className="eyebrow">Fórmulas do modelo</p>
          <ul className="formula-list">
            <li><code>F5 = E5*$D$13</code><span>INSS descontado</span></li>
            <li><code>G5 = E5*$D$14</code><span>INSS empresa</span></li>
            <li><code>H5 = E5-F5</code><span>Líquido do prestador</span></li>
            <li><code>E10 = SOMA(E5:E9)</code><span>Total do mês</span></li>
          </ul>
          <p className="lab-tip">
            O INSS empresa é um custo à parte. Ele não é descontado do valor que o prestador recebe.
          </p>
        </div>
      }
    >
      <div className="rpa-lab">
        <div className="rpa-rates">
          <label className="field field-compact">
            <span>INSS descontado (D13)</span>
            <div className="percent-input">
              <input
                type="number"
                min={0}
                max={100}
                step={1}
                value={rate}
                onChange={(event) => setRate(Number(event.target.value) || 0)}
              />
              <span>%</span>
            </div>
          </label>
          <label className="field field-compact">
            <span>INSS empresa (D14)</span>
            <div className="percent-input">
              <input
                type="number"
                min={0}
                max={100}
                step={1}
                value={companyRate}
                onChange={(event) => setCompanyRate(Number(event.target.value) || 0)}
              />
              <span>%</span>
            </div>
          </label>
        </div>

        <div className="rpa-table-wrap">
          <table className="demo-table has-borders rpa-table">
            <thead>
              <tr>
                <th>Prestador</th>
                <th>Valor do serviço</th>
                <th>INSS descontado</th>
                <th>INSS empresa</th>
                <th>Líquido</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.provider}>
                  <td>{row.provider}</td>
                  <td className="num">
                    <input
                      className="cell-input"
                      type="number"
                      min={0}
                      step={50}
                      value={row.service}
                      onChange={(event) => updateService(index, event.target.value)}
                      aria-label={`Valor do serviço de ${row.provider}`}
                    />
                  </td>
                  <td className="num">{brl(row.discount)}</td>
                  <td className="num">{brl(row.company)}</td>
                  <td className="num is-highlight">{brl(row.net)}</td>
                </tr>
              ))}
              <tr className="is-total">
                <th>Total</th>
                <td className="num">{brl(totals.service)}</td>
                <td className="num">{brl(totals.discount)}</td>
                <td className="num">{brl(totals.company)}</td>
                <td className="num">{brl(totals.net)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <FormulaBar
          address="H5"
          value="=E5-F5"
          label={`líquido = serviço menos ${rate}% de INSS`}
        />

        <p className="lab-feedback" aria-live="polite">
          O total de serviços é {brl(totals.service)}. O desconto de INSS é {brl(totals.discount)} e o
          líquido é {brl(totals.net)}. O INSS empresa ({brl(totals.company)}) é um custo separado.
        </p>

        <div className="rpa-warning">
          <strong>Alerta didático</strong>
          <p>
            As alíquotas de 11% e 20% são exemplos de 2018. A legislação previdenciária muda. Este
            laboratório serve para aprender a estrutura de cálculo, não para operar uma folha real.
          </p>
        </div>
      </div>
    </LabShell>
  );
};