import type { CoursePhase, PhaseId } from '../types/course';

export const phases: CoursePhase[] = [
  {
    id: 'fase-1',
    order: 1,
    slug: 'fase-1',
    title: 'Fundamentos Básicos',
    shortTitle: 'Fundamentos Básicos',
    status: 'ativa',
    summary: 'Do primeiro clique às primeiras contas e tabelas organizadas.',
    description:
      'Nesta primeira fase você perde o medo do Excel: entende a tela, digita sem erros, deixa a tabela fácil de ler, faz contas que se atualizam sozinhas e monta um projeto completo.',
  },
  {
    id: 'fase-2',
    order: 2,
    slug: 'fase-2',
    title: 'Tratamento dos Dados',
    shortTitle: 'Tratamento dos Dados',
    status: 'em-breve',
    summary: 'Limpar, arrumar e padronizar planilhas bagunçadas.',
    description:
      'Antes de analisar números, você precisa colocar a casa em ordem. Aqui você vai aprender a consertar textos misturados, tirar informações repetidas e organizar tabelas grandes.',
    topicsPreview: [
      'Transformar dados soltos em Tabelas oficiais do Excel',
      'Ordenar e filtrar informações com um clique',
      'Remover linhas repetidas (duplicadas)',
      'Separar e juntar textos (ex.: nome e sobrenome, corrigir espaços)',
      'Arrumar datas e números que vieram desconfigurados de outros sistemas',
    ],
  },
  {
    id: 'fase-3',
    order: 3,
    slug: 'fase-3',
    title: 'Análise dos Dados',
    shortTitle: 'Análise dos Dados',
    status: 'em-breve',
    summary: 'Fazer perguntas para a planilha e descobrir respostas rápidas.',
    description:
      'Com os dados limpos, você vai usar o Excel para comparar resultados, somar apenas o que interessa, cruzar informações entre tabelas e resumir tudo sem esforço.',
    topicsPreview: [
      'Criar regras automáticas com a função SE (ex.: Aprovado ou Reprovado)',
      'Contar e somar apenas o que cumpre uma condição (CONT.SE e SOMASE)',
      'Procurar informações em outras tabelas (PROCV e PROCX)',
      'Resumir planilhas gigantes em segundos com Tabelas Dinâmicas',
    ],
  },
  {
    id: 'fase-4',
    order: 4,
    slug: 'fase-4',
    title: 'Criação dos Gráficos',
    shortTitle: 'Criação dos Gráficos',
    status: 'em-breve',
    summary: 'Transformar números em visuais claros para apresentar.',
    description:
      'Ninguém gosta de procurar respostas em uma tabela gigante. Na última fase, você vai aprender a escolher o gráfico certo e montar painéis fáceis de entender.',
    topicsPreview: [
      'Como escolher entre gráfico de colunas, barras, linhas e pizza',
      'Deixar o gráfico limpo, sem poluição visual e fácil de ler',
      'Destacar o que mais importa com títulos claros e cores certas',
      'Montar um painel visual simples (Dashboard) para acompanhar resultados',
    ],
  },
];

export const phaseById = (id: PhaseId): CoursePhase | undefined =>
  phases.find((phase) => phase.id === id);

export const phaseByOrder = (order: number): CoursePhase | undefined =>
  phases.find((phase) => phase.order === order);
