import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';

export interface TimeSlot {
  time: string;
  available: boolean;
  limited?: boolean;
}

@Component({
  selector: 'app-time-selection',
  imports: [CommonModule],
  templateUrl: './time-selection.html',
  styleUrl: './time-selection.scss',
})
export class TimeSelection implements OnInit, OnChanges {
  @Input() selectedDate: Date | null = null;
  @Input() selectedTime: string | null = null;
  @Output() timeSelected = new EventEmitter<string>();
  @Output() onNext = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();

  timeSlots: TimeSlot[] = [];
  isLoading = false;   // set to false – you can enable a quick spinner if desired
  errorMessage = '';

  // ----- DUMMY WORKING HOURS -----
  private dummyWorkingHours: any = {
    monday:    { enabled: true, start: 9, end: 18 },   // 9 AM – 6 PM
    tuesday:   { enabled: true, start: 9, end: 18 },
    wednesday: { enabled: true, start: 9, end: 18 },
    thursday:  { enabled: true, start: 9, end: 18 },
    friday:    { enabled: true, start: 9, end: 18 },
    saturday:  { enabled: true, start: 9, end: 14 },   // 9 AM – 2 PM
    sunday:    { enabled: false, start: 0, end: 0 }
  };

  // ----- DUMMY BLOCKED DATES (optional) -----
  private dummyBlockedDates: string[] = [
    // '2026-07-25'  // example: uncomment to block a specific date
  ];

  ngOnInit(): void {
    if (this.selectedDate) {
      this.loadTimeSlots();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedDate'] && this.selectedDate) {
      this.loadTimeSlots();
    }
  }

  private loadTimeSlots(): void {
    if (!this.selectedDate) {
      this.timeSlots = [];
      return;
    }

    const dateKey = this.formatDateKey(this.selectedDate);

    // 1. Check blocked dates
    if (this.dummyBlockedDates.includes(dateKey)) {
      this.timeSlots = [];
      this.errorMessage = 'This date is blocked. Please select another date.';
      return;
    }

    // 2. Check working hours for this day
    const dayOfWeek = this.selectedDate.getDay(); // 0=Sun, 1=Mon, ...
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = dayNames[dayOfWeek];
    const dayConfig = this.dummyWorkingHours[dayName];
    if (!dayConfig || !dayConfig.enabled) {
      this.timeSlots = [];
      this.errorMessage = 'We are closed on this day.';
      return;
    }

    const startHour = dayConfig.start;
    const endHour = dayConfig.end;

    // 3. Generate slots every 30 minutes
    const slots: TimeSlot[] = [];
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const displayHour = hour % 12 || 12;
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayMin = String(minute).padStart(2, '0');
        const timeStr = `${displayHour}:${displayMin} ${ampm}`;
        slots.push({ time: timeStr, available: true });
      }
    }

    // 4. Simulate some bookings (unavailable slots) – deterministic pattern
    //    Based on the day of month + month, mark about 20‑30% of slots as booked.
    if (this.selectedDate) {
      const seed = this.selectedDate.getDate() + this.selectedDate.getMonth() * 31;
      slots.forEach((slot, index) => {
        // Pattern: every 4th or 5th slot is booked (approx 20‑25%)
        const isBooked = (index * 7 + seed) % 5 === 0;
        slot.available = !isBooked;
      });
    }

    this.timeSlots = slots;
    this.errorMessage = '';

    // 5. If previously selected time is now unavailable, clear it
    if (this.selectedTime) {
      const stillAvailable = this.timeSlots.some(s => s.time === this.selectedTime && s.available);
      if (!stillAvailable) {
        this.selectedTime = null;
        this.timeSelected.emit(null as any);
      }
    }
  }

  private formatDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // ----- UI helpers -----
  selectTime(slot: TimeSlot): void {
    if (!slot.available) return;
    this.selectedTime = slot.time;
    this.timeSelected.emit(slot.time);
  }

  getMorningSlots(): TimeSlot[] {
    return this.timeSlots.filter(s => {
      const hour = parseInt(s.time.split(':')[0]);
      return s.time.includes('AM') || hour < 12;
    });
  }

  getAfternoonSlots(): TimeSlot[] {
    return this.timeSlots.filter(s => {
      const hour = parseInt(s.time.split(':')[0]);
      return s.time.includes('PM') && hour >= 1 && hour < 5;
    });
  }

  getEveningSlots(): TimeSlot[] {
    return this.timeSlots.filter(s => {
      const hour = parseInt(s.time.split(':')[0]);
      return s.time.includes('PM') && hour >= 5;
    });
  }

  getFormattedDate(): string {
    if (!this.selectedDate) return '';
    return this.selectedDate.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}