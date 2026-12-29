import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { API_FRAMEWORK } from '../../site';
import { SchemaDemo } from './schema-demo';

@Component({
  selector: 'app-maya-page',
  imports: [CtaBand, Icon, PageHero, RouterLink, SchemaDemo],
  templateUrl: './maya.html',
})
export class MayaPage {
  protected readonly framework = API_FRAMEWORK;
}
