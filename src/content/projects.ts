import type { CourseProject } from '../types/course';

export const projects: CourseProject[] = [
  {
    id: 'proj-formatacao',
    moduleId: 'mod-1',
    title: 'Relatório de vendas organizado',
    subtitle: 'Deixar uma tabela simples fácil de ler, com cores, bordas e formatos certos',
    estimatedMinutes: 35,
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 1/06 - Exercício proposto - Formatação.xlsx',
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 4)',
    ],
    context:
      'O arquivo 06 traz uma tabela de vendas sem formatação nenhuma e uma aba Gabarito para você comparar no final. É um ótimo treino do primeiro módulo!',
    objective:
      'Formatar a tabela com título destacado, cabeçalho colorido, bordas, larguras ajustadas, dinheiro em R$ e datas.',
    materialsNeeded: [
      'Planilha: 06 - Exercício proposto - Formatação.xlsx (em Planilhas para baixar)',
      'Salve uma cópia antes de começar para não estragar o original.',
    ],
    requirements: [
      'Título forte no topo',
      'Cabeçalho com cor de fundo e boa leitura',
      'Bordas em toda a tabela',
      'Colunas largas o bastante para nada ficar cortado',
      'Dinheiro com R$ e datas formatadas',
    ],
    steps: [
      {
        id: 'fmt-1',
        title: 'Abrir e salvar uma cópia',
        sheet: 'Exercício Formatação',
        instructions: [
          'Abra o arquivo 06 e salve como "06-meu-treino.xlsx".',
          'Fique na primeira aba sem espiar a aba Gabarito ainda.',
        ],
      },
      {
        id: 'fmt-2',
        title: 'Destacar o título',
        sheet: 'Exercício Formatação',
        instructions: [
          'Selecione o título do relatório.',
          'Coloque em Negrito e aumente um pouco o tamanho da letra.',
        ],
      },
      {
        id: 'fmt-3',
        title: 'Arrumar o cabeçalho das colunas',
        sheet: 'Exercício Formatação',
        instructions: [
          'Selecione a linha com os nomes das colunas.',
          'Pinte o fundo com uma cor escura, deixe a letra branca e coloque em Negrito.',
        ],
      },
      {
        id: 'fmt-4',
        title: 'Abrir a largura das colunas',
        sheet: 'Exercício Formatação',
        instructions: [
          'Dê clique duplo entre as letras das colunas lá no topo para nada ficar cortado.',
          'Deixe textos alinhados à esquerda e números à direita.',
        ],
      },
      {
        id: 'fmt-5',
        title: 'Colocar bordas de verdade',
        sheet: 'Exercício Formatação',
        instructions: [
          'Selecione a tabela toda e escolha Bordas > Todas as Bordas.',
          'Desmarque Exibição > Linhas de Grade para conferir se a tabela ficou bem marcada.',
        ],
      },
      {
        id: 'fmt-6',
        title: 'Formatar dinheiro e datas',
        sheet: 'Exercício Formatação',
        instructions: [
          'Coloque formato Moeda (R$) na coluna de valores.',
          'Coloque formato Data Abreviada na coluna de datas.',
        ],
      },
      {
        id: 'fmt-7',
        title: 'Comparar com o Gabarito',
        sheet: 'Gabarito',
        instructions: [
          'Agora sim abra a aba Gabarito e compare com o que você fez!',
          'Veja se faltou algum detalhe e ajuste o que achar melhor.',
        ],
      },
    ],
    evaluationCriteria: [
      'Título fácil de enxergar no topo.',
      'Cabeçalho com contraste bonito.',
      'Nenhum texto cortado nas colunas.',
      'Bordas aparecendo mesmo sem linhas de grade.',
      'Dinheiro com R$ e datas no formato certo.',
    ],
  },
  {
    id: 'proj-rpa',
    moduleId: 'mod-3',
    title: 'Recibo de Pagamento Autônomo (RPA)',
    subtitle: 'Folha mensal de serviços, cópia para o mês seguinte e resumo automático do ano',
    featured: true,
    estimatedMinutes: 60,
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 2/00 - Projeto - Recibo de Pagamento Autônomo.pdf',
      'Seção 2/01 - Projeto - Recibo de Pagamento Autônomo.xlsx',
    ],
    context:
      'Este projeto junta quase tudo da Fase 1: formatação, contas ligadas às células, cadeado ($) nas taxas, função SOMA e ligação entre três abas diferentes.',
    objective:
      'Montar a folha de setembro, duplicar para outubro e fazer uma aba anual puxando os totais automaticamente.',
    legalNotice:
      'Este é apenas um exercício para treinar Excel com nomes fictícios e taxas antigas de 2018 (11% e 20%). Não use em pagamentos reais sem conferir a legislação atual.',
    materialsNeeded: [
      'Projeto RPA (modelo para praticar) — já vem com os dados prontos para você fazer as fórmulas',
      '01 - Projeto - Recibo de Pagamento Autônomo.xlsx (para conferir o gabarito depois)',
    ],
    requirements: [
      'Folha de setembro formatada e calculada',
      'Taxas de 11% e 20% em células separadas e travadas com $',
      'Soma total de cada coluna com SOMA / SUM',
      'Aba copiada para outubro com novos valores',
      'Aba anual puxando os totais dos meses automaticamente',
    ],
    steps: [
      {
        id: 'rpa-1',
        title: 'Conferir o visual da folha de setembro',
        sheet: 'RPA-Set2018',
        instructions: [
          'Abra o modelo para praticar na aba RPA-Set2018.',
          'Veja se as colunas de título, nomes, CPF, data e valores estão fáceis de ler (pode desligar Linhas de Grade em Exibição).',
        ],
      },
      {
        id: 'rpa-2',
        title: 'Conferir onde estão as taxas de 11% e 20%',
        sheet: 'RPA-Set2018',
        instructions: [
          'Veja lá embaixo as células D13 (11% descontado do profissional) e D14 (20% pago pela empresa).',
        ],
      },
      {
        id: 'rpa-3',
        title: 'Montar as fórmulas na primeira linha',
        sheet: 'RPA-Set2018',
        instructions: [
          'Em F5 (INSS descontado), calcule =E5*$D$13 (use F4 para travar D13!).',
          'Em G5 (INSS empresa), calcule =E5*$D$14 (travando D14!).',
          'Em H5 (Líquido), calcule =E5-F5.',
          'Selecione F5, G5 e H5 juntas e arraste para baixo até preencher todos os profissionais.',
        ],
        formulasExpected: [
          { cell: 'F5', ptFormula: '=E5*$D$13', enFormula: '=E5*$D$13', result: 'INSS descontado' },
          { cell: 'G5', ptFormula: '=E5*$D$14', enFormula: '=E5*$D$14', result: 'INSS empresa' },
          { cell: 'H5', ptFormula: '=E5-F5', enFormula: '=E5-F5', result: 'Líquido' },
        ],
      },
      {
        id: 'rpa-4',
        title: 'Somar os totais do mês',
        sheet: 'RPA-Set2018',
        instructions: [
          'Na linha 10, use =SOMA(E5:E9) (ou =SUM(E5:E9) em inglês) e arraste para as colunas F, G e H.',
          'Confira os totais esperados abaixo:',
        ],
        formulasExpected: [
          { cell: 'E10', ptFormula: '=SOMA(E5:E9)', enFormula: '=SUM(E5:E9)', result: 'R$ 4.895,00' },
          { cell: 'F10', ptFormula: '=SOMA(F5:F9)', enFormula: '=SUM(F5:F9)', result: 'R$ 538,45' },
          { cell: 'G10', ptFormula: '=SOMA(G5:G9)', enFormula: '=SUM(G5:G9)', result: 'R$ 979,00' },
          { cell: 'H10', ptFormula: '=SOMA(H5:H9)', enFormula: '=SUM(H5:H9)', result: 'R$ 4.356,55' },
        ],
      },
      {
        id: 'rpa-5',
        title: 'Copiar a aba para outubro',
        sheet: 'RPA-Out2018',
        instructions: [
          'Clique com o botão direito na aba RPA-Set2018 > Mover ou Copiar > marque "Criar uma cópia".',
          'Renomeie a cópia para RPA-Out2018 e troque os valores de serviço para simular outro mês.',
        ],
      },
      {
        id: 'rpa-6',
        title: 'Ligar tudo na aba anual',
        sheet: 'RPA-Ano2018',
        instructions: [
          'Na aba RPA-Ano2018, na linha de Setembro, digite =, clique na aba RPA-Set2018, clique no total E10 e dê Enter.',
          'Repita para puxar os outros totais de setembro e de outubro.',
          'Na linha final, some os meses com =SOMA(...).',
        ],
        formulasExpected: [
          { cell: 'C5', ptFormula: "='RPA-Set2018'!E10", enFormula: "='RPA-Set2018'!E10", result: 'Total de setembro' },
          { cell: 'C6', ptFormula: "='RPA-Out2018'!E10", enFormula: "='RPA-Out2018'!E10", result: 'Total de outubro' },
          { cell: 'C9', ptFormula: '=SOMA(C5:C8)', enFormula: '=SUM(C5:C8)', result: 'Total anual' },
        ],
      },
      {
        id: 'rpa-7',
        title: 'Testar se tudo atualiza junto',
        sheet: 'RPA-Ano2018',
        instructions: [
          'Volte em RPA-Set2018, mude o valor de um serviço e confira se o número mudou lá na aba RPA-Ano2018 sozinho!',
        ],
      },
    ],
    evaluationCriteria: [
      'As taxas estão travadas com $ para não sair do lugar ao arrastar.',
      'O líquido desconta só os 11% (sem descontar a parte da empresa).',
      'Os totais de setembro batem com os valores de conferência.',
      'A aba anual puxa os dados automaticamente sem valores digitados na mão.',
    ],
  },
  {
    id: 'proj-sorveteria',
    moduleId: 'mod-4',
    title: 'Sistema LOJA 1.0 — Sorveteria',
    subtitle: 'Treinar imagem, botões com links e preenchimento automático de dias úteis',
    estimatedMinutes: 40,
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 3/05 - Exercício proposto - formas, hiperlinks e autopreenchimento.xlsx',
      'Seção 3/00 - Mais Tópicos de Edição e Formatação.pdf (p. 4)',
    ],
    context:
      'Uma planilha simples de sorveteria com abas Menu, Vendas, Estoques e Relatório para você praticar links entre páginas e datas automáticas.',
    objective:
      'Ligar o menu às abas com Ctrl+K e preencher os dias úteis de setembro sem digitar data por data.',
    materialsNeeded: [
      'LOJA 1.0 (versão para praticar)',
      '05 - Exercício proposto - formas, hiperlinks e autopreenchimento.xlsx (gabarito)',
    ],
    requirements: [
      'Links funcionando nas células B2, B3, B5 e B7 do Menu',
      'Datas de dias úteis preenchidas de 01/09/2018 a 28/09/2018 em Vendas',
      'Dias da semana de Segunda a Domingo preenchidos em Relatório',
    ],
    steps: [
      {
        id: 'sorv-1',
        title: 'Abrir e conhecer as abas',
        sheet: 'Menu',
        instructions: [
          'Abra a versão "LOJA 1.0 (para praticar)" e salve uma cópia.',
          'Olhe as quatro abas: Menu, Vendas, Estoques e Relatório.',
        ],
      },
      {
        id: 'sorv-2',
        title: 'Colocar os links no Menu',
        sheet: 'Menu',
        instructions: [
          'Clique em B2, aperte Ctrl+K, escolha "Colocar neste documento" e aponte para Vendas.',
          'Repita em B3 apontando para Estoques, em B5 para Relatório e em B7 para Menu.',
        ],
      },
      {
        id: 'sorv-3',
        title: 'Preencher os dias úteis de setembro',
        sheet: 'Vendas',
        instructions: [
          'Na aba Vendas, clique na data inicial 01/09/2018 em D6.',
          'Use Página Inicial > Preencher > Série, marque Colunas, Data, Dia útil e limite 28/09/2018.',
          'Confira se sábados e domingos foram pulados!',
        ],
      },
      {
        id: 'sorv-4',
        title: 'Preencher os dias da semana',
        sheet: 'Relatório',
        instructions: [
          'Na aba Relatório, digite "Segunda" em F5 e arraste pelo cantinho até L5 para preencher até Domingo.',
        ],
      },
      {
        id: 'sorv-5',
        title: 'Testar tudo clicando',
        sheet: 'Menu',
        instructions: [
          'Salve o arquivo, clique nos links do Menu e confira se cada um abre a aba certa!',
        ],
      },
    ],
    evaluationCriteria: [
      'Todos os 4 links levam para as abas certas.',
      'A lista de vendas tem apenas dias úteis.',
      'Os dias da semana estão completos de Segunda a Domingo.',
    ],
  },
];

export const projectById = (id: string): CourseProject | undefined =>
  projects.find((project) => project.id === id);
