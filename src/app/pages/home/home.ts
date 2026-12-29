import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { ProductCards } from '../../shared/product-cards';
import { INDUSTRIES, SITE } from '../../site';

@Component({
  selector: 'app-home-page',
  imports: [CtaBand, Icon, ProductCards, RouterLink],
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly site = SITE;
  protected readonly industries = INDUSTRIES;
}
