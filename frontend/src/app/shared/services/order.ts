import { Injectable, computed, signal } from '@angular/core';
import type { Product } from '../components/product-card/product-card';

export interface OrderItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class Order {
  private orderItems = signal<OrderItem[]>([]);

  // Permite consultar el pedido sin modificar directamente su estado.
  items = this.orderItems.asReadonly();

  totalItems = computed(() =>
    this.orderItems().reduce(
      (total, item) => total + item.quantity, 0
    )
  );

  subtotal = computed(() =>
    this.orderItems().reduce(
      (total, item) =>
        total + item.product.pricePerDay * item.quantity, 0
    )
  );

  getQuantity(productId: number): number {
    const item = this.orderItems().find(
      item => item.product.id === productId
    );

    return item?.quantity ?? 0;
  }

  // Agrega unidades sin superar el inventario disponible.
  addProduct(product: Product, quantity: number): boolean {
    const currentQuantity = this.getQuantity(product.id);

    if (
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      currentQuantity + quantity > product.stock
    ) {
      return false;
    }

    this.orderItems.update(items => {
      const exists = items.some(
        item => item.product.id === product.id
      );

      if (exists) {
        return items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...items, { product, quantity }];
    });

    return true;
  }

  removeProduct(productId: number): void {
    this.orderItems.update(items =>
      items.filter(item => item.product.id !== productId)
    );
  }

  clearOrder(): void {
    this.orderItems.set([]);
  }
}