import type { Lesson } from '../../types/course';

export const mod4Lessons: Lesson[] = [
  {
    id: '4-1',
    moduleId: 'mod-4',
    code: '4.1',
    title: 'Botões clicáveis e imagens (Menu na planilha)',
    subtitle: 'Transforme abas soltas em botões bonitos para navegar clicando como em um aplicativo',
    estimatedMinutes: 20,
    prerequisites: ['2-4'],
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 3/00 - Mais Tópicos de Edição e Formatação.pdf (p. 1–2)',
      'Seção 3/01 - Inserir imagens e formas.xlsx',
      'Seção 3/02 - Inserir hiperlinks.xlsx',
    ],
    objective:
      'Colocar formas e imagens na planilha e transformar botões em links clicáveis (com Ctrl+K) que levam de uma aba para outra.',
    context:
      'Quando você envia uma planilha com várias abas para outra pessoa, ela pode se perder lá embaixo procurando qual aba abrir. Criar uma tela inicial de Menu com botões grandes facilita a vida de qualquer usuário!',
    explanation: [
      {
        title: 'Uma planilha com cara de programinha',
        paragraphs: [
          'A ideia é simples: deixamos a primeira aba chamada Menu só com um título bonito, uma imagem e botões grandes ("Lançamentos", "Relatórios").',
          'Para a tela parecer limpa e sem grade infinita, você pode desligar as linhas de grade (em Exibição) e ocultar as colunas extras do lado direito (como a partir da coluna R no arquivo 01).',
        ],
      },
      {
        title: 'Desenhando botões e colocando imagens',
        paragraphs: [
          'Para criar um botão, vá lá em cima em Inserir > Formas e escolha um retângulo (pode ser de cantos arredondados). Desenhe na tela, clique em cima e digite o nome do botão, como "Lançamentos".',
          'Para colocar um logotipo ou ilustração, vá em Inserir > Imagens. Dica: quando for diminuir ou aumentar uma imagem, segure a tecla Shift enquanto arrasta pelo cantinho para a foto não ficar esticada ou amassada!',
        ],
        list: [
          'Deixe todos os botões com o mesmo tamanho e alinhados.',
          'Escolha cores com boa leitura (letra clara em botão escuro, ou o contrário).',
          'Não exagere nos enfeites: cada botão deve ter uma função clara.',
        ],
      },
      {
        title: 'Fazendo o botão funcionar ao clicar (Ctrl + K)',
        paragraphs: [
          'Agora vem a parte legal: dar vida ao botão! Clique na borda da forma que você desenhou e aperte Ctrl + K (ou botão direito na borda > Link / Hiperlink).',
          'Na janelinha que abrir, clique à esquerda em "Colocar neste documento", escolha o nome da aba de destino (por exemplo, Lançamentos) e dê OK!',
        ],
        codeOrFormula: 'Clicar no botão  →  Ctrl + K  →  Colocar neste documento',
        note: 'Dica: quando o link já estiver funcionando, clicar direto no botão muda de aba! Se você precisar editar o texto ou mover o botão depois, clique nele com o botão direito (ou segure Ctrl e clique).',
      },
      {
        title: 'Crie sempre o botão de "Voltar ao Menu"',
        paragraphs: [
          'Não adianta levar a pessoa para a aba Lançamentos e deixá-la presa lá! Coloque um botão "Menu" no cantinho de cada aba ligando de volta para a aba Menu.',
          'Se mudar o nome de uma aba lá embaixo depois de criar os links, confira clicando nos botões para ver se eles ainda funcionam.',
        ],
      },
    ],
    demonstration: {
      title: 'Navegar pelo Gerenciador de Estoques',
      summary: 'Os arquivos 01 e 02 mostram um controle de estoque com botões ligados entre abas.',
      steps: [
        {
          label: 'Abra o arquivo 02',
          detail: 'Clique no botão Lançamentos ou Relatórios na aba Menu para pular direto para a aba.',
        },
        {
          label: 'Volte pelo botão Menu',
          detail: 'No alto das abas internas há um botão Menu levando de volta para o início.',
        },
      ],
    },
    guidedPractice: {
      title: 'Criar seus botões clicáveis no arquivo',
      intro:
        'Baixe os arquivos 01 e 02 para ver os modelos prontos e testar criar um link você mesmo:',
      steps: [
        'Abra o arquivo 01 e olhe a aba "Menu Gabarito" para ver como um menu limpo fica elegante.',
        'Vá para a aba "Treino" (ou crie uma aba nova) e vá em Inserir > Formas > Retângulo de cantos arredondados.',
        'Desenhe um retângulo, digite "Ir para Menu Gabarito" dentro e mude a cor dele lá em cima.',
        'Clique na borda do botão, aperte Ctrl + K, escolha "Colocar neste documento" e clique em "Menu Gabarito". Dê OK.',
        'Clique fora do botão para sair da edição e depois clique em cima dele para testar o pulo de aba!',
        'Abra o arquivo 02 e teste navegar entre todas as abas pelos botões.',
      ],
    },
    labType: 'app-menu',
    exerciseIds: ['ex-4-1-a', 'ex-4-1-b', 'ex-4-1-c'],
    summaryPoints: [
      'Formas (Inserir > Formas) funcionam muito bem como botões de menu.',
      'Ctrl + K cria links internos para pular para outra aba sem usar macros ou programação.',
      'Segurar Shift ao redimensionar imagens evita que elas fiquem distorcidas.',
    ],
    commonMistakes: [
      'Renomear uma aba depois de criar os links e esquecer de testar os botões.',
      'Esquecer de colocar um botão de "Voltar ao Menu" nas outras abas.',
      'Tentar clicar para testar enquanto o texto dentro do botão ainda está sendo editado (clique fora primeiro).',
    ],
    completionCriterion: 'Criar um botão com forma e fazê-lo levar até outra aba usando Ctrl + K.',
    materialIds: ['m-sec3-01', 'm-sec3-02'],
  },
  {
    id: '4-2',
    moduleId: 'mod-4',
    code: '4.2',
    title: 'Preencher datas e sequências automaticamente',
    subtitle: 'Deixar o Excel completar dias da semana, meses, datas e números sem digitar um por um',
    estimatedMinutes: 18,
    prerequisites: ['1-2'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 3/00 - Mais Tópicos de Edição e Formatação.pdf (p. 3)',
      'Seção 3/03 - Autopreenchimento.xlsx',
      'Seção 3/05 - Exercício proposto - formas, hiperlinks e autopreenchimento.xlsx',
    ],
    objective:
      'Usar o quadradinho do canto da célula (alça de preenchimento) para criar listas de meses, dias, datas, números em sequência e apenas dias úteis.',
    context:
      'Ninguém merece digitar de 1 até 100 ou todas as datas do mês uma por uma! O Excel reconhece padrões e preenche tudo em um segundo quando você puxa pelo cantinho da célula.',
    explanation: [
      {
        title: 'A mágica do quadradinho no canto',
        paragraphs: [
          'Quando você clica em uma célula, aparece uma bordinha verde em volta dela e um quadradinho bem pequeno no canto inferior direito. Essa é a alça de preenchimento.',
          'Se você escrever "Janeiro" ou "Segunda-feira" ou uma data (01/09/2018) e arrastar esse quadradinho para baixo, o Excel escreve Fevereiro, Março... ou Terça, Quarta... ou 02/09, 03/09 automaticamente!',
        ],
      },
      {
        title: 'E com números? (O truque para não repetir 1, 1, 1)',
        paragraphs: [
          'Se você digitar só o número 1 e arrastar o cantinho para baixo, o Excel apenas copia 1, 1, 1...',
          'Para contar 1, 2, 3, 4..., o jeito mais fácil para quem está começando é: digite 1 na primeira célula e 2 na de baixo. Selecione as DUAS células juntas e arraste pelo cantinho! Ele entende o ritmo (de 1 em 1) e continua 3, 4, 5...',
          'O mesmo vale para pular de 2 em 2 (digite 2 e 4, selecione os dois e arraste) ou de 5 em 5. Ou, com um único número, você pode segurar a tecla Ctrl enquanto arrasta!',
        ],
        table: {
          headers: ['O que você escreveu', 'Arrastar normal', 'Arrastar segurando Ctrl'],
          rows: [
            ['1 (sozinho)', 'Copia 1, 1, 1...', 'Conta 1, 2, 3, 4...'],
            ['2 e 4 (selecionados juntos)', 'Continua 6, 8, 10...', 'Repete 2, 4, 2, 4...'],
            ['01/09/2018 (data)', 'Avança dia a dia (02/09, 03/09...)', 'Repete a mesma data'],
            ['Segunda-feira / Janeiro', 'Continua os dias / meses', 'Repete a mesma palavra'],
          ],
        },
      },
      {
        title: 'Séries grandes ou só dias úteis (Preencher > Série)',
        paragraphs: [
          'Precisa numerar de 1 até 5.000, ou preencher só os dias úteis do mês (pulando sábado e domingo)? Não precisa arrastar a tela por minutos!',
          'Digite o primeiro valor, selecione ele e vá lá em cima em Página Inicial > Preencher > Série. Lá você escolhe "Colunas", o limite final (ex.: 5000) ou, para datas, marca "Dia útil"!',
          'Na mesma janela também existe a opção "Geométrica" caso queira multiplicar cada número pelo próximo (como dobrar valores: 2, 4, 8, 16, 32...).',
        ],
        codeOrFormula: 'Página Inicial > Preencher > Série',
        note: 'Se você arrastar uma data e ela repetir igual sem avançar o dia, confira se ela não foi digitada como Texto (encostada à esquerda).',
      },
    ],
    demonstration: {
      title: 'Testar séries de números e datas',
      summary: 'No arquivo 03 há vários exemplos prontos para comparar.',
      steps: [
        {
          label: 'Arrastar um número vs. dois números',
          detail: 'Com só o 1, copia. Selecionando 2 e 4, continua 6, 8, 10.',
        },
        {
          label: 'Pular fins de semana',
          detail: 'Com Preencher > Série > Data > Dia útil, sexta pula direto para segunda.',
        },
      ],
    },
    guidedPractice: {
      title: 'Preencher sequências e o exercício da Sorveteria',
      intro:
        'Baixe o arquivo 03 e a versão "LOJA 1.0 (para praticar)" do arquivo 05:',
      steps: [
        'Em uma aba vazia do arquivo 03, digite "Janeiro" e arraste pelo cantinho para baixo até Dezembro.',
        'Em outra coluna, digite 1 e 2, selecione os dois juntos e arraste para baixo até 15.',
        'Em outra coluna, digite 01/09/2018 e arraste para baixo para ver os dias avançarem.',
        'Agora abra o arquivo "LOJA 1.0 (para praticar)" na aba Vendas.',
        'Em D6 já começa em 01/09/2018. Preencha os dias úteis do mês até 28/09/2018 usando Página Inicial > Preencher > Série (escolha Colunas, Data, Dia útil e limite 28/09/2018) ou arrastando e ajustando.',
        'Na aba Relatório, use o autopreenchimento para escrever de Segunda até Domingo nas colunas!',
      ],
    },
    labType: 'autofill-sim',
    exerciseIds: ['ex-4-2-a', 'ex-4-2-b', 'ex-4-2-c'],
    summaryPoints: [
      'Arrastar o quadradinho do canto completa meses, dias da semana e datas sozinho.',
      'Para contar números (1, 2, 3...), escreva os dois primeiros, selecione ambos e arraste (ou segure Ctrl com um só).',
      'Página Inicial > Preencher > Série cria sequências longas ou apenas dias úteis.',
    ],
    commonMistakes: [
      'Arrastar apenas o número 1 esperando que vire 2, 3, 4 sem segurar Ctrl nem selecionar 1 e 2.',
      'Segurar Ctrl em uma data achando que vai avançar (com Ctrl na data, ela repete igual!).',
      'Tentar puxar uma data que está salva como texto.',
    ],
    completionCriterion: 'Gerar listas automáticas de meses, números e dias úteis sem digitar um a um.',
    materialIds: ['m-sec3-03', 'm-sec3-05-practice', 'm-sec3-05'],
  },
  {
    id: '4-3',
    moduleId: 'mod-4',
    code: '4.3',
    title: 'Pintar células automaticamente pelas regras',
    subtitle: 'Fazer o Excel destacar números baixos, altos ou colocar barrinhas visuais sozinho',
    estimatedMinutes: 20,
    prerequisites: ['2-2'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 3/00 - Mais Tópicos de Edição e Formatação.pdf (p. 3)',
      'Seção 3/04 - Formatação condicional.xlsx',
    ],
    objective:
      'Aplicar regras de cores automáticas (Formatação Condicional), setinhas indicadoras e barras coloridas dentro das células.',
    context:
      'Quando uma tabela tem dezenas de números, fica difícil bater o olho e enxergar logo o que está baixo ou acima da meta. Você pode mandar o Excel pintar ou colocar símbolos sozinhos conforme o número!',
    explanation: [
      {
        title: 'A cor muda sozinha, mas o número não muda',
        paragraphs: [
          'A Formatação Condicional funciona assim: "Se o valor aqui for menor que 100, pinte de vermelho claro". Se amanhã você trocar 80 por 150, a cor vermelha some sozinha!',
          'O importante é saber que ela muda só o visual — o número continua exatamente igual para todas as somas e médias.',
        ],
      },
      {
        title: 'Regras simples e regras comparando com uma meta',
        paragraphs: [
          'Selecione os números da tabela e clique em Página Inicial > Formatação Condicional > Realçar Regras das Células. Lá você escolhe coisas fáceis como "É Menor que... 100" ou "É Maior que...".',
          'Você também pode comparar toda a tabela com uma célula fixa de meta (por exemplo, $F$19 onde está escrito 900). Se mudar o 900 da meta lá embaixo, todas as cores da tabela se ajustam sozinhas!',
        ],
        note: 'Lembre-se do cadeado ($): ao comparar uma tabela toda com uma única célula de meta ($F$19), a meta precisa estar travada.',
      },
      {
        title: 'Setinhas (Conjunto de Ícones) e Barras de Dados',
        paragraphs: [
          'No mesmo menu de Formatação Condicional, você tem duas opções visuais muito legais:',
        ],
        list: [
          'Conjunto de Ícones: coloca setinhas verdes, amarelas ou vermelhas ao lado do número. Se você estiver medindo algo onde "menor é melhor" (como tempo de espera ou gastos), basta marcar a caixinha "Inverter Ordem dos Ícones" na edição da regra!',
          'Barra de Dados: desenha uma barra colorida dentro do próprio quadradinho — quanto maior o número, mais comprida a barra fica (ótimo para comparar colunas de médias sem precisar criar um gráfico inteiro).',
        ],
        note: 'Evite exagerar nas cores: duas ou três faixas bem claras funcionam melhor do que cinco cores fortes juntas.',
      },
    ],
    demonstration: {
      title: 'Explorar as regras prontas do arquivo 04',
      summary: 'Na aba Relatórios do arquivo 04 você vê cores, ícones e barras aplicados juntos.',
      steps: [
        {
          label: 'Regras de valor na tabela',
          detail: 'Valores até 100 e valores acima de F19 (900) ganham destaque automático.',
        },
        {
          label: 'Barras na coluna de médias',
          detail: 'A coluna M mostra barras proporcionais à média de cada linha.',
        },
      ],
    },
    guidedPractice: {
      title: 'Aplicar cores e barrinhas na tabela',
      intro:
        'Baixe o arquivo 04, abra a aba Relatórios e faça estes testes:',
      steps: [
        'Salve uma cópia do arquivo com "-meu" no nome.',
        'Mude um dos números da tabela para 50 e veja ele ganhar destaque automático; depois mude para 950 e veja mudar de cor.',
        'Selecione uma faixa de números, vá em Página Inicial > Formatação Condicional > Limpar Regras > Limpar Regras das Células Selecionadas para testar criar do zero.',
        'Com a faixa selecionada, vá em Formatação Condicional > Realçar Regras > É Menor do que... e digite 100.',
        'Selecione a coluna de médias e teste aplicar Formatação Condicional > Barra de Dados e escolher uma cor suave.',
      ],
    },
    labType: 'conditional-format',
    exerciseIds: ['ex-4-3-a', 'ex-4-3-b', 'ex-4-3-c'],
    summaryPoints: [
      'Formatação Condicional muda cor, ícone ou barra sozinha quando o valor muda.',
      'Ela nunca altera o valor real dentro da célula.',
      'Se "menor é melhor" (como despesas), você pode inverter a ordem dos ícones.',
      'Barras de dados ajudam a comparar tamanhos dentro da própria coluna.',
    ],
    commonMistakes: [
      'Selecionar só uma célula em vez da coluna toda antes de criar a regra.',
      'Colocar cinco cores diferentes na mesma tabela e confundir quem vai ler.',
      'Inverter os ícones e esquecer de avisar o leitor o que significa a seta verde ou vermelha.',
    ],
    completionCriterion: 'Aplicar destaque automático por valor e barras de dados em uma tabela.',
    materialIds: ['m-sec3-04'],
  },
  {
    id: '4-4',
    moduleId: 'mod-4',
    code: '4.4',
    title: 'Listas prontas e avisos para ninguém digitar errado',
    subtitle: 'Colocar bilhetes de ajuda, listas de escolha e bloqueios de erro nas células',
    estimatedMinutes: 22,
    prerequisites: ['1-4'],
    originStatus: 'adaptacao-didatica',
    originFiles: [
      'Seção 3/00 - Mais Tópicos de Edição e Formatação.pdf (p. 4–5)',
      'Seção 3/06 - Inserir comentários nas células.xlsx',
      'Seção 3/07 - Validação.xlsx',
    ],
    objective:
      'Colocar anotações nas células, exibir instruções ao clicar e criar listas suspensas ou regras que bloqueiam erros de digitação.',
    context:
      'Sabe quando você cria uma planilha para colegas preencherem e cada um escreve de um jeito ("Gasolina", "gas.", "Gasolina comum")? A Validação de Dados resolve isso criando uma listinha pronta para clicar e escolher.',
    explanation: [
      {
        title: 'Anotação (Comentário) vs. Mensagem ao clicar',
        paragraphs: [
          'Anotação (chamada de Comentário ou Nota, clicando com o botão direito > Nova Nota): coloca um triângulozinho vermelho no canto da célula. Quando alguém passa o mouse em cima, aparece uma observação (como no arquivo 06 explicando sobre o IMC).',
          'Mensagem de Entrada (dentro de Validação de Dados): aparece uma caixinha amarela assim que a pessoa clica na célula, orientando na hora o que digitar (ex.: "Digite a altura em metros, como 1,70").',
        ],
      },
      {
        title: 'Criando listas prontas e regras (Validação de Dados)',
        paragraphs: [
          'Para impedir que digitem errado, selecione as células, vá lá em cima em Dados > Validação de Dados.',
          'Ali você pode escolher, por exemplo:',
        ],
        list: [
          'Lista: você digita as opções separadas por ponto e vírgula ou vírgula (ex.: Diesel, Etanol, Gasolina, GNV, Flex) e o Excel cria uma setinha para a pessoa só clicar e escolher!',
          'Comprimento de texto: exige um tamanho mínimo (como no arquivo 07, que exige pelo menos 5 letras no modelo do carro para ninguém digitar abreviado).',
          'Número inteiro ou decimal: aceita só números dentro de uma faixa.',
        ],
        note: 'Atenção: a Validação impede erros novos a partir de agora — ela não apaga nem conserta o que já estava digitado errado antes.',
      },
      {
        title: 'Os 3 tipos de aviso quando alguém erra',
        paragraphs: [
          'Na aba "Alerta de Erro" da Validação de Dados, você decide o quanto quer ser rígido:',
        ],
        table: {
          headers: ['Estilo do alerta', 'O que acontece se digitar errado'],
          rows: [
            ['Parar', 'Bloqueia mesmo! Não deixa gravar enquanto não corrigir.'],
            ['Aviso', 'Mostra um alerta e pergunta: "Deseja continuar mesmo assim?"'],
            ['Informações', 'Só mostra um recado amigável e deixa passar.'],
          ],
        },
        note: 'No arquivo 06 (Cálculo de IMC), você também vê a fórmula simples =C4/C6^2 (peso dividido pela altura ao quadrado), onde as mensagens ajudam a não digitar altura em centímetros por engano!',
      },
    ],
    demonstration: {
      title: 'Ver mensagens no IMC e listas no Gestor de Frota',
      summary: 'Os arquivos 06 e 07 mostram esses recursos em duas situações bem reais.',
      steps: [
        {
          label: 'Ver comentários e mensagens no arquivo 06',
          detail: 'Passe o mouse em B11 (comentário) e clique em C4 ou C6 (mensagem de entrada).',
          formula: '=C4/C6^2',
          result: '22,51',
        },
        {
          label: 'Ver a lista de combustíveis no arquivo 07',
          detail: 'Clique na coluna de combustível da aba Cadastro para abrir a setinha com as 5 opções.',
        },
      ],
    },
    guidedPractice: {
      title: 'Testar mensagens, listas e alertas no Excel',
      intro:
        'Baixe os arquivos 06 e 07 e experimente configurar as regras:',
      steps: [
        'Abra o arquivo 06 (IMC) e clique nas células de Peso e Altura para ver a mensagem amarela de instrução aparecer sozinha.',
        'Passe o mouse na célula B11 para ler o comentário escondido.',
        'Agora abra o arquivo 07 (Validação) na aba Cadastro.',
        'Clique em uma célula da coluna Combustível e veja a setinha com a lista pronta. Tente digitar "Álcool" e apertar Enter para ver o bloqueio agir!',
        'Selecione uma coluna vazia ao lado, vá em Dados > Validação de Dados, escolha "Lista" e digite: Sim;Não (ou Sim,Não conforme seu Excel). Teste a setinha funcionando!',
      ],
    },
    labType: 'validation-sim',
    exerciseIds: ['ex-4-4-a', 'ex-4-4-b', 'ex-4-4-c'],
    summaryPoints: [
      'Comentário/Nota aparece ao passar o mouse; Mensagem de Entrada aparece ao clicar na célula.',
      'Validação de Dados > Lista cria um menu de escolha rápido para evitar erros de digitação.',
      'Parar bloqueia de vez; Aviso pede confirmação; Informações apenas avisa.',
    ],
    commonMistakes: [
      'Aplicar validação depois que a tabela já tem coisas erradas e achar que elas vão sumir sozinhas.',
      'Usar o alerta "Parar" em um campo que às vezes precisa aceitar exceções (use "Aviso").',
      'Não testar digitar um valor errado logo depois de criar a regra.',
    ],
    completionCriterion: 'Criar uma lista suspensa e testar os diferentes níveis de alerta.',
    materialIds: ['m-sec3-06', 'm-sec3-07'],
  },
  {
    id: '4-5',
    moduleId: 'mod-4',
    code: '4.5',
    title: 'Fixar cabeçalho, proteger fórmulas e imprimir',
    subtitle: 'Três toques finais para deixar sua planilha segura, confortável de rolar e pronta para o papel',
    estimatedMinutes: 22,
    prerequisites: ['4-4'],
    originStatus: 'original-adaptado',
    originFiles: [
      'Seção 3/00 - Mais Tópicos de Edição e Formatação.pdf (p. 5)',
      'Seção 3/08 - Congelamento de painéis.xlsx',
      'Seção 3/09 - Proteção de planilha.xlsx',
      'Tópico de impressão do PDF (sem .xlsx original no repositório)',
    ],
    objective:
      'Prender o título da tabela ao rolar a tela, proteger suas fórmulas contra cliques acidentais e configurar a página para imprimir sem cortar colunas.',
    context:
      'Sua planilha ficou ótima! Agora só falta garantir três coisas: que o cabeçalho não suma quando você rolar uma lista grande, que ninguém apague suas fórmulas sem querer e que ela não saia toda cortada na impressora.',
    explanation: [
      {
        title: '1. Prender o cabeçalho na tela (Congelar Painéis)',
        paragraphs: [
          'Em uma lista com 40 carros (como no arquivo 08), quando você rola para baixo, os títulos das colunas somem e você já não sabe o que é cada número.',
          'Para prender o topo: clique na primeira célula ABAIXO do cabeçalho (no arquivo 08 é a célula A11) e vá lá em cima em Exibição > Congelar Painéis > Congelar Painéis. Tudo acima da linha 11 fica preso na tela enquanto você rola!',
        ],
        note: 'Para soltar depois, volte ao mesmo botão: Exibição > Congelar Painéis > Descongelar Painéis.',
      },
      {
        title: '2. Proteger fórmulas (e deixar o resto editável!)',
        paragraphs: [
          'No Excel, TODAS as células já vêm com a opção "Bloqueadas" ligada por padrão — mas esse cadeado só funciona quando você liga a Proteção da Planilha.',
          'Por isso, a ordem é sempre ao contrário do que muita gente pensa:',
        ],
        list: [
          '1º passo: selecione SOMENTE as células onde as pessoas PODEM digitar (ex.: C5:H44). Clique com o botão direito > Formatar Células > aba Proteção e DESMARQUE "Bloqueadas".',
          '2º passo: deixe as colunas de fórmulas (como a coluna de Idade) com "Bloqueadas" marcado.',
          '3º passo: agora vá em Revisão > Proteger Planilha (a senha é opcional). Pronto: quem usar a tabela pode digitar nas entradas, mas não consegue apagar suas fórmulas!',
        ],
        note: 'Se colocar senha, anote em um lugar seguro! O Excel não tem botão de "esqueci minha senha".',
      },
      {
        title: 'Dica bônus no arquivo 08: calcular idade sozinha',
        paragraphs: [
          'Na tabela dos carros, a idade usa a fórmula =ANO(HOJE())-G5 (ou =YEAR(TODAY())-G5 em inglês). A função HOJE() pega o dia atual do computador e ANO(...) tira só o ano dela, diminuindo do ano do carro!',
        ],
        codeOrFormula: '=ANO(HOJE())-G5',
      },
      {
        title: '3. Imprimir sem cortar a tabela no meio',
        paragraphs: [
          'Já imprimiu uma planilha e uma coluna solta saiu na segunda folha? Para evitar isso antes de gerar PDF ou imprimir:',
        ],
        list: [
          'Selecione só a tabela que quer imprimir e vá em Layout da Página > Área de Impressão > Definir Área de Impressão.',
          'Se a tabela for larga, mude Orientação para Paisagem (folha deitada).',
          'Em Arquivo > Imprimir, clique na opção de escala lá embaixo e escolha "Ajustar Todas as Colunas em Uma Página". Sempre confira a pré-visualização antes!',
        ],
      },
    ],
    demonstration: {
      title: 'Testar congelamento, proteção e impressão',
      summary: 'Os arquivos 08 e 09 trazem o Gestor de Frota pronto para você testar esses ajustes.',
      steps: [
        {
          label: 'Role a lista no arquivo 08',
          detail: 'Role para baixo na aba Cadastro e veja o título continuar fixo por causa do congelamento em A11.',
        },
        {
          label: 'Veja o desbloqueio no arquivo 09',
          detail: 'As entradas já estão desbloqueadas e só falta clicar em Revisão > Proteger Planilha.',
        },
      ],
    },
    guidedPractice: {
      title: 'Praticar os três toques finais nos arquivos',
      intro:
        'Baixe os arquivos 08, 09 e o arquivo extra de impressão:',
      steps: [
        'Abra o arquivo 08 na aba Cadastro e role a página para baixo. Veja que o topo fica parado. Teste ir em Exibição > Congelar Painéis > Descongelar, role de novo para ver sumir, e depois clique em A11 para congelar novamente.',
        'Abra o arquivo 09 na aba Cadastro. Selecione C5:H44, clique com o botão direito > Formatar Células > aba Proteção e confirme que "Bloqueadas" está desmarcado.',
        'Vá em Revisão > Proteger Planilha (pode deixar sem senha só para testar) e dê OK.',
        'Tente digitar em um modelo de carro (funciona!) e tente apagar uma idade na coluna I (aparece o aviso de célula protegida!).',
        'Abra o arquivo extra de impressão, vá em Arquivo > Imprimir, troque para Paisagem e escolha "Ajustar Todas as Colunas em Uma Página" para ver tudo caber certinho.',
      ],
    },
    labType: 'freeze-protect',
    exerciseIds: ['ex-4-5-a', 'ex-4-5-b', 'ex-4-5-c'],
    summaryPoints: [
      'Para congelar o topo, clique logo abaixo da linha do cabeçalho e use Exibição > Congelar Painéis.',
      'Sempre desbloqueie as células de digitação ANTES de ativar Proteger Planilha.',
      '=ANO(HOJE()) pega o ano atual automaticamente.',
      'Antes de imprimir, defina a área, veja se precisa de Paisagem e ajuste as colunas para 1 página.',
    ],
    commonMistakes: [
      'Ligar Proteger Planilha antes de desbloquear onde as pessoas precisam digitar e travar tudo.',
      'Esquecer a senha de proteção da planilha.',
      'Imprimir sem olhar a visualização prévia e gastar papel com colunas cortadas.',
    ],
    completionCriterion: 'Congelar cabeçalho, proteger fórmulas mantendo entradas livres e ajustar impressão.',
    materialIds: ['m-sec3-08', 'm-sec3-09', 'm-sec3-10-complement'],
  },
];
