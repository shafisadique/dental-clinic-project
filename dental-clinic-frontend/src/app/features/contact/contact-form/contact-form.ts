import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // if using ngModel

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm {
    // Form data model
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  // Submit handler
  onSubmit() {
    // Here you can send the form data to your backend or API
    console.log('Form submitted:', this.formData);

    // Example: show a success message (you can implement your own logic)
    alert('Thank you for your message! We will get back to you shortly.');

    // Reset form (optional)
    // this.formData = { name: '', email: '', phone: '', subject: '', message: '' };
  }
}
