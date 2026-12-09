import { Suspense } from 'react';
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
  type RouteObject,
} from 'react-router-dom';

import RootLayout from './layouts/RootLayout';
import Spinner from './components/Spinner';
import { routes } from './routes';

const SpinnerFallback = () => (
  <div className="flex justify-center py-8 h-screen items-center">
    <Spinner />
  </div>
);

const rootElement = (
  <Suspense fallback={<SpinnerFallback />}>
    <RootLayout>
      <Outlet />
    </RootLayout>
  </Suspense>
);

// Wrap the flat `routes` array in a layout route so ScrollRestoration +
// shared chrome (header/footer) live once above every page.
const routeTree: RouteObject[] = [
  {
    element: rootElement,
    children: routes,
  },
];

// basename keeps routing correct when the site is served under a sub-path
// (the GitHub Pages project URL). It is "/" for the custom domain.
const router = createBrowserRouter(routeTree, {
  basename: import.meta.env.BASE_URL,
});

export default function App() {
  return <RouterProvider router={router} />;
}
