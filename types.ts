
export interface Product {
  id: string;
  name: string;
  price: string;
  priceNumber: number;
  image: string;
  description: string;
  colors: string[];
  sizes: string[];
  category: 'men' | 'women' | 'collections';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  location: string;
}

export type ViewState = 'home' | 'men' | 'women' | 'collections' | 'about' | 'checkout' | 'wishlist' | 'returns' | 'contact' | 'sustainability' | 'privacy' | 'success';
