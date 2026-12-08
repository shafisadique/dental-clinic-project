import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

interface Appointment {
  patient: string;
  service: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  avatar: string;
}

@Component({
  selector: 'app-upcoming-appointments',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './upcoming-appointments.component.html',
  styleUrls: ['./upcoming-appointments.component.scss']   // ✅ changed to .scss
})
export class UpcomingAppointmentsComponent {
  appointments: Appointment[] = [
    {
      patient: 'John Doe',
      service: 'Root Canal Treatment',        // ✅ Dental service
      time: '09:30 AM',
      status: 'Confirmed',
      avatar: 'J'
    },
    {
      patient: 'Sarah Wilson',
      service: 'Teeth Whitening',             // ✅ Dental service
      time: '10:15 AM',
      status: 'Pending',
      avatar: 'S'
    },
    {
      patient: 'Michael Brown',
      service: 'Dental Implant',              // ✅ Dental service
      time: '11:00 AM',
      status: 'Confirmed',
      avatar: 'M'
    },
    {
      patient: 'Emma Davis',
      service: 'Braces Adjustment',           // ✅ Dental service
      time: '11:45 AM',
      status: 'Cancelled',
      avatar: 'E'
    }
  ];
}