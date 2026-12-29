import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmailLink } from '../../shared/email-link';
import { PageHero } from '../../shared/page-hero';
import { SITE } from '../../site';

@Component({
  selector: 'app-careers-page',
  imports: [EmailLink, PageHero, RouterLink],
  templateUrl: './careers.html',
})
export class CareersPage {
  protected readonly apply = `mailto:${SITE.email}?subject=${encodeURIComponent('Job application')}`;
}
