import { Component, OnInit, OnDestroy, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule, FormsModule],
  // ShadowDom обеспечивает 100% изоляцию CSS стилей от Host
  encapsulation: ViewEncapsulation.ShadowDom,
  template: `
    <div class="slider-box">
      <div class="header-row">
        <span>Процент скидки:</span>
        <span class="discount-badge">{{ discount }}%</span>
      </div>

      <input
        type="range"
        min="0"
        max="90"
        step="10"
        [(ngModel)]="discount"
        (input)="onDiscountChange()"
        class="range-slider"
      />

      <div class="scale">
        <span>0%</span>
        <span>50%</span>
        <span>90%</span>
      </div>

      <div class="calc-result">
        <span class="label">Цена со скидкой:</span>
        <span class="value">{{ discountedTotal | number:'1.2-2' }} €</span>
      </div>
    </div>
  `,
  styles: [`
    .slider-box {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
      font-family: inherit;
    }
    .header-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.95rem;
      color: #333;
    }
    .discount-badge {
      background-color: #dd0031;
      color: white;
      font-weight: bold;
      padding: 0.1rem 0.5rem;
      border-radius: 12px;
      font-size: 0.85rem;
    }
    .range-slider {
      width: 100%;
      cursor: pointer;
      accent-color: #dd0031;
    }
    .scale {
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      color: #888;
      margin-top: -0.5rem;
    }
    .calc-result {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #fff5f5;
      padding: 0.75rem;
      border-radius: 6px;
      border: 1px dashed #dd0031;
    }
    .value {
      font-size: 1.3rem;
      font-weight: bold;
      color: #b91c1c;
    }
  `]
})
export class SliderComponent implements OnInit, OnDestroy {
  baseEuros: number = 0;
  discount: number = 10; // начальная скидка 10%
  discountedTotal: number = 0;

  private eurosListener: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.calculate();

    // Слушаем шину событий от React (сумма уже переведена в евро)
    this.eurosListener = (event: CustomEvent) => {
      if (event.detail && typeof event.detail.amount === 'number') {
        this.baseEuros = event.detail.amount;
        this.calculate();
        // В Web Components нужно форсировать Change Detection при внешних CustomEvent
        this.cdr.detectChanges();
      }
    };

    window.addEventListener('euros-changed', this.eurosListener);
  }

  ngOnDestroy() {
    if (this.eurosListener) {
      window.removeEventListener('euros-changed', this.eurosListener);
    }
  }

  onDiscountChange() {
    this.calculate();
  }

  private calculate() {
    this.discountedTotal = this.baseEuros * (1 - this.discount / 100);

    // Отправляем итоговое событие для хоста
    window.dispatchEvent(
      new CustomEvent('discount-applied', {
        detail: {
          base: this.baseEuros,
          discount: this.discount,
          final: this.discountedTotal
        },
        bubbles: true,
        composed: true
      })
    );
  }
}
