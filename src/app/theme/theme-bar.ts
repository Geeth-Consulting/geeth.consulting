import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from '@angular/router';
import '@geeth.io/theme/plugin';
import { ROLES } from '../pages/careers/roles';

/**
 * The bar at the top of every page: hiring notice, and the Geeth Theme plugin. The script
 * in index.html shows the visitor's look before the first paint; its defaults must match the ones here.
 */
@Component({
  selector: 'app-theme-bar',
  imports: [RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <section class="theme-bar" aria-label="Open roles and appearance">
      <div class="container">
        <a class="hiring" routerLink="/careers"><span>Actively hiring<span class="long">: see {{ roles }} open roles</span></span></a>
        <geeth-theme theme="geeth" mode="light" prefix="" font-folder="assets/fonts/"></geeth-theme>
      </div>
    </section>
  `,
})
export class ThemeBar {
  protected readonly roles = ROLES.length;
}
