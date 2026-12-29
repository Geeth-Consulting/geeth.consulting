import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { PRODUCTS, SITE } from '../../site';
import { CLIENTS } from './clients';

@Component({
  selector: 'app-about-page',
  imports: [CtaBand, Icon, PageHero, RouterLink],
  templateUrl: './about.html',
})
export class AboutPage {
  protected readonly site = SITE;
  protected readonly products = PRODUCTS;
  protected readonly clients = CLIENTS;
}
