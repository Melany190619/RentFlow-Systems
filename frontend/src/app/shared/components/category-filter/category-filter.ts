import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  imports: [],
  templateUrl: './category-filter.html',
  styleUrl: './category-filter.css'
})
export class CategoryFilter {
  categories = input<string[]>([]);
  selectedCategory = input<string>('Todos');

  categoryChange = output<string>();

  // Comunica a la página la categoría seleccionada.
  selectCategory(category: string): void {
    this.categoryChange.emit(category);
  }
}