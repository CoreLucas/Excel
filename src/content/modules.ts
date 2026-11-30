import type { CourseModule, PhaseId } from '../types/course';

export const modules: CourseModule[] = [
  {
    id: 'mod-1',
    phaseId: 'fase-1',
    order: 1,
    title: 'Primeiros passos e visual da planilha',
    shortTitle: 'Primeiros passos',
    description:
      'Entender como a tela funciona, digitar sem susto, deixar a tabela organizada e formatar dinheiro, datas e porcentagens.',
    sourceSection: 'Seção 1 — arquivos 00 a 06',
    lessonIds: ['1-1', '1-2', '1-3', '1-4', '1-5'],
  },
  {
    id: 'mod-2',
    phaseId: 'fase-1',
    order: 2,
    title: 'Fazendo contas sem complicação',
    shortTitle: 'Contas e fórmulas',
    description:
      'Usar o Excel como calculadora inteligente: contas que se atualizam sozinhas, como travar uma célula com $ e ligar uma aba na outra.',
    sourceSection: 'Seção 1 — arquivos 07 a 12',
    lessonIds: ['2-1', '2-2', '2-3', '2-4'],
  },
  {
    id: 'mod-3',
    phaseId: 'fase-1',
    order: 3,
    title: 'Projeto na prática: Recibo de Pagamento',
    shortTitle: 'Projeto na prática',
    description:
      'Juntar tudo o que você aprendeu montando uma folha de pagamento mensal do zero e um resumo automático do ano.',
    sourceSection: 'Seção 2 — projeto completo',
    lessonIds: ['3-1', '3-2'],
  },
  {
    id: 'mod-4',
    phaseId: 'fase-1',
    order: 4,
    title: 'Organização, listas e controle',
    shortTitle: 'Organização e controle',
    description:
      'Criar botões clicáveis, preencher datas em segundos, colorir valores automaticamente, evitar erros de digitação e imprimir sem cortar.',
    sourceSection: 'Seção 3 — arquivos 00 a 09',
    lessonIds: ['4-1', '4-2', '4-3', '4-4', '4-5'],
  },
];

export const moduleById = (id: string): CourseModule | undefined =>
  modules.find((module) => module.id === id);

export const modulesByPhase = (phaseId: PhaseId): CourseModule[] =>
  modules.filter((module) => module.phaseId === phaseId);
