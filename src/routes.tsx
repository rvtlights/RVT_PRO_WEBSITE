import { RouteObject } from 'react-router-dom';
import HomePage from './pages/index';
import ServicesPage from './pages/services';
import ContactPage from './pages/contact';
import QuotePage from './pages/quote';
import FaqPage from './pages/faq';
import ThankYouPage from './pages/thank-you';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The 404 page is tiny.
import NotFoundPage from './pages/_404';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/services',
    element: <ServicesPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '/quote',
    element: <QuotePage />,
  },
  {
    path: '/faq',
    element: <FaqPage />,
  },
  {
    path: '/thank-you',
    element: <ThankYouPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/services' | '/contact' | '/quote' | '/faq' | '/thank-you';

export type Params = Record<string, string | undefined>;
