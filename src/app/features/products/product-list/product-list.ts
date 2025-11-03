import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductList {
  /** Services via DI using `inject` to avoid TS2729 */
  private readonly productService = inject(ProductService);

  /** Raw dataset (mock for now; swap with HTTP when API is ready) */
  readonly allProducts = signal<Product[]>(this.productService.getAll());

  /** Filters (client-side) */
  readonly text = signal<string>('');        // text search (name/description/brand)
  readonly category = signal<string>('');    // empty = all categories

  /** Pagination state (client-side) */
  readonly pageSize = signal<number>(12);
  readonly page = signal<number>(1);

  /** Distinct categories (derived) */
  readonly categories = computed<string[]>(() => {
    const set = new Set(this.allProducts().map(p => p.category).filter(Boolean) as string[]);
    return Array.from(set).sort();
  });

  /** Apply filters */
  readonly filtered = computed<Product[]>(() => {
    const q = this.text().trim().toLowerCase();
    const cat = this.category();

    return this.allProducts().filter(p => {
      const matchesText =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.brand?.toLowerCase().includes(q) ?? false);

    const matchesCat = !cat || p.category === cat;
    return matchesText && matchesCat;
    });
  });

  /** Pagination derived values */
  readonly totalItems = computed<number>(() => this.filtered().length);
  readonly totalPages = computed<number>(() => Math.max(1, Math.ceil(this.totalItems() / this.pageSize())));
  readonly paged = computed<Product[]>(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.filtered().slice(start, start + this.pageSize());
  });

  /** Keep page in range whenever filters change */
  private _autoClampPage = effect(() => {
    const _ = this.filtered().length; // re-run when filtered changes
    if (this.page() > this.totalPages()) this.page.set(1);
  });

  /** Placeholder: wire up to CartService when available */
  onAddToCart(p: Product) {
    if (p.stock === 0) return;
    console.log('Add to cart:', p.id, p.name);
    // TODO: inject CartService and call cart.add(p)
  }

  nextPage() {
    if (this.page() < this.totalPages()) this.page.update(n => n + 1);
  }

  prevPage() {
    if (this.page() > 1) this.page.update(n => n - 1);
  }

  clearFilters() {
    this.text.set('');
    this.category.set('');
    this.page.set(1);
  }

  trackById(_i: number, p: Product) { return p.id; }
}
