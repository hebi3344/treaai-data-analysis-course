import { createBrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseLearning from './pages/CourseLearning';
import PythonPractice from './pages/PythonPractice';
import Exercise from './pages/Exercise';
import Profile from './pages/Profile';
import PracticePage from './pages/PracticePage';
import PracticeCenter from './pages/PracticeCenter';
import FinalProjectPage from './pages/FinalProjectPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/practice',
    element: <PracticeCenter />,
  },
  {
    path: '/courses',
    element: <Courses />,
  },
  {
    path: '/course/:courseId',
    element: <CourseLearning />,
  },
  {
    path: '/course/:courseId/:chapterId',
    element: <CourseLearning />,
  },
  {
    path: '/course/:courseId/:chapterId/practice',
    element: <PracticePage />,
  },
  {
    path: '/course/:courseId/final-project',
    element: <FinalProjectPage />,
  },
  {
    path: '/course/:courseId/practice',
    element: <PythonPractice />,
  },
  {
    path: '/course/:courseId/exercise',
    element: <Exercise />,
  },
  {
    path: '/profile',
    element: <Profile />,
  },
]);

export default router;
