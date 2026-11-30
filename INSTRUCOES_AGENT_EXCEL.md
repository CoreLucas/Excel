# Instruções para o agente de IA — Plataforma interativa de aprendizagem de Excel

## 1. Missão do projeto

Desenvolva uma plataforma web de aprendizagem de Microsoft Excel, em português do Brasil, baseada prioritariamente nos materiais do repositório:

https://github.com/WV-Wesley-Victor/Curso-Completo-de-Excel-do-Basico-ao-Avancado

O objetivo não é apenas exibir apostilas ou listar links. Transforme os materiais disponíveis em uma experiência de aprendizagem organizada, progressiva, prática e interativa, que será usada por um professor em aulas particulares e pelo aluno para estudar entre as aulas.

**Regra fundamental:** antes de definir a grade curricular ou implementar as aulas, faça uma inspeção completa do repositório e de seus arquivos. Não presuma o conteúdo de arquivos que ainda não leu. Não invente aulas, exemplos, exercícios, fórmulas ou tópicos e não afirme que determinado assunto está no material sem verificar.

O repositório é a fonte primária do curso. Se algum conteúdo necessário para uma sequência pedagógica não estiver presente, identifique-o como complemento sugerido, não como conteúdo original do repositório.

## 2. Fonte de conteúdo

Repositório principal:

`https://github.com/WV-Wesley-Victor/Curso-Completo-de-Excel-do-Basico-ao-Avancado.git`

Comando sugerido:

```bash
git clone https://github.com/WV-Wesley-Victor/Curso-Completo-de-Excel-do-Basico-ao-Avancado.git
```

O README do repositório apresenta, entre outros elementos, estas três pastas/seções:

- `Seção 1 - Primeiros passos sobre planilha eletrônica`
- `Seção 2 - Projeto - Recibo de Pagamento Autônomo`
- `Seção 3 - Mais tópicos de edição e formatação`

Esses nomes são apenas um ponto de partida. Percorra recursivamente todas as pastas e subpastas e descubra os arquivos efetivamente existentes.

### 2.1 Inventário obrigatório

Antes de implementar o curso:

1. Liste todos os diretórios e arquivos do repositório.
2. Identifique o formato de cada arquivo: PDF, DOC/DOCX, PPT/PPTX, XLS/XLSX, CSV, imagens, vídeos, links, arquivos de texto ou outros.
3. Leia e extraia o conteúdo dos documentos sempre que tecnicamente possível.
4. Para planilhas, examine abas, cabeçalhos, fórmulas, dados de exemplo, validações, gráficos e instruções. Não trate uma planilha apenas como um arquivo para download.
5. Para PDFs e documentos com imagens ou capturas de tela, inspecione também as imagens quando o texto extraído não for suficiente.
6. Identifique exercícios, projetos, arquivos de apoio, respostas e dependências entre materiais.
7. Registre arquivos que não puderam ser lidos e explique o motivo. Não os considere vazios.
8. Gere um inventário persistente em `docs/inventario-do-repositorio.md`, com caminho, nome, formato, descrição do conteúdo, seção relacionada e utilidade didática.
9. Gere um mapa de conteúdo em `docs/mapa-de-conteudo.md`, relacionando cada assunto da plataforma ao arquivo de origem correspondente.

Não copie grandes trechos de material protegido para novas páginas sem verificar a licença e as permissões. Prefira criar explicações pedagógicas originais, citar e atribuir a fonte, e disponibilizar o arquivo original ou link quando permitido.

## 3. Licença, atribuição e integridade do material

O repositório informa que está sob licença MIT. Leia o arquivo `LICENSE` localmente e respeite seus termos.

- Preserve avisos de copyright e licença exigidos.
- Inclua uma página ou seção “Fontes e créditos”, identificando o repositório, seu autor e o link original.
- Não sugira que o conteúdo original foi criado pelo proprietário desta nova plataforma.
- Não remova créditos de documentos, planilhas ou imagens.
- Verifique separadamente a licença de arquivos de terceiros que possam estar incluídos no repositório.
- Não copie automaticamente conteúdo de cursos pagos ou páginas externas citadas no README.
- Quando adaptar um material, deixe claro que se trata de uma atividade ou explicação adaptada.
- Mantenha links para os arquivos originais sempre que possível.

## 4. Método pedagógico

A plataforma deve ensinar por meio de explicações curtas, demonstrações, prática guiada, desafios e projetos. Não transforme o repositório em uma simples biblioteca de downloads.

