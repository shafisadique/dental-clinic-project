import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Subject, takeUntil } from 'rxjs';
import { CardComponent } from '../../../shared/ui/card.component';
import { environment } from '../../../../environments/environment';

export interface CalendarDay {
  date: Date;
  day: number;
  isToday: boolean;
  isCurrentMonth: boolean;
  bookings: any[];
  hasBookings: boolean;
}

@Component({
  selector: 'app-calendar-view',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    CardComponent
  ],
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css']
})
export class CalendarViewComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();

  readonly apiUrl = environment.apiUrl;

  today = new Date();
  currentYear = this.today.getFullYear();
  currentMonth = this.today.getMonth();

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  calendarDays: CalendarDay[] = [];
  selectedDayBookings: any[] = [];
  selectedDayDate: Date | null = null;

  isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.generateCalendar();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get currentMonthName(): string {
    return new Date(this.currentYear, this.currentMonth)
      .toLocaleString('default', { month: 'long' });
  }

  generateCalendar(): void {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
    const previousMonthDays = new Date(this.currentYear, this.currentMonth, 0).getDate();
    const daysInMonth = lastDay.getDate();
    const startDay = firstDay.getDay();

    const days: CalendarDay[] = [];

    // Previous month
    for (let i = startDay - 1; i >= 0; i--) {
      const date = new Date(this.currentYear, this.currentMonth - 1, previousMonthDays - i);
      days.push({
        date,
        day: date.getDate(),
        isToday: false,
        isCurrentMonth: false,
        bookings: [],
        hasBookings: false
      });
    }

    // Current month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(this.currentYear, this.currentMonth, i);
      days.push({
        date,
        day: i,
        isToday: date.toDateString() === this.today.toDateString(),
        isCurrentMonth: true,
        bookings: [],
        hasBookings: false
      });
    }

    // Next month
    while (days.length < 42) {
      const nextDay = days.length - (startDay + daysInMonth) + 1;
      const date = new Date(this.currentYear, this.currentMonth + 1, nextDay);
      days.push({
        date,
        day: nextDay,
        isToday: false,
        isCurrentMonth: false,
        bookings: [],
        hasBookings: false
      });
    }

    this.calendarDays = days;
    this.loadBookings();
  }

  loadBookings(): void {
    const start = new Date(this.currentYear, this.currentMonth, 1).toISOString().split('T')[0];
    const end = new Date(this.currentYear, this.currentMonth + 1, 0).toISOString().split('T')[0];

    this.http.get<any[]>(`${this.apiUrl}/bookings?start=${start}&end=${end}`).subscribe({
      next: (bookings) => {
        const map = new Map<string, any[]>();

        bookings.forEach(b => {
          const key = new Date(b.date).toISOString().split('T')[0];
          if (!map.has(key)) map.set(key, []);
          map.get(key)!.push(b);
        });

        this.calendarDays = this.calendarDays.map(day => {
          const key = day.date.toISOString().split('T')[0];
          const dayBookings = map.get(key) || [];
          return {
            ...day,
            bookings: dayBookings,
            hasBookings: dayBookings.length > 0
          };
        });
      },
      error: (err) => {
        console.error('Failed to load bookings', err);
      }
    });
  }

  previousMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.clearSelection();
    this.generateCalendar();
  }

  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.clearSelection();
    this.generateCalendar();
  }

  goToToday(): void {
    this.currentYear = this.today.getFullYear();
    this.currentMonth = this.today.getMonth();
    this.clearSelection();
    this.generateCalendar();
  }

  onDayClick(day: CalendarDay): void {
    if (day.isCurrentMonth && day.hasBookings) {
      this.selectedDayDate = day.date;
      this.selectedDayBookings = day.bookings;
    } else {
      this.clearSelection();
    }
  }

  private clearSelection(): void {
    this.selectedDayBookings = [];
    this.selectedDayDate = null;
  }
}