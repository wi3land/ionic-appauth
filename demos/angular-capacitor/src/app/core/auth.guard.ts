import { inject } from '@angular/core';
import type { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from 'ionic-appauth';
import { filter, map, switchMap, take } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.initComplete$.pipe(
    filter((complete) => complete),
    switchMap(() => auth.isAuthenticated$),
    take(1),
    map((authenticated) => authenticated || router.parseUrl('/landing')),
  );
};
