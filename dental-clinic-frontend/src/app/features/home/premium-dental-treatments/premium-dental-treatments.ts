import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Treatment {
  title: string;
  description: string;
  image: string;
  icon: string;
  badge?: string;
}

@Component({
  selector: 'app-premium-dental-treatments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './premium-dental-treatments.html',
  styleUrl: './premium-dental-treatments.scss'
})
export class PremiumDentalTreatmentsComponent {

  treatments: Treatment[] = [
    {
      title: 'Root Canal Treatment (RCT)',
      description: 'Pain-free root canal treatment using advanced technology to save your natural teeth.',
      image: 'assets/root-canal.png',
      icon: 'fa-solid fa-tooth',
      // duration: '45–60 mins',
      badge: 'Popular'
    },
    {
      title: 'Pediatric Dentistry',
      description: 'Gentle, child-friendly dental care for kids with a comfortable environment.',
      image: 'assets/children.png',
      icon: 'fa-solid fa-child-reaching',
      // duration: 'Family Focused',
      badge: 'Recommended'
    },
    {
      title: 'Scaling & Polishing',
      description: 'Professional teeth cleaning, stain removal and polishing for a brighter smile.',
      image: 'assets/scaling.png',           // Change image name if needed
      icon: 'fa-solid fa-teeth',
    },

    {
      title: 'Dental Veneers',
      description: 'Premium porcelain veneers for a perfect, natural-looking smile transformation.',
      image: 'assets/veneers.png',
      icon: 'fa-solid fa-gem',
      // duration: '2 Visits',
      badge: 'Smile Makeover'
    },
    {
      title: 'Tooth Extraction',
      description: 'Safe and comfortable tooth removal with proper aftercare and pain management.',
      image: 'assets/extraction.png',
      icon: 'fa-solid fa-tooth',
      // duration: '30 mins'
    },
    {
      title: 'Dental Implants',
      description: 'Permanent tooth replacement with natural look and strong functionality.',
      image: 'assets/implant.png',
      icon: 'fa-solid fa-screwdriver-wrench',
      // duration: 'Multiple Visits'
    }
  ];
}