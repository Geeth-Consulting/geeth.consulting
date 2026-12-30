import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { ServiceDetails } from '../../services/details';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Stairs } from '../../shared/stairs';

@Component({
  selector: 'app-how-we-work-page',
  imports: [CtaBand, Icon, PageHero, RouterLink, Stairs],
  templateUrl: './how-we-work.html',
})
export class HowWeWorkPage {
  readonly hiring = input.required<ServiceDetails>();
  readonly project = input.required<ServiceDetails>();
}
