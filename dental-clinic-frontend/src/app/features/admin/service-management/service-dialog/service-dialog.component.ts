// features/admin/service-management/service-dialog/service-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ServiceService } from '../../../../core/services/service.service';

@Component({
  selector: 'app-service-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  template: `
    <h2 mat-dialog-title>
      {{ data.mode === 'add' ? 'Add New Service' : 'Edit Service' }}
    </h2>

    <mat-dialog-content>
      <div class="dialog-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Service Name *</mat-label>
          <input matInput [(ngModel)]="service.name" placeholder="e.g., Eye Test" required />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <input matInput [(ngModel)]="service.description" placeholder="Brief description..." />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Duration (minutes) *</mat-label>
          <input matInput type="number" [(ngModel)]="service.duration" placeholder="30" required />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Icon (emoji)</mat-label>
          <input matInput [(ngModel)]="service.icon" placeholder="👁️" />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Icon Class (optional)</mat-label>
          <input matInput [(ngModel)]="service.iconClass" placeholder="frame, lens, kids" />
        </mat-form-field>
      </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button
        mat-raised-button
        color="primary"
        (click)="onSave()"
        [disabled]="!isValid()"
      >
        {{ data.mode === 'add' ? 'Add Service' : 'Save Changes' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0;
      min-width: 320px;
    }
    .full-width {
      width: 100%;
    }
  `]
})
export class ServiceDialogComponent {
  service: any = {
    name: '',
    description: '',
    duration: 30,
    icon: '📋',
    iconClass: ''
  };

  constructor(
    private serviceService: ServiceService,
    private dialogRef: MatDialogRef<ServiceDialogComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { mode: 'add' | 'edit'; service?: any }
  ) {
    if (data.mode === 'edit' && data.service) {
      this.service = { ...data.service };
    }
  }

  isValid(): boolean {
    return this.service.name?.trim() && this.service.duration > 0;
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }

 onSave(): void {

  const request =
    this.data.mode === 'add'
      ? this.serviceService.createService(this.service)
      : this.serviceService.updateService(
          this.service._id,
          this.service
        );

  request.subscribe({
    next: (res) => {
      console.log('SUCCESS', res);

      this.dialogRef.close(true);

      this.snackBar.open(
        this.data.mode === 'add'
          ? '✅ Service Added Successfully'
          : '✅ Service Updated Successfully',
        'Close',
        {
          duration: 3000
        }
      );
    },

    error: (err) => {
      console.error('SAVE ERROR', err);

      this.snackBar.open(
        '❌ Failed To Save Service',
        'Close',
        {
          duration: 3000
        }
      );
    }
  });
}
}