import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmailLink } from '../../shared/email-link';
import { PageHero } from '../../shared/page-hero';
import { SITE } from '../../site';
import { EDUCATION, Role, ROLES, TRACKS } from './roles';

/** The page of one open role. The content comes from roles.ts. */
@Component({
  selector: 'app-role-page',
  imports: [EmailLink, PageHero, RouterLink],
  templateUrl: './role.html',
})
export class RolePage {
  readonly role = input.required<Role>();
  protected readonly education = EDUCATION;
  protected readonly track = computed(() => TRACKS.find((track) => track.id === this.role().track)!);
  protected readonly others = computed(() => ROLES.filter((role) => role.track === this.role().track && role !== this.role()));
  protected readonly apply = computed(() => {
    const body = [
      'Hello GEETH,',
      `I am applying for the role of ${this.role().name}.`,
      'Name:\r\nPhone:\r\nWhere I can work:\r\nWhen I can start:',
      'My resume is attached.',
    ].join('\r\n\r\n');
    return `mailto:${SITE.email}?subject=${encodeURIComponent(`Application: ${this.role().name}`)}&body=${encodeURIComponent(body)}`;
  });
}
