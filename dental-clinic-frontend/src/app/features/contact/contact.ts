import { Component } from '@angular/core';
import { ContactHero } from './contact-hero/contact-hero';
import { ContactInfo } from './contact-info/contact-info';
import { ContactForm } from './contact-form/contact-form';

@Component({
  selector: 'app-contact',
  imports: [ContactHero, ContactInfo,ContactForm],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {}
