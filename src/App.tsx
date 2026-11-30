import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { PhasePage } from './pages/PhasePage';
import { LessonPage } from './pages/LessonPage';
import { ExercisesPage } from './pages/ExercisesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectPage } from './pages/ProjectPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { SourcesPage } from './pages/SourcesPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<DashboardPage />} />
      <Route path="fase-1" element={<PhasePage phaseId="fase-1" />} />
      <Route path="fase-2" element={<PhasePage phaseId="fase-2" />} />
      <Route path="fase-3" element={<PhasePage phaseId="fase-3" />} />
      <Route path="fase-4" element={<PhasePage phaseId="fase-4" />} />
      <Route path="trilha" element={<PhasePage phaseId="fase-1" />} />
      <Route path="aula/:lessonId" element={<LessonPage />} />
      <Route path="exercicios" element={<ExercisesPage />} />
      <Route path="projetos" element={<ProjectsPage />} />
      <Route path="projetos/:projectId" element={<ProjectPage />} />
      <Route path="materiais" element={<MaterialsPage />} />
      <Route path="fontes" element={<SourcesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
