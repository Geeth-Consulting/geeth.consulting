import { ApplicationRef, DOCUMENT, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DEFAULT_THEME, Theme, THEMES } from '@geeth-io/theme';

export type Mode = 'light' | 'dark';

/**
 * The visitor's theme and mode. They are written to <html> as data-theme and data-mode, which the
 * styles use, and kept in localStorage. The script in index.html restores them before the first paint.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly app = inject(ApplicationRef);

  readonly theme = signal<Theme>(DEFAULT_THEME);
  readonly mode = signal<Mode>('light');

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const saved = THEMES.find((theme) => theme.id === this.root.dataset['theme']);
    if (saved) this.theme.set(saved);
    this.mode.set(this.root.dataset['mode'] === 'dark' ? 'dark' : 'light');

    effect(() => {
      this.root.dataset['theme'] = this.theme().id;
      this.root.dataset['mode'] = this.mode();
    });
  }

  /** Themes that are dark by nature open in dark mode; the switch still offers their light version. */
  choose(theme: Theme): void {
    this.change(() => {
      this.theme.set(theme);
      if (theme.dark) this.mode.set('dark');
    });
  }

  toggleMode(): void {
    this.change(() => this.mode.update((mode) => (mode === 'dark' ? 'light' : 'dark')));
  }

  /** Fades from the old look to the new one where the browser can. */
  private change(update: () => void): void {
    const apply = () => {
      update();
      this.save();
      this.app.tick();
    };
    if (this.document.startViewTransition) this.document.startViewTransition(apply);
    else apply();
  }

  private save(): void {
    try {
      localStorage.setItem('theme', this.theme().id);
      localStorage.setItem('mode', this.mode());
    } catch {
      // Storage can be blocked; the choice then lasts until the page is closed.
    }
  }
}
