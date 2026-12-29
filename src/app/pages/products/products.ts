import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { EmailLink } from '../../shared/email-link';
import { PageHero } from '../../shared/page-hero';
import { ProductCards } from '../../shared/product-cards';

@Component({
  selector: 'app-products-page',
  imports: [CtaBand, EmailLink, PageHero, ProductCards, RouterLink],
  templateUrl: './products.html',
})
export class ProductsPage {}
