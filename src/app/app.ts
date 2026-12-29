import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { ThemeBar } from './theme/theme-bar';

@Component({
  selector: 'app-root',
  imports: [Footer, Header, RouterOutlet, ThemeBar],
  templateUrl: './app.html',
})
export class App {
  constructor() {
    // Links to a section stop below the sticky header (70px).
    inject(ViewportScroller).setOffset([0, 90]);
  }

  /** With a <base href>, a plain "#main" link would leave the page, so move the focus instead. */
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
