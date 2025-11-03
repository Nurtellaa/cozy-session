import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl?.replace(/\/+$/, '') ?? '';

  get<T>(path: string, params?: Record<string, any>): Observable<T> {
    const url = `${this.baseUrl}/${path.replace(/^\/+/, '')}`;
    return this.http.get<T>(url, { params }).pipe(catchError(this.handleError));
  }

  post<T>(path: string, body?: unknown): Observable<T> {
    const url = `${this.baseUrl}/${path.replace(/^\/+/, '')}`;
    return this.http.post<T>(url, body).pipe(catchError(this.handleError));
  }

  put<T>(path: string, body?: unknown): Observable<T> {
    const url = `${this.baseUrl}/${path.replace(/^\/+/, '')}`;
    return this.http.put<T>(url, body).pipe(catchError(this.handleError));
  }

  delete<T>(path: string): Observable<T> {
    const url = `${this.baseUrl}/${path.replace(/^\/+/, '')}`;
    return this.http.delete<T>(url).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    const status = error.status;
    const message = (error.error && (error.error.message || error.error.detail)) || error.message || 'Unknown error';
    return throwError(() => ({ status, message }));
  }
}
