import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stats-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './stats-card.component.html',
  styleUrls: ['./stats-card.component.scss']   // ✅ changed to .scss
})
export class StatsCardComponent {
  @Input() title = '';
  @Input() value: string | number = '';
  @Input() icon = 'calendar_today';
  @Input() color: 'teal' | 'purple' | 'blue' | 'orange' | 'green' | 'red' = 'teal';
  @Input() change = '';
  @Input() changeType: 'up' | 'down' = 'up';
}