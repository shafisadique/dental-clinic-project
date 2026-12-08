import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardHeaderComponent } from './components/dashboard-header/dashboard-header.component';
import { StatsCardComponent } from './components/stats-card/stats-card.component';
import { AppointmentsOverviewComponent } from './components/appointments-overview/appointments-overview.component';
import { StatusDistributionComponent } from './components/status-distribution/status-distribution.component';
import { UpcomingAppointmentsComponent } from './components/upcoming-appointments/upcoming-appointments.component';
import { TopServicesComponent } from './components/top-services/top-services.component';
import { RevenueOverviewComponent } from './components/revenue-overview/revenue-overview.component';
import { RecentPatientsComponent } from './components/recent-patients/recent-patients.component';

export interface StatsCardData {
  title: string;
  value: string | number;
  icon: string;
  color: 'teal' | 'purple' | 'blue' | 'orange' | 'green' | 'red';
  change: string;
  changeType?: 'up' | 'down';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DashboardHeaderComponent,
    StatsCardComponent,
    AppointmentsOverviewComponent,
    StatusDistributionComponent,
    UpcomingAppointmentsComponent,
    TopServicesComponent,
    RevenueOverviewComponent,
    RecentPatientsComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  statsCards: StatsCardData[] = [];

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.statsCards = [
      {
        title: "Today's Appointments",
        value: 24,
        icon: 'event',
        color: 'teal',
        change: '12% from yesterday',
        changeType: 'up'
      },
      {
        title: 'Total Patients',
        value: 156,
        icon: 'groups',
        color: 'purple',
        change: '8% this month',
        changeType: 'up'
      },
      {
        title: 'Procedures Today',        // was 'Eye Tests Today'
        value: 8,
        icon: 'medical_services',         // changed icon
        color: 'blue',
        change: '3% from yesterday',
        changeType: 'up'
      },
      {
        title: "Today's Revenue",
        value: '$4,680',
        icon: 'paid',
        color: 'orange',
        change: '15% from yesterday',
        changeType: 'up'
      }
    ];
  }
}