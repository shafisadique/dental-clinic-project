import { Injectable, Inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface LoginResponse {
  success: boolean;
  message: string;
  demo?: boolean;
  data: {
    token: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
    };
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`;

  private isBrowser: boolean;
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.restoreAuthState();   // This must run on every app start
  }

  private restoreAuthState(): void {
    if (this.isBrowser) {
      const token = localStorage.getItem('token');
      this.isLoggedInSubject.next(!!token);
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { 
      email: email.trim().toLowerCase(), 
      password 
    }).pipe(
      tap(res => {
        if (res.success && res.data?.token) {
          this.saveSession(res);
          this.isLoggedInSubject.next(true);
        }
      }),
      catchError(this.handleError)
    );
  }

  demoLogin(): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/demo-login`, {}).pipe(
      tap(res => {
        if (res.success && res.data?.token) {
          this.saveSession(res);
          this.isLoggedInSubject.next(true);
        }
      }),
      catchError(this.handleError)
    );
  }

  saveSession(res: LoginResponse): void {
    if (!this.isBrowser) return;
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
  }

  logout(): void {
    if (!this.isBrowser) return;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isLoggedInSubject.next(false);
  }

  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  get isLoggedIn$() {
    return this.isLoggedInSubject.asObservable();
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('token');
  }

  getCurrentUserData() {
    if (!this.isBrowser) return null;
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.error?.message) errorMessage = error.error.message;
    else if (error.status === 0) errorMessage = 'Cannot connect to server.';
    return throwError(() => ({ error: { message: errorMessage } }));
  }
}