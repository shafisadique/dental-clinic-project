import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Doctor {
  id: number;
  name: string;
  title: string;
  specialty: string;
  description: string;
  image: string;
  rating: number;
  experience: string;
  availability: boolean;
  skills?: string[];
}

interface FeaturedDoctor {
  name: string;
  title: string;
  credentials: string;
  description: string;
  image: string;
  experience: string;
  rating: string;
  treatments: string;
  skills: string[];
}

@Component({
  selector: 'app-about-specialists',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-specialists.html',
  styleUrl: './about-specialists.scss'
})
export class AboutSpecialists {
  // Featured doctor data
  featuredDoctor: FeaturedDoctor = {
    name: 'Dr. Ahmed Khan',
    title: 'Chief Dental Surgeon',
    credentials: 'BDS, MDS • Cosmetic & Implant Specialist',
    description: 'Dr. Ahmed Khan has successfully treated thousands of patients with advanced cosmetic dentistry, dental implants, smile makeovers and painless root canal treatments. His patient-first approach and precision have earned the trust of families for more than 15 years.',
    image: 'assets/doctor-1.png',
    experience: '7+',
    rating: '4.9/5',
    treatments: '5000+',
    skills: ['Dental Implants', 'Smile Makeover', 'Root Canal', 'Cosmetic Dentistry']
  };

  // Grid doctors
  doctors: Doctor[] = [
    {
      id: 1,
      name: 'Dr. Sarah Ali',
      title: 'Orthodontist',
      specialty: 'Orthodontist',
      description: 'Specialist in braces, Invisalign and smile correction treatments for adults and children.',
      image: 'assets/doctor-2.png',
      rating: 4.9,
      experience: '12 Years',
      availability: true
    },
    {
      id: 2,
      name: 'Dr. Ibrahim',
      title: 'Implantologist',
      specialty: 'Implantologist',
      description: 'Advanced dental implant surgery and complete full-mouth rehabilitation solutions.',
      image: 'assets/doctor-3.png',
      rating: 4.8,
      experience: '10 Years',
      availability: true
    },
    {
      id: 3,
      name: 'Dr. Ayesha Noor',
      title: 'Pediatric Dentist',
      specialty: 'Pediatric Dentist',
      description: 'Gentle and friendly dental care designed especially for children of all ages.',
      image: 'assets/doctor-4.png',
      rating: 5.0,
      experience: '8 Years',
      availability: true
    },
    {
      id: 4,
      name: 'Dr. Michael Joseph',
      title: 'Cosmetic Dentist',
      specialty: 'Cosmetic Dentist',
      description: 'Smile designing, veneers, teeth whitening and cosmetic dental restoration treatments.',
      image: 'assets/doctor-1.png',
      rating: 4.9,
      experience: '9 Years',
      availability: true
    }
  ];
}