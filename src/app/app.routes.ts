import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProductList } from './features/products/product-list/product-list';
import { Login } from './features/auth/login/login';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: ProductList},
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' },
];
