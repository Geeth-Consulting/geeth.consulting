import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmailLink } from '../../shared/email-link';
import { PageHero } from '../../shared/page-hero';

@Component({
  selector: 'app-equal-opportunity-page',
  imports: [EmailLink, PageHero, RouterLink],
  templateUrl: './equal-opportunity.html',
})
export class EqualOpportunityPage {}
