import { createBrowserRouter } from 'react-router';
import Dashboard from './pages/Dashboard';
import Subject from './pages/Subject';
import Lesson from './pages/Lesson';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Dashboard,
  },
  {
    path: '/subject/:subjectId',
    Component: Subject,
  },
  {
    path: '/subject/:subjectId/topic/:topicId/lesson/:lessonId',
    Component: Lesson,
  },
  {
    path: '*',
    Component: () => (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-neutral-900 mb-2">404</h1>
          <p className="text-neutral-600 mb-4">Página não encontrada</p>
          <a href="/" className="text-blue-600 hover:underline">
            Voltar para o início
          </a>
        </div>
      </div>
    ),
  },
]);
