import { Component, computed, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { dateText, POSTS } from './posts';

/** The articles, newest first. The first one is large. */
@Component({
  selector: 'app-post-list',
  imports: [RouterLink],
  template: `
    <ol class="posts">
      @for (post of posts(); track post.slug) {
        <li>
          <a [routerLink]="'/blog/' + post.slug">
            <img [src]="'assets/img/scenes/' + post.scene + '.webp'" alt="" width="1200" height="630" [attr.loading]="$first ? null : 'lazy'">
            <span class="post-topic">{{ post.topic }}</span>
            <h3>{{ post.title }}</h3>
            <p>{{ post.description }}</p>
            <span class="post-date">{{ date(post.published) }}, {{ post.minutes }} minute read</span>
          </a>
        </li>
      }
    </ol>
  `,
})
export class PostList {
  /** How many to show; all of them when it is not given. */
  readonly count = input(POSTS.length, { transform: numberAttribute });
  protected readonly posts = computed(() => POSTS.slice(0, this.count()));
  protected readonly date = dateText;
}
