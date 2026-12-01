import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {
  placeholder = input<string>('Buscar mobiliario...');
  searchText = signal('');
  searchChange = output<string>();

  // Notifica al componente padre cuando cambia la búsqueda.
  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    this.searchText.set(value);
    this.searchChange.emit(value);
  }

  clearSearch(): void {
    this.searchText.set('');
    this.searchChange.emit('');
  }
}