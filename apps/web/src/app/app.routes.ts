import { Routes } from '@angular/router';

const pages: ReadonlyArray<[path: string, title: string]> = [
  ['', 'Home'],
  ['trending', 'Trending'],
  ['subscriptions', 'Subscriptions'],
  ['library', 'Library'],
  ['history', 'History'],
  ['watch-later', 'Watch later'],
  ['liked', 'Liked videos'],
  ['upload', 'Upload'],
  ['results', 'Search results'],
  ['channel', 'Your channel'],
  ['notifications', 'Notifications'],
  ['settings', 'Settings'],
  ['help', 'Help'],
  ['sign-in', 'Sign in'],
];

const loadPlaceholder = () => import('./features/placeholder/placeholder').then((m) => m.Placeholder);

export const routes: Routes = [
  ...pages.map(([path, title]) => ({
    path,
    title: `${title} · Video Platform`,
    data: { title },
    loadComponent: loadPlaceholder,
  })),
  {
    path: '**',
    title: 'Not found · Video Platform',
    data: { title: 'Page not found' },
    loadComponent: loadPlaceholder,
  },
];
