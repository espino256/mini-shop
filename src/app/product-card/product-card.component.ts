import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  host: {
    class: 'block h-full'
  },
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {

  @Input() product!: Product;
  @Output() add = new EventEmitter<void>();

  addToCart() {
    if (this.product.stock > 0) {
      this.add.emit();
    }
  }
}