Para cada tópico confirmado no material, procure construir uma unidade didática com:

1. **Objetivo de aprendizagem:** o que o aluno deverá conseguir fazer ao final.
2. **Contextualização:** qual problema real aquele recurso do Excel resolve.
3. **Explicação:** conteúdo em português claro, dividido em partes pequenas.
4. **Demonstração:** exemplo resolvido, com explicação do raciocínio.
5. **Prática guiada:** atividade com instruções passo a passo.
6. **Desafio independente:** atividade para o aluno resolver sem receber a resposta imediatamente.
7. **Feedback:** explicação do erro e orientação para tentar novamente.
8. **Resumo:** pontos essenciais e erros comuns.
9. **Material de apoio:** arquivo, planilha ou documento original relacionado.
10. **Critério de conclusão:** evidência observável de que o aluno aprendeu.

Nem todo formato de arquivo permitirá todos esses elementos. Quando não houver conteúdo suficiente para criar uma atividade fiel, sinalize a lacuna e proponha uma atividade complementar claramente identificada como produção original.

### 4.1 Trilha curricular

Crie a trilha a partir da ordem, dependências e conteúdo real dos materiais. Não force uma divisão genérica em “básico, intermediário e avançado” se os arquivos não sustentarem essa organização.

A trilha pode reorganizar os materiais para melhorar a aprendizagem, mas deve preservar a rastreabilidade até a fonte. Registre:

- seção/módulo;
- aula;
- assunto;
- pré-requisitos;
- arquivo(s) de origem;
- objetivo;
- atividade prática;
- avaliação;
- status: conteúdo original, adaptação didática ou complemento criado.

Se o repositório cobrir apenas parte do Excel, não prometa um curso completo do básico ao avançado. Apresente com honestidade o que está coberto e crie uma lista de lacunas para eventual expansão futura.

### 4.2 Avaliação diagnóstica

Inclua uma avaliação inicial curta para identificar o nível do aluno. Ela deve avaliar apenas habilidades relacionadas ao conteúdo disponível e não deve bloquear o acesso ao curso sem necessidade.

Permita que o professor ajuste o ponto de partida e marque conteúdos como já dominados.

### 4.3 Projetos

Dê destaque aos projetos e planilhas práticas existentes, especialmente ao projeto de Recibo de Pagamento Autônomo, caso os arquivos confirmem os elementos necessários.

O projeto deve ser apresentado como um problema a resolver, com:
- contexto;
- objetivo;
- dados e arquivos necessários;
- requisitos;
- etapas;
- critérios de avaliação;
- espaço para registrar dúvidas e observações do professor.

Não invente regras trabalhistas, fiscais ou valores legais. Se o exemplo envolver cálculos de natureza fiscal ou trabalhista, identifique-o como exercício didático e recomende validação das regras vigentes por fonte oficial antes de qualquer uso real.

## 5. Experiência e funcionalidades da plataforma

Crie uma interface responsiva, agradável, acessível e simples de usar. O aluno deve saber onde está, o que precisa fazer e qual é o próximo passo.

### 5.1 Páginas principais

- **Início / Dashboard:** boas-vindas, progresso geral, atividade atual, próxima aula e atalhos.
- **Trilha de aprendizagem:** módulos e aulas organizados, com estados de conclusão e pré-requisitos.
- **Página da aula:** explicação, demonstração, material relacionado, prática e resumo.
- **Exercícios:** desafios, quizzes, respostas e feedback.
- **Projetos:** instruções, arquivos de apoio e critérios de avaliação.
- **Materiais:** arquivos e fontes originais, com descrição e créditos.
- **Progresso:** aulas concluídas, resultados, tentativas e pontos que precisam de revisão.
- **Área do professor:** visão do progresso, anotações, observações, possibilidade de marcar conteúdos como concluídos e ajustar a trilha.
- **Fontes e créditos:** autoria, licença e links de origem.

### 5.2 Tipos de atividade

Implemente, quando fizer sentido para o conteúdo real:

- perguntas de múltipla escolha;
- verdadeiro ou falso;
- ordenar etapas;
- identificar erros em fórmulas;
- completar uma fórmula;
- relacionar conceito e função;
- interpretar resultados de uma planilha;
- tarefas práticas em arquivos `.xlsx`;
- desafios com dados fictícios;
- projetos maiores ao final de uma seção.

