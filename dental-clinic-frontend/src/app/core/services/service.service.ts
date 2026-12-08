// features/admin/service-management/service.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Service {
  _id?: string;
  name: string;
  description?: string;
  duration: number;
  icon?: string;
  iconClass?: string;
  isActive?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  
private apiUrl = `${environment.apiUrl}/services`;

  constructor(private http: HttpClient) {}

  // Public
  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(this.apiUrl);
  }

  // Admin
  getAllServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/admin`);
  }

  getService(id: string): Observable<Service> {
    return this.http.get<Service>(`${this.apiUrl}/${id}`);
  }

  createService(service: Service): Observable<any> {
    return this.http.post(this.apiUrl, service);
  }

  updateService(id: string, service: Service): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, service);
  }

  deleteService(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}