import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface Service {
  _id: string;
  name: string;
  description: string;
  duration: number;
  icon: string;
  iconClass?: string;
}

export interface PatientData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export interface BookingPayload {
  service: Service;
  date: Date | null;
  patient: PatientData;
}

export interface BookingResponse {
  success: boolean;
  bookingId: string;
  message: string;
  status: string;
}

export interface AvailabilityResponse {
  workingHours: {
    sunday: { enabled: boolean; start: string; end: string };
    monday: { enabled: boolean; start: string; end: string };
    tuesday: { enabled: boolean; start: string; end: string };
    wednesday: { enabled: boolean; start: string; end: string };
    thursday: { enabled: boolean; start: string; end: string };
    friday: { enabled: boolean; start: string; end: string };
    saturday: { enabled: boolean; start: string; end: string };
  };
  blockedDates: Array<{
    date: string;
    reason?: string;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  /**
   * Get Services
   */
  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.api}/services`);
  }

  /**
   * Availability
   */
  getAvailability(): Observable<AvailabilityResponse> {
    return this.http.get<AvailabilityResponse>(
      `${this.api}/availability`
    );
  }

  /**
   * Bookings for Calendar
   */
  getBookingsForDateRange(start: string, end: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.api}/availability/bookings/range?start=${start}&end=${end}`
    );
  }

  /**
   * Create Booking
   */
  submitBooking(payload: BookingPayload): Observable<BookingResponse> {
    return this.http.post<BookingResponse>(
      `${this.api}/bookings`,
      payload
    );
  }

  getCalendarAvailability(year: number, month: number) {
    return this.http.get<any[]>(
      `${this.api}/availability/calendar?year=${year}&month=${month}`
    );
  }
}