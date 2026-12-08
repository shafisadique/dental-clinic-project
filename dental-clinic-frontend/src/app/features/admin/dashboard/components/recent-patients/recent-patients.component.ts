import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Patient {

  name: string;

  email: string;

  phone: string;

  avatar: string;

}

@Component({
  selector: 'app-recent-patients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-patients.component.html',
  styleUrls: ['./recent-patients.component.css']
})
export class RecentPatientsComponent {

  patients: Patient[] = [

    {
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1 234 567 8900',
      avatar: 'J'
    },

    {
      name: 'Emily Johnson',
      email: 'emily.j@email.com',
      phone: '+1 234 567 8901',
      avatar: 'E'
    },

    {
      name: 'Michael Brown',
      email: 'michael.b@email.com',
      phone: '+1 234 567 8902',
      avatar: 'M'
    },

    {
      name: 'Sarah Smith',
      email: 'sarah.s@email.com',
      phone: '+1 234 567 8903',
      avatar: 'S'
    }

  ];

}