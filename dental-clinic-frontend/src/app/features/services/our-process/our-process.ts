import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}
interface ProcessBanner{
  title:string;
  subtitle:string;
  description:string;
  image:string;
  button:string;
}



@Component({
  selector: 'app-our-process',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-process.html',
  styleUrl: './our-process.scss'
})
export class OurProcess {

  steps: ProcessStep[] = [

    {
      number: '01',
      title: 'Book Appointment',
      description: 'Choose a convenient date and schedule your dental consultation online or by phone.',
      icon: 'fa-solid fa-calendar-check'
    },

    {
      number: '02',
      title: 'Dental Checkup',
      description: 'Our experienced dentist performs a complete oral examination using modern technology.',
      icon: 'fa-solid fa-user-doctor'
    },

    {
      number: '03',
      title: 'Treatment Plan',
      description: 'Receive a personalized treatment plan with transparent pricing and expert recommendations.',
      icon: 'fa-solid fa-notes-medical'
    },

    {
      number: '04',
      title: 'Healthy Smile',
      description: 'Complete your treatment and leave with a confident, healthy and beautiful smile.',
      icon: 'fa-solid fa-face-smile'
    }

  ];
banners: ProcessBanner[] = [

{
    title:'Book Your',
    subtitle:'Dental Appointment',
    description:'Schedule your visit with our experienced dentists for comprehensive oral care.',
    image:'assets/dentel-banner1.png',
    button:'Book Now'
},

{
    title:'Emergency',
    subtitle:'Dental Care',
    description:'Immediate treatment for dental pain, broken teeth and urgent oral emergencies.',
    image:'assets/emergencycare.png',
    button:'Call Now'
}

];
  
}