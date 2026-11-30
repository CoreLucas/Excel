export { phases, phaseById, phaseByOrder } from './phases';
export { modules, moduleById, modulesByPhase } from './modules';
export { lessons, lessonById, lessonsByModule, nextLessonOf, previousLessonOf } from './lessons';
export { exercises, exerciseById, exercisesByLesson } from './exercises';
export { projects, projectById } from './projects';
export { materials, materialById } from './materials';

export const sourceRepository = {
  name: 'Curso Completo de Excel do Básico ao Avançado',
  author: 'Wesley Victor',
  url: 'https://github.com/WV-Wesley-Victor/Curso-Completo-de-Excel-do-Basico-ao-Avancado',
  license: 'MIT',
  licenseYear: '2024',
  courseAuthors: 'Prof. Dr. Nelio Alves e Prof. Me. Bruno Arantes (Educandoweb)',
  courseUrl: 'http://educandoweb.com.br',
};

export const withBase = (href: string): string => {
  if (/^(https?:)?\/\//.test(href) || href.startsWith('#')) return href;
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${href.replace(/^\.?\//, '')}`;
};