Não crie atividades apenas para preencher a interface. Cada exercício deve avaliar um objetivo de aprendizagem definido.

### 5.3 Laboratório e simuladores

Quando um assunto puder ser ensinado por experimentação, crie pequenos simuladores no navegador. Exemplos possíveis, apenas se relacionados ao conteúdo identificado:

- seleção de células e intervalos;
- edição e formatação de células;
- referências de células;
- construção e interpretação de fórmulas;
- organização de dados.

Não apresente um simulador simplificado como se fosse o Microsoft Excel real. Identifique claramente as limitações. Sempre que a habilidade exigir o Excel verdadeiro, forneça uma planilha para download e instruções para praticar no programa.

### 5.4 Feedback e motivação

- Mostre feedback explicativo após as respostas.
- Dê dicas progressivas antes de mostrar a solução.
- Permita novas tentativas.
- Registre conclusão e desempenho.
- Use conquistas de forma discreta, sem transformar o curso em uma competição.
- Não avance automaticamente só porque o aluno abriu uma aula; conclusão deve depender de uma ação ou critério definido.

## 6. Tutor com inteligência artificial — fase posterior

A arquitetura pode prever um tutor de IA, mas não é obrigatório implementá-lo na primeira versão.

Quando for implementado:

- Use os materiais indexados como fonte de contexto.
- Priorize respostas fundamentadas no conteúdo do curso.
- Mostre de qual aula ou arquivo veio a explicação, quando possível.
- Se a resposta não estiver nos materiais, diga isso claramente e separe conhecimento externo de conteúdo do curso.
- Não invente sintaxe, nomes de funções, resultados ou recursos do Excel.
- Considere diferenças entre versões do Excel e entre nomes de funções em português e inglês.
- Oriente o aluno por dicas e raciocínio antes de fornecer a solução completa.
- Permita pedir uma explicação mais simples, outro exemplo ou um exercício semelhante.
- Não exponha chaves de API no código do navegador.
- Faça chamadas de IA por backend seguro, função serverless ou serviço equivalente.
- Implemente limites de uso e tratamento de erros.

Não simule um tutor de IA com respostas fixas e não apresente isso como IA real.

## 7. Tecnologia e publicação

A aplicação será publicada usando GitHub. Prefira uma arquitetura compatível com hospedagem estática no GitHub Pages para a interface.

Sugestão de stack, se o projeto ainda não tiver tecnologias definidas:

- React;
- TypeScript;
- Vite;
- Tailwind CSS;
- React Router ou solução equivalente;
- conteúdo didático em Markdown/JSON ou módulos TypeScript estruturados;
- GitHub Actions para build e deploy no GitHub Pages.

Antes de escolher bibliotecas, verifique a estrutura atual do projeto e preserve o que já estiver funcionando. Não substitua tecnologias sem necessidade.

### 7.1 Limitações de hospedagem

GitHub Pages hospeda arquivos estáticos. Não execute segredos, banco de dados ou servidor backend diretamente nele.

- Não coloque chaves privadas ou tokens no frontend.
- Se for necessário login, sincronização entre dispositivos ou persistência em nuvem, avalie Supabase ou outro backend apropriado.
- Para uma primeira versão simples, pode-se usar armazenamento local do navegador, deixando claro que os dados ficam naquele navegador/dispositivo e podem ser perdidos.
- Se houver integração com IA, use backend seguro.
- Configure corretamente o caminho-base do GitHub Pages no Vite e nas rotas.
- Teste os links internos e o carregamento de imagens/arquivos depois do deploy.

## 8. Organização sugerida do projeto

Adapte a estrutura ao repositório de código existente. Uma organização possível:

```text
excel-learning-platform/
├── public/
│   ├── materials/
│   │   ├── original/
│   │   └── exercises/
│   └── images/
├── docs/
│   ├── inventario-do-repositorio.md
│   ├── mapa-de-conteudo.md
│   ├── lacunas-curriculares.md
│   └── decisoes-pedagogicas.md
├── src/
│   ├── components/
│   ├── pages/
│   ├── content/
│   │   ├── modules/
│   │   └── exercises/
│   ├── data/
│   ├── services/
│   ├── hooks/
│   └── styles/
├── README.md
└── ...
```

Não duplique desnecessariamente arquivos grandes. Se possível, mantenha o repositório de conteúdo como submódulo, pasta de referência ou fonte versionada, conforme a estratégia mais simples e confiável. A aplicação deve conseguir localizar os materiais após o build e o deploy.

