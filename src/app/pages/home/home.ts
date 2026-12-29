import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { INDUSTRIES, SITE } from '../../site';
import { ROLES, TRACKS } from '../careers/roles';
import { PostList } from '../blog/post-list';
import { Flight } from './flight';
import { RequestBuilder } from './request-builder';

const TECHNOLOGIES = ['IBM FileNet', 'Alfresco', 'SharePoint', 'SAP', 'Oracle EBS', 'PeopleSoft', 'Salesforce', 'Workday', 'ServiceNow', 'Java / J2EE', '.NET', 'Angular', 'React', 'Python', 'AWS', 'Azure', 'Google Cloud', 'Cisco', 'VMware', 'Machine learning'];

@Component({
  selector: 'app-home-page',
  imports: [CtaBand, Flight, PostList, RequestBuilder, RouterLink],
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly site = SITE;
  protected readonly industries = INDUSTRIES;
  protected readonly tracks = TRACKS;
  protected readonly roles = ROLES.length;
  protected readonly technologies = TECHNOLOGIES;
}
