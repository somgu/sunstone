import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  redirect,
} from '@tanstack/react-router';
import { WishList } from './pages/WishList/WishList';
import { SearchBooks } from './pages/SearchBooks/SearchBooks';
import { RootLayout } from './layouts/RootLayout';

const rootRoute = createRootRoute({
  component: () => <RootLayout />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/search' });
  },
});

const SearchBooksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/search',
  component: SearchBooks,
});

const WishlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/wishlist',
  component: WishList,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  SearchBooksRoute,
  WishlistRoute,
]);

const router = createRouter({ routeTree });

function App() {
  return <RouterProvider router={router} />;
}

export default App;
