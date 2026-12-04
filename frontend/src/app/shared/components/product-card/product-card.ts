import { Component, computed, input, output } from '@angular/core';
import { QuantitySelector } from '../quantity-selector/quantity-selector';

export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  pricePerDay: number;
  stock: number;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [QuantitySelector],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  product = input.required<Product>();
  quantity = input<number>(0);
  addedQuantity = input<number>(0);

  quantityChange = output<number>();
  productSelected = output<Product>();
  addToOrder = output<number>();

  // Cantidad máxima que todavía puede agregarse al pedido.
  maxQuantity = computed(() =>
    Math.max(0, this.product().stock - this.addedQuantity())
  );

  availableStock = computed(() =>
    Math.max(0, this.maxQuantity() - this.quantity())
  );

  onQuantityChange(quantity: number): void {
    this.quantityChange.emit(quantity);
  }

  openDetails(): void {
    this.productSelected.emit(this.product());
  }

  confirmSelection(): void {
    if (
      Number.isInteger(this.quantity()) &&
      this.quantity() > 0 &&
      this.quantity() <= this.maxQuantity()
    ) {
      this.addToOrder.emit(this.quantity());
    }
  }
}