## 9. Diretrizes de design — identidade visual autoral, criativa e nada genérica

**O design é uma prioridade do projeto, não uma etapa cosmética.** O usuário quer uma plataforma visualmente marcante, dinâmica, criativa e muito bem acabada. Não entregue um template genérico de dashboard produzido por IA, nem uma interface que pareça um painel administrativo SaaS pronto.

Antes de codificar as telas:

1. Defina uma direção visual própria e explique brevemente a ideia central do design.
2. Pesquise referências visuais de produtos educacionais digitais de alta qualidade, plataformas editoriais, ferramentas de aprendizagem e interfaces de produtividade. Use-as como inspiração, sem copiar layouts ou marcas.
3. Monte um pequeno moodboard ou documento de direção de arte em `docs/direcao-visual.md`, com paleta, tipografia, referências, estilo de ilustração/ícones, componentes e princípios de movimento.
4. Crie um sistema visual consistente antes de replicar componentes por toda a aplicação.
5. Desenvolva primeiro uma tela principal de alta qualidade e valide a identidade visual antes de espalhá-la pelo restante do produto.

### 9.1 Direção criativa

A plataforma deve transmitir a sensação de um ambiente de aprendizagem bem projetado, envolvente e inteligente — não de um formulário ou sistema corporativo genérico.

- Explore uma linguagem visual inspirada em planilhas, células, fórmulas, grades, tabelas, gráficos e organização de dados, mas de maneira sofisticada e autoral.
- Use o universo visual do Excel como ponto de partida, não como obrigação de reproduzir a interface do Microsoft Office.
- Combine elementos editoriais (tipografia expressiva, títulos fortes, hierarquia clara, áreas de conteúdo bem compostas) com componentes interativos de aprendizagem.
- Dê personalidade às páginas de módulos, aulas, desafios e projetos. Elas não devem ser apenas listas repetidas de cards.
- Crie composições visuais variadas: áreas de destaque, painéis de progresso, exemplos de planilhas, gráficos, pequenos diagramas, visualizações e demonstrações contextualizadas.
- Use cores com intenção e consistência. O verde pode ser uma cor central, mas não precisa dominar cada superfície. Defina cores semânticas para progresso, atenção, erro, acerto e conteúdo neutro.
- Escolha tipografia legível e com personalidade. Evite depender apenas da fonte padrão do navegador.
- Não escolha fontes apenas porque são populares em templates de IA ou dashboards SaaS. Evite combinações automáticas e previsíveis como Inter + Roboto ou fontes genéricas usadas sem uma justificativa de direção de arte. Pesquise e selecione uma família tipográfica com caráter, boa leitura em português e hierarquia bem definida. Considere licenciamento, disponibilidade e carregamento; não use uma fonte só por parecer diferente.
- Desenvolva uma paleta própria, com cores escolhidas a partir do conceito visual e do conteúdo. Não use paletas genéricas prontas de landing pages, nem a combinação automática de roxo/azul com gradientes. Evite também aplicar o verde do Excel em tudo sem critério. Documente os códigos e a função de cada cor em `docs/direcao-visual.md`.
- Dê atenção especial aos ícones: **não use o conjunto de ícones padrão que costuma aparecer em interfaces geradas por IA**. Evite simplesmente importar Lucide, Heroicons, Font Awesome ou outra biblioteca e espalhar seus ícones mais comuns por toda a interface. Não use ícones clichês como brilhos, varinhas mágicas, foguetes, cérebros, robôs ou estrelinhas para representar funcionalidades sem relação direta com o significado.
- Sempre que possível, prefira elementos visuais próprios e contextualizados: pequenas ilustrações vetoriais autorais, diagramas, símbolos construídos para o projeto, miniaturas de planilhas, células, fórmulas e representações de dados. Se um ícone for realmente necessário, desenhe ou adapte um conjunto pequeno e coerente, com o mesmo traço, proporção e nível de detalhe. Use ícones apenas quando melhorarem a compreensão ou a navegação; não coloque um ícone em cada título, botão ou card por decoração.
- Não substitua identidade visual por uma coleção de fontes diferentes, cores chamativas ou ícones. A personalidade deve vir de decisões consistentes de composição, tipografia, cor, conteúdo e interação.

### 9.2 O que evitar explicitamente

Não use a estética genérica frequentemente associada a páginas feitas automaticamente por IA:

