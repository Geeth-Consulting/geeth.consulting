import { Component } from '@angular/core';
import { EmailLink } from '../../shared/email-link';
import { PageHero } from '../../shared/page-hero';

@Component({
  selector: 'app-accessibility-page',
  imports: [EmailLink, PageHero],
  templateUrl: './accessibility.html',
})
export class AccessibilityPage {}
