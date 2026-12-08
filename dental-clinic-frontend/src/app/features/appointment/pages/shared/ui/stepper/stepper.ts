import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stepper-wrapper">
      <div
        *ngFor="let step of steps; let i = index"
        class="step-item"
        [class.active]="i + 1 === currentStep"
        [class.completed]="i + 1 < currentStep"
      >
        <div class="step-number">
          <span *ngIf="i + 1 < currentStep">✓</span>
          <span *ngIf="i + 1 >= currentStep">{{ i + 1 }}</span>
        </div>
        <span class="step-label">{{ step.label }}</span>
        <div
          *ngIf="i < steps.length - 1"
          class="step-line"
          [class.completed]="i + 1 < currentStep"
        ></div>
      </div>
    </div>
  `,
  styles: [`
    .stepper-wrapper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 32px 40px 28px;
      background: #fafcfe;
      border-bottom: 1px solid #e5e7eb;
      position: relative;
    }

    .step-item {
      display: flex;
      align-items: center;
      gap: 12px;
      position: relative;
      flex: 1;
    }

    .step-number {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      background: #e5e7eb;
      color: #9ca3af;
      transition: all 0.4s ease;
      flex-shrink: 0;
    }

    .step-item.active .step-number {
      background: #2A9D8F;
      color: #fff;
      box-shadow: 0 4px 16px rgba(42, 157, 143, 0.35);
    }

    .step-item.completed .step-number {
      background: #2A9D8F;
      color: #fff;
    }

    .step-label {
      font-size: 13px;
      font-weight: 600;
      color: #9ca3af;
      transition: color 0.3s ease;
      white-space: nowrap;
    }

    .step-item.active .step-label {
      color: #0A3D62;
    }

    .step-item.completed .step-label {
      color: #2A9D8F;
    }

    .step-line {
      flex: 1;
      height: 2px;
      background: #e5e7eb;
      margin: 0 8px;
      transition: background 0.4s ease;
      min-width: 20px;
    }

    .step-line.completed {
      background: #2A9D8F;
    }

    @media (max-width: 768px) {
      .stepper-wrapper {
        padding: 20px 16px 16px;
        flex-wrap: wrap;
        gap: 8px;
      }
      .step-item {
        flex: 0 0 auto;
        gap: 6px;
      }
      .step-label {
        font-size: 11px;
      }
      .step-number {
        width: 28px;
        height: 28px;
        font-size: 12px;
      }
      .step-line {
        display: none;
      }
    }
  `]
})
export class StepperComponent {
  @Input() steps: { label: string }[] = [];
  @Input() currentStep = 1;
}