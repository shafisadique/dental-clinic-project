import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CardComponent } from '../../../shared/ui/card.component';
import { environment } from '../../../../environments/environment';


interface DaySchedule {
  enabled: boolean;
  start: string;
  end: string;
}

interface AvailabilitySettings {
  workingHours: {
    monday: DaySchedule;
    tuesday: DaySchedule;
    wednesday: DaySchedule;
    thursday: DaySchedule;
    friday: DaySchedule;
    saturday: DaySchedule;
    sunday: DaySchedule;
  };
  blockedDates: { date: string; reason: string }[];
}

@Component({
  selector: 'app-availability-settings',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatSlideToggleModule,
    MatInputModule, MatButtonModule, MatIconModule, MatSnackBarModule, CardComponent
  ],
  template: `
    <div class="availability-container">
      <!-- Two-column row -->
      <div class="cards-row">
        <!-- Working Hours Card (80%) -->
        <app-card variant="elevated" class="availability-card working-hours-card">
          <div class="card-header">
            <h2>Working Hours</h2>
            <p>Set your daily working hours for each day of the week.</p>
          </div>
          <div class="scrollable-content">
            <div class="working-hours-grid">
              <div *ngFor="let day of dayKeys" class="day-row">
                <span class="day-label">{{ day | titlecase }}</span>
                <mat-slide-toggle [(ngModel)]="settings.workingHours[day].enabled">
                  {{ settings.workingHours[day].enabled ? 'Open' : 'Closed' }}
                </mat-slide-toggle>
                <div class="time-inputs" *ngIf="settings.workingHours[day].enabled">
                  <input type="time" [(ngModel)]="settings.workingHours[day].start" class="time-input" />
                  <span class="time-separator">–</span>
                  <input type="time" [(ngModel)]="settings.workingHours[day].end" class="time-input" />
                </div>
              </div>
            </div>
          </div>
          <div class="actions">
            <button mat-raised-button color="primary" (click)="saveSettings()">
              <mat-icon>save</mat-icon> Save Settings
            </button>
          </div>
        </app-card>

        <!-- Blocked Dates Card (20%) -->
        <app-card variant="elevated" class="availability-card blocked-dates-card">
          <div class="card-header">
            <h2>Blocked Dates</h2>
            <p>Add holidays or days off.</p>
          </div>
          <div class="add-blocked-date">
            <input type="date" [(ngModel)]="newBlockedDate" class="date-input" />
            <input type="text" [(ngModel)]="newBlockedReason" placeholder="Reason" class="reason-input" />
            <button mat-raised-button color="primary" (click)="addBlockedDate()">
              <mat-icon>add</mat-icon> Block
            </button>
          </div>
          <div class="scrollable-content">
            <div class="blocked-list" *ngIf="settings.blockedDates.length > 0">
              <div *ngFor="let blocked of settings.blockedDates; let i = index" class="blocked-item">
                <span class="blocked-date">{{ blocked.date | date:'shortDate' }}</span>
                <span class="blocked-reason" *ngIf="blocked.reason">{{ blocked.reason }}</span>
                <button mat-icon-button color="warn" (click)="removeBlockedDate(i)">
                  <mat-icon>close</mat-icon>
                </button>
              </div>
            </div>
            <div class="no-blocked" *ngIf="settings.blockedDates.length === 0">
              <p>No blocked dates</p>
            </div>
          </div>
        </app-card>
      </div>
    </div>
  `,
  styles: [`
    .availability-container {
      max-width: 100%;
      padding: 8px;
      background-color: #cbd5e1;
    }

    /* ─── Two‑column row ─── */
    .cards-row {
      display: flex;
      gap: 10px;
      align-items: stretch;
    }

    .availability-card {
      display: flex;
      flex-direction: column;
      max-height: 500px;
      overflow: hidden;
      gap: 10px;
    }

    /* Working Hours: 80% */
    .working-hours-card {
      flex: 0 0 70%;
    }

    /* Blocked Dates: 20% */
    .blocked-dates-card {
      flex: 0 0 29%;
    }

    .card-header {
      padding: 16px 20px;
      border-bottom: 1px solid #f0f0f0;
      flex-shrink: 0;
    }
    .card-header h2 {
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 4px;
    }
    .card-header p {
      color: #64748b;
      font-size: 13px;
      margin: 0;
    }

    .scrollable-content {
      flex: 1;
      overflow-y: auto;
      padding: 8px 16px;
    }

    /* Working Hours Grid */
    .working-hours-grid {
      padding: 4px 0;
    }
    .day-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 0;
      border-bottom: 1px solid #f1f5f9;
    }
    .day-row:last-child {
      border-bottom: none;
    }
    .day-label {
      min-width: 80px;
      font-weight: 600;
      color: #0f172a;
      font-size: 14px;
    }
    .time-inputs {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-left: auto;
    }
    .time-input {
      padding: 4px 8px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 13px;
      background: #fff;
      width: 110px;
    }
    .time-separator {
      color: #94a3b8;
    }

    /* Blocked Dates */
    .add-blocked-date {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px 16px;
      border-bottom: 1px solid #f0f0f0;
      flex-shrink: 0;
    }
    .date-input {
      padding: 6px 10px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 13px;
      width: 100%;
    }
    .reason-input {
      padding: 6px 10px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 13px;
      width: 100%;
    }
    .add-blocked-date button {
      width: 100%;
      font-size: 13px;
      padding: 6px;
    }

    .blocked-list {
      padding: 4px 0;
    }
    .blocked-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 0;
      border-bottom: 1px solid #f1f5f9;
      font-size: 13px;
    }
    .blocked-item:last-child {
      border-bottom: none;
    }
    .blocked-date {
      font-weight: 500;
      min-width: 80px;
    }
    .blocked-reason {
      color: #64748b;
      flex: 1;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .no-blocked {
      padding: 20px 0;
      color: #94a3b8;
      text-align: center;
      font-size: 13px;
    }

    .actions {
      padding: 10px 20px;
      border-top: 1px solid #f0f0f0;
      display: flex;
      justify-content: flex-end;
      flex-shrink: 0;
    }

    /* ── Dark theme ── */
    body.dark-theme .card-header {
      border-color: #334155;
    }
    body.dark-theme .card-header h2 {
      color: #f1f5f9;
    }
    body.dark-theme .card-header p {
      color: #94a3b8;
    }
    body.dark-theme .day-row {
      border-color: #334155;
    }
    body.dark-theme .day-label {
      color: #f1f5f9;
    }
    body.dark-theme .time-input {
      background: #1e293b;
      border-color: #334155;
      color: #f1f5f9;
    }
    body.dark-theme .add-blocked-date {
      border-color: #334155;
    }
    body.dark-theme .date-input,
    body.dark-theme .reason-input {
      background: #1e293b;
      border-color: #334155;
      color: #f1f5f9;
    }
    body.dark-theme .blocked-item {
      border-color: #334155;
    }
    body.dark-theme .blocked-date {
      color: #f1f5f9;
    }
    body.dark-theme .blocked-reason {
      color: #94a3b8;
    }
    body.dark-theme .no-blocked {
      color: #64748b;
    }
    body.dark-theme .actions {
      border-color: #334155;
    }

    /* Scrollbar */
    .scrollable-content::-webkit-scrollbar {
      width: 5px;
    }
    .scrollable-content::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 999px;
    }
    body.dark-theme .scrollable-content::-webkit-scrollbar-thumb {
      background: #475569;
    }

    @media (max-width: 768px) {
      .cards-row {
        flex-direction: column;
      }
      .working-hours-card,
      .blocked-dates-card {
        flex: 1 1 auto;
        width: 100%;
      }
    }
  `]
})
export class AvailabilitySettingsComponent implements OnInit {
 
