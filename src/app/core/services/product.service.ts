import { Injectable, signal } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product';

/**
 * In-memory ProductService for front-end development.
 * Exposes list(), getById() and getRelated() as Observables to match UI components.
 */
@Injectable({ providedIn: 'root' })
export class ProductService {

  // Seed data
  private readonly _products = signal<Product[]>([
    {
      id: 'p-001',
      name: 'Wireless Headphones',
      description: 'Over-ear, noise-cancelling',
      price: 129.99,
      imageUrl: '/assets/products/headphones.jpg',
      stock: 12,
      rating: 4.5,
      ratingCount: 241,
      category: 'Audio',
      brand: 'SoundMax',
      createdAt: '2025-07-12T10:25:00Z',
      updatedAt: '2025-10-03T09:00:00Z'
    },
    {
      id: 'p-002',
      name: 'Mechanical Keyboard',
      description: 'Hot-swappable switches',
      price: 89.9,
      imageUrl: '/assets/products/keyboard.jpg',
      stock: 0,
      rating: 4.2,
      ratingCount: 118,
      category: 'Peripherals',
      brand: 'KeyCraft',
      createdAt: '2025-06-02T14:00:00Z',
      updatedAt: '2025-09-22T08:45:00Z'
    },
    {
      id: 'p-003',
      name: '4K Monitor',
      description: '27-inch IPS',
      price: 299.0,
      imageUrl: '/assets/products/monitor.jpg',
      stock: 8,
      rating: 4.7,
      ratingCount: 354,
      category: 'Displays',
      brand: 'ViewPro',
      createdAt: '2025-05-18T12:00:00Z',
      updatedAt: '2025-08-25T12:30:00Z'
    },
    {
      id: 'p-004',
      name: 'USB-C Hub',
      description: '7-in-1 multiport',
      price: 39.99,
      imageUrl: '/assets/products/hub.jpg',
      stock: 42,
      rating: 4.1,
      ratingCount: 67,
      category: 'Peripherals',
      brand: 'Portify',
      createdAt: '2025-03-10T09:00:00Z',
      updatedAt: '2025-07-01T15:10:00Z'
    },
    {
      id: 'p-005',
      name: 'Bluetooth Speaker',
      description: 'Portable, waterproof',
      price: 59.99,
      imageUrl: '/assets/products/speaker.jpg',
      stock: 25,
      rating: 4.3,
      ratingCount: 190,
      category: 'Audio',
      brand: 'WaveBox',
      createdAt: '2025-04-05T11:40:00Z',
      updatedAt: '2025-09-05T11:40:00Z'
    }
  ]);

  /** Public readonly signal if you need it somewhere else */
  products = this._products.asReadonly();

  /** Legacy helper if you used it elsewhere */
  getAll(): Product[] { return this._products(); }

  /**
   * List products with optional filters/pagination.
   * Returns { items, total, page, pageSize } to be flexible with grids.
   */
  list(params?: {
    page?: number;
    pageSize?: number;
    query?: string;
    category?: string;
    brand?: string;
  }): Observable<{ items: Product[]; total: number; page: number; pageSize: number }> {
    const { page = 1, pageSize = 20, query, category, brand } = params || {};
    const all = this._products();

    // Basic filtering
    let filtered = all;
    if (query && query.trim()) {
      const q = query.trim().toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.brand?.toLowerCase().includes(q) ?? false) ||
        (p.category?.toLowerCase().includes(q) ?? false)
      );
    }
    if (category) filtered = filtered.filter(p => p.category === category);
    if (brand) filtered = filtered.filter(p => p.brand === brand);

    // Pagination
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return of({ items, total: filtered.length, page, pageSize });
  }

  /**
   * Get a product by id.
   */
  getById(id: string): Observable<Product> {
    const item = this._products().find(p => p.id === id);
    return item ? of(item) : throwError(() => new Error('Product not found'));
  }

  /**
   * Related products by category or brand (excluding the same id).
   * Limit defaults to 8.
   */
  getRelated(id: string, limit = 8): Observable<Product[]> {
    const all = this._products();
    const current = all.find(p => p.id === id);
    if (!current) return of([]);

    const related = all
      .filter(p =>
        p.id !== id &&
        ((current.category && p.category === current.category) ||
         (current.brand && p.brand === current.brand))
      )
      .slice(0, limit);

    // If none by cat/brand, fall back to “most popular” (rating)
    const fallback = related.length ? related : all.filter(p => p.id !== id).sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).slice(0, limit);

    return of(fallback);
  }

  // --- (Optional) mutators you might want later for demos ---

  add(product: Product): Observable<Product> {
    this._products.update(arr => [product, ...arr]);
    return of(product);
  }

  update(product: Product): Observable<Product> {
    this._products.update(arr => arr.map(p => p.id === product.id ? product : p));
    return of(product);
  }

  remove(id: string): Observable<void> {
    this._products.update(arr => arr.filter(p => p.id !== id));
    return of(void 0);
  }
}
