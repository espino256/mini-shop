import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from './product-card/product-card.component';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  cartCount = 0;

  products: Product[] = [
    {
      id: 1,
      name: 'Cool Headphones',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      stock: 5
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      price: 950,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80',
      stock: 8
    },
    {
      id: 3,
      name: 'Classic Swatch',
      price: 2200,
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
      stock: 4
    }
  ];

  addToCart(product: Product) {
    if (product.stock > 0) {
      this.cartCount++;
      product.stock--;
    }
  }
}
