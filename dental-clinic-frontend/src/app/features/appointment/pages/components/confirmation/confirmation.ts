import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.scss'
})
export class Confirmation {

  @Input() bookingData: any;

  @Input() isSubmitting = false;

  @Input() bookingSuccess = false;

  @Input() bookingId = '';

  @Output() onConfirm = new EventEmitter<void>();

  @Output() onBack = new EventEmitter<void>();

  confirmBooking(): void {
    this.onConfirm.emit();
  }

}