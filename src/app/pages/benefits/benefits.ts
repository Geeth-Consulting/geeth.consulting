import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';

@Component({
  selector: 'app-benefits-page',
  imports: [CtaBand, Icon, PageHero, RouterLink],
  templateUrl: './benefits.html',
})
export class BenefitsPage {}
