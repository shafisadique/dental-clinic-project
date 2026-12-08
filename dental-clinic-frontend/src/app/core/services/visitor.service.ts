import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VisitorService {

  private apiUrl = environment.apiUrl || 'https://optical-appointment-backend.vercel.app/api';

  constructor(private http: HttpClient) { }

  recordVisit() {
    return this.http.post(`${this.apiUrl}/visitor/record`, {
      page: window.location.pathname,
      userAgent: navigator.userAgent
    }).subscribe({
      next: () => console.log('Visitor recorded'),
      error: (err) => console.log('Visitor tracking failed (non-critical)', err)
    });
  }
}