import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from '../app/store';
import { ShopProvider } from '../context/ShopContext';
import type { ReactNode } from 'react';
const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } });
export default function AppProviders({ children }: { children: ReactNode }) {
  return <ChakraProvider value={defaultSystem}><ReduxProvider store={store}><QueryClientProvider client={queryClient}><ShopProvider>{children}</ShopProvider></QueryClientProvider></ReduxProvider></ChakraProvider>;
}
