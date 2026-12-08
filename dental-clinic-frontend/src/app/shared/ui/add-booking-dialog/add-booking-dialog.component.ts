import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { BookingService, Service } from '../../../core/services/booking.service';

@Component({
  selector: 'app-add-booking-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()], // ✅ Fix DateAdapter error
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule,
  ],
  template: `
    <div class="dialog-container">
      <!-- Header -->
      <div class="dialog-header">
        <div class="header-icon">
          <mat-icon>add_circle</mat-icon>
        </div>
        <h2 class="dialog-title">New Booking</h2>
        <p class="dialog-subtitle">Add a new appointment</p>
      </div>

      <!-- Form -->
      <mat-dialog-content class="dialog-content">
        <form [formGroup]="bookingForm" class="booking-form">
          <!-- Patient Details Section -->
          <div class="form-section">
            <div class="section-title">
              <mat-icon>person</mat-icon>
              <span>Patient Information</span>
            </div>
            <div class="form-row">
              <mat-form-field appearance="outline" class="form-field">
                <mat-label>Full Name</mat-label>
                <input matInput formControlName="name" placeholder="e.g., John Doe" />
                <mat-icon matPrefix>badge</mat-icon>
                <mat-error *ngIf="bookingForm.get('name')?.hasError('required')">Name required</mat-error>
              </mat-form-field>
              <mat-form-field appearance="outline" class="form-field">
                <mat-label>Phone</mat-label>
                <input matInput formControlName="phone" placeholder="+91 9876543210" />
                <mat-icon matPrefix>phone</mat-icon>
                <mat-error *ngIf="bookingForm.get('phone')?.hasError('required')">Phone required</mat-error>
              </mat-form-field>
            </div>
            <mat-form-field appearance="outline" class="form-field full-width">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" placeholder="patient@example.com" type="email" />
              <mat-icon matPrefix>email</mat-icon>
              <mat-error *ngIf="bookingForm.get('email')?.hasError('required')">Email required</mat-error>
              <mat-error *ngIf="bookingForm.get('email')?.hasError('email')">Enter a valid email</mat-error>
            </mat-form-field>
          </div>

          <!-- Appointment Details Section -->
          <div class="form-section">
            <div class="section-title">
              <mat-icon>event_note</mat-icon>
              <span>Appointment Details</span>
            </div>
            <mat-form-field appearance="outline" class="form-field full-width">
              <mat-label>Service</mat-label>
              <mat-select formControlName="service">
                <mat-option *ngFor="let service of services" [value]="service">
                  {{ service.name }}
                </mat-option>
              </mat-select>
              <mat-icon matPrefix>medical_services</mat-icon>
              <mat-error *ngIf="bookingForm.get('service')?.hasError('required')">Service required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="form-field full-width">
              <mat-label>Date</mat-label>
              <input matInput [matDatepicker]="picker" formControlName="date" />
              <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
              <mat-datepicker #picker></mat-datepicker>
              <mat-icon matPrefix>calendar_today</mat-icon>
              <mat-error *ngIf="bookingForm.get('date')?.hasError('required')">Date required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="form-field full-width">
              <mat-label>Message (optional)</mat-label>
              <textarea matInput formControlName="message" rows="3" placeholder="Any special requests..."></textarea>
              <mat-icon matPrefix>chat</mat-icon>
            </mat-form-field>
          </div>
        </form>
      </mat-dialog-content>

      <!-- Actions -->
      <mat-dialog-actions class="dialog-actions" align="end">
        <button mat-button class="btn-cancel" (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" class="btn-submit" (click)="onSubmit()" [disabled]="bookingForm.invalid || isSubmitting">
          <mat-icon *ngIf="!isSubmitting">check_circle</mat-icon>
          <!-- <mat-spinner diameter="20" *ngIf="isSubmitting"></mat-spinner> -->
          {{ isSubmitting ? 'Saving...' : 'Save Booking' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container {
      padding: 0;
      max-width: 580px;
      min-width: 340px;
    }

    /* ── Header ── */
    .dialog-header {
      background: linear-gradient(135deg, #0A3D62 0%, #2A9D8F 100%);
      padding: 24px 28px 20px;
      border-radius: 16px 16px 0 0;
      position: relative;
      overflow: hidden;
    }
    .dialog-header::after {
      content: '';
      position: absolute;
      top: -50%;
      right: -20%;
      width: 200px;
      height: 200px;
      border-radius: 50%;
      background: rgba(255,255,255,0.06);
    }
    .header-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(255,255,255,0.15);
      border-radius: 50%;
      width: 48px;
      height: 48px;
      margin-bottom: 8px;
    }
    .header-icon mat-icon {
      color: white;
      font-size: 28px;
      width: 28px;
      height: 28px;
    }
    .dialog-title {
      color: white;
      font-size: 22px;
      font-weight: 700;
      margin: 4px 0 0 0;
      letter-spacing: -0.3px;
    }
    .dialog-subtitle {
      color: rgba(255,255,255,0.8);
      font-size: 14px;
      margin: 2px 0 0 0;
      font-weight: 400;
    }

    /* ── Content ── */
    .dialog-content {
      padding: 24px 28px 12px;
      max-height: 65vh;
      overflow-y: auto;
      margin: 0;
    }
    .booking-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .form-section {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .section-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 600;
      color: #1a2a3a;
      letter-spacing: 0.3px;
      text-transform: uppercase;
      border-bottom: 2px solid #eef2f6;
      padding-bottom: 8px;
    }
    .section-title mat-icon {
      color: #2A9D8F;
      font-size: 20px;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .form-field {
      width: 100%;
    }
    .form-field.mat-form-field {
      font-size: 14px;
    }
    .form-field .mat-icon {
      color: #94a3b8;
      margin-right: 6px;
    }
    .full-width {
      grid-column: 1 / -1;
    }

    /* ── Actions ── */
    .dialog-actions {
      padding: 8px 28px 24px;
      background: #fafbfc;
      border-top: 1px solid #eef2f6;
      border-radius: 0 0 16px 16px;
      gap: 12px;
    }
    .btn-cancel {
      color: #64748b;
      font-weight: 500;
      transition: 0.2s;
    }
    .btn-cancel:hover {
      background: #f1f5f9;
    }
    .btn-submit {
      min-width: 120px;
      border-radius: 10px;
      font-weight: 600;
      background: linear-gradient(135deg, #2A9D8F, #1e7a6f) !important;
      color: white !important;
      transition: all 0.3s ease;
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(42,157,143,0.3);
    }
    .btn-submit:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .btn-submit mat-spinner {
      display: inline-block;
      margin-right: 8px;
    }

    /* ── Dark Theme ── */
    body.dark-theme .dialog-header {
      background: linear-gradient(135deg, #0A3D62, #1e7a6f);
    }
    body.dark-theme .dialog-content {
      background: #1e293b;
    }
    body.dark-theme .section-title {
      color: #f1f5f9;
      border-color: #334155;
    }
    body.dark-theme .section-title mat-icon {
      color: #44A1A3;
    }
    body.dark-theme .dialog-actions {
      background: #1e293b;
      border-color: #334155;
    }
    body.dark-theme .btn-cancel {
      color: #94a3b8;
    }
    body.dark-theme .btn-cancel:hover {
      background: #334155;
    }
    body.dark-theme .form-field .mat-icon {
      color: #64748b;
    }
    body.dark-theme .form-field .mat-form-field-label {
      color: #94a3b8;
    }
    body.dark-theme .form-field input, 
    body.dark-theme .form-field textarea,
    body.dark-theme .form-field .mat-select-value-text {
      color: #f1f5f9;
    }

    /* ── Responsive ── */
    @media (max-width: 600px) {
      .form-row {
        grid-template-columns: 1fr;
        gap: 12px;
      }
      .dialog-content {
        padding: 16px;
      }
      .dialog-actions {
        padding: 12px 16px;
        flex-direction: column;
        align-items: stretch;
      }
      .btn-submit {
        width: 100%;
      }
      .dialog-header {
        padding: 20px;
      }
    }
  `]
})
export class AddBookingDialogComponent implements OnInit {
  bookingForm: FormGroup;
  services: Service[] = [];
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AddBookingDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.bookingForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      service: [null, Validators.required],
      date: [null, Validators.required],
      message: ['']
    });
  }

  ngOnInit(): void {
    this.bookingService.getServices().subscribe({
      next: (services) => this.services = services,
      error: () => this.snackBar.open('Failed to load services', 'Close', { duration: 3000 })
    });
  }

  onSubmit(): void {
    if (this.bookingForm.invalid) return;

    this.isSubmitting = true;
    const formValue = this.bookingForm.value;

    const bookingData = {
      patient: {
        name: formValue.name,
        phone: formValue.phone,
        email: formValue.email,
        message: formValue.message || ''
      },
      service: formValue.service,
      date: formValue.date
    };

    this.bookingService.submitBooking(bookingData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.snackBar.open('✅ Booking created successfully!', 'Close', { duration: 3000 });
        this.dialogRef.close(true); // signal refresh
      },
      error: (err) => {
        this.isSubmitting = false;
        this.snackBar.open(`❌ Failed: ${err.error?.message || 'Unknown error'}`, 'Close', { duration: 4000 });
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}