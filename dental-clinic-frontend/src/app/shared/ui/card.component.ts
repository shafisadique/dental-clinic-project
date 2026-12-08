// shared/ui/card.component.ts
import { Component, Input } from '@angular/core';

export type CardVariant = 'default' | 'outlined' | 'elevated';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div class="card" [class]="getClasses()">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .card {
      border-radius: 12px;
      // box-shadow: 0 4px 20px rgba(0,0,0,0.06);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 80vh%;
      transition: all .25s ease;
    }

    .card-elevated {
      box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    }

    .card-elevated:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.12);
    }
  `]
})
export class CardComponent {
  @Input() variant: CardVariant = 'elevated';
  getClasses(): string {
    return `card card-${this.variant}`;
  }
}