import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = inject(ApiService);

  getProducts(): Observable<Product[]> {
    // Backend expected to return an array of Product
    return this.api.get<Product[]>('/api/products').pipe(
      map(items => items ?? [])
    );
  }

  getProduct(id: number | string): Observable<Product> {
    return this.api.get<Product>(`/api/products/${id}`);
  }
}
