import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';
import type { Entry } from './search-index';

/** Shown before anything is typed. */
const SUGGESTED: readonly Entry[] = [
  { kind: 'Service', title: 'Staffing', text: 'Contract, contract-to-hire and direct placement', path: '/staffing' },
  { kind: 'Service', title: 'Consulting', text: 'Technology, business and people', path: '/consulting' },
  { kind: 'Product', title: 'Products', text: 'The GEETH family', path: '/products' },
  { kind: 'Open role', title: 'Open roles', text: 'We are actively hiring', path: '/careers', fragment: 'open-roles' },
  { kind: 'Article', title: 'Blog', text: 'What we learn while building', path: '/blog' },
  { kind: 'Page', title: 'Contact us', text: 'Write, call or visit', path: '/contact' },
];

/** The search button in the header, and the window it opens. Everything is found in the browser: no query is sent anywhere. */
@Component({
  selector: 'app-search',
  imports: [Icon, RouterLink],
  host: { '(document:keydown)': 'shortcut($event)' },
  template: `
    <button class="search-open" type="button" aria-label="Search" aria-haspopup="dialog" title="Search (Ctrl K)" (click)="open()"><app-icon name="search" /></button>
    <dialog class="dialog search" aria-label="Search" #dialog (click)="closeOutside($event)" (close)="query.set('')">
      <div (keydown)="move($event)" #body>
        <form class="search-box" role="search" (submit)="openFirst($event)">
          <app-icon name="search" />
          <input type="search" aria-label="Search this website" placeholder="What are you looking for?" autocomplete="off" spellcheck="false" enterkeyhint="go" [value]="query()" (input)="type($event)" #box>
          <button type="button" (click)="close()">Close</button>
        </form>
        <p class="search-note" role="status">{{ note() }}</p>
        <ul class="search-results">
          @for (entry of results(); track entry.kind + entry.title + entry.path) {
            <li>
              <a [routerLink]="entry.path" [fragment]="entry.fragment" (click)="close()">
                <span class="search-kind">{{ entry.kind }}</span>
                <strong>{{ entry.title }}</strong>
                <span class="search-text">{{ entry.text }}</span>
              </a>
            </li>
          }
        </ul>
        @if (nothing()) {
          <p class="search-none">Try another word, or <a routerLink="/contact" (click)="close()">ask us directly</a>.</p>
        }
      </div>
    </dialog>
  `,
})
export class Search {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly box = viewChild.required<ElementRef<HTMLInputElement>>('box');
  private readonly body = viewChild.required<ElementRef<HTMLElement>>('body');

  protected readonly query = signal('');
  /** Loaded when the window opens for the first time. */
  private readonly find = signal<((query: string) => Entry[]) | null>(null);
  private readonly asked = computed(() => this.query().trim() !== '');
  protected readonly results = computed(() => (this.asked() ? (this.find()?.(this.query()) ?? []) : SUGGESTED));
  protected readonly nothing = computed(() => this.asked() && !!this.find() && !this.results().length);
  protected readonly note = computed(() => {
    if (!this.asked()) return 'Good places to start';
    if (!this.find()) return 'Searching';
    const count = this.results().length;
    return count ? `${count} ${count === 1 ? 'result' : 'results'}` : `Nothing found for “${this.query().trim()}”`;
  });

  protected async open(): Promise<void> {
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) dialog.showModal();
    this.box().nativeElement.focus();
    if (!this.find()) this.find.set((await import('./search-index')).find);
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected type(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected shortcut(event: KeyboardEvent): void {
    if (event.key?.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
    event.preventDefault();
    this.open();
  }

  /** The dialog itself is hit only beside its content. */
  protected closeOutside(event: Event): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  protected openFirst(event: Event): void {
    event.preventDefault();
    if (this.asked()) this.links()[0]?.click();
  }

  /** The arrow keys go from the box through the results and back. */
  protected move(event: KeyboardEvent): void {
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const stops: HTMLElement[] = [this.box().nativeElement, ...this.links()];
    const now = stops.indexOf(document.activeElement as HTMLElement);
    stops[(Math.max(now, 0) + step + stops.length) % stops.length].focus();
  }

  private links(): HTMLElement[] {
    return [...this.body().nativeElement.querySelectorAll<HTMLElement>('.search-results a')];
  }
}
