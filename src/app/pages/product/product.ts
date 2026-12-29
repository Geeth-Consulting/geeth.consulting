import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { ProductVisual } from '../../shared/product-visual';
import { PRODUCTS } from '../../site';
import { ProductPageContent } from './product-pages';

/** The page of one product. The content comes from product-pages.ts. */
@Component({
  selector: 'app-product-page',
  imports: [CtaBand, PageHero, ProductVisual, RouterLink],
  templateUrl: './product.html',
})
export class ProductPage {
  readonly content = input.required<ProductPageContent>();
  protected readonly product = computed(() => PRODUCTS.find((product) => product.id === this.content().id)!);
  protected readonly others = computed(() => PRODUCTS.filter((product) => product.id !== this.content().id));
}
