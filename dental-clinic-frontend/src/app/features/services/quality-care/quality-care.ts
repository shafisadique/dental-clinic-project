import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface Service {
  title: string;
  description: string;
  image: string;
  icon: string;
}

@Component({
  selector: 'app-quality-care',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quality-care.html',
  styleUrl: './quality-care.scss',
})
export class QualityCare {

  services: Service[] = [
    {
      title: 'Root Canal Treatment (RCT)',
      description: 'Pain-free root canal treatments using advanced technology to save your natural teeth.',
      image: 'assets/root-canal.png',
      icon: 'fa-solid fa-tooth'
    },
    {
      title: 'Pediatric Dentistry',
      description: "Gentle and friendly dental care specially designed for children in a comfortable environment.",
      image: 'assets/children.png',
      icon: 'fa-solid fa-child'
    },
    {
      title: 'Scaling & Polishing',
      description: 'Professional teeth cleaning, stain removal, and polishing for a brighter, healthier smile.',
      image: 'assets/scaling.png',
      icon: 'fa-solid fa-teeth'
    },
    {
      title: 'Dental Veneers',
      description: 'Premium porcelain veneers for smile makeover, gap closure, and aesthetic improvement.',
      image: 'assets/veneers.png',
      icon: 'fa-solid fa-gem'
    },
    {
      title: 'Tooth Extraction',
      description: 'Safe and comfortable tooth removal with proper aftercare and pain management.',
      image: 'assets/extraction.png',
      icon: 'fa-solid fa-tooth'
    },

    // Other important services
    {
      title: 'Dental Implants',
      description: 'Permanent tooth replacement with natural look and strong functionality.',
      image: 'assets/implantd.png',
      icon: 'fa-solid fa-screwdriver-wrench'
    },
    {
      title: 'Teeth Whitening',
      description: 'Professional whitening treatments for a naturally brighter and confident smile.',
      image: 'assets/whitening.png',
      icon: 'fa-solid fa-star'
    },
    {
      title: 'General Dentistry',
      description: 'Routine checkups, cleanings, fillings and preventive dental care for the whole family.',
      image: 'assets/general.png',
      icon: 'fa-solid fa-tooth'
    }
  ];

}