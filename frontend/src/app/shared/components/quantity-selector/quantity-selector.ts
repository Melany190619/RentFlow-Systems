import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-quantity-selector',
  standalone: true,
  imports: [],
  templateUrl: './quantity-selector.html',
  styleUrl: './quantity-selector.css'
})
export class QuantitySelector {
  quantity = input<number>(0);
  maxQuantity = input<number>(0);

  quantityChange = output<number>();

  // Evita seleccionar más artículos de los disponibles.
  increase(): void {
    if (this.quantity() < this.maxQuantity()) {
      this.quantityChange.emit(this.quantity() + 1);
    }
  }

  decrease(): void {
    if (this.quantity() > 0) {
      this.quantityChange.emit(this.quantity() - 1);
    }
  }
}