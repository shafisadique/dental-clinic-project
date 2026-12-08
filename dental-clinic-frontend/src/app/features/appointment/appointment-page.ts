  import { CommonModule } from '@angular/common';
  import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
  import { FormsModule } from '@angular/forms';

  import { BookingService, PatientData, Service } from './pages/services/booking.service';

  import { AppointmentHero } from './appointment-hero/appointment-hero';
  import { StepperComponent } from './pages/shared/ui/stepper/stepper';
  import { AppointmentSummary } from './pages/components/appointment-summary/appointment-summary';
  import { ServiceSelection } from './pages/components/service-selection/service-selection';
  import { DateSelection } from './pages/components/date-selection/date-selection';
  import { PatientDetails } from './pages/components/patient-details/patient-details';
  import { Confirmation } from './pages/components/confirmation/confirmation';

  @Component({
    selector: 'app-appointment-page',
    standalone: true,
    imports: [
      CommonModule,
      FormsModule,
      AppointmentHero,
      StepperComponent,
      AppointmentSummary,
      ServiceSelection,
      DateSelection,
      PatientDetails,
      Confirmation
    ],
    templateUrl: './appointment-page.html',
    styleUrls: ['./appointment-page.scss']
  })
  export class AppointmentPageComponent implements OnInit {

    private bookingService = inject(BookingService);
    private cdr = inject(ChangeDetectorRef);

    currentStep = 1;

    steps = [
      { label: 'Service' },
      { label: 'Date' },
      { label: 'Details' },
      { label: 'Confirm' }
    ];

    services: Service[] = [];

    isLoadingServices = true;
    isSubmitting = false;

    bookingError = '';
    bookingSuccess = false;
    bookingId = '';

    bookingData = {
      service: null as Service | null,
      date: null as Date | null,
      patient: {
        name: '',
        phone: '',
        email: '',
        message: ''
      } as PatientData
    };

    ngOnInit(): void {
      this.loadServices();
    }

    /**
     * Load Services
     */
    loadServices(): void {

      this.isLoadingServices = true;
      this.bookingError = '';

      this.bookingService.getServices().subscribe({

        next: (services) => {
            console.log('Services:', services);
          this.services = services;
          this.isLoadingServices = false;

          this.cdr.detectChanges();
        },

        error: (err) => {

          console.error(err);

          this.isLoadingServices = false;
          this.bookingError = 'Unable to load services. Please refresh the page.';

          this.cdr.detectChanges();
        }

      });

    }

    /**
     * Next Step
     */
    nextStep(): void {

      if (this.currentStep < 4) {

        this.currentStep++;

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

        this.cdr.detectChanges();

      }

    }

    /**
     * Previous Step
     */
    previousStep(): void {

      if (this.currentStep > 1) {

        this.currentStep--;

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

        this.cdr.detectChanges();

      }

    }

    /**
     * Service Selected
     */
    onServiceSelected(service: Service): void {

      this.bookingData = {
        ...this.bookingData,
        service
      };

      this.cdr.detectChanges();

    }

    /**
     * Date Selected
     */
    onDateSelected(date: Date): void {

      this.bookingData = {
        ...this.bookingData,
        date
      };

      this.cdr.detectChanges();

    }

    /**
     * Patient Details
     */
    onPatientDetailsSubmitted(patient: PatientData): void {

      this.bookingData = {
        ...this.bookingData,
        patient
      };

      this.cdr.detectChanges();

    }

    /**
     * Confirm Booking
     */
    confirmBooking(): void {

      if (this.isSubmitting) {
        return;
      }

      if (!this.bookingData.service || !this.bookingData.date) {

        this.bookingError = 'Please complete all required information.';
        return;

      }

      this.isSubmitting = true;
      this.bookingError = '';

      const payload = {

        service: this.bookingData.service,

        date: this.bookingData.date,

        patient: this.bookingData.patient

      };

      console.log('Booking Payload', payload);

      this.bookingService.submitBooking(payload).subscribe({

        next: (response) => {

          this.isSubmitting = false;
          this.bookingSuccess = true;
          this.bookingId = response.bookingId;

          this.currentStep = 4;

          this.cdr.detectChanges();

          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });

        },

        error: (err) => {

          console.error(err);

          this.isSubmitting = false;

          this.bookingError =
            err.error?.message ||
            err.error?.error ||
            'Unable to book appointment. Please try again.';

          this.cdr.detectChanges();

        }

      });

    }

  }