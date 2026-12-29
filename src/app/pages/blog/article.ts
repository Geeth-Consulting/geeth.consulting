import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { readMarkdown } from './markdown';
import { dateText, Post, POSTS } from './posts';
import { TEXTS } from './texts';

/** One article of the blog. */
@Component({
  selector: 'app-article-page',
  imports: [CtaBand, NgTemplateOutlet, PageHero, RouterLink],
  templateUrl: './article.html',
})
export class ArticlePage {
  protected readonly post: Post = inject(ActivatedRoute).snapshot.data['post'];
  protected readonly date = dateText(this.post.published);
  protected readonly blocks = readMarkdown(TEXTS[this.post.slug]);
  protected readonly headings = this.blocks.filter((block) => block.kind === 'heading');
  /** Articles on the same topic first, then the others. */
  protected readonly more = computed(() => {
    const others = POSTS.filter((post) => post !== this.post);
    return [...others.filter((post) => post.topic === this.post.topic), ...others.filter((post) => post.topic !== this.post.topic)].slice(0, 3);
  });
}
