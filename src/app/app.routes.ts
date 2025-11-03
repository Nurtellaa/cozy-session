import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProductList } from './features/products/product-list/product-list';
import { Login } from './features/auth/login/login';


export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home),
    title: 'Home'
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./features/products/product-list/product-list').then(m => m.ProductList),
    title: 'Products'
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/products/product-detail/product-detail').then(m => m.ProductDetail),
    title: 'Product detail'
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart/cart').then(m => m.Cart),
    title: 'Cart'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then(m => m.Login),
    title: 'Login'
  },
  // Opcional: páginas estáticas si las tienes
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.About),
    title: 'About'
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then(m => m.Contact),
    title: 'Contact'
  },
  // Wildcard
  {
    path: '**',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  }
];
