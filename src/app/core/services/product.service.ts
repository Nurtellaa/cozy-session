import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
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

  products = this._products.asReadonly();
  static products: any;
  getAll(): Product[] { return this._products(); }
}
