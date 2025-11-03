import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { ApiService } from './api.service';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { environment } from '../../../environments/environment.development';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
  const baseUrl = environment.apiBaseUrl.replace(/\/+$/, '');

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService, ApiService, HttpClient]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should list products', (done) => {
    const mock: Product[] = [
      { id: 1, name: 'A', price: 10, image: '/img/a.jpg', description: 'desc', stock: 5, rating: 4.2 },
      { id: 2, name: 'B', price: 20, image: '/img/b.jpg', description: 'desc', stock: 0, rating: 3.8 }
    ];

    service.getProducts().subscribe(items => {
      expect(items.length).toBe(2);
      expect(items[0].name).toBe('A');
      done();
    });

    const req = httpMock.expectOne(`${baseUrl}/api/products`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('should get product detail', (done) => {
    const mock: Product = { id: 7, name: 'Z', price: 99, image: '/img/z.jpg', description: 'desc', stock: 1, rating: 5 };

    service.getProduct(7).subscribe(item => {
      expect(item.id).toBe(7);
      expect(item.name).toBe('Z');
      done();
    });

    const req = httpMock.expectOne(`${baseUrl}/api/products/7`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('should propagate error from API', (done) => {
    service.getProducts().subscribe({
      next: () => fail('should error'),
      error: (err) => {
        expect(err.status).toBe(500);
        expect(err.message).toBeTruthy();
        done();
      }
    });

    const req = httpMock.expectOne(`${baseUrl}/api/products`);
    req.flush({ message: 'Server boom' }, { status: 500, statusText: 'Server Error' });
  });
});
