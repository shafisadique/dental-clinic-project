import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-appointment-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment-summary.html',
  styleUrl: './appointment-summary.scss'
})
export class AppointmentSummary {

  @Input() bookingData: any;

}