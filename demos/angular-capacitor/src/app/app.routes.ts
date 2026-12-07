import type { Routes } from '@angular/router';

import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'landing',
    loadComponent: () => import('./landing/landing.page').then((m) => m.LandingPage),
  },
  {
    path: 'auth/callback',
    loadComponent: () => import('./auth/auth-callback.page').then((m) => m.AuthCallbackPage),
  },
  {
    path: 'auth/endsession',
    loadComponent: () => import('./auth/end-session.page').then((m) => m.EndSessionPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
