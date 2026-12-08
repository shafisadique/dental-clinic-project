import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule, ChartComponent } from 'ng-apexcharts';
import {
  ApexNonAxisChartSeries,
  ApexChart,
  ApexResponsive,
  ApexLegend,
  ApexDataLabels,
  ApexPlotOptions,
  ApexStroke,
  ApexTooltip
} from 'ng-apexcharts';

export type StatusChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  legend: ApexLegend;
  responsive: ApexResponsive[];
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
};

@Component({
  selector: 'app-status-distribution',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './status-distribution.component.html',
  styleUrls: ['./status-distribution.component.scss']
})
export class StatusDistributionComponent {
  @ViewChild('chart') chart!: ChartComponent;

  chartOptions: StatusChartOptions = {
    series: [18, 4, 2],
    chart: {
      type: 'donut',
      height: 320,
      toolbar: { show: false },
      animations: { enabled: true, speed: 800 }
    },
    labels: ['Confirmed', 'Pending', 'Cancelled'],
    colors: ['#2A9D8F', '#F59E0B', '#EF4444'],
    stroke: { width: 2, colors: ['#ffffff'] },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Total',
              color: '#8A9AAA',
              fontSize: '14px',
              fontWeight: 500,
              formatter: () => '24'
            },
            value: {
              color: '#0A3D62',
              fontSize: '28px',
              fontWeight: 700,
              offsetY: 6
            },
            name: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#4A5A6A',
              offsetY: -6
            }
          }
        }
      }
    },
    legend: {
      position: 'bottom',
      fontSize: '13px',
      horizontalAlign: 'center',
      itemMargin: { horizontal: 10, vertical: 4 },
      markers: { size: 10, shape: 'circle' },
      labels: { colors: '#4A5A6A' }
    },
    tooltip: {
      enabled: true,
      y: { formatter: (val: number) => `${val} appointments` }
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: { height: 280 },
          legend: { position: 'bottom', fontSize: '12px', itemMargin: { horizontal: 6 } },
          plotOptions: {
            pie: {
              donut: {
                labels: {
                  value: { fontSize: '22px' },
                  total: { fontSize: '12px' }
                }
              }
            }
          }
        }
      },
      {
        breakpoint: 480,
        options: {
          chart: { height: 240 },
          legend: { position: 'bottom', fontSize: '11px', itemMargin: { horizontal: 4 } },
          plotOptions: {
            pie: {
              donut: {
                labels: {
                  value: { fontSize: '18px' },
                  total: { fontSize: '11px' }
                }
              }
            }
          }
        }
      }
    ]
  };
}