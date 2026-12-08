// booking.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Service {
  _id: string;
  name: string;
  description: string;
  duration: number;
  icon: string;
  iconClass?: string;
  isActive?: boolean;
}

export interface PatientData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ---------- Public routes ----------
  submitBooking(bookingData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/bookings`, bookingData);
  }

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services`);
  }

  // ---------- Admin routes ----------
  getBookings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/bookings`);
  }

  getBooking(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/bookings/${id}`);
  }

  /**
   * Update booking status – with optional cancellation reason.
   */
  updateStatus(id: string, status: string, cancellationReason?: string): Observable<any> {
    const payload: any = { status };
    if (cancellationReason) {
      payload.cancellationReason = cancellationReason;
    }
    return this.http.patch<any>(`${this.apiUrl}/bookings/${id}/status`, payload);
  }

  /**
   * Update admin notes.
   */
  updateNotes(id: string, notes: string): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/bookings/${id}/notes`, { notes });
  }

  /**
   * Reschedule booking – new date and time.
   */
  rescheduleBooking(id: string, date: Date, time: string): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/bookings/${id}`, { date, time });
  }

  /**
   * Delete booking permanently.
   */
  deleteBooking(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/bookings/${id}`);
  }
}