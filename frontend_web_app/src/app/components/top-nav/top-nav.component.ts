import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-top-nav',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.css'
})
export class TopNavComponent {
  // PUBLIC_INTERFACE
  @Output() search = new EventEmitter<string>();
  /** Emits the search term when user submits. */

  term = '';

  // PUBLIC_INTERFACE
  onSubmit(): void {
    /** Emit search term to parent listeners. */
    this.search.emit(this.term.trim());
  }
}
