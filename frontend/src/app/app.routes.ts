import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'quote',
    children: [
      {
        path: 'about-you',
        loadComponent: () => import('./components/quote/about-you/about-you.component').then(m => m.AboutYouComponent),
      },
      {
        path: 'coverage',
        loadComponent: () => import('./components/quote/coverage/coverage.component').then(m => m.CoverageComponent),
      },
      {
        path: 'contact',
        loadComponent: () => import('./components/quote/contact/contact.component').then(m => m.ContactComponent),
      },
      {
        path: 'thank-you',
        loadComponent: () => import('./components/quote/thank-you/thank-you.component').then(m => m.ThankYouComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
