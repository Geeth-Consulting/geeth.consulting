import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { PRODUCTS, SITE } from '../../site';
import { CLIENTS } from './clients';

@Component({
  selector: 'app-about-page',
  imports: [CtaBand, PageHero, RouterLink],
  templateUrl: './about.html',
})
export class AboutPage {
  protected readonly site = SITE;
  protected readonly products = PRODUCTS;
  protected readonly clients = CLIENTS;
  /** The names around the company in the picture, without the GEETH they all share. */
  protected readonly family = ['Consulting', ...PRODUCTS.map((product) => product.name.replace('GEETH ', '')), 'Maya'];
}
