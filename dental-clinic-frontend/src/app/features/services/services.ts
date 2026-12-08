import { Component } from '@angular/core';
import { ServiceBanner } from './service-banner/service-banner';
import { QualityCare } from './quality-care/quality-care';
import { OurProcess } from './our-process/our-process';

@Component({
  selector: 'app-services',
  imports: [ServiceBanner, QualityCare, OurProcess],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {}
