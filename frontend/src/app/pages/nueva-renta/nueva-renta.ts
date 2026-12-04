import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Navbar } from '../../shared/components/navbar/navbar';
import { SearchBar } from '../../shared/components/search-bar/search-bar';
import { CategoryFilter } from '../../shared/components/category-filter/category-filter';

@Component({
  selector: 'app-nueva-renta',
  standalone: true,
  imports: [
    RouterLink,
    Navbar,
    SearchBar,
    CategoryFilter
  ],
  templateUrl: './nueva-renta.html',
  styleUrl: './nueva-renta.css'
})
export class NuevaRenta {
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

  onSearchChange(value: string): void {
    this.searchText.set(value);
  }

  onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
  }
}
