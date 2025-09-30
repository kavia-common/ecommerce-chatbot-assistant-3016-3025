import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  categories = [
    'All',
    'Headphones',
    'Laptops',
    'Smartphones',
    'Wearables',
    'Gaming',
    'Home Office',
    'Accessories'
  ];

  selected = signal('All');

  // PUBLIC_INTERFACE
  @Output() categoryChange = new EventEmitter<string>();
  /** Emits selected category when user selects. */

  // PUBLIC_INTERFACE
  select(cat: string) {
    /** Update selected category and emit change. */
    this.selected.set(cat);
    this.categoryChange.emit(cat);
  }
}
