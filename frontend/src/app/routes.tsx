import { createBrowserRouter } from 'react-router';
import Root from './Root';
import LandingPage from './pages/LandingPage';
import SearchPage from './pages/SearchPage';
import HistoryPage from './pages/HistoryPage';
import NotFoundPage from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: 'search', Component: SearchPage },
      { path: 'history', Component: HistoryPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
