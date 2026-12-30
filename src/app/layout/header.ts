import { Component, ElementRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { MENUS } from './menus';
import { Search } from './search';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Search],
  templateUrl: './header.html',
  host: { '(document:click)': 'closeDropOnOutsideClick($event)' },
})
export class Header {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly menus = MENUS;
  /** The mobile menu. */
  protected readonly menuOpen = signal(false);
  /** The dropdown opened by click or touch; hover and keyboard focus open them in CSS. */
  protected readonly openDrop = signal<string | null>(null);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        // The first navigation is the page load itself.
        if (event.id > 1) this.closeMenus();
      });
  }

  protected toggleDrop(name: string): void {
    this.openDrop.update((open) => (open === name ? null : name));
  }

  protected closeDropOnOutsideClick(event: Event): void {
    if (!(event.target as Element).closest('.drop')) this.openDrop.set(null);
  }

  private closeMenus(): void {
    this.menuOpen.set(false);
    this.openDrop.set(null);
    // The clicked link keeps the focus, and focus alone holds a dropdown open.
    this.host.nativeElement.querySelector<HTMLElement>('.nav :focus')?.blur();
  }
}
