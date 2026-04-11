import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WishlistProvider } from './contexts/WishlistContext';

const client = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={client}>
    <WishlistProvider>
      <App />
    </WishlistProvider>
  </QueryClientProvider>
);
