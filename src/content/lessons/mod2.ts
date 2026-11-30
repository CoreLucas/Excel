import type { Lesson } from '../../types/course';

export const mod2Lessons: Lesson[] = [
  {
    id: '2-1',
    moduleId: 'mod-2',
    code: '2.1',
    title: 'Primeiras contas no Excel (+, -, *, /)',
    subtitle: 'Como escrever contas do jeito certo e por que os parênteses mudam o resultado',
    estimatedMinutes: 18,
    prerequisites: ['1-4'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 5)',
      'Seção 1/07 - Operações aritméticas elementares.xlsx',
    ],
    objective:
      'Fazer contas de somar, diminuir, multiplicar e dividir no Excel usando o sinal de igual (=) e parênteses.',
    context:
      'O Excel funciona como uma calculadora poderosa, mas ele segue duas regras bem claras: sempre avisar que é uma conta usando o sinal "=" e respeitar a ordem da matemática.',
    explanation: [
      {
        title: 'Regra número 1: toda conta começa com =',
        paragraphs: [
          'Se você digitar 2+2 em uma célula e apertar Enter, o Excel acha que é um texto qualquer e escreve "2+2" na tela.',
          'Para o Excel calcular de verdade, você SEMPRE começa com o sinal de igual: =2+2. Assim que apertar Enter, aparece 4.',
        ],
        codeOrFormula: '=2*6/3',
        note: 'Os sinais no Excel são: + (somar), - (diminuir), * (multiplicar — nunca use a letra x!) e / (dividir). Para potência (elevado a), usamos ^.',
      },
      {
        title: 'A ordem em que o Excel faz a conta',
        paragraphs: [
          'Se você misturar várias contas na mesma fórmula, o Excel obedece à ordem da matemática da escola: primeiro o que está dentro dos parênteses ( ), depois potências (^), depois multiplicação (*) e divisão (/), e só por último soma (+) e subtração (-).',
          'Por exemplo, em =3+2*4, ele faz 2*4 (que dá 8) primeiro e só depois soma 3, dando 11. Se você queria somar 3+2 antes, precisa colocar parênteses: =(3+2)*4, que dá 20.',
        ],
        table: {
          headers: ['Ordem', 'O que faz primeiro', 'Exemplo'],
          rows: [
            ['1º', 'O que está entre parênteses ( )', '=(3+2)*4  →  20'],
            ['2º', 'Potência (^)', '=2^3  →  8'],
            ['3º', 'Multiplicação (*) e Divisão (/)', '=3+2*4  →  11'],
            ['4º', 'Soma (+) e Subtração (-)', '=10-2+5  →  13'],
          ],
        },
      },
      {
        title: 'Exemplos prontos para conferir',
        paragraphs: [
          'No arquivo 07 da aula estão estas sete contas clássicas. Repare como mudar só os parênteses muda tudo:',
        ],
        table: {
          headers: ['Fórmula', 'Resultado', 'Por quê?'],
          rows: [
            ['=2*6/3', '4', 'Faz 2×6 = 12 e depois 12÷3 = 4'],
            ['=3+2*4', '11', 'Multiplica 2×4 primeiro e soma 3'],
            ['=(3+2)*4', '20', 'Os parênteses mandam somar 3+2 antes'],
            ['=60/(3+2)*4', '48', 'Divide 60 por 5 (=12) e multiplica por 4'],
            ['=60/((3+2)*4)', '3', 'Resolve 5×4=20 embaixo e divide 60 por 20'],
            ['=2^3*3^2', '72', 'Faz 8×9 = 72'],
            ['=((2^3)*3)^2', '576', 'Faz 8×3=24 e eleva 24 ao quadrado'],
          ],
        },
      },
      {
        title: 'Exemplo extra: conta de juros simples/compostos',
        paragraphs: [
          'Imagine guardar R$ 1.000,00 rendendo 10% ao mês durante 3 meses. A conta no Excel fica =1000*(1+0,1)^3, que dá R$ 1.331,00.',
          'Repare que usamos 0,1 no lugar de 10% (ou você pode digitar =1000*(1+10%)^3 direto!).',
        ],
        codeOrFormula: '=1000*(1+0,1)^3',
        note: 'Sempre confira se colocou um parêntese fechando para cada parêntese que abriu.',
      },
    ],
    demonstration: {
      title: 'Comparar contas com e sem parênteses',
      summary: 'No arquivo 07 todas as 7 contas estão prontas para você clicar e olhar a Barra de Fórmulas.',
      steps: [
        {
          label: 'Teste =3+2*4',
          detail: 'Veja que o Excel multiplica antes de somar.',
          formula: '=3+2*4',
          result: '11',
        },
        {
          label: 'Compare com =(3+2)*4',
          detail: 'Os parênteses forçam a soma a acontecer primeiro.',
          formula: '=(3+2)*4',
          result: '20',
        },
      ],
    },
    guidedPractice: {
      title: 'Testar as contas no Excel',
      intro:
        'Baixe o arquivo 07 para conferir, ou abra uma planilha em branco e digite por conta própria:',
      steps: [
        'Abra uma planilha vazia (ou baixe o arquivo 07 para comparar depois).',
        'Clique em uma célula e digite 3+2*4 SEM o sinal = na frente. Veja que não calcula.',
        'Na linha de baixo, digite =3+2*4 e aperte Enter. Confira se deu 11.',
        'Na linha de baixo, digite =(3+2)*4 e veja que muda para 20.',
        'Tente escrever =60/(3+2)*4 e =60/((3+2)*4) e compare os resultados (48 e 3).',
        'Teste fazer uma conta do seu dia a dia, como 3 cafés de R$ 6,50 mais 1 pão de R$ 4,00: =3*6,5+4.',
      ],
    },
    labType: 'precedence-lab',
    exerciseIds: ['ex-2-1-a', 'ex-2-1-b', 'ex-2-1-c'],
    summaryPoints: [
      'Sem o sinal = na frente, o Excel não calcula nada.',
      'Use * para multiplicar e / para dividir.',
      'Quando quiser garantir que uma soma aconteça antes de multiplicar ou dividir, coloque-a entre parênteses ( ).',
    ],
    commonMistakes: [
      'Esquecer o = no começo da conta.',
      'Usar a letra "x" para multiplicar em vez de *.',
      'Abrir parênteses e esquecer de fechar no final.',
    ],
    completionCriterion: 'Entender a ordem das contas e prever quando usar parênteses.',
    materialIds: ['m-sec1-07'],
  },
  {
    id: '2-2',
    moduleId: 'mod-2',
    code: '2.2',
    title: 'Contas que se atualizam sozinhas',
    subtitle: 'Em vez de digitar números na fórmula, clique nas células para tudo recalcular na hora',
    estimatedMinutes: 20,
    prerequisites: ['2-1'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 6)',
      'Seção 1/08 - Operações aritméticas na prática.xlsx',
    ],
    objective:
      'Criar fórmulas usando os endereços das células (como =C4*D4), arrastar a conta para outras linhas e entender o erro #REF!.',
    context:
      'Se você escrever =2*10 dentro da célula, quando o preço mudar de 10 para 12 você terá que refazer a conta. O grande poder do Excel é apontar para os quadradinhos em vez de digitar os números na fórmula.',
    explanation: [
      {
        title: 'Aponte para a célula, não para o número',
        paragraphs: [
          'Imagine que a quantidade (2) está em C4 e o preço (10) está em D4. Em vez de escrever =2*10, você escreve =C4*D4 (ou digita =, clica em C4, digita *, clica em D4 e aperta Enter!).',
          'A mágica acontece quando você altera o preço em D4 de 10 para 15: o total muda sozinho na hora! É por isso que ninguém usa calculadora quando tem Excel.',
        ],
        codeOrFormula: '=C4*D4',
      },
      {
        title: 'Calculando com desconto na prática',
        paragraphs: [
          'No arquivo 08 (Pedido 9120), cada produto tem quantidade (C4), preço (D4) e desconto em % (E4). Para achar o total com desconto, fazemos: quantidade vezes preço, menos o valor do desconto.',
          'Fica assim: =C4*D4-C4*D4*E4. Ou, de um jeito mais curtinho, =C4*D4*(1-E4). Os dois dão exatamente o mesmo valor!',
        ],
        codeOrFormula: '=C4*D4-C4*D4*E4',
      },
      {
        title: 'Arrastando a conta para todas as linhas de uma vez',
        paragraphs: [
          'Tem 20 produtos na tabela? Não precisa digitar a conta 20 vezes! Faça só na primeira linha (F4).',
          'Depois, passe o mouse no quadradinho bem pequeno no canto inferior direito da célula selecionada até virar uma cruzinha preta (+), clique e arraste para baixo. O Excel entende sozinho que na linha 5 ele deve usar C5*D5, na linha 6 usar C6*D6 e assim por diante! (No Excel, isso se chama referência relativa).',
        ],
        note: 'Para fazer a média de 4 notas (como na aba Ex2 do arquivo 08), somamos as 4 células entre parênteses e dividimos por 4: =(F5+F6+F7+F8)/4.',
      },
      {
        title: 'O que significa o erro #REF!?',
        paragraphs: [
          'Se aparecer #REF! na célula, não se assuste. Isso só quer dizer que uma conta estava usando um quadradinho (ou uma coluna/linha inteira) que foi excluído.',
          'Se acabou de apagar a coluna errada e apareceu #REF!, aperte Ctrl + Z imediatamente para trazer tudo de volta.',
        ],
        codeOrFormula: '#REF!  →  célula apagada',
      },
    ],
    demonstration: {
      title: 'Ver o Pedido 9120 recalcular sozinho',
      summary: 'No arquivo 08 você vê o pedido pronto e pode alterar qualquer número para testar.',
      steps: [
        {
          label: 'Mude a quantidade em C4',
          detail: 'Altere o número em C4 e aperte Enter. Veja o subtotal da linha e o total lá embaixo mudarem na mesma hora.',
          formula: '=C4*D4-C4*D4*E4',
          result: '949,975 no modelo original',
        },
        {
          label: 'Veja a média das notas na aba Ex2',
          detail: 'Mude uma nota na tabela de pesquisa e veja a média atualizar.',
          formula: '=(F5+F6+F7+F8)/4',
        },
      ],
    },
    guidedPractice: {
      title: 'Montar as contas do Pedido 9120 do zero',
      intro:
        'Baixe a versão "Para praticar" do arquivo 08 (que vem com as respostas vazias) e o arquivo original se quiser conferir:',
      steps: [
        'Abra o arquivo 08 "Para praticar" na aba Ex1.',
        'Na primeira linha do pedido, clique na célula de subtotal, digite = e monte a conta clicando nas células de Quantidade, Preço e Desconto: =C4*D4-C4*D4*E4.',
        'Pegue o quadradinho no canto inferior direito dessa célula e arraste para baixo até preencher os outros produtos.',
        'Clique na célula de um dos itens de baixo e olhe a Barra de Fórmulas lá em cima para ver que C4 virou C5, C6...',
        'No total do pedido, some os subtotais (ex.: =F4+F5+F6+F7).',
        'Vá para a aba Ex2 e calcule a média das 4 notas usando =(F5+F6+F7+F8)/4.',
        'Mude uma quantidade e uma nota para ver os totais mudando sozinhos!',
      ],
    },
    labType: 'reference-drag',
    exerciseIds: ['ex-2-2-a', 'ex-2-2-b', 'ex-2-2-c'],
    summaryPoints: [
      'Sempre clique nas células ao montar uma fórmula em vez de digitar os valores fixos.',
      'Mudou um número de entrada, o resultado atualiza sozinho.',
      'Arrastar a fórmula pelo cantinho ajusta a linha automaticamente (referência relativa).',
      '#REF! significa que você excluiu uma linha ou coluna que a conta precisava.',
    ],
    commonMistakes: [
      'Digitar os números dentro da fórmula (=2*10) e ter que refazer tudo quando o preço muda.',
      'Esquecer os parênteses na média: =F5+F6+F7+F8/4 divide só a última nota por 4!',
      'Apagar uma coluna sem querer e não usar Ctrl + Z logo quando vê o #REF!.',
    ],
    completionCriterion: 'Montar o pedido com fórmulas ligadas às células e arrastar para as linhas de baixo.',
    materialIds: ['m-sec1-08-practice', 'm-sec1-08'],
  },
  {
    id: '2-3',
    moduleId: 'mod-2',
    code: '2.3',
    title: 'Como travar uma célula na conta (o sinal $)',
    subtitle: 'Impedir que o preço ou a taxa saiam do lugar quando você arrasta uma fórmula',
    estimatedMinutes: 22,
    prerequisites: ['2-2'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 6)',
      'Seção 1/09 - Trancamento - referência absoluta.xlsx',
      'Seção 1/10 - Exercício proposto - operações aritméticas.xlsx',
    ],
    objective:
      'Usar o cifrão ($) ou a tecla F4 para travar uma célula fixa na fórmula, além de aprender a calcular horas multiplicando por 24.',
    context:
      'Arrastar fórmulas para baixo é ótimo, mas às vezes dá tudo zero! Isso acontece quando todas as linhas precisam multiplicar por uma única célula fixa lá em cima (como o preço da hora ou uma taxa de imposto).',
    explanation: [
      {
        title: 'Por que a fórmula quebra quando arrastamos?',
        paragraphs: [
          'Imagine a planilha da Lan House (arquivo 09): cada cliente tem suas horas de uso (E10, E11, E12...), mas o preço por hora (R$ 3,00) está em UM único lugar lá em cima: na célula C7.',
          'Se você escrever =E10*C7 e arrastar para a linha de baixo, o Excel vai puxar os dois endereços: vira =E11*C8. Como C8 está vazia, a conta dá zero!',
        ],
      },
      {
        title: 'O sinal $ funciona como um cadeado',
        paragraphs: [
          'Para avisar ao Excel "deixe o C7 parado no lugar mesmo quando eu arrastar!", colocamos um cifrão ($) antes da letra e antes do número: $C$7. (No Excel, isso se chama referência absoluta).',
          'A fórmula fica =E10*$C$7. Quando arrastar para baixo, E10 vira E11, E12... mas $C$7 não se mexe!',
        ],
        codeOrFormula: '=E10*$C$7',
        note: 'Atalho mágico: enquanto estiver escrevendo a fórmula com o cursor em cima de C7, aperte a tecla F4 (em alguns notebooks Fn + F4) que o Excel coloca os dois $ sozinho para você!',
      },
      {
        title: 'As 4 posições da tecla F4 (só para entender)',
        paragraphs: [
          'Se você apertar F4 várias vezes seguidas, vai ver o $ mudar de lugar. Na grande maioria das vezes você vai usar o $C$7 (tudo travado):',
        ],
        table: {
          headers: ['Como aparece', 'O que está travado', 'Quando acontece'],
          rows: [
            ['C7', 'Nada travado', 'Padrão normal: tudo anda ao arrastar'],
            ['$C$7', 'Coluna C e Linha 7 travadas', 'Mais comum! Deixa a célula 100% fixa'],
            ['$C7', 'Só a coluna C travada', 'A linha pode mudar ao arrastar para baixo'],
            ['C$7', 'Só a linha 7 travada', 'A coluna pode mudar ao arrastar para o lado'],
          ],
        },
      },
      {
        title: 'Bônus útil: transformar horas em dinheiro (* 24)',
        paragraphs: [
          'Na Lan House, o cliente entrou às 10:00 (C10) e saiu às 12:30 (D10). Se você só fizer =D10-C10, o Excel mostra 02:30, ou 0,104 se estiver como número — porque ele conta em fração do dia!',
          'Para transformar 02:30 em 2,5 horas (para poder multiplicar por R$ 3,00), basta multiplicar a diferença por 24: =(D10-C10)*24. Fácil assim!',
        ],
        codeOrFormula: '=(D10-C10)*24',
        note: 'No arquivo 10 (gastos da frota de carros), você usa exatamente esse mesmo cadeado ($) para travar o preço do combustível ($H$3) e a meta ($D$13).',
      },
    ],
    demonstration: {
      title: 'Testar o cadeado ($) na Lan House',
      summary: 'Veja no arquivo 09 como o $ salva todas as linhas da tabela.',
      steps: [
        {
          label: 'Transformar a duração em número decimal',
          detail: 'Diminuindo saída menos entrada e multiplicando por 24, 2h30 viram 2,5.',
          formula: '=(D10-C10)*24',
          result: '2,5',
        },
        {
          label: 'Multiplicar travando o preço',
          detail: 'Com =E10*$C$7, todas as linhas usam R$ 3,00.',
          formula: '=E10*$C$7',
          result: 'R$ 7,50',
        },
      ],
    },
    guidedPractice: {
      title: 'Praticar na Lan House e nos gastos da Frota',
      intro:
        'Baixe os arquivos 09 e 10 (use o "10 - Frota para praticar" para preencher do zero):',
      steps: [
        'Abra o arquivo 09 e veja na aba Resultado final como as fórmulas usam =(D10-C10)*24 e =E10*$C$7.',
        'Agora abra o arquivo "10 - Frota para praticar". Repare que o preço do combustível está numa célula separada lá em cima (H3) e a meta está lá embaixo (D13).',
        'Na coluna de gasto com combustível, faça litros vezes o preço travando a célula do preço com F4 (=$H$3*D5) e arraste para os outros veículos.',
        'Calcule o gasto total somando os custos da linha (=E5+F5+G5), o gasto por km e o rendimento (km dividido por litros).',
        'Na variação da meta, trave a meta com $ (=(C15/$D$13)-1) e formate como Porcentagem.',
        'Compare com a aba Gabarito do arquivo 10 original para conferir!',
      ],
    },
    labType: 'absolute-ref',
    exerciseIds: ['ex-2-3-a', 'ex-2-3-b', 'ex-2-3-c'],
    summaryPoints: [
      'Colocar $ ($C$7) trava uma célula para ela não sair do lugar quando você arrasta a fórmula.',
      'A tecla F4 coloca e alterna o $ automaticamente enquanto você edita a célula.',
      'Sempre que um preço, taxa ou meta estiver em uma única célula para toda a tabela, use $.',
      'Para virar horas normais em conta, multiplique o tempo por 24.',
    ],
    commonMistakes: [
      'Esquecer o $ e ver todas as linhas da tabela darem zero a partir da segunda linha.',
      'Digitar o preço fixo (=E10*3) em vez de apontar e travar a célula (=$C$7).',
      'Esquecer de multiplicar a diferença de horas por 24 antes de multiplicar pelo valor da hora.',
    ],
    completionCriterion: 'Saber quando travar com $ e resolver as contas da frota sem quebrar ao arrastar.',
    materialIds: ['m-sec1-10-practice', 'm-sec1-09', 'm-sec1-10'],
  },
  {
    id: '2-4',
    moduleId: 'mod-2',
    code: '2.4',
    title: 'Copiar só os valores e ligar abas diferentes',
    subtitle: 'Como colar um resultado sem levar a fórmula e puxar números de outra folha do caderno',
    estimatedMinutes: 20,
    prerequisites: ['2-2'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 1/00 - Primeiros passos sobre planilha eletrônica.pdf (p. 6–7)',
      'Seção 1/11 - Opções de copiar e colar entre células.xlsx',
      'Seção 1/12 - Trabalhando com múltiplas planilhas.xlsx',
    ],
    objective:
      'Escolher o jeito certo de colar (só os números, só o visual ou virar a tabela) e buscar resultados de outras abas sem digitar na mão.',
    context:
      'Já copiou uma célula com Ctrl+C e colou com Ctrl+V em outro lugar, e o número virou 0 ou deu erro? Isso acontece porque o Ctrl+V normal leva a fórmula escondida junto.',
    explanation: [
      {
        title: 'Por que Ctrl + V às vezes dá errado',
        paragraphs: [
          'Quando você dá Ctrl+C e Ctrl+V normal, o Excel copia tudo: a fórmula, as cores, as bordas e o tamanho.',
          'Se você queria copiar só o número pronto (por exemplo, o total de R$ 20,00) para mandar num relatório, o Ctrl+V leva a fórmula junto — e no novo lugar ela pode apontar para células vazias!',
        ],
      },
      {
        title: 'Colar Especial: escolha o que você quer levar',
        paragraphs: [
          'Depois de copiar (Ctrl+C), clique com o botão direito onde quer colar e olhe as opções de Colar Especial (ou a prancheta que aparece):',
        ],
        table: {
          headers: ['Opção', 'O que faz', 'Quando usar'],
          rows: [
            ['Valores (ícone 123)', 'Cola só o número pronto, sem fórmula', 'Congelar um resultado ou montar um resumo fixo'],
            ['Fórmulas (ícone fx)', 'Cola só a conta, sem mudar as cores de onde você colou', 'Repetir uma conta numa tabela que já está formatada'],
            ['Formatação (pincel)', 'Cola só as cores, fonte e bordas', 'Igual ao Pincel de Formatação'],
            ['Transpor', 'Vira a tabela (linhas viram colunas e colunas viram linhas)', 'Quando digitou deitado e precisava em pé'],
          ],
        },
        note: 'Atenção: depois que você cola "como Valores", aquele número vira um número digitado comum e não se atualiza mais se a tabela antiga mudar.',
      },
      {
        title: 'Buscando um número que está em outra aba',
        paragraphs: [
          'No arquivo 12, temos três pedidos em abas separadas (Pedido 9120, Pedido 8340, Pedido 7635) e uma aba chamada Resumo.',
          'Em vez de copiar e colar o total na mão (o que ficaria desatualizado se alguém mudasse um pedido), você pode ligar a aba Resumo diretamente nas outras abas!',
          'É super fácil, sem precisar decorar nada: na aba Resumo, digite =, clique lá embaixo na aba do pedido, clique na célula do total e aperte Enter. O Excel escreve a ligação sozinho para você!',
        ],
        codeOrFormula: "='Pedido 9120'!F8",
        note: 'Repare que aparece um ponto de exclamação (!) separando o nome da aba da célula. Quando o nome da aba tem espaço ou tracinho, o Excel coloca aspas simples (\') em volta do nome.',
      },
    ],
    demonstration: {
      title: 'Colar Especial e ligar 3 pedidos no Resumo',
      summary: 'Veja nos arquivos 11 e 12 como cada colagem funciona e como as abas se conversam.',
      steps: [
        {
          label: 'Compare fórmulas vs. valores no arquivo 11',
          detail: 'Veja os blocos de exemplo mostrando o que muda quando cola como fórmula, como valor e transposto.',
        },
        {
          label: 'Veja a ligação entre abas no arquivo 12',
          detail: 'Na aba Resumo, clique em C5 e veja na barra de fórmulas =\'Pedido 9120\'!F8.',
          formula: "='Pedido 9120'!F8",
        },
      ],
    },
    guidedPractice: {
      title: 'Testar colagens e ligar abas no arquivo',
      intro:
        'Baixe os arquivos 11 e 12 e faça estes testes rápidos no Excel:',
      steps: [
        'Abra o arquivo 11, copie uma célula com % (Ctrl+C), clique em um espaço vazio, clique com o botão direito e escolha "Colar Valores (123)". Veja na barra de fórmulas que agora só tem o número.',
        'Selecione a tabela pequena de vendas, dê Ctrl+C, clique em uma área livre com o botão direito e escolha "Transpor" para ver linhas virarem colunas.',
        'Agora abra o arquivo 12 e vá para a aba Resumo.',
        'Apague o conteúdo de C5 (onde puxa o Pedido 9120). Digite =, clique lá embaixo na aba "Pedido 9120", clique no total em F8 e aperte Enter.',
        'Vá na aba Pedido 9120, mude a quantidade de um item e volte para a aba Resumo: veja que o Resumo atualizou sozinho!',
      ],
    },
    labType: 'paste-special',
    exerciseIds: ['ex-2-4-a', 'ex-2-4-b', 'ex-2-4-c'],
    summaryPoints: [
      'Colar Valores (123) cola só o resultado pronto e desliga a fórmula.',
      'Transpor gira a tabela (o que era linha vira coluna).',
      'Para puxar um dado de outra aba: digite =, clique na aba, clique na célula e aperte Enter.',
      'Nomes de aba com espaço ou hífen ganham apóstrofes (\') e ponto de exclamação (!).',
    ],
    commonMistakes: [
      'Dar Ctrl+V comum em uma fórmula esperando colar só o número fixo.',
      'Esquecer os apóstrofes (\') se for digitar à mão o nome de uma aba com espaço, como Pedido 9120.',
      'Excluir uma aba que estava ligada a um resumo e gerar erro #REF!.',
    ],
    completionCriterion: 'Saber usar Colar Valores, Transpor e puxar um valor de outra aba.',
    materialIds: ['m-sec1-11', 'm-sec1-12'],
  },
];
