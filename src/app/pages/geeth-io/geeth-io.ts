import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { API_FRAMEWORK } from '../../site';

@Component({
  selector: 'app-geeth-io-page',
  imports: [CtaBand, Icon, PageHero, RouterLink],
  templateUrl: './geeth-io.html',
})
export class GeethIoPage {
  protected readonly framework = API_FRAMEWORK;
}
