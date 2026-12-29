import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROLES } from '../pages/careers/roles';
import { ThemeService } from './theme-service';
import { THEME_GROUPS } from '@geeth-io/theme';

/** The bar at the top of every page: hiring notice, theme picker and light/dark switch. */
@Component({
  selector: 'app-theme-bar',
  imports: [RouterLink],
  templateUrl: './theme-bar.html',
})
export class ThemeBar {
  protected readonly themes = inject(ThemeService);
  protected readonly roles = ROLES.length;
  protected readonly search = signal('');
  protected readonly dark = computed(() => this.themes.mode() === 'dark');

  protected readonly groups = computed(() => {
    const words = this.search().toLowerCase().split(/\s+/).filter(Boolean);
    return THEME_GROUPS.map((group) => ({
      name: group.name,
      themes: group.themes.filter((theme) => words.every((word) => `${theme.name} ${group.name}`.toLowerCase().includes(word))),
    })).filter((group) => group.themes.length);
  });
}
