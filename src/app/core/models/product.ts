export interface Product {
  id: number;
  name: string;
  price: number;          // in base currency
  image: string;          // URL or relative path
  description: string;
  stock: number;          // available units
  rating: number;         // 0..5 (avg)
  ratingCount?: number;   // total number of ratings
  category?: string;
  brand?: string;
  createdAt?: string;     // ISO date
  updatedAt?: string;     // ISO date
  // Extend as needed: tags, discount, variants, etc.
}
