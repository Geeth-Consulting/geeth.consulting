import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../site';
import { ProductVisual } from './product-visual';

/** The product family as a showcase. With "detailed", each tile also lists what the product does. */
@Component({
  selector: 'app-product-cards',
  imports: [ProductVisual, RouterLink],
  template: `
    <div class="showcase">
      @for (product of products; track product.id) {
        <article class="tile {{ product.id }}" [id]="product.id">
          <app-product-visual [product]="product.id" />
          <div class="body">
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
            <div class="links">
              @if (product.page) {
                <a [routerLink]="product.page">Explore {{ product.name }}</a>
                <a routerLink="/products/maya">Meet Maya</a>
              } @else if (product.available) {
                <a [href]="'https://' + product.site + '/'">Open {{ product.site }}</a>
              } @else {
                <span class="site">{{ product.site }}</span>
              }
            </div>
          </div>
        </article>
      }
    </div>
  `,
})
export class ProductCards {
  readonly detailed = input(false, { transform: booleanAttribute });
  protected readonly products = PRODUCTS;
}
