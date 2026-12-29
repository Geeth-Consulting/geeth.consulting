import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../site';
import { LEGAL_LINKS, MENUS } from './menus';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
  protected readonly legal = LEGAL_LINKS;
  protected readonly menus = MENUS.filter((menu) => ['Staffing', 'Products', 'Company'].includes(menu.label));
}
