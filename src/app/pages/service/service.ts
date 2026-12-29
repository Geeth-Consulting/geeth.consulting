import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service, serviceAt } from '../../services';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';

/** Every staffing, consulting and technology page. The content comes from the lists in services/. */
@Component({
  selector: 'app-service-page',
  imports: [CtaBand, Icon, PageHero, RouterLink],
  templateUrl: './service.html',
})
export class ServicePage {
  readonly service = input.required<Service>();
  protected readonly related = computed(() => this.service().related?.paths.map(serviceAt) ?? []);
}
