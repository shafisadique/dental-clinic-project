import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatSnackBarModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email = '';
  password = '';
  rememberMe = true;
  hidePassword = true;
  isLoading = false;

  constructor(
  private authService: AuthService,
  private router: Router,
  private snackBar: MatSnackBar
) {}

  login(): void {

  if (!this.email.trim() || !this.password.trim()) {

    this.snackBar.open(
      'Please enter email and password',
      'Close',
      { duration: 3000 }
    );

    return;

  }

  this.isLoading = true;

  this.authService.login(
    this.email,
    this.password
  ).subscribe({

    next: res => {

      this.isLoading = false;

      this.authService.saveSession(res);

      this.snackBar.open(
        'Login Successful',
        'Close',
        { duration: 2000 }
      );

      this.router.navigate(['/admin/dashboard']);

    },

    error: err => {

      this.isLoading = false;

      this.snackBar.open(
        err.error?.message || 'Login failed',
        'Close',
        { duration: 4000 }
      );

    }

  });

}

  loginAsDemo(): void {

  this.isLoading = true;

  this.authService.demoLogin().subscribe({

    next: res => {

      this.isLoading = false;

      this.authService.saveSession(res);

      this.snackBar.open(
        'Demo Login Successful',
        'Close',
        { duration: 2000 }
      );

      this.router.navigate(['/admin/dashboard']);

    },

    error: err => {

      this.isLoading = false;

      this.snackBar.open(
        err.error?.message || 'Demo unavailable',
        'Close',
        { duration: 4000 }
      );

    }

  });

}

  requestDemo(): void {

    this.snackBar.open(
      'Request Demo feature coming soon.',
      'Close',
      {
        duration: 3000
      }
    );

  }

  buyNow(): void {

    window.open(
      'https://yourwebsite.com',
      '_blank'
    );

  }

  forgotPassword(): void {

    this.snackBar.open(
      'Please contact your administrator.',
      'Close',
      {
        duration: 3000
      }
    );

  }

}