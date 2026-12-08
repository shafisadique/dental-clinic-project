import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface Service {
  _id: string;
  name: string;
  description: string;
  duration: number;
  icon: string;
  iconClass?: string;
  isActive?: boolean;
}

@Component({
  selector: 'app-service-selection',
  imports: [CommonModule],
  templateUrl: './service-selection.html',
  styleUrl: './service-selection.scss',
})
export class ServiceSelection {
  @Input() services: Service[] = [];
  @Input() selectedService: Service | null = null;
  @Output() serviceSelected = new EventEmitter<Service>();
  @Output() onNext = new EventEmitter<void>();

  selectService(service: Service): void {
    this.selectedService = service;
    this.serviceSelected.emit(service);
  }
  trackByService(index: number, service: Service): string {
    return service._id;
  }
}
