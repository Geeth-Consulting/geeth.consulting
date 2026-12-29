import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../site';

/** The product family. With "detailed", each card also lists what the product does. */
@Component({
  selector: 'app-product-cards',
  imports: [RouterLink],
  template: `
    <div class="grid three">
      @for (product of products; track product.id) {
        <div class="card" [id]="product.id">
          <span class="status" [class.available]="product.available">{{ product.available ? 'Available' : 'Coming soon' }}</span>
          <h3>{{ product.name }}</h3>
          <p>{{ product.description }}</p>
          @if (detailed()) {
            <ul class="features">
              @for (feature of product.features; track feature) {
                <li>{{ feature }}</li>
              }
            </ul>
          }
          @if (product.page) {
            <a class="more" [routerLink]="product.page">Explore {{ product.name }} &rarr;</a>
          } @else if (product.available) {
            <a class="more" [href]="'https://' + product.site + '/'">{{ product.site }} &rarr;</a>
          } @else {
            <span class="site">{{ product.site }}</span>
          }
        </div>
      }
    </div>
  `,
})
export class ProductCards {
  readonly detailed = input(false, { transform: booleanAttribute });
  protected readonly products = PRODUCTS;
}
