export interface LessonPrint {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

/**
 * Prints reais gerados a partir dos arquivos .xlsx do curso.
 * Cada imagem mostra a planilha original aberta no Excel, com a célula
 * indicada selecionada para aparecer também na barra de fórmulas.
 */
export const lessonPrints: Record<string, LessonPrint[]> = {
  '1-1': [
    {
      src: 'prints/aula-1-1.png',
      alt: 'Janela do Excel com a faixa de opções, a barra de fórmulas e uma planilha de pesquisa de satisfação.',
      label: 'Print ilustrativo · arquivo 02',
      caption:
        'Em cima ficam os botões, no meio a barra de fórmulas e embaixo as abas. A célula B2 está selecionada.',
    },
  ],
  '1-2': [
    {
      src: 'prints/aula-1-2.png',
      alt: 'Planilha com nomes alinhados à esquerda e números e datas alinhados à direita.',
      label: 'Print do arquivo 02',
      caption:
        'Repare no alinhamento: texto fica à esquerda; números e datas ficam à direita. É assim que o Excel mostra o que entendeu.',
    },
  ],
  '1-3': [
    {
      src: 'prints/aula-1-3.png',
      alt: 'Tabela formatada com título laranja, cabeçalho colorido, bordas e valores em reais.',
      label: 'Print do arquivo 03 · aba Resultado Final',
      caption:
        'Título com cor, cabeçalho destacado, bordas e valores em R$. A tabela fica fácil de ler sem depender das linhas de grade.',
    },
  ],
  '1-4': [
    {
      src: 'prints/aula-1-4.png',
      alt: 'Tabela de formatos de número mostrando o mesmo valor como número, moeda, data, porcentagem e texto.',
      label: 'Print do arquivo 04',
      caption:
        'O mesmo número aparece como 125.000,00, R$ 125.000,00, 50,00% ou uma data. O valor por dentro não muda; só a roupa muda.',
    },
  ],
  '1-5': [
    {
      src: 'prints/aula-1-5.png',
      alt: 'Planilha Pontua Cliente com as colunas G, H e I ocultas e a coluna de pontos calculada.',
      label: 'Print do arquivo 05',
      caption:
        'As colunas G, H e I estão ocultas. A conta da coluna F continua funcionando e o resultado aparece normalmente.',
    },
  ],
  '2-1': [
    {
      src: 'prints/aula-2-1.png',
      alt: 'Planilha de gastos com a fórmula de variação percentual selecionada e visível na barra de fórmulas.',
      label: 'Print do arquivo 10 · aba Gabarito',
      caption:
        'A fórmula =(C15/$D$13)-1 está na barra fx. Os parênteses dizem ao Excel qual conta fazer primeiro.',
    },
  ],
  '2-2': [
    {
      src: 'prints/aula-2-2.png',
      alt: 'Tabela de gastos dos veículos com a fórmula de soma selecionada na barra de fórmulas.',
      label: 'Print do arquivo 10 · aba Gabarito',
      caption:
        'A célula H5 não guarda o número 5.046,68: ela guarda =G5+F5+E5. Se um valor mudar, o total se atualiza sozinho.',
    },
  ],
  '2-3': [
    {
      src: 'prints/aula-2-3.png',
      alt: 'Planilha de lan house com a fórmula que usa a referência absoluta $C$7 selecionada.',
      label: 'Print do arquivo 09 · aba Resultado final',
      caption:
        'O $C$7 prende o preço da hora. Ao arrastar a fórmula para baixo, essa referência não sai do lugar.',
    },
  ],
  '2-4': [
    {
      src: 'prints/aula-2-4.png',
      alt: 'Aba Resumo com os totais dos pedidos e as abas Pedido 9120, 8340, 7635 e Resumo visíveis na parte de baixo.',
      label: 'Print do arquivo 12 · aba Resumo',
      caption:
        'Cada aba na parte de baixo é uma folha do mesmo arquivo. A aba Resumo junta os totais dos pedidos 9120, 8340 e 7635.',
    },
  ],
  '3-1': [
    {
      src: 'prints/aula-3-1.png',
      alt: 'Recibo de pagamento de RPA de setembro com as colunas de INSS descontado e INSS da empresa.',
      label: 'Print do arquivo RPA · aba RPA-Set2018',
      caption:
        'O recibo de setembro tem as colunas de valor do serviço, INSS descontado e INSS da empresa. As alíquotas de 11% e 20% são de 2018 e servem só para treino.',
    },
  ],
  '3-2': [
    {
      src: 'prints/aula-3-2.png',
      alt: 'Resumo anual de RPA com os totais de setembro e outubro e a fórmula que liga as abas.',
      label: 'Print do arquivo RPA · aba RPA-Ano2018',
      caption:
        'A aba do ano puxa os totais das abas de setembro e outubro. Mudou uma aba, o resumo anual se atualiza.',
    },
  ],
  '4-1': [
    {
      src: 'prints/aula-4-1.png',
      alt: 'Menu do Gerenciador de Estoques com as abas MENU, LANÇAMENTOS e RELATÓRIOS e uma imagem de caixotes.',
      label: 'Print do arquivo 01 · aba Menu Gabarito',
      caption:
        'As abas MENU, LANÇAMENTOS e RELATÓRIOS são formas com hiperlink. A imagem dos caixotes também faz parte do menu.',
    },
  ],
  '4-2': [
    {
      src: 'prints/aula-4-2.png',
      alt: 'Planilha com sequências de datas, dias da semana e meses preenchidas automaticamente.',
      label: 'Print do arquivo 03',
      caption:
        'Cada bloco mostra uma sequência diferente: datas, dias da semana e meses. O quadradinho no canto da seleção completa o resto.',
    },
  ],
  '4-3': [
    {
      src: 'prints/aula-4-3.png',
      alt: 'Tabela com cores, setas e barras de dados aplicadas automaticamente aos valores.',
      label: 'Print do arquivo 04 · aba Relatórios',
      caption:
        'As cores, as setinhas e as barras mudam sozinhas conforme os números. A regra fica salva na célula, não é pintura manual.',
    },
  ],
  '4-4': [
    {
      src: 'prints/aula-4-4.png',
      alt: 'Cadastro de frota com um comentário aberto explicando o preenchimento da coluna Combustível.',
      label: 'Print do arquivo 07 · aba Cadastro',
      caption:
        'O comentário explica o que preencher. Na coluna Combustível, a lista só aceita Diesel, Etanol, Gasolina, GNV ou Flex.',
    },
  ],
  '4-5': [
    {
      src: 'prints/aula-4-5.png',
      alt: 'Cadastro de frota com o cabeçalho congelado no topo enquanto a lista está rolada para baixo.',
      label: 'Print do arquivo 08 · aba Cadastro',
      caption:
        'O cabeçalho com ID, Placa, Marca e Modelo fica preso no topo enquanto você rola a lista. É o Congelar Painéis funcionando.',
    },
  ],
};

export const printForLesson = (lessonId: string): LessonPrint[] => lessonPrints[lessonId] ?? [];