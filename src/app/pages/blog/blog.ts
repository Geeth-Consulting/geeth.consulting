import { Component } from '@angular/core';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { PostList } from './post-list';

@Component({
  selector: 'app-blog-page',
  imports: [CtaBand, PageHero, PostList],
  template: `
    <app-page-hero eyebrow="Blog" heading="Notes from the workshop" lead="What we learn while building GEETH: databases, 3D, sign-in, AI, design and hiring." />
    <section class="section">
      <div class="container">
        <h2 class="sr-only">All articles</h2>
        <app-post-list />
      </div>
    </section>
    <app-cta-band />
  `,
})
export class BlogPage {}
