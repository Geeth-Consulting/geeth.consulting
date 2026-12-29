import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';

@Component({
  selector: 'app-how-we-work-page',
  imports: [CtaBand, Icon, PageHero, RouterLink],
  templateUrl: './how-we-work.html',
})
export class HowWeWorkPage {}
