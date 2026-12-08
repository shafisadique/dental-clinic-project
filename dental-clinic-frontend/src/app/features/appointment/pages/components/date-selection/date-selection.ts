import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-date-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './date-selection.html',
  styleUrl: './date-selection.scss'
})
export class DateSelection implements OnInit {

  private bookingService = inject(BookingService);

  @Input() selectedDate: Date | null = null;

  @Output() dateSelected = new EventEmitter<Date>();
  @Output() onNext = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();

  currentMonth = new Date().getMonth();
  currentYear = new Date().getFullYear();

  daysInMonth: number[] = [];
  firstDayOfMonth = 0;

  today = new Date();

  dailyLimit = 20;

  blockedDates = new Set<string>();

  isLoading = true;

  ngOnInit(): void {
    this.generateCalendar();
    this.loadAvailability();
  }

  loadAvailability(): void {

    this.isLoading = true;

    this.bookingService.getAvailability().subscribe({

      next: (res: any) => {

        this.dailyLimit = res.dailyLimit || 20;

        this.blockedDates.clear();

        if (res.blockedDates?.length) {

          res.blockedDates.forEach((item: any) => {

            const key = this.formatDateKey(new Date(item.date));

            this.blockedDates.add(key);

          });

        }

        this.isLoading = false;

      },

      error: (err) => {

        console.error(err);

        this.isLoading = false;

      }

    });

  }

  generateCalendar(): void {

    const first = new Date(this.currentYear, this.currentMonth, 1);

    this.firstDayOfMonth = first.getDay();

    const total = new Date(
      this.currentYear,
      this.currentMonth + 1,
      0
    ).getDate();

    this.daysInMonth = Array.from({ length: total }, (_, i) => i + 1);

  }

  previousMonth(): void {

    if (this.currentMonth === 0) {

      this.currentMonth = 11;

      this.currentYear--;

    } else {

      this.currentMonth--;

    }

    this.generateCalendar();

  }

  nextMonth(): void {

    if (this.currentMonth === 11) {

      this.currentMonth = 0;

      this.currentYear++;

    } else {

      this.currentMonth++;

    }

    this.generateCalendar();

  }

  isToday(day: number): boolean {

    const d = new Date(this.currentYear, this.currentMonth, day);

    return d.toDateString() === this.today.toDateString();

  }

  isSelected(day: number): boolean {

    if (!this.selectedDate) return false;

    return (
      this.selectedDate.getFullYear() === this.currentYear &&
      this.selectedDate.getMonth() === this.currentMonth &&
      this.selectedDate.getDate() === day
    );

  }

  getAvailability(day: number): 'available' | 'unavailable' {

    const date = new Date(this.currentYear, this.currentMonth, day);

    if (date < new Date(new Date().setHours(0, 0, 0, 0))) {

      return 'unavailable';

    }

    const key = this.formatDateKey(date);

    if (this.blockedDates.has(key)) {

      return 'unavailable';

    }

    return 'available';

  }

  selectDate(day: number): void {

    if (this.getAvailability(day) === 'unavailable') return;

    const date = new Date(this.currentYear, this.currentMonth, day);

    this.selectedDate = date;

    this.dateSelected.emit(date);

  }

  private formatDateKey(date: Date): string {

    return date.toISOString().split('T')[0];

  }

  getMonthName(): string {

    return new Date(
      this.currentYear,
      this.currentMonth
    ).toLocaleString('default', {
      month: 'long'
    });

  }

}