- layouts previsíveis compostos apenas por navbar, título, quatro cards iguais e uma grade de caixas;
- gradientes roxos/azuis aleatórios, brilhos e manchas abstratas sem relação com o produto;
- fontes genéricas escolhidas por padrão, sem intenção tipográfica ou identidade; não aceitar a primeira combinação sugerida por um template;
- paletas genéricas de template, cores saturadas escolhidas sem critério ou a repetição automática das mesmas combinações de cores comuns em projetos gerados por IA;
- ícones genéricos de bibliotecas populares usados em excesso ou sem significado contextual — especialmente os clichês visuais recorrentes em interfaces de IA (brilhos, varinhas, robôs, foguetes, cérebros e estrelinhas);
- emojis como substitutos de ícones e ilustrações profissionais;
- imagens genéricas de pessoas sorrindo diante de notebooks;
- excesso de cards repetidos para representar qualquer tipo de conteúdo;
- textos genéricos de marketing, slogans vazios ou métricas inventadas;
- animações que atrasem a navegação ou não comuniquem uma ação;
- copiar sem critério o visual de dashboards administrativos prontos.

Não confunda “moderno” com “usar gradientes, cards e cantos arredondados”. Cada decisão visual deve ter uma razão funcional ou pedagógica.

### 9.3 Dinamismo e criatividade na experiência

A página deve ser dinâmica de verdade: o aluno deve interagir com o conteúdo, e a interface deve responder de forma clara e agradável.

Implemente interações úteis, de acordo com o assunto da aula:

- demonstrações de planilhas com células selecionáveis e destaques de intervalos;
- fórmulas que possam ser exploradas passo a passo, mostrando entradas, cálculo e resultado;
- desafios com feedback imediato e explicações contextualizadas;
- revelação progressiva de dicas, exemplos e soluções;
- barras ou mapas de progresso que mudem conforme as atividades forem concluídas;
- navegação entre etapas de uma atividade, com indicação clara do avanço;
- gráficos, tabelas e pequenos laboratórios interativos quando ajudarem a entender um conceito;
- transições sutis entre estados e microinterações para cliques, respostas, conclusão e feedback;
- estados vazios, carregamento, sucesso, erro e bloqueio desenhados com o mesmo cuidado visual.

As interações devem apoiar a aprendizagem e não ser apenas animações de enfeite. Respeite `prefers-reduced-motion`, evite movimento excessivo e garanta que as ações também funcionem por teclado.

### 9.4 Qualidade de interface

- Crie hierarquia visual forte e consistente entre título, explicação, exemplo, atividade e material de apoio.
- Use espaçamento, alinhamento, proporção e contraste de forma intencional.
- Não transforme toda informação em um card; varie entre seções editoriais, tabelas, painéis, listas, exemplos visuais e áreas de prática.
- Projete estados visuais claros para conteúdo concluído, em andamento, recomendado, bloqueado e que precisa de revisão.
- Faça a navegação ser intuitiva, com poucos níveis e localização clara dentro da trilha.
- Garanta responsividade real em computador, tablet e celular.
- Cuide de acessibilidade: contraste, foco visível, navegação por teclado, rótulos, semântica e tamanhos de texto adequados.
- Use dados e exemplos reais do material didático para dar vida às telas; não preencha a interface com números ou indicadores fictícios apresentados como progresso verdadeiro.

### 9.5 Processo de validação visual

Antes de considerar o design concluído:

1. Rode a aplicação e inspecione visualmente as páginas em tamanhos de tela diferentes.
2. Avalie se a interface tem personalidade própria ou se parece um template genérico.
3. Verifique consistência de tipografia, cores, espaçamentos, ícones, botões e estados. Confirme que as fontes e a paleta têm escolhas intencionais e que os ícones não são apenas os símbolos genéricos de uma biblioteca popular.
4. Teste as interações e microinterações, não apenas a aparência estática.
5. Corrija desalinhamentos, excesso de elementos, áreas vazias sem propósito e componentes repetitivos.
6. Se houver ferramenta de captura de tela disponível, gere capturas do dashboard, da trilha, de uma aula e de um exercício para revisar a qualidade visual.

A experiência principal será usada em computador, pois o aluno provavelmente praticará Excel em paralelo, mas o site deve funcionar muito bem em telas menores também. O resultado deve parecer um produto educacional cuidadosamente desenhado por uma equipe de design, não uma página genérica montada automaticamente.

## 10. Qualidade e validação do conteúdo

