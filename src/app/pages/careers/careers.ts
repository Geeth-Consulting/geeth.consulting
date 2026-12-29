import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmailLink } from '../../shared/email-link';
import { PageHero } from '../../shared/page-hero';
import { SITE } from '../../site';
import { ROLES, TRACKS } from './roles';

@Component({
  selector: 'app-careers-page',
  imports: [EmailLink, PageHero, RouterLink],
  templateUrl: './careers.html',
})
export class CareersPage {
  protected readonly apply = `mailto:${SITE.email}?subject=${encodeURIComponent('Job application')}`;
  protected readonly count = ROLES.length;
  protected readonly tracks = TRACKS.map((track) => ({ ...track, roles: ROLES.filter((role) => role.track === track.id) }));
}
