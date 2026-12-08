import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-revenue-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './revenue-overview.component.html',
  styleUrls: ['./revenue-overview.component.css']
})
export class RevenueOverviewComponent {

  revenue = '$24,680';

  growth = '+12.5%';

  selectedPeriod = 'This Month';

}