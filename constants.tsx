
import { Product, Testimonial } from './types';

export const COLORS = {
  primary: '#0B0B0D',
  accentOrange: '#FF6B00',
  accentNeon: '#A3FF00',
  mutedGray: '#A0A0A0'
};

const ALL_SIZES = ['36', '37', '38', '39', '40', '41'];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Urban Flex Runner',
    price: '₦59,000',
    priceNumber: 59000,
    description: 'Lightweight comfort meets street style',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    colors: ['#FF6B00', '#000000', '#FFFFFF'],
    sizes: ['38', '39', '40', '41'],
    category: 'men'
  },
  {
    id: '2',
    name: 'Neon Velocity X',
    price: '₦72,500',
    priceNumber: 72500,
    description: 'Engineered for high-intensity movement',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800',
    colors: ['#A3FF00', '#333333'],
    sizes: ['40', '41'],
    category: 'men'
  },
  {
    id: '3',
    name: 'Midnight Phantom',
    price: '₦65,000',
    priceNumber: 65000,
    description: 'Sleek stealth design with max cushion',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    colors: ['#0B0B0D', '#555555'],
    sizes: ['36', '37', '38', '39'],
    category: 'collections'
  },
  {
    id: '4',
    name: 'Skyline Boost',
    price: '₦68,000',
    priceNumber: 68000,
    description: 'The ultimate daily commuter sneaker',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800',
    colors: ['#FFFFFF', '#007AFF'],
    sizes: ['36', '37', '38'],
    category: 'women'
  },
  {
    id: '5',
    name: 'Aero Glow Female',
    price: '₦55,000',
    priceNumber: 55000,
    description: 'Breathtakingly light, strikingly bold',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800',
    colors: ['#FF6B00', '#000000'],
    sizes: ['36', '37'],
    category: 'women'
  },
  {
    id: '6',
    name: 'Titan Core Elite',
    price: '₦85,000',
    priceNumber: 85000,
    description: 'Heavy duty performance for the elite',
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=800',
    colors: ['#333', '#999'],
    sizes: ['41'],
    category: 'men'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Chidi O.',
    text: 'Super comfortable and stylish. I get compliments every time I wear them.',
    rating: 5,
    location: 'Lagos'
  },
  {
    id: '2',
    name: 'Sarah J.',
    text: 'The quality is unmatched. These are my go-to sneakers for every occasion.',
    rating: 5,
    location: 'London'
  },
  {
    id: '3',
    name: 'Ahmed K.',
    text: 'Finally a sneaker that actually feels like walking on air. Worth every kobo.',
    rating: 4.8,
    location: 'Abuja'
  }
];
