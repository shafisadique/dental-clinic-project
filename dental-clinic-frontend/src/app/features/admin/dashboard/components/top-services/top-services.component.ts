import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {

  name: string;

  value: number;

  color: string;

  icon: string;

}

@Component({
  selector: 'app-top-services',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './top-services.component.html',
  styleUrls: ['./top-services.component.css']
})
export class TopServicesComponent {

  selectedPeriod = 'This Month';

  services: Service[] = [

    {
      name: 'Eye Test',
      value: 45,
      color: '#25B5B3',
      icon: '👁️'
    },

    {
      name: 'Frame Selection',
      value: 32,
      color: '#3B82F6',
      icon: '🟦'
    },

    {
      name: 'Contact Lens Consultation',
      value: 18,
      color: '#8B5CF6',
      icon: '🟪'
    },

    {
      name: 'Kids Eye Checkup',
      value: 12,
      color: '#F59E0B',
      icon: '🟨'
    },

    {
      name: 'Other Services',
      value: 8,
      color: '#CBD5E1',
      icon: '⚪'
    }

  ];

  get maxValue(): number {

    return Math.max(...this.services.map(s => s.value));

  }

}