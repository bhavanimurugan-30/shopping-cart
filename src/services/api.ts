import type { Order, Product } from '../types';
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { headers: { 'Content-Type': 'application/json', ...init?.headers }, ...init });
  if (!response.ok) throw new Error(`Request failed (${response.status}). Please check that the mock API is running.`);
  return response.json() as Promise<T>;
}
export const getProducts = () => request<Product[]>('/products');
export const getProduct = (id: string) => request<Product>(`/products/${id}`);
export const createOrder = (order: Order) => request<Order>('/orders', { method: 'POST', body: JSON.stringify(order) });
export const getOrders = () => request<Order[]>('/orders');
