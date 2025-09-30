export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: string;
  emoji: string;
}

// Mock inventory
const PRODUCTS: Product[] = [
  { id:'p1', name:'Aero ANC Headphones', price:129, rating:4.6, category:'Headphones', emoji:'🎧' },
  { id:'p2', name:'Nimbus Wireless Earbuds', price:79, rating:4.4, category:'Headphones', emoji:'🎧' },
  { id:'p3', name:'Wave 14" Ultrabook', price:899, rating:4.7, category:'Laptops', emoji:'💻' },
  { id:'p4', name:'Titan Pro 15 Gaming', price:1499, rating:4.5, category:'Gaming', emoji:'🖥️' },
  { id:'p5', name:'Coral Smartwatch 2', price:199, rating:4.2, category:'Wearables', emoji:'⌚' },
  { id:'p6', name:'Orbit Phone X', price:699, rating:4.3, category:'Smartphones', emoji:'📱' },
  { id:'p7', name:'Flex Mechanical Keyboard', price:129, rating:4.8, category:'Accessories', emoji:'⌨️' },
  { id:'p8', name:'Stream USB-C Hub', price:59, rating:4.1, category:'Accessories', emoji:'🔌' },
  { id:'p9', name:'Calm Noise Machine', price:49, rating:4.0, category:'Home Office', emoji:'🔊' },
  { id:'p10', name:'Ergo Mesh Chair', price:229, rating:4.4, category:'Home Office', emoji:'🪑' }
];

export class MockProductService {
  // PUBLIC_INTERFACE
  getRecommendations(category: string): Product[] {
    /** Returns top mock products; filters by category if provided. */
    const list = category && category !== 'All'
      ? PRODUCTS.filter(p => p.category === category)
      : PRODUCTS;
    // Sort by rating then price ascending
    return [...list].sort((a,b) => b.rating - a.rating || a.price - b.price).slice(0, 8);
  }
}
