import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface PatientData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-details.html',
  styleUrl: './patient-details.scss'
})
export class PatientDetails {

  @Input() patientData: PatientData = {
    name: '',
    phone: '',
    email: '',
    message: ''
  };

  @Output() patientDataChange = new EventEmitter<PatientData>();
  @Output() onNext = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();

  submitted = false;

  get isValid(): boolean {
    return (
      this.patientData.name.trim().length > 0 &&
      this.patientData.phone.trim().length > 0 &&
      this.patientData.email.trim().length > 0 &&
      this.patientData.email.includes('@')
    );
  }

  submitDetails(): void {

    this.submitted = true;

    if (!this.isValid) {
      return;
    }

    // VERY IMPORTANT
    this.patientDataChange.emit(this.patientData);

    this.onNext.emit();
  }

}