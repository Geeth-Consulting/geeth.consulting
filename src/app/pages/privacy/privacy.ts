import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmailLink } from '../../shared/email-link';
import { PageHero } from '../../shared/page-hero';

@Component({
  selector: 'app-privacy-page',
  imports: [EmailLink, PageHero, RouterLink],
  templateUrl: './privacy.html',
})
export class PrivacyPage {}
