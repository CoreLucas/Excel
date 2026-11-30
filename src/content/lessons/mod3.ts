import type { Lesson } from '../../types/course';

export const mod3Lessons: Lesson[] = [
  {
    id: '3-1',
    moduleId: 'mod-3',
    code: '3.1',
    title: 'Projeto na prática (Parte 1): Folha de pagamento',
    subtitle: 'Junte formatação, cadeado ($) e soma montando um recibo mensal do zero',
    estimatedMinutes: 30,
    prerequisites: ['2-3', '2-4'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 2/00 - Projeto - Recibo de Pagamento Autônomo.pdf (p. 1–3)',
      'Seção 2/01 - Projeto - Recibo de Pagamento Autônomo.xlsx (aba RPA-Set2018)',
    ],
    objective:
      'Montar uma folha mensal organizada com formatação de CPF, datas, porcentagens travadas com $ e somas totais usando SOMA.',
    context:
      'Imagine que uma empresa contratou 3 profissionais autônomos (por exemplo, um eletricista, um técnico e um designer) e precisa calcular quanto cada um vai receber líquido depois de descontar o imposto (INSS). Esse recibo se chama RPA (Recibo de Pagamento Autônomo).',
    explanation: [
      {
        title: 'Entendendo o recibo sem mistério',
        paragraphs: [
          'Para cada profissional, a planilha mostra: nome, CPF, data, o valor cobrado pelo serviço, quanto é descontado dele (11% de INSS), quanto a empresa paga por fora (20% de INSS) e o valor líquido que cai na conta.',
          'O importante aqui é notar que o INSS da empresa (20%) é um custo separado da empresa — ele NÃO sai do pagamento do profissional!',
        ],
        note: 'Aviso importante: as taxas de 11% e 20% e os nomes são apenas exemplos didáticos de 2018 para você treinar Excel. Em uma folha real, sempre confira as regras atuais com um contador.',
      },
      {
        title: 'Primeiro a casa em ordem (título, formatos e altura)',
        paragraphs: [
          'Antes de fazer as contas, organizamos o visual: título em destaque no topo, cabeçalho com fundo colorido, altura das linhas um pouco maior para respirar, CPF formatado, datas no padrão dia/mês/ano e números com vírgula e duas casas.',
          'Desligar as "Linhas de Grade" lá em Exibição deixa a folha com cara de documento pronto, em vez de rascunho.',
        ],
        table: {
          headers: ['Parte da tabela', 'Como formatar'],
          rows: [
            ['Título e cabeçalho', 'Negrito, fonte clara no cabeçalho com fundo escuro'],
            ['CPF', 'Formato Texto ou máscara 000"."000"."000"-"00'],
            ['Data', 'Data abreviada'],
            ['Valores em dinheiro', 'Número com separador de milhar e 2 casas'],
          ],
        },
      },
      {
        title: 'As contas da folha (com o cadeado $)',
        paragraphs: [
          'As porcentagens (11% e 20%) ficam separadas lá embaixo nas células D13 e D14. Assim, se um dia o governo mudar a taxa, basta trocar ali uma vez e tudo atualiza!',
          'Para multiplicar sem a célula sair do lugar ao arrastar para baixo, usamos o $ que vimos na aula 2.3: =E5*$D$13 e =E5*$D$14. E para somar toda a coluna no final, usamos a função =SOMA(E5:E9) — ou =SUM(E5:E9) se o seu Excel for em inglês.',
        ],
        table: {
          headers: ['Onde fica', 'Excel em Português', 'Excel em Inglês', 'O que calcula'],
          rows: [
            ['F5', '=E5*$D$13', '=E5*$D$13', 'Desconto de 11% do profissional'],
            ['G5', '=E5*$D$14', '=E5*$D$14', 'Parte de 20% paga pela empresa'],
            ['H5', '=E5-F5', '=E5-F5', 'Valor líquido (Serviço menos o desconto)'],
            ['E10', '=SOMA(E5:E9)', '=SUM(E5:E9)', 'Soma todos os valores da coluna E'],
          ],
        },
      },
      {
        title: 'Como saber se sua conta bateu',
        paragraphs: [
          'No arquivo pronto do curso, os três serviços somam R$ 4.895,00, o desconto dá R$ 538,45, a parte da empresa dá R$ 979,00 e o líquido final soma R$ 4.356,55.',
          'Se o seu líquido deu diferente, olhe se você não subtraiu o INSS da empresa (coluna G) por engano. Lembre: líquido = Valor do serviço menos apenas o INSS descontado (F).',
        ],
      },
    ],
    demonstration: {
      title: 'Conferir o recibo de setembro',
      summary: 'Veja como cada conta se encaixa no simulador abaixo antes de abrir o arquivo.',
      steps: [
        {
          label: 'Multiplicar pelo desconto travado',
          detail: 'Na linha do primeiro prestador, F5 multiplica E5 por $D$13.',
          formula: '=E5*$D$13',
          result: '11% do serviço',
        },
        {
          label: 'Somar a coluna inteira com SOMA',
          detail: 'Em vez de somar E5+E6+E7 um por um, SOMA(E5:E9) soma o intervalo inteiro.',
          formula: '=SOMA(E5:E9)',
          result: 'R$ 4.895,00',
        },
      ],
    },
    guidedPractice: {
      title: 'Montar o recibo no seu Excel',
      intro:
        'Baixe o "Projeto RPA (modelo para praticar)" que já vem com os nomes e dados preenchidos para você fazer as fórmulas, e o arquivo original se quiser conferir:',
      steps: [
        'Abra o modelo para praticar na aba RPA-Set2018.',
        'Confira onde estão as taxas de 11% (em D13) e 20% (em D14).',
        'Na primeira linha de cálculo (F5), calcule o desconto do profissional travando D13 com F4: =E5*$D$13.',
        'Em G5, calcule a parte da empresa travando D14: =E5*$D$14.',
        'Em H5, calcule o líquido que ele vai receber: =E5-F5.',
        'Selecione F5, G5 e H5 juntos e arraste para baixo pelo quadradinho do canto para preencher os outros prestadores.',
        'Na linha 10 (Totais), use =SOMA(E5:E9) na coluna E (ou =SUM(E5:E9) se seu Excel for em inglês) e arraste para o lado até a coluna H.',
        'Confira se os totais bateram: R$ 4.895,00 | R$ 538,45 | R$ 979,00 | R$ 4.356,55.',
      ],
    },
    labType: 'rpa-calc',
    exerciseIds: ['ex-3-1-a', 'ex-3-1-b', 'ex-3-1-c'],
    summaryPoints: [
      'Deixar taxas e percentuais em células separadas e travar com $ facilita qualquer ajuste futuro.',
      '=SOMA(E5:E9) soma várias células seguidas sem precisar digitar + uma por uma.',
      'O INSS da empresa é pago por fora; só descontamos do prestador os 11%.',
    ],
    commonMistakes: [
      'Esquecer o $ em D13 e ao arrastar para baixo a fórmula multiplicar por D14 (a taxa errada!).',
      'Descontar a parte da empresa (G5) do pagamento do prestador.',
      'Incluir a própria linha de Total dentro da fórmula =SOMA(...).',
    ],
    completionCriterion: 'Montar a aba de setembro com as fórmulas travadas e os 4 totais corretos.',
    materialIds: ['m-sec2-01-practice', 'm-sec2-01'],
  },
  {
    id: '3-2',
    moduleId: 'mod-3',
    code: '3.2',
    title: 'Projeto na prática (Parte 2): Copiar o mês e resumir o ano',
    subtitle: 'Duplicar uma aba pronta em segundos e criar um resumo automático dos meses',
    estimatedMinutes: 22,
    prerequisites: ['3-1'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 2/00 - Projeto - Recibo de Pagamento Autônomo.pdf (p. 4–5)',
      'Seção 2/01 - Projeto - Recibo de Pagamento Autônomo.xlsx (abas RPA-Out2018 e RPA-Ano2018)',
    ],
    objective:
      'Copiar uma aba inteira para não ter retrabalho no mês seguinte e juntar os totais dos meses em uma aba anual ligada automaticamente.',
    context:
      'Depois de caprichar na folha de setembro, você não precisa montar tudo do zero em outubro! Basta duplicar a aba e trocar só os valores novos. Depois, uma aba anual puxa os resultados dos meses sozinha.',
    explanation: [
      {
        title: 'Duplicar uma aba pronta em 3 cliques',
        paragraphs: [
          'Lá embaixo, clique com o botão direito em cima da aba RPA-Set2018 e escolha "Mover ou Copiar...".',
          'Na janelinha que abrir, marque a caixinha "Criar uma cópia" e clique em OK. Depois dê um clique duplo na nova aba para mudar o nome para RPA-Out2018. Todo o visual e todas as fórmulas já vão prontos!',
        ],
        note: 'Na cópia de outubro, você só troca os nomes, datas e valores dos serviços. Os cálculos de INSS e os totais já funcionam sozinhos!',
      },
      {
        title: 'Juntando os meses na aba do ano (RPA-Ano2018)',
        paragraphs: [
          'Em vez de digitar os totais de setembro e outubro na mão na aba anual, vamos puxar direto das abas mensais (como aprendemos na aula 2.4).',
          'Na célula de serviços de Setembro na aba anual, você digita =, clica na aba RPA-Set2018 lá embaixo, clica na célula do total (E10) e aperta Enter. Fica =\'RPA-Set2018\'!E10.',
        ],
        codeOrFormula: "='RPA-Set2018'!E10",
      },
      {
        title: 'Por que ligar as abas é tão bom?',
        paragraphs: [
          'Se amanhã você descobrir que digitou um serviço errado lá em setembro e corrigir na aba RPA-Set2018, o total mensal muda E o resumo do ano também muda na mesma hora!',
          'Por fim, lá embaixo na tabela anual, usamos =SOMA(C5:C8) para somar todos os meses do ano.',
        ],
        table: {
          headers: ['O que conferir no final', 'Por quê?'],
          rows: [
            ['As abas têm os nomes certos', 'Mudar o nome da aba depois pode exigir cuidado nas fórmulas'],
            ['Usou referências entre abas', 'Se digitar o valor na mão no resumo, ele não atualiza sozinho'],
            ['Testou mudar um número em setembro', 'É a prova real de que o resumo anual está ligado certinho'],
          ],
        },
      },
    ],
    demonstration: {
      title: 'Ligar os meses na aba anual',
      summary: 'Veja no simulador abaixo a diferença entre digitar valores soltos e ligar as abas.',
      steps: [
        {
          label: 'Puxar total de setembro',
          detail: 'A aba anual busca E10 direto de RPA-Set2018.',
          formula: "='RPA-Set2018'!E10",
          result: 'R$ 4.895,00',
        },
        {
          label: 'Somar os meses do ano',
          detail: 'A linha final da aba anual soma os meses com SOMA/SUM.',
          formula: '=SOMA(C5:C8)',
        },
      ],
    },
    guidedPractice: {
      title: 'Fechar o projeto com outubro e o resumo anual',
      intro:
        'Continue no mesmo arquivo do projeto que você montou na aula anterior:',
      steps: [
        'Clique com o botão direito na aba RPA-Set2018, escolha "Mover ou Copiar...", marque "Criar uma cópia" e dê OK.',
        'Renomeie a nova aba para RPA-Out2018 e troque os valores dos serviços para simular o mês de outubro.',
        'Vá para a aba RPA-Ano2018. Na linha de Setembro, apague se houver valor fixo e puxe o total de setembro digitando =, clicando na aba RPA-Set2018, clicando em E10 e dando Enter.',
        'Repita para puxar INSS descontado (F10), INSS empresa (G10) e Líquido (H10). Faça o mesmo na linha de Outubro puxando de RPA-Out2018.',
        'Na linha de Total do Ano, use =SOMA(...) para somar as colunas.',
        'Faça o teste final: volte em RPA-Set2018, mude o valor de um serviço e confira se o total mudou lá na aba RPA-Ano2018!',
      ],
    },
    labType: 'consolidation',
    exerciseIds: ['ex-3-2-a', 'ex-3-2-b', 'ex-3-2-c'],
    summaryPoints: [
      'Botão direito na aba > Mover ou Copiar (marcar "Criar uma cópia") duplica uma folha pronta.',
      'Aba anual não se digita na mão: ela puxa os totais das abas mensais com =.',
      'Sempre teste alterar um número na origem para confirmar que o resumo acompanha.',
    ],
    commonMistakes: [
      'Copiar a aba e esquecer de atualizar o título ou os dados do novo mês.',
      'Digitar os números do mês no resumo anual em vez de ligar com =.',
      'Esquecer as aspas simples (\') quando o nome da aba tem hífen ou espaço.',
    ],
    completionCriterion: 'Ter setembro, outubro e o resumo anual ligados e atualizando juntos.',
    materialIds: ['m-sec2-01-practice', 'm-sec2-01'],
  },
];
