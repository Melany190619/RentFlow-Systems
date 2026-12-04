import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Navbar } from '../../shared/components/navbar/navbar';
import { SearchBar } from '../../shared/components/search-bar/search-bar';
import { CategoryFilter } from '../../shared/components/category-filter/category-filter';
import { ProductCard, Product } from '../../shared/components/product-card/product-card';
import { Order } from '../../shared/services/order';

@Component({
  selector: 'app-nueva-renta',
  standalone: true,
  imports: [
    RouterLink,
    Navbar,
    SearchBar,
    CategoryFilter,
    ProductCard
  ],
  templateUrl: './nueva-renta.html',
  styleUrl: './nueva-renta.css'
})
export class NuevaRenta {
  private orderService = inject(Order);

  userName = signal('José M.');
  role = signal('Empleados');

  categories = signal([
    'Todos',
    'Sillas',
    'Mesas',
    'Toldos',
    'Salas Lounge'
  ]);

  searchText = signal('');
  selectedCategory = signal('Todos');

  // Datos provisionales hasta integrar la API.
  products = signal<Product[]>([
    {
      id: 1,
      name: 'Silla Tiffany',
      category: 'Sillas',
      description: 'Silla blanca y elegante para bodas, cenas y celebraciones. Ligera y fácil de transportar.',
      image: '/images/products/silla-tiffany.jpg',
      pricePerDay: 85,
      stock: 120
    },
    {
      id: 2,
      name: 'Mesa redonda',
      category: 'Mesas',
      description: 'Mesa redonda ideal para banquetes y eventos sociales.',
      image: '/images/products/mesa-redonda.jpg',
      pricePerDay: 350,
      stock: 32
    },
    {
      id: 3,
      name: 'Toldo blanco',
      category: 'Toldos',
      description: 'Toldo blanco para eventos al aire libre.',
      image: '/images/products/toldo-blanco.jpg',
      pricePerDay: 1500,
      stock: 8
    },
    {
      id: 4,
      name: 'Sala Lounge',
      category: 'Salas Lounge',
      description: 'Sala cómoda y elegante para eventos y recepciones.',
      image: '/images/products/sala-lounge.jpg',
      pricePerDay: 1800,
      stock: 6
    },
    {
      id: 5,
      name: 'Silla plegable',
      category: 'Sillas',
      description: 'Silla práctica y resistente para todo tipo de eventos.',
      image: '/images/products/silla-plegable.jpg',
      pricePerDay: 45,
      stock: 200
    },
    {
      id: 6,
      name: 'Mesa rectangular',
      category: 'Mesas',
      description: 'Mesa rectangular para reuniones y banquetes.',
      image: '/images/products/mesa-rectangular.jpg',
      pricePerDay: 280,
      stock: 24
    }
  ]);

  // Almacena la cantidad seleccionada por cada producto.
  selectedQuantities = signal<Record<number, number>>({});

  selectedProduct = signal<Product | null>(null);

  // Filtra los productos por nombre y categoría.
  filteredProducts = computed(() => {
    const search = this.normalizeText(this.searchText());
    const category = this.selectedCategory();

    return this.products().filter(product => {
      const matchesSearch = this.normalizeText(product.name)
        .includes(search);

      const matchesCategory =
        category === 'Todos' || product.category === category;

      return matchesSearch && matchesCategory;
    });
  });

  onSearchChange(value: string): void {
    this.searchText.set(value);
  }

  onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
  }

  getQuantity(productId: number): number {
    return this.selectedQuantities()[productId] ?? 0;
  }

  updateQuantity(productId: number, quantity: number): void {
  const product = this.products().find(
    item => item.id === productId
  );

  if (!product) {
    return;
  }

  const addedQuantity = this.orderService.getQuantity(productId);
  const availableStock = product.stock - addedQuantity;

  if (
    !Number.isInteger(quantity) ||
    quantity < 0 ||
    quantity > availableStock
  ) {
    return;
  }

  this.selectedQuantities.update(current => ({
    ...current,
    [productId]: quantity
  }));
}

  openProductDetails(product: Product): void {
    this.selectedProduct.set(product);
  }

  // Permite buscar sin distinguir mayúsculas ni acentos.
  private normalizeText(value: string): string {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  getAddedQuantity(productId: number): number {
  return this.orderService.getQuantity(productId);
}

// Confirma la selección y reinicia el contador de la tarjeta.
addProductToOrder(product: Product, quantity: number): void {
  const added = this.orderService.addProduct(product, quantity);

  if (added) {
    this.updateQuantity(product.id, 0);
  }
}

}