import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHero } from '../../shared/page-hero';
import { LEGAL_LINKS, MENUS } from '../../layout/menus';
import { SERVICES } from '../../services';
import { POSTS } from '../blog/posts';

@Component({
  selector: 'app-sitemap-page',
  imports: [PageHero, RouterLink],
  templateUrl: './sitemap.html',
})
export class SitemapPage {
  protected readonly groups = [
    ...MENUS,
    { label: 'IT staffing', links: SERVICES.filter((s) => s.path.startsWith('services/')).map((s) => ({ label: s.name, path: `/${s.path}`, fragment: undefined })) },
    { label: 'Blog', links: POSTS.map((post) => ({ label: post.title, path: `/blog/${post.slug}`, fragment: undefined })) },
    { label: 'Contact and legal', links: [{ label: 'Contact GEETH', path: '/contact', fragment: undefined }, ...LEGAL_LINKS] },
  ];
}
