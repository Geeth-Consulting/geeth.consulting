import { Component } from '@angular/core';
import { SITE } from '../site';

@Component({
  selector: 'app-email-link',
  template: `<a [href]="'mailto:' + email">{{ email }}</a>`,
})
export class EmailLink {
  protected readonly email = SITE.email;
}