Antes de publicar uma aula:

- confira se o conteúdo está apoiado em um arquivo ou fonte identificada;
- teste as fórmulas e resultados apresentados;
- confira se os nomes das funções correspondem ao idioma/versão indicada;
- verifique se o exercício pode ser resolvido com os dados fornecidos;
- confira se a resposta e a explicação estão corretas;
- não use dados pessoais reais nos exemplos;
- prefira bases fictícias ou anonimizadas;
- indique quando um recurso pode variar conforme a versão do Excel.

Crie testes para os componentes interativos e para a lógica de correção dos exercícios.

## 11. Plano de execução obrigatório

Trabalhe em etapas e mantenha os documentos atualizados.

### Fase 1 — Auditoria do conteúdo
- Clonar e inspecionar o repositório.
- Ler o README e a licença.
- Inventariar todos os arquivos.
- Extrair e analisar os materiais.
- Criar `docs/inventario-do-repositorio.md`.
- Criar `docs/mapa-de-conteudo.md`.
- Criar `docs/lacunas-curriculares.md`.
- Apresentar um resumo do que realmente existe antes de definir as aulas.

### Fase 2 — Planejamento pedagógico
- Organizar a trilha com base nos arquivos.
- Definir objetivos por aula.
- Relacionar atividades e arquivos de apoio.
- Identificar pré-requisitos.
- Criar critérios de conclusão.
- Distinguir conteúdo original, adaptação e complemento.

### Fase 3 — Protótipo funcional
- Construir dashboard.
- Construir navegação da trilha.
- Construir página de aula.
- Construir ao menos um exercício funcional por tipo de interação que seja pertinente ao material.
- Implementar persistência inicial de progresso.
- Criar área do professor básica.

### Fase 4 — Conteúdo e testes
- Inserir os conteúdos verificados.
- Criar atividades e projetos.
- Testar exercícios e respostas.
- Testar responsividade e acessibilidade.
- Corrigir links e caminhos de arquivos.

### Fase 5 — Publicação
- Configurar build e deploy.
- Publicar no GitHub Pages.
- Testar a URL publicada.
- Documentar como atualizar conteúdo e publicar novas versões.

### Fase 6 — Melhorias futuras
- Tutor com IA e recuperação de conteúdo (RAG).
- Login e sincronização de progresso.
- Relatórios para o professor.
- Mais simuladores e projetos.

## 12. Critérios de aceite

O trabalho só deve ser considerado concluído quando:

1. O inventário dos materiais tiver sido gerado.
2. Cada aula tiver origem identificada ou estiver explicitamente marcada como complemento original.
3. A trilha refletir o conteúdo real do repositório.
4. O aluno conseguir navegar entre módulos e aulas.
5. Houver pelo menos uma atividade interativa funcional ligada ao conteúdo.
6. O feedback das atividades estiver correto e explicar os erros.
7. O progresso for salvo conforme a estratégia escolhida.
8. O professor conseguir consultar o progresso e registrar observações básicas.
9. Os créditos e a licença forem apresentados corretamente.
10. A aplicação funcionar no ambiente local e na URL do GitHub Pages.
11. Não houver segredos ou chaves privadas expostos no frontend.
12. A documentação explicar como executar, atualizar e publicar o projeto.

## 13. Como o agente deve trabalhar

- Primeiro inspecione; depois planeje; só então implemente.
- Não tente fazer todo o projeto em uma única alteração gigante.
- Faça commits pequenos e descritivos, se estiver trabalhando com Git.
- Não apague arquivos do repositório de origem.
- Não altere os materiais originais sem autorização.
- Não invente conteúdo que não foi encontrado.
- Quando houver ambiguidade, registre a dúvida e escolha a opção reversível mais simples.
- Ao final de cada fase, apresente o que foi feito, arquivos criados, testes executados e pendências.
- Se uma limitação técnica impedir uma funcionalidade, explique e proponha uma alternativa viável.
- Priorize uma primeira versão realmente funcional em vez de uma interface cheia de recursos falsos ou incompletos.

## Resultado esperado

Uma plataforma de aprendizagem de Excel em português do Brasil, com trilha fundamentada no conteúdo do repositório indicado, aulas didáticas, prática interativa, projetos, acompanhamento do aluno e área básica do professor, pronta para publicação no GitHub Pages.

**Comece pela Fase 1. Não implemente a interface antes de concluir e apresentar o inventário e o mapa do conteúdo.**
