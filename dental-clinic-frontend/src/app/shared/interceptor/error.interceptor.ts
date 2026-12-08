import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Only handle 401 on the client
      if (error.status === 401 && typeof window !== 'undefined') {
        authService.logout();               // clear local storage
        router.navigate(['/admin/login']);  // SPA navigation – no full reload
      }
      return throwError(() => error);
    })
  );
};