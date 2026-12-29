import { Component } from '@angular/core';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';

@Component({
  selector: 'app-training-page',
  imports: [CtaBand, Icon, PageHero],
  templateUrl: './training.html',
})
export class TrainingPage {}
