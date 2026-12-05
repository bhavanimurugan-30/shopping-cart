export type Category = 'Fruits' | 'Vegetables';
export interface Product {
  id: string; name: string; price: number; unit: string; image: string;
  category: Category; description: string; inStock: boolean;
}
export interface CartItem extends Product { quantity: number }
export interface CustomerDetails { fullName: string; email: string; phone: string; address: string; city: string; pincode: string }
export interface Order {
  id?: string; orderNumber: string; items: CartItem[]; customer: CustomerDetails;
  subtotal: number; deliveryFee: number; total: number; status: 'Placed' | 'Processing' | 'Delivered'; createdAt: string;
}
