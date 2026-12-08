import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogModule],
  template: `
    <div class="dialog-container">
      <h2 mat-dialog-title class="dialog-title">{{ data.title }}</h2>
      <mat-dialog-content class="dialog-content">
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      <mat-dialog-actions align="end" class="dialog-actions">
        <button mat-button class="btn-cancel" (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" class="btn-confirm" (click)="onConfirm()">
          Confirm
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container {
      padding: 8px;
      min-width: 320px;
    }
    .dialog-title {
      font-size: 20px;
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 8px 0;
    }
    .dialog-content p {
      font-size: 15px;
      color: #475569;
      margin: 8px 0 16px 0;
      line-height: 1.6;
    }
    .dialog-actions {
      padding: 8px 0 4px 0;
      gap: 10px;
    }
    .btn-cancel {
      color: #64748b;
    }
    .btn-cancel:hover {
      background: #f1f5f9;
    }
    .btn-confirm {
      min-width: 100px;
      border-radius: 8px;
      font-weight: 600;
    }
    /* Dark theme support */
    body.dark-theme .dialog-title {
      color: #f1f5f9;
    }
    body.dark-theme .dialog-content p {
      color: #cbd5e1;
    }
    body.dark-theme .btn-cancel {
      color: #94a3b8;
    }
    body.dark-theme .btn-cancel:hover {
      background: #1e293b;
    }
  `]
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { title: string; message: string }
  ) {}

  onConfirm(): void {
    this.dialogRef.close(true);
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}