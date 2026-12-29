import { Component, computed, input } from '@angular/core';
import { IconName, iconParts } from '@geeth.io/theme';

/** An icon of the theme library, in the style that the visitor chose. */
@Component({
  selector: 'app-icon',
  host: { class: 'icon' },
  template: `
    <svg class="glyph" viewBox="0 0 24 24" aria-hidden="true">
      @for (part of parts(); track part[0]) {
        <path [attr.data-part]="part[0]" [attr.d]="part[1]" />
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly parts = computed(() => iconParts(this.name()));
}
