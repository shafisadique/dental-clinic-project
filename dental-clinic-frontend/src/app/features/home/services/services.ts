import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface Service {
  icon: string;
  title: string;
  description: string;
  link: string;
}

@Component({
  selector: 'app-services',
  imports: [RouterModule, CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class ServicesSectionComponent {
services: Service[] = [
  {
    icon: 'fa-solid fa-tooth',
    title: 'Root Canal Treatment (RCT)',
    description: 'Painless root canal therapy to save your natural teeth.',
    link: '/services/root-canal'
  },
  {
    icon: 'fa-solid fa-child',
    title: 'Pediatric Dentistry',
    description: 'Gentle and friendly dental care for children.',
    link: '/services/pediatric-dentistry'
  },
  {
    icon: 'fa-solid fa-teeth',           // ← Fixed Icon
    title: 'Scaling & Polishing',
    description: 'Professional teeth cleaning and polishing.',
    link: '/services/scaling-polishing'
  },
  {
    icon: 'fa-solid fa-gem',
    title: 'Veneers',
    description: 'Porcelain veneers for a perfect smile.',
    link: '/services/veneers'
  },
  {
    icon: 'fa-solid fa-tooth',
    title: 'Tooth Extraction',
    description: 'Safe and comfortable tooth removal.',
    link: '/services/tooth-extraction'
  },
  {
    icon: 'fa-solid fa-teeth',
    title: 'Dental Implants',
    description: 'Permanent solution for missing teeth.',
    link: '/services/dental-implants'
  }
];
} 