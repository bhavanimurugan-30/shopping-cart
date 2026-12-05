import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Box, Center, Spinner } from '@chakra-ui/react';
import AppProviders from './components/Provider';
const HomePage = lazy(() => import('./pages/HomePage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrdersPage = lazy(() => import('./pages/OrdersPage'));
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage'));
function PageLoader() { return <Center minH="60vh"><Spinner size="xl" color="green.600"/></Center>; }
export default function App() {
  return <AppProviders><BrowserRouter><Box minH="100vh" bg="gray.50"><Suspense fallback={<PageLoader/>}><Routes><Route path="/" element={<HomePage/>}/><Route path="/cart" element={<CartPage/>}/><Route path="/checkout" element={<CheckoutPage/>}/><Route path="/orders" element={<OrdersPage/>}/><Route path="/order-success/:id" element={<OrderSuccessPage/>}/><Route path="*" element={<HomePage/>}/></Routes></Suspense></Box></BrowserRouter></AppProviders>;
}
