import type { Lesson } from '../../types/course';

export const mod1Lessons: Lesson[] = [
  {
    id: '1-1',
    moduleId: 'mod-1',
    code: '1.1',
    title: 'Conhecendo a tela do Excel',
    subtitle: 'Entenda o que é pasta, aba, célula e onde ficam os botões principais',
    estimatedMinutes: 15,
    prerequisites: [],
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 1 e 7)',
      'Seção 1/01 - Interface do Excel.xlsx',
    ],
    objective:
      'Saber onde você está na tela do Excel, entender o endereço de cada quadradinho (como B2) e não confundir o arquivo com as abas.',
    context:
      'Quem abre o Excel pela primeira vez costuma achar a tela cheia de quadradinhos e botões demais. Mas é bem mais simples do que parece: pense no Excel como um caderno digital dividido em folhas.',
    explanation: [
      {
        title: 'Pense em um caderno com várias folhas',
        paragraphs: [
          'O arquivo que você salva no computador (com final .xlsx) se chama Pasta de trabalho. Pense nela como o caderno inteiro.',
          'Dentro do caderno existem páginas separadas lá embaixo, chamadas de Planilhas (ou abas). Você pode ter uma aba para "Janeiro", outra para "Fevereiro", e assim por diante.',
          'Cada quadradinho da página é uma Célula. Para saber o nome de um quadradinho, você junta a letra da coluna com o número da linha: coluna B com linha 2 forma a célula B2 (como em batalha naval!).',
        ],
        note: 'Para criar uma nova aba (folha) sem complicação, clique no botão + lá embaixo, ao lado das abas existentes.',
      },
      {
        title: 'Os botões lá em cima mudam conforme o que você clica',
        paragraphs: [
          'A barra grande no topo (chamada Faixa de Opções) organiza os botões em grupos: Página Inicial (onde estão letras, cores e alinhamento), Inserir (para imagens e gráficos), Dados, Exibição e outros.',
          'Se você clicar em uma imagem ou tabela, pode aparecer uma aba extra lá em cima só para mexer nela. Se um botão "sumiu", calma: provavelmente você clicou fora ou trocou de aba lá no topo.',
        ],
        note: 'Se a barra de cima sumir e só ficarem os nomes das guias, dê um clique duplo em "Página Inicial" que ela abre de novo.',
      },
      {
        title: 'Duas caixinhas muito úteis no meio da tela',
        paragraphs: [
          'Logo acima das letras A, B, C existem duas caixas importantes. À esquerda fica a Caixa de Nome: ela sempre mostra o endereço de onde você clicou (por exemplo, B2).',
          'Ao lado dela fica a Barra de Fórmulas (com o símbolo fx). Ela mostra o que realmente está guardado lá dentro. Se você colocar uma conta, a célula mostra o resultado (ex.: 10) e a barra de fórmulas mostra a conta (ex.: =5+5).',
        ],
        codeOrFormula: 'B2  →  "Bom dia!"',
      },
      {
        title: 'Três atalhos que salvam tempo (opcional)',
        paragraphs: [
          'Você pode fazer tudo clicando com o mouse. Mas, se quiser agilizar no teclado, vale conhecer estes três atalhos:',
        ],
        table: {
          headers: ['O que faz', 'Excel em Português', 'Excel em Inglês'],
          rows: [
            ['Desfazer o último erro', 'Ctrl + Z', 'Ctrl + Z'],
            ['Deixar letra forte (Negrito)', 'Ctrl + N', 'Ctrl + B'],
            ['Salvar o arquivo', 'Ctrl + B', 'Ctrl + S'],
          ],
        },
        note: 'Repare que Salvar e Negrito trocam de tecla se o seu Excel estiver em inglês. Na dúvida, clique no disquete lá em cima para salvar!',
      },
    ],
    demonstration: {
      title: 'Explorar o primeiro arquivo',
      summary: 'Vamos abrir o arquivo 01 para olhar essas partes com calma.',
      steps: [
        {
          label: 'Olhe as abas lá embaixo',
          detail: 'Veja Planilha1 e Planilha2 na parte inferior da janela.',
        },
        {
          label: 'Clique em B2',
          detail: 'Veja B2 na Caixa de Nome e "Bom dia!" na barra de fórmulas.',
          formula: 'B2',
          result: 'Bom dia!',
        },
      ],
    },
    guidedPractice: {
      title: 'Olhar cada parte no arquivo real',
      intro:
        'Baixe a planilha abaixo e abra no seu Excel. Faça estes passos simples sem pressa:',
      steps: [
        'Abra o arquivo e olhe lá embaixo: veja as abas Planilha1 e Planilha2.',
        'Clique no quadradinho B2 (coluna B, linha 2). Confirme se aparece "B2" no canto superior esquerdo e "Bom dia!" na barra comprida logo acima da grade.',
        'Clique no botão + lá embaixo para criar uma nova aba.',
        'Dê um clique duplo no nome da nova aba e escreva "Prática".',
        'Clique em A1, digite seu nome, aperte Enter e salve o arquivo usando Arquivo > Salvar como (coloque "-meu" no final do nome).',
      ],
    },
    labType: 'interface-map',
    exerciseIds: ['ex-1-1-a', 'ex-1-1-b', 'ex-1-1-c'],
    summaryPoints: [
      'Pasta de trabalho é o arquivo inteiro; planilha é cada aba lá embaixo.',
      'Célula é cada quadradinho, identificado por letra + número (como B2).',
      'A Caixa de Nome mostra onde você está; a Barra de Fórmulas mostra o que está guardado dentro da célula.',
      'Ctrl + Z sempre desfaz o último passo se você clicar errado.',
    ],
    commonMistakes: [
      'Achar que apagou os botões do topo quando na verdade só minimizou a barra (basta clicar duas vezes em "Página Inicial").',
      'Apertar Ctrl + B achando que vai pôr negrito no Excel em inglês (em português Ctrl + B salva, e em inglês Ctrl + B põe negrito).',
      'Digitar na célula errada sem olhar o endereço na Caixa de Nome.',
    ],
    completionCriterion: 'Conseguir localizar abas, célula, Caixa de Nome e barra de fórmulas.',
    materialIds: ['m-sec1-01'],
  },
  {
    id: '1-2',
    moduleId: 'mod-1',
    code: '1.2',
    title: 'Digitar, ajustar largura e apagar certo',
    subtitle: 'Como o Excel entende texto e número, como abrir texto cortado e como apagar sem bagunçar',
    estimatedMinutes: 18,
    prerequisites: ['1-1'],
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 2)',
      'Seção 1/02 - Inserção e exclusão de dados.xlsx',
    ],
    objective:
      'Digitar textos e números do jeito certo, resolver textos que ficaram cortados na coluna e saber a diferença entre limpar uma célula e excluir uma linha.',
    context:
      'Quase todo erro em planilhas começa na digitação: um texto que fica cortado no meio, um CEP que perde o zero da frente ou uma linha apagada do jeito errado.',
    explanation: [
      {
        title: 'Uma pista visual rápida: esquerda ou direita?',
        paragraphs: [
          'Quando você digita e aperta Enter, o Excel decide sozinho se aquilo é texto ou número. Texto encosta na esquerda do quadradinho; número encosta na direita.',
          'Se você digitou um número (como 123,4) e ele ficou encostado na esquerda, cuidado: o Excel achou que é texto e não vai conseguir somar esse valor depois.',
          'No Brasil, usamos vírgula para centavos (ex.: 10,50). Se usar ponto (10.50) num Excel em português, ele pode confundir e achar que é texto.',
        ],
        note: 'Se você digitar um CEP como 01234, o Excel apaga o zero da frente porque acha que é número. Para guardar o zero, formate a célula como Texto ou comece com o tracinho simples \'.',
      },
      {
        title: 'Texto cortado? Quatro jeitos fáceis de resolver',
        paragraphs: [
          'Quando uma frase é maior que a largura da coluna, ela fica cortada. Você não perdeu o texto: ele só não coube no espaço visível.',
          'Os dois jeitos mais práticos de resolver são:',
        ],
        list: [
          'Alargar a coluna: leve o mouse até a linha que divide duas letras lá no topo (entre E e F) e dê um clique duplo. A coluna se ajusta sozinha!',
          'Quebrar texto automaticamente: clique no botão "Quebrar Texto Automaticamente" lá em cima (em Página Inicial). O texto passa a ocupar duas ou mais linhas dentro da mesma célula.',
          'Quebrar onde você quiser: enquanto digita dentro da célula, aperte Alt + Enter para pular para a linha de baixo.',
          'Mesclar células (juntar quadradinhos): só use em títulos lá no topo da tabela! Evite mesclar no meio dos dados, porque atrapalha filtros e contas.',
        ],
      },
      {
        title: 'Como escrever um texto que começa com =',
        paragraphs: [
          'No Excel, o sinal = avisa que vai começar uma conta. Então, se você quiser escrever apenas um texto começando com = (como "= a comida da minha avó"), o Excel vai dar erro achando que você tentou fazer uma fórmula.',
          'O truque é colocar o tracinho simples (apóstrofe \', geralmente perto da tecla 1 ou ao lado do P) antes do texto: \'= a comida da minha avó. O tracinho fica invisível na célula, mas protege seu texto.',
        ],
        codeOrFormula: "'= a comida da minha avó",
      },
      {
        title: 'Limpar (Delete) não é o mesmo que Excluir linha',
        paragraphs: [
          'Se você clicar em uma célula e apertar Delete no teclado, você só apaga o que estava escrito lá dentro. O quadradinho vazio continua no mesmo lugar.',
          'Já se você clicar com o botão direito no número de uma linha (ou letra de coluna) e escolher Excluir (ou usar Ctrl + -), a linha inteira some e as linhas de baixo sobem para tampar o buraco.',
        ],
        note: 'Apagou algo sem querer? Aperte Ctrl + Z na hora que tudo volta como estava!',
      },
    ],
    demonstration: {
      title: 'Testar texto longo e apóstrofe',
      summary: 'Veja como o Excel reage na pesquisa de satisfação do arquivo 02.',
      steps: [
        {
          label: 'Veja o comentário cortado em E6',
          detail: 'Clique em E6 e veja na barra de fórmulas que o texto inteiro está lá, só está apertado.',
        },
        {
          label: 'Teste o sinal de igual em E7',
          detail: 'Com o tracinho \' na frente, o texto aparece normal sem erro.',
          formula: "'= a comida da minha avó",
          result: '= a comida da minha avó',
        },
      ],
    },
    guidedPractice: {
      title: 'Treinar digitação e ajustes no arquivo',
      intro:
        'Baixe o arquivo 02 e abra no seu Excel para testar sem medo de errar:',
      steps: [
        'Salve uma cópia do arquivo adicionando "-meu" no nome.',
        'Dê um clique duplo na divisória entre as colunas E e F lá em cima para deixar o comentário da célula E6 caber por completo.',
        'Clique em E6 e teste apertar o botão "Quebrar Texto Automaticamente" lá em cima para ver o texto em várias linhas.',
        'Em uma célula vazia, digite 01234 e veja o zero sumir. Na célula de baixo, digite \'01234 (com apóstrofe na frente) e veja o zero ficar.',
        'Escreva qualquer frase em uma célula vazia usando Alt + Enter no meio para pular uma linha dentro dela.',
        'Clique com o botão direito no número de uma linha vazia e clique em Excluir. Depois aperte Ctrl + Z para desfazer.',
      ],
    },
    labType: 'cell-input',
    exerciseIds: ['ex-1-2-a', 'ex-1-2-b', 'ex-1-2-c'],
    summaryPoints: [
      'Texto encosta à esquerda; número encosta à direita.',
      'Clique duplo entre as letras das colunas ajusta a largura sozinho.',
      'O apóstrofe (\') na frente força o Excel a aceitar texto com = ou zeros à esquerda.',
      'Delete limpa só o conteúdo; Excluir remove a linha ou coluna inteira.',
    ],
    commonMistakes: [
      'Apertar Enter querendo pular linha dentro da célula (Enter confirma e sai; use Alt + Enter).',
      'Usar Delete achando que apagou a linha inteira e deixar uma linha em branco no meio da tabela.',
      'Mesclar várias células no meio da tabela e depois não conseguir ordenar os dados.',
    ],
    completionCriterion: 'Ajustar largura, quebrar texto e usar apóstrofe sem perder dados.',
    materialIds: ['m-sec1-02'],
  },
  {
    id: '1-3',
    moduleId: 'mod-1',
    code: '1.3',
    title: 'Deixar a tabela bonita e fácil de ler',
    subtitle: 'Usar cores, negrito, bordas e o Pincel para copiar estilos rapidamente',
    estimatedMinutes: 16,
    prerequisites: ['1-2'],
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 2)',
      'Seção 1/03 - Formatação básica.xlsx',
    ],
    objective:
      'Deixar qualquer planilha organizada com títulos claros, bordas reais e cores equilibradas, usando o Pincel para ganhar tempo.',
    context:
      'Uma planilha feia e toda cinza cansa os olhos e faz você errar linha na hora de ler. Com poucos cliques em negrito, cor e bordas, ela vira uma tabela clara.',
    explanation: [
      {
        title: 'Primeiro os dados, depois a aparência',
        paragraphs: [
          'Não perca tempo escolhendo cores e fontes antes de terminar de digitar as informações. Primeiro preencha tudo; depois deixe bonito.',
          'Uma tabela fácil de ler segue uma regra simples: título maior em cima, cabeçalho das colunas com cor suave e negrito, e dados limpos embaixo.',
        ],
        note: 'Menos é mais: use no máximo uma ou duas cores suaves para não transformar a tabela em um carnaval difícil de ler.',
      },
      {
        title: 'Linhas de grade vs. Bordas (muita gente confunde!)',
        paragraphs: [
          'Sabe aqueles risquinhos cinzas bem clarinhos que já aparecem na tela toda do Excel? Eles são só um guia (chamados de linhas de grade). Na hora de imprimir ou salvar em PDF, eles somem!',
          'Para a tabela ter linhas de verdade dividindo colunas e linhas, você precisa selecionar a tabela e escolher o botão Bordas (o quadradinho com uma cruz dentro, lá em Página Inicial).',
        ],
        note: 'Quer conferir se colocou bordas mesmo? Vá na aba Exibição lá em cima e desmarque "Linhas de Grade". O que continuar riscado são suas bordas reais!',
      },
      {
        title: 'Alinhamento sem bagunça',
        paragraphs: [
          'Deixe textos alinhados à esquerda e números à direita (como o Excel já faz). Isso ajuda a comparar valores grandes e pequenos um embaixo do outro.',
          'Para títulos no topo, você pode usar negrito e uma letra um pouco maior. Evite colocar cor de texto clara em fundo claro, senão ninguém enxerga.',
        ],
      },
      {
        title: 'O Pincel de Formatação: seu carimbo mágico',
        paragraphs: [
          'Deixou uma célula do jeito perfeito (com cor, fonte, borda e negrito) e quer deixar outras iguais? Não precisa fazer tudo de novo!',
          'Clique na célula pronta, clique no ícone do Pincel (fica no cantinho esquerdo de Página Inicial) e depois clique na célula que quer copiar o visual. Ele copia só a aparência, sem mexer no texto que está escrito lá!',
        ],
        note: 'Se der um clique duplo no Pincel, ele fica ligado para você ir clicando em várias células seguidas. Para desligar, aperte Esc.',
      },
    ],
    demonstration: {
      title: 'Ver o antes e o depois no arquivo 03',
      summary: 'O arquivo 03 mostra exatamente a mesma tabela antes e depois de formatada.',
      steps: [
        {
          label: 'Compare as duas abas',
          detail: 'Veja a aba Situação Inicial (crua) e a Resultado Final (organizada).',
        },
        {
          label: 'Desligue as linhas de grade',
          detail: 'Em Exibição, desmarque Linhas de Grade para ver como as bordas mantêm a tabela firme.',
        },
      ],
    },
    guidedPractice: {
      title: 'Transformar a tabela sem graça em uma tabela clara',
      intro:
        'Baixe o arquivo 03. Olhe a aba Resultado Final só para ter uma ideia e tente deixar a Situação Inicial parecida:',
      steps: [
        'Abra o arquivo 03 e salve uma cópia com "-meu" no nome.',
        'Na aba Situação Inicial, selecione o título lá em cima e coloque em Negrito e letra maior.',
        'Selecione o cabeçalho da tabela (Cliente, Data, Valor, Comentário), coloque uma cor de fundo (ex.: azul escuro ou verde escuro), letra branca e Negrito.',
        'Selecione a tabela inteira e clique em Bordas > Todas as Bordas.',
        'Ajuste a largura das colunas para nenhum texto ficar cortado.',
        'Teste usar o Pincel de Formatação de uma célula do cabeçalho para outra.',
        'Vá em Exibição lá em cima e desmarque "Linhas de Grade" para ver como sua tabela ficou limpa.',
      ],
    },
    labType: 'format-basic',
    exerciseIds: ['ex-1-3-a', 'ex-1-3-b', 'ex-1-3-c'],
    summaryPoints: [
      'Formatação serve para facilitar a leitura: título, cabeçalho e dados bem separados.',
      'Linhas de grade são só um guia na tela; bordas são os riscos reais da sua tabela.',
      'O Pincel de Formatação copia só o visual (cores, fonte, bordas), nunca o texto.',
    ],
    commonMistakes: [
      'Achar que os risquinhos cinzas da tela vão sair na impressão (sem colocar Bordas, a folha sai branca).',
      'Usar texto branco em fundo amarelo claro ou outras cores sem contraste.',
      'Achar que o Pincel vai copiar o número ou palavra — ele só copia o estilo.',
    ],
    completionCriterion: 'Aplicar bordas, cabeçalho destacado e usar o Pincel na tabela de treino.',
    materialIds: ['m-sec1-03'],
  },
  {
    id: '1-4',
    moduleId: 'mod-1',
    code: '1.4',
    title: 'Dinheiro, porcentagem, datas e CPF',
    subtitle: 'Entenda por que 0,5 vira 50% e como mostrar R$, datas e documentos sem erro',
    estimatedMinutes: 20,
    prerequisites: ['1-2'],
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 3)',
      'Seção 1/04 - Formatos para exibição de dados.xlsx',
    ],
    objective:
      'Formatar dinheiro, datas, horas e porcentagens sem estragar os cálculos, e guardar CPF e CEP sem perder o zero da frente.',
    context:
      'Muita gente leva um susto quando digita 50, clica em "%" e aparece 5.000%, ou quando uma data vira um número gigante como 43831. Entender como o Excel veste os números acaba com esse mistério.',
    explanation: [
      {
        title: 'O número por dentro vs. a "roupinha" por fora',
        paragraphs: [
          'Uma coisa é o número que o Excel guarda lá dentro; outra coisa é a roupinha que ele veste para aparecer na tela.',
          'Se você digitar 1250 e escolher o formato Moeda, na tela vai aparecer R$ 1.250,00. Mas se você olhar na Barra de Fórmulas lá em cima, continua escrito 1250 — e é com 1250 que o Excel faz as contas.',
        ],
        note: 'A única exceção é o formato Texto: ele avisa o Excel para parar de tratar aquilo como número de conta.',
      },
      {
        title: 'Os formatos que você mais vai usar',
        paragraphs: [
          'Na guia Página Inicial, no grupo Número, você escolhe a roupinha do valor. Estes são os principais do dia a dia:',
        ],
        table: {
          headers: ['Formato', 'O que você digita', 'Como aparece', 'Quando usar'],
          rows: [
            ['Geral', '1250', '1250', 'Padrão inicial, sem formato especial'],
            ['Número', '1250', '1.250,00', 'Quantidades com vírgula e ponto'],
            ['Moeda', '1250', 'R$ 1.250,00', 'Dinheiro (R$ colado no número)'],
            ['Contábil', '1250', 'R$   1.250,00', 'Dinheiro (R$ alinhado na esquerda da coluna)'],
            ['Porcentagem', '0,5', '50,00%', 'Descontos, taxas e metas'],
            ['Data Abreviada', '15/05/2025', '15/05/2025', 'Datas comuns do dia a dia'],
            ['Hora', '0,5', '12:00', 'Horários e durações'],
            ['Texto', '01234', '01234', 'CEPs, telefones e códigos com zero na frente'],
          ],
        },
        note: 'O Excel também tem formatos raros como Fração (8 1/2) e Científico (1,20E+10), usados mais em engenharia.',
      },
      {
        title: 'Por que 0,5 vira 50%? (O segredo da porcentagem)',
        paragraphs: [
          'Na matemática, 1 inteiro equivale a 100%. Então metade (0,5) equivale a 50%. Quando você clica no botão %, o Excel apenas multiplica a aparência na tela por 100.',
          'Dica prática para nunca mais errar: em vez de digitar 50 e clicar no botão %, já digite direto 50% com o sinal de porcentagem no teclado! O Excel já entende na hora que por dentro vale 0,5.',
        ],
        codeOrFormula: '0,5  →  50,00%   |   0,1  →  10,00%',
      },
      {
        title: 'Datas que viram números e CPF/CEP com zero',
        paragraphs: [
          'Para conseguir somar dias e horas, o Excel guarda datas como números inteiros e horas como pedacinhos de um dia (meio-dia = 0,5). Se uma data aparecer como 43831, não entre em pânico: é só mudar o formato lá em cima para Data Abreviada.',
          'Para CPF e CEP que começam com zero (como 01234-567), o jeito mais seguro é formatar a coluna como Texto antes de digitar. No arquivo 04 também existe uma máscara especial para CPF: 000"."000"."000"-"00, que coloca pontos e traço automaticamente em 11 dígitos.',
        ],
        note: 'Use sempre números fictícios de CPF em planilhas de treino.',
      },
    ],
    demonstration: {
      title: 'Testar vários formatos no arquivo 04',
      summary: 'No arquivo 04 você vê 13 exemplos prontos para comparar.',
      steps: [
        {
          label: 'Compare Moeda e Contábil',
          detail: 'Veja como no formato Contábil o "R$" fica alinhado no cantinho esquerdo da célula.',
        },
        {
          label: 'Veja 0,5 como Porcentagem e como Hora',
          detail: 'Em porcentagem vira 50,00%. Em hora vira 12:00 (metade do dia!).',
          formula: '0,5',
          result: '50,00% ou 12:00',
        },
      ],
    },
    guidedPractice: {
      title: 'Experimentar formatos no arquivo',
      intro:
        'Baixe o arquivo 04 e teste na prática como cada formato muda apenas a exibição:',
      steps: [
        'Abra o arquivo 04 e clique em cada exemplo, olhando sempre a Barra de Fórmulas lá em cima para ver o número real guardado lá dentro.',
        'Em uma célula vazia, digite 0,5 e clique no botão % lá em cima (ou escolha Porcentagem). Depois volte para Geral para ver o 0,5 intacto.',
        'Em outra célula, digite direto 15% e aperte Enter. Mude para Geral e veja que o Excel guardou 0,15.',
        'Digite uma data de hoje e mude o formato para Geral para ver o número de série. Depois volte para Data Abreviada.',
        'Teste colocar o formato Moeda e o formato Contábil em dois valores iguais para ver a diferença do R$.',
      ],
    },
    labType: 'number-formats',
    exerciseIds: ['ex-1-4-a', 'ex-1-4-b', 'ex-1-4-c'],
    summaryPoints: [
      'O formato muda a aparência, não o valor de dentro — exceto o formato Texto.',
      'Digite a porcentagem já com o símbolo % (ex.: 10%) para não se confundir.',
      'Se uma data virar um número grande, basta aplicar o formato Data Abreviada.',
      'Códigos com zero na frente (CEP, matrícula) devem ser digitados como Texto.',
    ],
    commonMistakes: [
      'Digitar 50, clicar em % e achar que ficou 50% (vai virar 5.000%).',
      'Formatar números que precisam ser somados como Texto (a soma pode dar zero).',
      'Digitar CPF como número comum e perder o zero inicial.',
    ],
    completionCriterion: 'Mudar formatos sem perder o número original e acertar porcentagens e datas.',
    materialIds: ['m-sec1-04'],
  },
  {
    id: '1-5',
    moduleId: 'mod-1',
    code: '1.5',
    title: 'Esconder colunas e revisar a formatação',
    subtitle: 'Ocultar colunas auxiliares sem estragar contas e treinar uma tabela completa',
    estimatedMinutes: 20,
    prerequisites: ['1-3', '1-4'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 3–4)',
      'Seção 1/05 - Ocultar e reexibir células.xlsx',
      'Seção 1/06 - Exercício proposto - Formatação.xlsx',
    ],
    objective:
      'Esconder colunas ou linhas que poluem a visão sem apagar os dados, saber trazê-las de volta e montar um relatório bem formatado.',
    context:
      'Muitas planilhas têm colunas de rascunho ou contas intermediárias que você precisa manter lá para os cálculos funcionarem, mas não quer mostrar para quem vai ler a tabela.',
    explanation: [
      {
        title: 'Esconder (Ocultar) não apaga nada',
        paragraphs: [
          'Quando você oculta uma coluna, ela só fica escondida na tela para a planilha parecer mais limpa. Os números continuam lá dentro e suas fórmulas seguem funcionando normalmente.',
          'Já excluir uma coluna apaga os valores de verdade e pode quebrar fórmulas com o erro #REF!.',
        ],
        note: 'Atenção: ocultar não é colocar senha! Qualquer pessoa que abrir o arquivo pode mostrar a coluna de novo. Se quiser impedir edições, você vai aprender a proteger a planilha no final da Fase 1.',
      },
      {
        title: 'Como esconder e como trazer de volta',
        paragraphs: [
          'Para esconder: clique com o botão direito bem em cima da letra da coluna lá no topo (por exemplo, na letra G) e escolha Ocultar.',
          'Para mostrar de volta (Reexibir): passe o mouse selecionando as duas colunas vizinhas juntas (por exemplo, clique na letra F e arraste até a letra H). Depois clique com o botão direito em cima da seleção e escolha Reexibir.',
        ],
        note: 'Se você notar que as letras lá em cima pulam de F direto para H, é o sinal de que a coluna G está escondida ali no meio!',
      },
      {
        title: 'Cuidados quando houver algo oculto',
        paragraphs: [
          'Quando você imprime a planilha, colunas e linhas ocultas não saem no papel — o que é ótimo para relatórios limpos.',
          'Só tome cuidado ao copiar uma tabela inteira com Ctrl+C quando há colunas escondidas no meio, porque os valores ocultos podem ir junto na cópia.',
        ],
      },
      {
        title: 'Treino completo de formatação (Arquivo 06)',
        paragraphs: [
          'O arquivo 06 fecha este primeiro bloco juntando tudo o que vimos até agora: título destacado, cabeçalho com cor, bordas, larguras ajustadas, formato de dinheiro e de data.',
        ],
      },
    ],
    demonstration: {
      title: 'Achar e mostrar a coluna escondida do arquivo 05',
      summary: 'No arquivo 05, a coluna G e algumas linhas já vêm escondidas de propósito.',
      steps: [
        {
          label: 'Procure o "pulo" nas letras e números',
          detail: 'Olhe lá em cima: vai de F direto para H! As contas da coluna seguinte continuam usando G.',
          formula: '=G5+H5-I5',
        },
        {
          label: 'Selecione F até H e Reexiba',
          detail: 'Com as duas vizinhas selecionadas, botão direito > Reexibir traz a coluna G de volta.',
        },
      ],
    },
    guidedPractice: {
      title: 'Praticar ocultar/reexibir e formatar o relatório de vendas',
      intro:
        'Baixe os dois arquivos desta aula (05 e 06) e siga este roteiro tranquilo:',
      steps: [
        'Abra o arquivo 05 e repare que falta a coluna G entre F e H. Selecione as colunas F e H juntas, clique com o botão direito e escolha Reexibir.',
        'Veja que as contas de total não mudaram nada. Oculte a coluna G de novo para praticar.',
        'Agora abra o arquivo 06 (Exercício proposto) e trabalhe na primeira aba sem espiar a aba Gabarito ainda.',
        'Deixe o título em negrito e maior; pinte o fundo do cabeçalho com uma cor legível e letra clara.',
        'Coloque bordas na tabela inteira e ajuste a largura das colunas para nada ficar cortado.',
        'Formate a coluna de dinheiro como Moeda (R$) e a coluna de datas como Data Abreviada.',
        'Abra a aba Gabarito e compare com o seu trabalho!',
      ],
    },
    labType: 'hide-columns',
    exerciseIds: ['ex-1-5-a', 'ex-1-5-b', 'ex-1-5-c'],
    summaryPoints: [
      'Ocultar esconde da tela, mas mantém os dados vivos para qualquer conta.',
      'Para reexibir, selecione a coluna anterior e a próxima juntas, botão direito > Reexibir.',
      'O arquivo 06 ajuda a treinar tudo o que vimos sobre visual e formatos.',
    ],
    commonMistakes: [
      'Excluir uma coluna auxiliar pensando em limpar a tela e acabar quebrando fórmulas.',
      'Clicar só em uma coluna vizinha e não encontrar a opção Reexibir no menu.',
      'Usar Ctrl + T achando que oculta coluna (no Excel atual Ctrl + T cria uma Tabela).',
    ],
    completionCriterion: 'Reexibir colunas ocultas e deixar o relatório do arquivo 06 parecido com o Gabarito.',
    materialIds: ['m-sec1-05', 'm-sec1-06'],
  },
];
