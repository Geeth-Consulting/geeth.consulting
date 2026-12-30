import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service, serviceAt } from '../../services';
import type { ServiceDetails } from '../../services/details';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { Stairs } from '../../shared/stairs';
import { POSTS } from '../blog/posts';
import { HiringGuide } from './hiring-guide';

type Section = 'steps' | 'guide' | 'reasons' | 'skills' | 'questions' | 'article' | 'related';

/** Every staffing, consulting and technology page. The content comes from the lists in services/. */
@Component({
  selector: 'app-service-page',
  imports: [CtaBand, HiringGuide, PageHero, RouterLink, Stairs],
  templateUrl: './service.html',
})
export class ServicePage {
  readonly service = input.required<Service>();
  readonly details = input.required<ServiceDetails>();
  protected readonly others = computed(() => this.service().related?.paths.map(serviceAt) ?? []);
  protected readonly article = computed(() => POSTS.find((post) => post.slug === this.details().article));

  /** The sections below the introduction that this page has. */
  private readonly sections = computed(() => {
    const { path, reasons, skills, technologies, related } = this.service();
    const has: Record<Section, boolean> = {
      steps: true, guide: path === 'staffing', reasons: !!reasons, skills: !!(skills ?? technologies), questions: true, article: !!this.article(), related: !!related,
    };
    return (Object.keys(has) as Section[]).filter((name) => has[name]);
  });

  protected shows(section: Section): boolean {
    return this.sections().includes(section);
  }

  /** Every other section has the second background. */
  protected soft(section: Section): boolean {
    return this.sections().indexOf(section) % 2 === 0;
  }
}
