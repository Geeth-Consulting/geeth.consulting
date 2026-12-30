import { Component, input } from '@angular/core';

/** The faces of one layer: two by two blocks seen from above, with thin seams between them. */
const TOPS = [[32, 8], [48, 16], [16, 16], [32, 24]].map(([x, y]) => `M${x} ${y - 7.4}L${x + 14.8} ${y}L${x} ${y + 7.4}L${x - 14.8} ${y}z`).join('');
const SIDE = (sign: number) => [0, 16].map((x) => {
  const at = (dx: number, dy: number) => `${32 + sign * (32 - x - dx)} ${16 + x / 2 + dy}`;
  return `M${at(0.7, 1.3)}L${at(15.4, 8.6)}V${16 + x / 2 + 26.9}L${at(0.7, 19.6)}z`;
}).join('');
const LEFT = SIDE(-1);
const RIGHT = SIDE(1);

/** Steps in the order they happen. Above each stands a pile of blocks, one layer higher than the last. */
@Component({
  selector: 'app-stairs',
  template: `
    <ol class="stairs">
      @for (step of steps(); track step.title; let index = $index) {
        <li>
          <svg [attr.viewBox]="'0 0 64 ' + (32 + 20 * (index + 1))" aria-hidden="true">
            @for (level of levels.slice(0, index + 1); track level) {
              <g [class.newest]="level === index" [style.--level]="level" [attr.transform]="'translate(0 ' + 20 * (index - level) + ')'">
                <path class="seams" d="M32 0L64 16V36L32 52L0 36V16z" />
                <path class="tops" [attr.d]="tops" />
                <path class="lefts" [attr.d]="left" />
                <path class="rights" [attr.d]="right" />
              </g>
            }
          </svg>
          <div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </div>
        </li>
      }
    </ol>
  `,
})
export class Stairs {
  /** Up to four. */
  readonly steps = input.required<readonly { title: string; text: string }[]>();
  protected readonly levels = [0, 1, 2, 3];
  protected readonly tops = TOPS;
  protected readonly left = LEFT;
  protected readonly right = RIGHT;
}
