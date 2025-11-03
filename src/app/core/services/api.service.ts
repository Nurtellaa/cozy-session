import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  private headers() {
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }

  get<T>(endpoint: string) {
    return this.http.get<T>(`${this.base}/${endpoint}`, { headers: this.headers() });
  }

  post<T>(endpoint: string, body: unknown) {
    return this.http.post<T>(`${this.base}/${endpoint}`, body, { headers: this.headers() });
  }
}
