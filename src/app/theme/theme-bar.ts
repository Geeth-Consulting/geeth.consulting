import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { createThemePicker, restoreTheme } from '@geeth.io/theme';
import { ROLES } from '../pages/careers/roles';

/**
 * The bar at the top of every page: hiring notice, and the Geeth Theme. The script
 * in index.html shows the visitor's look before the first paint; its defaults must match the ones here.
 */
@Component({
  selector: 'app-theme-bar',
  imports: [RouterLink],
  template: `
    <section class="theme-bar" aria-label="Open roles and appearance">
      <div class="container">
        <a class="hiring" routerLink="/careers"><span>Actively hiring<span class="long">: see {{ roles }} open roles</span></span></a>
        <div #picker></div>
      </div>
    </section>
  `,
})
export class ThemeBar {
  protected readonly roles = ROLES.length;
  private readonly picker = viewChild.required<ElementRef<HTMLElement>>('picker');

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      restoreTheme({ theme: 'geeth', mode: 'light' }, { fontFolder: 'assets/fonts/' });
      destroyed.onDestroy(createThemePicker(this.picker().nativeElement, { prefix: '' }));
    });
  }
}
