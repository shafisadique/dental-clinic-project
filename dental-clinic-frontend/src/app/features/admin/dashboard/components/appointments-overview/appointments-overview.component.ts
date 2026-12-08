import { Component, ViewChild } from '@angular/core';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexStroke,
  ApexGrid,
  ApexXAxis,
  ApexYAxis,
  ApexMarkers,
  ApexLegend,
  ApexTooltip
} from 'ng-apexcharts';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FormsModule } from '@angular/forms';

export type AppointmentChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  grid: ApexGrid;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  markers: ApexMarkers;
  legend: ApexLegend;
  tooltip: ApexTooltip;
  colors: string[];
};

@Component({
  selector: 'app-appointments-overview',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule, FormsModule],
  templateUrl: './appointments-overview.component.html',
  styleUrls: ['./appointments-overview.component.scss']   // ✅ changed to .scss
})
export class AppointmentsOverviewComponent {
  @ViewChild('chart') chart!: ChartComponent;

  selectedPeriod = 'This Week';
  readonly periods = ['Today', 'This Week', 'This Month', 'This Year'];

  public chartOptions: AppointmentChartOptions = {
    series: [
      { name: 'Appointments', data: [15, 20, 26, 32, 18, 38, 30] },
      { name: 'Completed', data: [6, 8, 12, 21, 13, 22, 21] }
    ],

    chart: {
      type: 'line',
      height: 280,
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: { enabled: true, speed: 800 }
    },

    // ✅ Dental brand colors
    colors: ['#2A9D8F', '#0A3D62'],

    stroke: {
      curve: 'smooth',
      width: [3, 3],
      dashArray: [0, 6]
    },

    markers: {
      size: 4,
      strokeWidth: 2,
      hover: { size: 6 }
    },

    dataLabels: { enabled: false },

    grid: {
      borderColor: '#E2E8F0',
      strokeDashArray: 5,
      xaxis: { lines: { show: false } }
    },

    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: '#4A5A6A',
          fontSize: '13px',
          fontFamily: 'Poppins, sans-serif'
        }
      }
    },

    yaxis: {
      min: 0,
      max: 40,
      tickAmount: 4,
      labels: {
        style: {
          colors: '#8A9AAA',
          fontSize: '13px',
          fontFamily: 'Poppins, sans-serif'
        }
      }
    },

    legend: {
      position: 'top',
      horizontalAlign: 'left',
      fontSize: '13px',
      fontWeight: 500,
      labels: { colors: '#1A2A3A' },
      markers: { size: 10 }
    },

    tooltip: {
      shared: true,
      intersect: false
    }
  };

  changePeriod(period: string): void {
    this.selectedPeriod = period;
    // Later connect API here
  }
}