import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { INDUSTRIES, INDUSTRY_GROUPS } from '../../site';

@Component({
  selector: 'app-industries-page',
  imports: [CtaBand, PageHero, RouterLink],
  templateUrl: './industries.html',
})
export class IndustriesPage {
  protected readonly groups = INDUSTRY_GROUPS.map((group) => ({ ...group, industries: INDUSTRIES.filter((industry) => industry.group === group.id) }));
}
