import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { take } from 'rxjs';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe],
  templateUrl: './product-detail.html'
})
export class ProductDetail{
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  // UI state
  loading = signal<boolean>(true);
  product = signal<Product | null>(null);
  related = signal<Product[]>([]);
  images = signal<string[]>([]);
  selectedImageIdx = signal<number>(0);

  priceFormatted = computed(() => {
    const p = this.product();
    return p ? p.price : 0;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.productService.getById(id).pipe(take(1)).subscribe({
      next: (p) => {
        this.product.set(p);
        const gallery = (p as any).images as string[] | undefined;
        const imgs = gallery && gallery.length ? gallery : [p.imageUrl];
        this.images.set(imgs);
        this.selectedImageIdx.set(0);
        this.loading.set(false);

        // Related mock: try service if exists; fall back to same category by client filter
        if (this.productService.getRelated) {
          this.productService.getRelated(p.id).pipe(take(1)).subscribe({
            next: (rels) => this.related.set(rels?.filter(r => r.id !== p.id).slice(0, 8) || []),
            error: () => this.loadRelatedFallback(p)
          });
        } else {
          this.loadRelatedFallback(p);
        }
      },
      error: () => {
        this.loading.set(false);
        this.product.set(null);
      }
    });
  }

  private loadRelatedFallback(p: Product): void {
    // Basic fallback using list() then filter by category/brand
    this.productService.list({ page: 1, pageSize: 50 }).pipe(take(1)).subscribe({
      next: (res: any) => {
        const items: Product[] = res?.items || res || [];
        const rels = items
          .filter(x => x.id !== p.id && (x.category && x.category === p.category || x.brand && x.brand === p.brand))
          .slice(0, 8);
        this.related.set(rels);
      }
    });
  }

  get selectedImage(): string | null {
    const imgs = this.images();
    const idx = this.selectedImageIdx();
    return imgs.length ? imgs[Math.max(0, Math.min(idx, imgs.length - 1))] : null;
  }

  selectImage(i: number): void {
    this.selectedImageIdx.set(i);
  }

  addToCart(): void {
    // NOTE: Wire this to your real CartService when available
    // e.g., this.cartService.addItem({ productId: this.product()!.id, qty: 1 });
    console.log('Add to cart', this.product()?.id);
    alert('Added to cart ✅');
  }

  trackById(_: number, item: Product) { return item.id; }
}