  settings: AvailabilitySettings = {
    workingHours: {
      monday: { enabled: true, start: '09:00', end: '18:00' },
      tuesday: { enabled: true, start: '09:00', end: '18:00' },
      wednesday: { enabled: true, start: '09:00', end: '18:00' },
      thursday: { enabled: true, start: '09:00', end: '18:00' },
      friday: { enabled: true, start: '09:00', end: '18:00' },
      saturday: { enabled: false, start: '10:00', end: '14:00' },
      sunday: { enabled: false, start: '10:00', end: '14:00' }
    },
    blockedDates: []
  };

  dayKeys: (keyof AvailabilitySettings['workingHours'])[] = [
    'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
  ];

  newBlockedDate: string = '';
  newBlockedReason: string = '';
  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    const token = localStorage.getItem('adminToken');
    this.http.get<AvailabilitySettings>(`${this.apiUrl}/availability`, {
      headers: { Authorization: `Bearer ${token}` }
    }).subscribe({
      next: (data) => {
        this.settings = data;
      },
      error: (err) => {
        console.error('Error loading availability:', err);
        // Keep default settings
      }
    });
  }

  saveSettings(): void {
    const token = localStorage.getItem('adminToken');
    this.http.put(`${this.apiUrl}/availability`, this.settings, {
      headers: { Authorization: `Bearer ${token}` }
    }).subscribe({
      next: () => {
        this.snackBar.open('✅ Settings saved successfully!', 'Close', { duration: 3000 });
      },
      error: (err) => {
        console.error('Error saving settings:', err);
        this.snackBar.open('❌ Failed to save settings', 'Close', { duration: 3000 });
      }
    });
  }

  addBlockedDate(): void {
    if (!this.newBlockedDate) {
      this.snackBar.open('Please select a date', 'Close', { duration: 2000 });
      return;
    }
    this.settings.blockedDates.push({
      date: this.newBlockedDate,
      reason: this.newBlockedReason || 'Blocked'
    });
    this.newBlockedDate = '';
    this.newBlockedReason = '';
  }

  removeBlockedDate(index: number): void {
    this.settings.blockedDates.splice(index, 1);
  }
}