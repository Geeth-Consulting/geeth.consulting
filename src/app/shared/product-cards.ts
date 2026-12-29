import { Component } from '@angular/core';
import { PRODUCTS } from '../site';

@Component({
  selector: 'app-product-cards',
  template: `
    <div class="grid three">
      @for (product of products; track product.id) {
        <div class="card" [id]="product.id">
          <span class="status" [class.available]="product.available">{{ product.available ? 'Available' : 'Coming soon' }}</span>
          <h3>{{ product.name }}</h3>
          <p>{{ product.description }}</p>
        </div>
      }
    </div>
  `,
})
export class ProductCards {
  protected readonly products = PRODUCTS;
}
