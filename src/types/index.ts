export type ProductCategory = 'vestidos' | 'trajes' | 'accesorios' | 'zapatos';

export type RentalOption = 'venta' | 'alquiler' | 'ambos';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  rentalPrice?: number;
  rentalOption: RentalOption;
  image: string;
  images: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
  featured: boolean;
  occasion: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
  isRental: boolean;
  rentalDays?: number;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}
