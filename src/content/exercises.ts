import type { ExerciseQuestion } from '../types/course';

export const exercises: ExerciseQuestion[] = [
  {
    id: 'ex-1-1-a',
    lessonId: '1-1',
    kind: 'multiple-choice',
    objective: 'Localizar o endereço da célula na tela.',
    prompt: 'Você clicou em um quadradinho (célula) e quer saber qual é o endereço dele (por exemplo, B2). Onde você olha?',
    options: [
      'Na barra de fórmulas, depois do sinal de igual.',
      'Na Caixa de Nome, no cantinho à esquerda da barra de fórmulas.',
      'Nas abas lá embaixo da tela.',
      'No menu Arquivo, lá em cima.',
    ],
    correctIndex: 1,
    hints: [
      'É a caixinha pequena logo acima da coluna A.',
      'Ela sempre mostra o nome da célula onde você clicou, como B2.',
    ],
    explanation:
      'A Caixa de Nome fica acima da coluna A e mostra o endereço exato onde você clicou (como B2). Já a barra de fórmulas mostra o que está escrito dentro dela.',
    sourceRef: 'Seção 1 — 01 - Interface do Excel.xlsx',
  },
  {
    id: 'ex-1-1-b',
    lessonId: '1-1',
    kind: 'match-pairs',
    objective: 'Ligar cada parte da tela ao que ela é.',
    prompt: 'Ligue cada nome do Excel com o jeito mais fácil de lembrar dele:',
    pairs: [
      { left: 'Pasta de trabalho', right: 'É o arquivo inteiro (.xlsx), como um caderno com várias folhas' },
      { left: 'Planilha (aba)', right: 'É cada folha dentro do arquivo, lá embaixo' },
      { left: 'Célula', right: 'É cada quadradinho da tabela, como B2' },
      { left: 'Faixa de Opções', right: 'É a barra de botões lá no topo (Página Inicial, Inserir...)' },
    ],
    hints: [
      'Pasta de trabalho = o caderno inteiro; planilha = cada página lá embaixo.',
      'A célula junta uma letra da coluna + um número da linha.',
    ],
    explanation:
      'Quando você separa "arquivo inteiro" (pasta de trabalho), "cada folha lá embaixo" (aba/planilha) e "cada quadradinho" (célula), fica muito mais fácil se localizar no Excel.',
    sourceRef: 'Seção 1 — PDF p. 1',
  },
  {
    id: 'ex-1-1-c',
    lessonId: '1-1',
    kind: 'true-false',
    objective: 'Saber diferenciar texto na célula e aba nova.',
    prompt: 'Você pode criar uma nova folha (aba) dentro do mesmo arquivo clicando no botão + lá embaixo ou apertando Shift+F11.',
    correctAnswer: true,
    hints: ['Isso adiciona uma folha nova no mesmo arquivo aberto, sem criar outro arquivo.'],
    explanation:
      'Verdadeiro! O botão + lá embaixo (ou o atalho Shift+F11) cria uma nova aba dentro da mesma pasta de trabalho.',
    sourceRef: 'Seção 1 — PDF p. 7',
  },
  {
    id: 'ex-1-2-a',
    lessonId: '1-2',
    kind: 'multiple-choice',
    objective: 'Escrever um texto que começa com sinal de igual.',
    prompt:
      'Você quer escrever a frase "= a comida da minha avó" em uma célula, só como texto, sem fazer conta. O que precisa fazer?',
    options: [
      'Colocar o texto entre aspas duplas.',
      'Começar digitando um tracinho simples (apóstrofe): \'= a comida da minha avó.',
      'Mudar a célula para o formato Moeda antes de digitar.',
      'Apertar Ctrl+Enter no final.',
    ],
    correctIndex: 1,
    hints: [
      'Sem ajuda, o Excel vê o sinal = no começo e tenta fazer uma conta.',
      'O apóstrofe (\') na frente avisa que tudo depois dele é só texto.',
    ],
    explanation:
      'O apóstrofe (\') no começo força o Excel a aceitar aquilo como texto comum, mesmo começando com =. O tracinho não aparece na tabela, só lá na barra de fórmulas.',
    sourceRef: 'Seção 1 — 02 - Inserção e exclusão de dados.xlsx',
  },
  {
    id: 'ex-1-2-b',
    lessonId: '1-2',
    kind: 'true-false',
    objective: 'Diferenciar Delete de Excluir linha.',
    prompt: 'Apertar Delete apaga só o que está escrito dentro da célula, deixando o quadradinho vazio no lugar (sem puxar as linhas de baixo para cima).',
    correctAnswer: true,
    hints: ['Delete só limpa o conteúdo; para arrancar a linha inteira usamos Excluir.'],
    explanation:
      'Verdadeiro! Delete limpa apenas o conteúdo. Se você quiser tirar a linha ou coluna inteira e juntar o resto, clique com o botão direito no número da linha/letra da coluna e escolha Excluir.',
    sourceRef: 'Seção 1 — PDF p. 2',
  },
  {
    id: 'ex-1-2-c',
    lessonId: '1-2',
    kind: 'order-steps',
    objective: 'Pular linha dentro da mesma célula.',
    prompt: 'Coloque em ordem o que você faz para escrever duas linhas dentro do mesmo quadradinho:',
    stepsInOrder: [
      'Clicar na célula e digitar a primeira linha',
      'Apertar Alt+Enter onde quer pular a linha',
      'Digitar a segunda linha',
      'Apertar Enter no final para confirmar',
    ],
    hints: [
      'O Alt+Enter vai bem no meio, entre uma linha e outra.',
      'O Enter sozinho só serve no fim para terminar.',
    ],
    explanation:
      'Alt+Enter pula uma linha dentro da mesma célula no ponto exato que você escolher.',
    sourceRef: 'Seção 1 — PDF p. 2',
  },
  {
    id: 'ex-1-3-a',
    lessonId: '1-3',
    kind: 'multiple-choice',
    objective: 'Entender o Pincel de Formatação.',
    prompt: 'Você clicou em uma célula com fundo azul e letra em negrito, clicou no Pincel de Formatação e depois clicou em outra célula que tinha a palavra "Total". O que vai acontecer?',
    options: [
      'A palavra "Total" vai sumir e ser substituída pelo texto da primeira célula.',
      'A palavra "Total" continua lá, mas agora ganha o mesmo fundo azul e negrito.',
      'As duas células serão mescladas em uma só.',
      'O Excel vai apagar a formatação das duas células.',
    ],
    correctIndex: 1,
    hints: [
      'Pense no pincel como um carimbo só da aparência.',
      'Ele nunca muda o que está escrito na célula de destino.',
    ],
    explanation:
      'O Pincel de Formatação copia apenas o visual (cores, negrito, bordas, tamanho da letra e formato de número), preservando o texto ou valor que já estava lá.',
    sourceRef: 'Seção 1 — 03 - Formatação básica.xlsx',
  },
  {
    id: 'ex-1-3-b',
    lessonId: '1-3',
    kind: 'true-false',
    objective: 'Diferenciar linhas de grade de bordas.',
    prompt: 'Os risquinhos cinzas bem clarinhos que já vêm na tela do Excel (linhas de grade) já servem como bordas na hora de imprimir.',
    correctAnswer: false,
    hints: ['As linhas de grade são só um guia na tela e somem no papel se você não colocar bordas.'],
    explanation:
      'Falso! As linhas de grade são apenas um guia visual na tela. Para a tabela sair riscada na impressão ou no PDF, você precisa aplicar Bordas.',
    sourceRef: 'Seção 1 — 03 - Formatação básica.xlsx',
  },
  {
    id: 'ex-1-3-c',
    lessonId: '1-3',
    kind: 'match-pairs',
    objective: 'Lembrar o que faz cada atalho no Excel em português.',
    prompt: 'Ligue os atalhos do Excel em português ao que eles fazem:',
    pairs: [
      { left: 'Ctrl+Z', right: 'Desfazer a última ação' },
      { left: 'Ctrl+N', right: 'Deixar o texto em Negrito' },
      { left: 'Ctrl+I', right: 'Deixar o texto em Itálico' },
      { left: 'Ctrl+B', right: 'Salvar o arquivo (no Excel em português)' },
    ],
    hints: [
      'Ctrl+Z é o salvador universal para voltar atrás.',
      'No Excel em português, Negrito começa com N e Salvar fica no B.',
    ],
    explanation:
      'No Excel em português: Ctrl+N = Negrito, Ctrl+I = Itálico, Ctrl+B = Salvar e Ctrl+Z = Desfazer. (Em inglês, Salvar é Ctrl+S e Negrito é Ctrl+B).',
    sourceRef: 'Seção 1 — PDF p. 7',
  },
  {
    id: 'ex-1-4-a',
    lessonId: '1-4',
    kind: 'multiple-choice',
    objective: 'Entender a porcentagem na prática.',
    prompt: 'Você digitou 0,5 em uma célula e apertou o botão de Porcentagem (%). O que vai aparecer na tela e qual número continua guardado para as contas?',
    options: [
      'Aparece 0,50% e a conta usa 0,5.',
      'Aparece 50,00% e a conta continua usando 0,5.',
      'Aparece 50,00% e a conta passa a usar 50.',
      'Aparece 5,00% e a conta usa 5.',
    ],
    correctIndex: 1,
    hints: [
      'O botão % só muda a aparência na tela (multiplica a exibição por 100).',
      '0,5 é metade, ou seja, 50%.',
    ],
    explanation:
      'Na tela aparece 50,00%, mas lá dentro o Excel continua guardando 0,5 para as contas! Dica: se quiser digitar direto, escreva 50% já com o símbolo.',
    sourceRef: 'Seção 1 — 04 - Formatos para exibição de dados.xlsx',
  },
  {
    id: 'ex-1-4-b',
    lessonId: '1-4',
    kind: 'multiple-choice',
    objective: 'Evitar perder zeros à esquerda em documentos.',
    prompt: 'Você precisa digitar um CEP que começa com zero (01234567) sem o Excel apagar o zero da frente. Qual é a saída mais segura?',
    options: [
      'Formatar a célula como Moeda.',
      'Formatar a célula como Texto antes de digitar (ou usar \' na frente).',
      'Digitar o número duas vezes seguidas.',
      'Usar o formato Porcentagem.',
    ],
    correctIndex: 1,
    hints: [
      'Números comuns perdem o zero à esquerda no Excel.',
      'Quando tratamos como Texto, o Excel guarda exatamente cada dígito que você digitou.',
    ],
    explanation:
      'Para códigos como CEP, CPF ou matrícula que podem começar com zero, formate como Texto antes de digitar ou comece com o apóstrofe \'.',
    sourceRef: 'Seção 1 — 04 - Formatos para exibição de dados.xlsx',
  },
  {
    id: 'ex-1-4-c',
    lessonId: '1-4',
    kind: 'true-false',
    objective: 'Saber que o formato visual não muda o cálculo.',
    prompt: 'Mudar uma célula do formato Geral para Moeda (R$) muda o número guardado lá dentro e altera o resultado de uma soma.',
    correctAnswer: false,
    hints: ['Moeda só coloca o "R$" e os centavos na aparência.'],
    explanation:
      'Falso! Formatos como Moeda, Número ou Contábil mudam só a "roupinha" na tela — o valor por dentro continua idêntico para todas as somas.',
    sourceRef: 'Seção 1 — 04 - Formatos para exibição de dados.xlsx',
  },
  {
    id: 'ex-1-5-a',
    lessonId: '1-5',
    kind: 'multiple-choice',
    objective: 'Trazer de volta uma coluna escondida.',
    prompt: 'Lá no topo da planilha está indo da coluna F direto para a coluna H (a coluna G foi ocultada). Como você faz ela aparecer de novo?',
    options: [
      'Selecionar as colunas F e H juntas, clicar com o botão direito e escolher Reexibir.',
      'Apertar Delete na coluna F.',
      'Digitar G1 na Caixa de Nome e apertar Enter.',
      'Ir em Inserir > Nova Coluna.',
    ],
    correctIndex: 0,
    hints: [
      'Você precisa "abraçar" o espaço onde a coluna está escondida.',
      'Clique na letra F e arraste até a letra H antes de usar o botão direito.',
    ],
    explanation:
      'Selecionando as colunas vizinhas dos dois lados (F e H), o Excel entende o que está escondido no meio e mostra a opção Reexibir no menu do botão direito.',
    sourceRef: 'Seção 1 — 05 - Ocultar e reexibir células.xlsx',
  },
  {
    id: 'ex-1-5-b',
    lessonId: '1-5',
    kind: 'true-false',
    objective: 'Entender que ocultar não apaga valores.',
    prompt: 'Se você ocultar uma coluna que tem valores usados em uma conta de soma, a conta continua funcionando normalmente.',
    correctAnswer: true,
    hints: ['Ocultar só esconde da vista, os dados continuam lá.'],
    explanation:
      'Verdadeiro! Ocultar apenas esconde a coluna na tela; os números continuam lá dentro e todas as contas seguem usando eles sem problema.',
    sourceRef: 'Seção 1 — 05 - Ocultar e reexibir células.xlsx',
  },
  {
    id: 'ex-1-5-c',
    lessonId: '1-5',
    kind: 'order-steps',
    objective: 'Reexibir uma coluna passo a passo.',
    prompt: 'Coloque em ordem os passos para mostrar de volta a coluna G que está escondida:',
    stepsInOrder: [
      'Selecionar as duas colunas vizinhas (F e H) lá em cima pelas letras',
      'Clicar com o botão direito sobre a seleção',
      'Escolher Reexibir no menu que abriu',
    ],
    hints: [
      'Primeiro selecione as vizinhas para cercar o espaço oculto.',
      'O comando Reexibir aparece no menu do botão direito.',
    ],
    explanation:
      'Sempre cerque a coluna escondida selecionando a anterior e a próxima juntas, clique com o botão direito e escolha Reexibir.',
    sourceRef: 'Seção 1 — 05 - Ocultar e reexibir células.xlsx',
  },
  {
    id: 'ex-2-1-a',
    lessonId: '2-1',
    kind: 'multiple-choice',
    objective: 'Aplicar a ordem das contas.',
    prompt: 'Se você digitar =3+2*4 em uma célula e apertar Enter, qual resultado aparece?',
    options: ['20', '14', '11', '9'],
    correctIndex: 2,
    hints: [
      'O Excel multiplica antes de somar, igual na escola.',
      'Primeiro ele faz 2×4, e só depois soma 3.',
    ],
    explanation:
      'Primeiro 2*4 = 8, e depois 3+8 = 11! Se você quisesse somar 3+2 antes, teria que escrever =(3+2)*4 para dar 20.',
    sourceRef: 'Seção 1 — 07 - Operações aritméticas elementares.xlsx',
  },
  {
    id: 'ex-2-1-b',
    lessonId: '2-1',
    kind: 'multiple-choice',
    objective: 'Entender o efeito dos parênteses.',
    prompt: 'E se a fórmula tiver parênteses: =(3+2)*4, qual será o resultado?',
    options: ['11', '14', '20', '24'],
    correctIndex: 2,
    hints: [
      'Tudo o que está dentro dos parênteses ( ) é resolvido primeiro.',
      '3+2 dá 5, e depois 5×4.',
    ],
    explanation:
      'Como os parênteses mandam primeiro, o Excel faz 3+2 = 5 e depois multiplica 5*4 = 20.',
    sourceRef: 'Seção 1 — 07 - Operações aritméticas elementares.xlsx',
  },
  {
    id: 'ex-2-1-c',
    lessonId: '2-1',
    kind: 'true-false',
    objective: 'Lembrar do sinal = nas fórmulas.',
    prompt: 'Se você digitar 10+5 em uma célula sem colocar o sinal de igual (=) na frente, o Excel já calcula 15 automaticamente.',
    correctAnswer: false,
    hints: ['O sinal = é o que avisa o Excel para fazer uma conta.'],
    explanation:
      'Falso! Sem o sinal de igual (=) na frente, o Excel acha que "10+5" é apenas um texto comum e não faz conta nenhuma.',
    sourceRef: 'Seção 1 — PDF p. 5',
  },
  {
    id: 'ex-2-2-a',
    lessonId: '2-2',
    kind: 'multiple-choice',
    objective: 'Entender o recálculo automático.',
    prompt:
      'A célula F4 tem a conta =C4*D4 (Quantidade × Preço). Se você mudar o preço lá em D4 e apertar Enter, o que acontece com F4?',
    options: [
      'Fica com o valor antigo até você digitar a fórmula de novo.',
      'Atualiza sozinha na hora com o novo resultado.',
      'Mostra erro #REF!.',
      'Apaga o resultado e fica em branco.',
    ],
    correctIndex: 1,
    hints: [
      'A fórmula guarda o endereço da célula, não o número antigo.',
      'É por isso que a planilha recalcula automaticamente.',
    ],
    explanation:
      'Como a fórmula aponta para o endereço D4, qualquer mudança que você fizer em D4 atualiza o resultado em F4 na mesma hora.',
    sourceRef: 'Seção 1 — 08 - Operações aritméticas na prática.xlsx',
  },
  {
    id: 'ex-2-2-b',
    lessonId: '2-2',
    kind: 'error-spot',
    objective: 'Reconhecer o erro #REF!.',
    prompt: 'Você apagou a coluna C inteira e a célula que tinha =C4*D4 virou #REF!. Por que isso aconteceu?',
    brokenFormula: '=C4*D4',
    options: [
      'Porque a fórmula apontava para uma coluna que foi excluída e não existe mais.',
      'Porque faltou o sinal de igual (=).',
      'Porque o Excel não sabe multiplicar células.',
      'Porque D4 tem um número com vírgula.',
    ],
    correctIndex: 0,
    hints: [
      '#REF! é um aviso de "referência perdida".',
      'Se excluir a coluna que a conta usava, o Excel não acha mais onde pegar o número.',
    ],
    explanation:
      '#REF! significa que a célula para onde a fórmula apontava foi excluída. Aperte Ctrl+Z logo em seguida para recuperar a coluna e consertar a fórmula.',
    sourceRef: 'Seção 1 — PDF p. 6',
  },
  {
    id: 'ex-2-2-c',
    lessonId: '2-2',
    kind: 'true-false',
    objective: 'Entender o arraste de fórmulas.',
    prompt: 'Ao arrastar uma fórmula como =C4*D4 para a linha de baixo, o Excel ajusta sozinho para =C5*D5.',
    correctAnswer: true,
    hints: ['Esse é o ajuste automático ao puxar pelo quadradinho do canto.'],
    explanation:
      'Verdadeiro! Quando não há cifrão ($), os endereços acompanham a linha para baixo: C4 vira C5, D4 vira D5. Isso evita ter que digitar a conta em cada linha.',
    sourceRef: 'Seção 1 — PDF p. 6',
  },
  {
    id: 'ex-2-3-a',
    lessonId: '2-3',
    kind: 'multiple-choice',
    objective: 'Saber para que serve a tecla F4.',
    prompt: 'Quando você está digitando uma fórmula e aperta a tecla F4 em cima de C7, para que isso serve?',
    options: [
      'Coloca o cifrão ($), alternando entre C7, $C7, C$7 e $C$7 para travar a célula.',
      'Apaga a célula C7.',
      'Transforma o número em texto.',
      'Abre a janela de impressão.',
    ],
    correctIndex: 0,
    hints: [
      'F4 é o atalho rápido para não ter que digitar os símbolos $ à mão.',
      'Apertando uma vez, ele já coloca $C$7 (tudo travado).',
    ],
    explanation:
      'A tecla F4 coloca e alterna o cadeado ($) na referência: $C$7 trava coluna e linha para a célula não sair do lugar quando você arrastar a fórmula.',
    sourceRef: 'Seção 1 — 09 - Trancamento - referência absoluta.xlsx',
  },
  {
    id: 'ex-2-3-b',
    lessonId: '2-3',
    kind: 'formula-complete',
    objective: 'Montar uma fórmula travando uma célula com $.',
    prompt:
      'Na Lan House, as horas do cliente estão em E10 e o preço fixo da hora está lá em cima em C7. Escreva a fórmula multiplicando os dois e TRAVANDO C7 com $ para poder arrastar para baixo:',
    cellTarget: 'F10',
    acceptedAnswers: ['=E10*$C$7', '=($C$7)*E10', '=$C$7*E10'],
    placeholder: '=E10*...',
    contextGrid: {
      headers: ['Cliente', 'Entrada', 'Saída', 'Horas', 'Valor'],
      rows: [
        ['Albert Einstein', '10:00', '12:30', '2,5', '?'],
        ['Nicola Tesla', '09:00', '11:00', '2', '?'],
      ],
    },
    hints: [
      'Multiplique E10 por C7.',
      'Coloque $ antes do C e antes do 7 para travar: $C$7.',
    ],
    explanation:
      'A fórmula certa é =E10*$C$7. Assim, ao arrastar para baixo, E10 vira E11 para o próximo cliente, mas o preço em $C$7 fica preso no lugar!',
    sourceRef: 'Seção 1 — 09 - Trancamento - referência absoluta.xlsx',
  },
  {
    id: 'ex-2-3-c',
    lessonId: '2-3',
    kind: 'true-false',
    objective: 'Entender o papel do cifrão ($).',
    prompt: 'Colocar $ antes da letra e antes do número ($C$7) faz com que essa célula fique fixa e não mude quando você arrastar a fórmula para baixo.',
    correctAnswer: true,
    hints: ['Pense no $ como um cadeado na coluna e na linha.'],
    explanation:
      'Verdadeiro! O cifrão antes da coluna e da linha ($C$7) trava aquele endereço de vez para qualquer lado que você arrastar.',
    sourceRef: 'Seção 1 — PDF p. 6',
  },
  {
    id: 'ex-2-4-a',
    lessonId: '2-4',
    kind: 'multiple-choice',
    objective: 'Colar apenas o resultado pronto.',
    prompt:
      'Você copiou uma célula que tem uma fórmula de soma e quer colar em outro lugar APENAS o número final (sem levar a fórmula junto). Qual opção escolher?',
    options: [
      'Colar Especial > Fórmulas',
      'Colar Especial > Valores (123)',
      'Colar Especial > Formatação',
      'Colar Especial > Transpor',
    ],
    correctIndex: 1,
    hints: [
      'Queremos só o valor pronto, não a conta.',
      'Procure a opção com o ícone "123" chamada Valores.',
    ],
    explanation:
      'Colar Especial > Valores cola somente o número calculado, deixando a fórmula para trás. Ótimo para enviar um resultado fixo em outro relatório.',
    sourceRef: 'Seção 1 — 11 - Opções de copiar e colar entre células.xlsx',
  },
  {
    id: 'ex-2-4-b',
    lessonId: '2-4',
    kind: 'match-pairs',
    objective: 'Conhecer cada tipo de Colar Especial.',
    prompt: 'Ligue cada opção de Colar Especial ao que ela faz:',
    pairs: [
      { left: 'Valores', right: 'Cola só o número pronto, sem a fórmula' },
      { left: 'Fórmulas', right: 'Cola a conta ajustando para o novo lugar' },
      { left: 'Formatação', right: 'Cola só cores, bordas e tamanho da letra' },
      { left: 'Transpor', right: 'Vira a tabela (linhas viram colunas e vice-versa)' },
    ],
    hints: [
      'Transpor é o que gira uma tabela deitada para ficar em pé (ou o contrário).',
      'Formatação nunca leva o texto nem os números.',
    ],
    explanation:
      'Usando o menu de Colar Especial (botão direito depois de copiar), você leva só o que precisa sem estragar o visual ou quebrar fórmulas.',
    sourceRef: 'Seção 1 — 11 - Opções de copiar e colar entre células.xlsx',
  },
  {
    id: 'ex-2-4-c',
    lessonId: '2-4',
    kind: 'formula-complete',
    objective: 'Puxar um valor de outra aba.',
    prompt:
      'Na aba Resumo, escreva a fórmula para puxar a célula F8 que está lá na aba "Pedido 9120". (Dica: como o nome da aba tem espaço, ele vai entre aspas simples \'\' antes do !).',
    cellTarget: 'Resumo!C5',
    acceptedAnswers: ["='Pedido 9120'!F8"],
    placeholder: "='Pedido 9120'!...",
    hints: [
      'Coloque =\'Nome da aba\'!Célula.',
      'O nome da aba é Pedido 9120 e a célula é F8.',
    ],
    explanation:
      "Fica ='Pedido 9120'!F8. Na prática no Excel, você nem precisa digitar isso tudo: basta digitar =, clicar na aba Pedido 9120 lá embaixo, clicar em F8 e apertar Enter!",
    sourceRef: 'Seção 1 — 12 - Trabalhando com múltiplas planilhas.xlsx',
  },
  {
    id: 'ex-3-1-a',
    lessonId: '3-1',
    kind: 'multiple-choice',
    objective: 'Escolher a fórmula do desconto no recibo.',
    prompt:
      'No projeto RPA, o valor do serviço está em E5, a taxa de desconto de 11% está fixa em D13 e a taxa da empresa (20%) está em D14. Qual fórmula calcula o desconto do profissional e já pode ser arrastada para baixo?',
    options: [
      '=E5*$D$13',
      '=E5*$D$14',
      '=E5-F5',
      '=SOMA(E5:E9)',
    ],
    correctIndex: 0,
    hints: [
      'O desconto do profissional usa os 11% que estão em D13.',
      'Precisamos travar D13 com $ para ela não andar quando arrastar.',
    ],
    explanation:
      'A conta certa é =E5*$D$13: multiplica o valor do serviço em E5 pela taxa fixa em $D$13.',
    sourceRef: 'Seção 2 — 01 - Projeto - Recibo de Pagamento Autônomo.xlsx',
  },
  {
    id: 'ex-3-1-b',
    lessonId: '3-1',
    kind: 'formula-complete',
    objective: 'Escrever a fórmula com o cadeado $.',
    prompt:
      'Escreva em F5 a fórmula que calcula o INSS descontado: multiplique o Valor do serviço (E5) pela taxa que está fixa em D13, travando D13 com $.',
    cellTarget: 'F5',
    acceptedAnswers: ['=E5*$D$13', '=$D$13*E5'],
    placeholder: '=E5*...',
    contextGrid: {
      headers: ['Prestador', 'Valor do serviço', 'INSS descontado', 'INSS empresa', 'Líquido'],
      rows: [
        ['Albert Einstein', 'R$ 1.800,00', '?', '?', '?'],
      ],
    },
    hints: [
      'Multiplique E5 pela célula D13.',
      'Coloque $ antes do D e antes do 13: $D$13.',
    ],
    explanation:
      'Fica =E5*$D$13. Se você esquecesse o $, quando arrastasse para a linha de baixo o Excel pegaria D14 (a taxa da empresa) por engano!',
    sourceRef: 'Seção 2 — 01 - Projeto - Recibo de Pagamento Autônomo.xlsx',
  },
  {
    id: 'ex-3-1-c',
    lessonId: '3-1',
    kind: 'true-false',
    objective: 'Entender que os percentuais são exemplo de treino.',
    prompt:
      'As taxas de 11% e 20% usadas no Projeto RPA são apenas exemplos de treino de 2018; em uma folha de pagamento real é preciso conferir os valores atuais.',
    correctAnswer: true,
    hints: ['As leis e tabelas de impostos mudam ao longo dos anos.'],
    explanation:
      'Verdadeiro! O projeto serve para treinar como estruturar contas e abas no Excel. Em casos reais no trabalho, sempre confira as regras vigentes.',
    sourceRef: 'Seção 2 — PDF p. 1–3',
  },
  {
    id: 'ex-3-2-a',
    lessonId: '3-2',
    kind: 'multiple-choice',
    objective: 'Puxar o total de uma aba mensal.',
    prompt:
      'Na aba anual (RPA-Ano2018), você quer puxar o total que está em E10 da aba RPA-Set2018. Qual jeito está certo?',
    options: [
      '=RPA-Set2018!E10',
      "='RPA-Set2018'!E10",
      '=E10!RPA-Set2018',
      '=Planilha1!E10',
    ],
    correctIndex: 1,
    hints: [
      'O nome da aba vem antes do ponto de exclamação (!).',
      'Como "RPA-Set2018" tem um tracinho, precisa ir entre aspas simples \'\'.',
    ],
    explanation:
      "O correto é ='RPA-Set2018'!E10. E lembre: clicando na aba e na célula depois de digitar =, o Excel coloca as aspas simples sozinho!",
    sourceRef: 'Seção 2 — 01 - Projeto - Recibo de Pagamento Autônomo.xlsx',
  },
  {
    id: 'ex-3-2-b',
    lessonId: '3-2',
    kind: 'formula-complete',
    objective: 'Somar um intervalo com SOMA ou SUM.',
    prompt:
      'Na aba anual, escreva a fórmula para somar os valores que estão de C5 até C8. (Pode escrever =SOMA(...) em português ou =SUM(...) em inglês).',
    cellTarget: 'C9',
    acceptedAnswers: ['=SOMA(C5:C8)', '=SUM(C5:C8)'],
    placeholder: '=SOMA(...)',
    hints: [
      'Os dois pontos (:) significam "até": de C5 até C8 fica C5:C8.',
      'Coloque entre parênteses depois de =SOMA (ou =SUM).',
    ],
    explanation:
      'A função SOMA (em português) ou SUM (em inglês) soma tudo de C5 até C8 de uma vez: =SOMA(C5:C8).',
    sourceRef: 'Seção 2 — 01 - Projeto - Recibo de Pagamento Autônomo.xlsx',
  },
  {
    id: 'ex-3-2-c',
    lessonId: '3-2',
    kind: 'multiple-choice',
    objective: 'Conferir o valor líquido do prestador.',
    prompt:
      'No modelo do mês, os serviços somam R$ 4.895,00, o desconto do profissional (11%) é R$ 538,45 e a parte da empresa (20%) é R$ 979,00. Quanto os profissionais recebem líquido?',
    options: ['R$ 4.356,55', 'R$ 3.916,00', 'R$ 4.895,00', 'R$ 4.277,55'],
    correctIndex: 0,
    hints: [
      'Tire apenas o desconto do profissional (R$ 538,45) do valor dos serviços.',
      'A parte da empresa (R$ 979,00) é paga por fora e não sai do bolso do profissional.',
    ],
    explanation:
      'R$ 4.895,00 − R$ 538,45 = R$ 4.356,55. A parte da empresa é um custo à parte e nunca é descontada do prestador.',
    sourceRef: 'Seção 2 — 01 - Projeto - Recibo de Pagamento Autônomo.xlsx',
  },
  {
    id: 'ex-4-1-a',
    lessonId: '4-1',
    kind: 'multiple-choice',
    objective: 'Conhecer o atalho de link.',
    prompt: 'Qual atalho abre a janela para colocar um link clicável em um botão ou célula?',
    options: ['Ctrl+K', 'Ctrl+L', 'Ctrl+H', 'Ctrl+Shift+K'],
    correctIndex: 0,
    hints: ['Você também pode clicar com o botão direito e escolher Link / Hiperlink.'],
    explanation:
      'Ctrl+K abre a janela de Hiperlink! Escolhendo "Colocar neste documento", você faz o botão pular para qualquer aba do arquivo.',
    sourceRef: 'Seção 3 — 02 - Inserir hiperlinks.xlsx',
  },
  {
    id: 'ex-4-1-b',
    lessonId: '4-1',
    kind: 'order-steps',
    objective: 'Criar um botão de menu passo a passo.',
    prompt: 'Coloque em ordem os passos para criar um botão "Lançamentos" que leva até a aba Lançamentos:',
    stepsInOrder: [
      'Inserir uma forma de retângulo na tela de Menu',
      'Escrever "Lançamentos" dentro dela e escolher cor e tamanho',
      'Selecionar a borda do botão e apertar Ctrl+K',
      'Escolher "Colocar neste documento" e clicar na aba Lançamentos',
    ],
    hints: [
      'Primeiro desenhamos e arrumamos o botão; por último colocamos o link.',
      'O link é colocado usando Ctrl+K.',
    ],
    explanation:
      'Desenhe o botão primeiro, escreva o nome e deixe bonito, e só no final ligue à aba com Ctrl+K.',
    sourceRef: 'Seção 3 — 02 - Inserir hiperlinks.xlsx',
  },
  {
    id: 'ex-4-1-c',
    lessonId: '4-1',
    kind: 'true-false',
    objective: 'Saber que não precisa de programação para fazer menus.',
    prompt: 'Para criar botões que levam de uma aba para outra no Excel, é obrigatório saber programação (macros/VBA).',
    correctAnswer: false,
    hints: ['Hiperlinks comuns já resolvem isso em segundos.'],
    explanation:
      'Falso! Formas simples ligadas com Hiperlink (Ctrl+K) já criam menus clicáveis sem precisar escrever nenhum código.',
    sourceRef: 'Seção 3 — 01 e 02',
  },
  {
    id: 'ex-4-2-a',
    lessonId: '4-2',
    kind: 'multiple-choice',
    objective: 'Saber o que acontece ao arrastar só um número.',
    prompt:
      'Você digitou apenas o número 1 em uma célula e arrastou o quadradinho do canto para baixo (sem segurar Ctrl e sem selecionar outro número). O que vai aparecer?',
    options: [
      '1, 2, 3, 4...',
      '1, 1, 1, 1...',
      '2, 4, 8, 16...',
      'Nada, fica vazio.',
    ],
    correctIndex: 1,
    hints: [
      'Com um único número sozinho, o arraste normal apenas copia ele.',
      'Para contar 1, 2, 3..., escreva 1 e 2 juntos ou segure Ctrl ao arrastar.',
    ],
    explanation:
      'Um número sozinho arrastado sem Ctrl apenas se repete (1, 1, 1...). Para contar na sequência, digite 1 e 2, selecione os dois e arraste — ou segure Ctrl!',
    sourceRef: 'Seção 3 — 03 - Autopreenchimento.xlsx',
  },
  {
    id: 'ex-4-2-b',
    lessonId: '4-2',
    kind: 'multiple-choice',
    objective: 'Entender sequência multiplicada por 2.',
    prompt: 'Se você criar uma série que dobra o valor a cada célula (2, 4, 8, 16...), qual número vem depois do 16?',
    options: ['18', '24', '32', '64'],
    correctIndex: 2,
    hints: [
      'Cada novo número é o anterior multiplicado por 2.',
      'Quanto é 16 × 2?',
    ],
    explanation:
      'Dobrando a cada passo (série geométrica de passo 2): 2, 4, 8, 16 e depois 32!',
    sourceRef: 'Seção 3 — 03 - Autopreenchimento.xlsx',
  },
  {
    id: 'ex-4-2-c',
    lessonId: '4-2',
    kind: 'order-steps',
    objective: 'Usar a janela Preencher > Série.',
    prompt: 'Coloque em ordem os passos para criar uma série multiplicando por 2 (2, 4, 8...) usando o menu Preencher > Série:',
    stepsInOrder: [
      'Clicar na célula que tem o número inicial 2',
      'Ir em Página Inicial > Preencher > Série',
      'Escolher o tipo Geométrica e colocar o passo 2',
      'Informar até onde vai e clicar em OK',
    ],
    hints: [
      'Comece pela célula com o número inicial.',
      'A janela fica em Página Inicial > Preencher > Série.',
    ],
    explanation:
      'Em Página Inicial > Preencher > Série você consegue criar listas gigantes até 10.000, séries só de dias úteis ou séries multiplicadas sem precisar arrastar com o mouse.',
    sourceRef: 'Seção 3 — 03 - Autopreenchimento.xlsx',
  },
  {
    id: 'ex-4-3-a',
    lessonId: '4-3',
    kind: 'multiple-choice',
    objective: 'Entender quando inverter ícones.',
    prompt:
      'Em uma coluna de "Tempo de espera (minutos)", quanto MENOR o tempo, melhor o atendimento. Por que marcamos "Inverter Ordem dos Ícones" na Formatação Condicional?',
    options: [
      'Para multiplicar todos os números por -1.',
      'Para o ícone verde ir para os números menores (melhores) e o vermelho para os maiores (piores).',
      'Para apagar os números da tabela.',
      'Para classificar a tabela de A a Z.',
    ],
    correctIndex: 1,
    hints: [
      'Normalmente o Excel dá verde para o maior número.',
      'Quando "menor é melhor" (gastos, tempo, atrasos), invertemos as cores dos ícones.',
    ],
    explanation:
      'Inverter a ordem dos ícones não muda nenhum número: só troca as cores/setas para o verde destacar os valores menores quando isso for o desejado.',
    sourceRef: 'Seção 3 — 04 - Formatação condicional.xlsx',
  },
  {
    id: 'ex-4-3-b',
    lessonId: '4-3',
    kind: 'true-false',
    objective: 'Saber que a formatação condicional não muda contas.',
    prompt: 'Quando o Excel pinta uma célula de vermelho pela Formatação Condicional, o número guardado dentro dela também muda.',
    correctAnswer: false,
    hints: ['Ela muda só a cor ou o ícone na tela.'],
    explanation:
      'Falso! A Formatação Condicional muda apenas a aparência (cor, ícone, barra). Os números lá dentro continuam intactos para todas as fórmulas.',
    sourceRef: 'Seção 3 — 04 - Formatação condicional.xlsx',
  },
  {
    id: 'ex-4-3-c',
    lessonId: '4-3',
    kind: 'multiple-choice',
    objective: 'Entender a Barra de Dados.',
    prompt: 'Para que serve aplicar uma "Barra de Dados" em uma coluna de notas ou médias?',
    options: [
      'Para criar um gráfico de pizza em outra aba.',
      'Para desenhar uma barrinha dentro da célula mostrando visualmente quem tem o maior ou menor valor.',
      'Para bloquear a célula com senha.',
      'Para arredondar os números.',
    ],
    correctIndex: 1,
    hints: [
      'Quanto maior o número na célula, mais comprida fica a barrinha.',
      'Ajuda a comparar valores só batendo o olho na própria coluna.',
    ],
    explanation:
      'A Barra de Dados preenche um pedaço da célula proporcional ao número, facilitando comparar valores rápido sem precisar montar um gráfico separado.',
    sourceRef: 'Seção 3 — 04 - Formatação condicional.xlsx',
  },
  {
    id: 'ex-4-4-a',
    lessonId: '4-4',
    kind: 'multiple-choice',
    objective: 'Diferenciar Comentário/Nota de Mensagem de Entrada.',
    prompt: 'Qual é a diferença entre uma Nota/Comentário na célula e uma Mensagem de Entrada da Validação?',
    options: [
      'A Nota aparece ao passar o mouse; a Mensagem de Entrada aparece assim que você clica na célula para digitar.',
      'A Nota aparece só quando imprime; a Mensagem de Entrada apaga a célula.',
      'São exatamente a mesma coisa.',
      'A Mensagem de Entrada coloca senha no arquivo.',
    ],
    correctIndex: 0,
    hints: [
      'A Nota tem um triângulo no cantinho e abre no passar do mouse.',
      'A Mensagem de Entrada orienta quem acabou de clicar para preencher o campo.',
    ],
    explanation:
      'A Nota/Comentário aparece ao passar o mouse em cima da célula. Já a Mensagem de Entrada aparece numa caixinha amarela assim que a pessoa clica na célula para digitar.',
    sourceRef: 'Seção 3 — 06 - Inserir comentários nas células.xlsx',
  },
  {
    id: 'ex-4-4-b',
    lessonId: '4-4',
    kind: 'multiple-choice',
    objective: 'Entender o alerta Parar.',
    prompt: 'Você criou uma lista suspensa de combustíveis com o alerta "Parar". Se alguém tentar digitar uma palavra fora da lista, o que acontece?',
    options: [
      'O Excel aceita e pinta a célula de vermelho.',
      'O Excel bloqueia e não deixa gravar até a pessoa escolher algo válido ou cancelar.',
      'O Excel fecha o programa.',
      'O Excel corrige sozinho.',
    ],
    correctIndex: 1,
    hints: [
      'Parar é o tipo de trava mais rígido.',
      'Ele impede que dados fora da regra entrem na planilha.',
    ],
    explanation:
      'O estilo "Parar" barra totalmente a entrada errada! Se você quisesse apenas avisar mas deixar a pessoa confirmar caso fosse uma exceção, usaria o estilo "Aviso".',
    sourceRef: 'Seção 3 — 07 - Validação.xlsx',
  },
  {
    id: 'ex-4-4-c',
    lessonId: '4-4',
    kind: 'match-pairs',
    objective: 'Relacionar os 3 estilos de alerta da Validação.',
    prompt: 'Ligue cada estilo de alerta da Validação ao que ele faz:',
    pairs: [
      { left: 'Parar', right: 'Bloqueia de vez e não deixa digitar errado' },
      { left: 'Aviso', right: 'Mostra um alerta, mas deixa continuar se a pessoa confirmar' },
      { left: 'Informações', right: 'Só mostra um recado e deixa seguir direto' },
    ],
    hints: [
      'Parar é o mais rígido; Informações é o mais leve.',
      'Aviso fica no meio: pergunta se tem certeza.',
    ],
    explanation:
      'Escolha "Parar" para campos que nunca podem ter erro (como uma lista fechada); use "Aviso" ou "Informações" quando quiser apenas orientar ou permitir exceções.',
    sourceRef: 'Seção 3 — 07 - Validação.xlsx',
  },
  {
    id: 'ex-4-5-a',
    lessonId: '4-5',
    kind: 'multiple-choice',
    objective: 'Saber a ordem para proteger fórmulas.',
    prompt:
      'Você quer proteger suas fórmulas contra cliques errados, mas deixar as células de entrada livres para as pessoas digitarem. Qual é a ordem certa?',
    options: [
      'Ativar Proteger Planilha primeiro e depois tentar desbloquear as entradas.',
      'Desbloquear primeiro as células de entrada, e só por último ativar Proteger Planilha.',
      'Ocultar a planilha inteira.',
      'Apagar todas as fórmulas.',
    ],
    correctIndex: 1,
    hints: [
      'Todas as células já vêm marcadas como bloqueadas por padrão.',
      'Se ligar a proteção antes de desbloquear onde se digita, você trava a planilha inteira!',
    ],
    explanation:
      'Primeiro selecione as células onde se pode digitar e desmarque "Bloqueadas" em Formatar Células > Proteção. Só depois ligue Revisão > Proteger Planilha!',
    sourceRef: 'Seção 3 — 09 - Proteção de planilha.xlsx',
  },
  {
    id: 'ex-4-5-b',
    lessonId: '4-5',
    kind: 'order-steps',
    objective: 'Ordenar os passos da proteção seletiva.',
    prompt: 'Coloque em ordem os passos para proteger as fórmulas e deixar só os campos de preenchimento abertos:',
    stepsInOrder: [
      'Selecionar as células onde o usuário vai poder digitar',
      'Abrir Formatar Células > Proteção e desmarcar Bloqueadas',
      'Ir em Revisão > Proteger Planilha',
      'Escolher uma senha (se quiser) e confirmar',
    ],
    hints: [
      'Desbloquear as entradas sempre vem antes de ligar a proteção.',
      'A senha fica por último, ao ligar a proteção.',
    ],
    explanation:
      'Como todas as células nascem bloqueadas, o segredo é liberar primeiro só os quadradinhos de preenchimento e só no final ativar a proteção na guia Revisão.',
    sourceRef: 'Seção 3 — 09 - Proteção de planilha.xlsx',
  },
  {
    id: 'ex-4-5-c',
    lessonId: '4-5',
    kind: 'true-false',
    objective: 'Entender onde clicar para congelar o cabeçalho.',
    prompt: 'Para manter as linhas 1 até 10 presas no topo quando você rola a tela para baixo, você clica na célula A11 e ativa Congelar Painéis.',
    correctAnswer: true,
    hints: ['O Excel congela tudo o que está ACIMA da linha onde você clicou.'],
    explanation:
      'Verdadeiro! O Excel prende tudo que fica acima de onde você clicou. Clicando em A11, as linhas 1 a 10 ficam fixas no topo enquanto o resto rola normalmente.',
    sourceRef: 'Seção 3 — 08 - Congelamento de painéis.xlsx',
  },
];

export const exerciseById = (id: string): ExerciseQuestion | undefined =>
  exercises.find((exercise) => exercise.id === id);

export const exercisesByLesson = (lessonId: string): ExerciseQuestion[] =>
  exercises.filter((exercise) => exercise.lessonId === lessonId);
