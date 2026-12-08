import { Component, OnInit, OnDestroy, ChangeDetectorRef, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

// ng-select
import { NgSelectModule } from '@ng-select/ng-select';

// Services
import { BookingService } from '../../../core/services/booking.service';
import { ConfirmDialogComponent } from '../../../shared/ui/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    NgSelectModule,
  ],
  templateUrl: './booking-detail.component.html',
  styleUrls: ['./booking-detail.component.css'],
})
export class BookingDetailComponent implements OnInit, OnDestroy {

  booking: any = null;
  isLoading = true;
  isUpdating = false;

  bookingId = '';
  selectedStatus = '';
  notes = '';

  // Reschedule
  showReschedule = false;
  newDate: Date | null = null;
  newTime = '';

  statusList = [
    { label: 'Pending', value: 'pending' },
    { label: 'Confirmed', value: 'confirmed' },
    { label: 'Completed', value: 'completed' },
    { label: 'Cancelled', value: 'cancelled' },
    { label: 'No-Show', value: 'no-show' },
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.bookingId = id;
        if (isPlatformBrowser(this.platformId)) {
          this.loadBooking();
        }
      } else {
        this.snackBar.open('❌ No booking ID provided', 'Close', { duration: 3000 });
        this.router.navigate(['/admin/bookings']);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadBooking(): void {
    this.isLoading = true;
    this.bookingService.getBooking(this.bookingId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.booking = data;
          this.selectedStatus = data.status;
          this.notes = data.notes || '';
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Load error:', err);
          this.isLoading = false;
          this.snackBar.open('❌ Booking not found', 'Close', { duration: 3000 });
          this.router.navigate(['/admin/bookings']);
        },
      });
  }

  // Updated to handle WhatsApp link
  updateStatus(status: string, reason?: string): void {
    this.isUpdating = true;

    this.bookingService.updateStatus(this.bookingId, status, reason)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          this.isUpdating = false;
          this.loadBooking();

          // Handle WhatsApp link
          if (response.whatsappLink) {
            this.snackBar.open('✅ Status updated! Opening WhatsApp...', 'Close', { duration: 4000 });
            window.open(response.whatsappLink, '_blank');
          } else {
            this.snackBar.open(`✅ Status updated to ${status}`, 'Close', { duration: 3000 });
          }
        },
        error: (err) => {
          this.isUpdating = false;
          this.snackBar.open(`❌ Failed: ${err.message || 'Unknown error'}`, 'Close', { duration: 4000 });
        },
      });
  }

  // Action Handlers
  confirmBooking(): void {
    this.openConfirmDialog(
      'Confirm Booking',
      `Confirm this appointment?`,
      () => this.updateStatus('confirmed')
    );
  }

  completeBooking(): void {
    this.openConfirmDialog('Mark as Completed', 'Complete this appointment?', () => this.updateStatus('completed'));
  }

  markAsNoShow(): void {
    this.openConfirmDialog('Mark as No-Show', 'Mark this as No-Show?', () => this.updateStatus('no-show'));
  }

  cancelBooking(): void {
    const reason = prompt('Enter cancellation reason:');
    if (reason !== null && reason.trim() !== '') {
      this.openConfirmDialog('Cancel Booking', `Cancel with reason: "${reason}"?`, () => this.updateStatus('cancelled', reason));
    }
  }

  onStatusChange(selected: any): void {
    const newStatus = selected?.value;
    if (!newStatus || newStatus === this.booking?.status) return;

    if (newStatus === 'cancelled') {
      this.cancelBooking();
    } else {
      const labels: any = { confirmed: 'Confirm', completed: 'Complete', 'no-show': 'Mark No-Show' };
      const label = labels[newStatus] || 'Update';
      this.openConfirmDialog(`${label} Booking`, `Change status to "${newStatus}"?`, () => this.updateStatus(newStatus));
    }
  }

  // Reschedule
  openRescheduleDialog(): void {
    if (!this.booking) return;
    this.showReschedule = true;
    this.newDate = new Date(this.booking.date);
    this.newTime = this.booking.time || '10:00 AM';
  }

  rescheduleBooking(): void {
    if (!this.newDate) {
      this.snackBar.open('Please select a new date', 'Close', { duration: 3000 });
      return;
    }

    this.isUpdating = true;
    this.bookingService.rescheduleBooking(this.bookingId, this.newDate, this.newTime || '')
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          this.isUpdating = false;
          this.showReschedule = false;
          this.loadBooking();

          if (response.whatsappLink) {
            window.open(response.whatsappLink, '_blank');
          }
          this.snackBar.open('✅ Booking rescheduled!', 'Close', { duration: 3000 });
        },
        error: (err) => {
          this.isUpdating = false;
          this.snackBar.open(`❌ Reschedule failed: ${err.message}`, 'Close', { duration: 4000 });
        },
      });
  }

  saveNotes(): void {
    this.isUpdating = true;
    this.bookingService.updateNotes(this.bookingId, this.notes)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.isUpdating = false;
          this.snackBar.open('✅ Notes saved!', 'Close', { duration: 2000 });
        },
        error: (err) => {
          this.isUpdating = false;
          this.snackBar.open(`❌ Failed to save notes`, 'Close', { duration: 3000 });
        },
      });
  }

  deleteBooking(): void {
    this.openConfirmDialog(
      'Delete Booking',
      'Delete this booking permanently?',
      () => {
        this.isUpdating = true;
        this.bookingService.deleteBooking(this.bookingId)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              this.snackBar.open('🗑️ Booking deleted', 'Close', { duration: 3000 });
              this.router.navigate(['/admin/bookings']);
            },
            error: (err) => {
              this.isUpdating = false;
              this.snackBar.open('❌ Delete failed', 'Close', { duration: 3000 });
            },
          });
      }
    );
  }

  private openConfirmDialog(title: string, message: string, onConfirm: () => void): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: { title, message },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) onConfirm();
    });
  }

  goBack(): void {
    this.router.navigate(['/admin/bookings']);
  }
}