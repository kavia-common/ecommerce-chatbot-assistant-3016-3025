import { Component, input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockProductService, Product } from '../../services/mock-product.service';

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recommendations.component.html',
  styleUrl: './recommendations.component.css'
})
export class RecommendationsComponent implements OnInit {
  // PUBLIC_INTERFACE
  category = input<string>('All');
  /** Selected category to filter recommendations. */

  products = signal<Product[]>([]);

  constructor(private productsSvc: MockProductService) {}

  ngOnInit(): void {
    this.refresh();
  }

  private refresh(): void {
    const list = this.productsSvc.getRecommendations(this.category());
    this.products.set(list);
  }

  // PUBLIC_INTERFACE
  addToCart(p: Product): void {
    /** Mock add-to-cart action. In real app, integrate with cart service. */
    if (typeof console !== 'undefined' && typeof console.log === 'function') {
      console.log('Added to cart:', p.name);
    }
    // Avoid using alert to satisfy SSR/linter. Surface a lightweight UI hint in real app.
  }
}
