import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { tap } from 'rxjs/operators';

interface LoginResponse { access: string; refresh: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);

  login(payload: { username: string; password: string }) {
    return this.api.post<LoginResponse>('auth/login/', payload).pipe(
      tap(res => {
        localStorage.setItem('accessToken', res.access);
        localStorage.setItem('refreshToken', res.refresh);
      })
    );
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  isAuth() { return !!localStorage.getItem('accessToken'); }
}

