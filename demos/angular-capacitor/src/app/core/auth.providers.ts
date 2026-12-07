import { provideHttpClient } from '@angular/common/http';
import type { EnvironmentProviders, Provider } from '@angular/core';
import { inject, provideAppInitializer } from '@angular/core';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Requestor, StorageBackend } from '@openid/appauth';
import { AuthService, Browser, DefaultBrowser } from 'ionic-appauth';
import { CapacitorBrowser, CapacitorSecureStorage } from 'ionic-appauth/lib/capacitor';

import { authConfig } from './auth.config';
import { CapacitorHttpRequestor } from './capacitor-http-requestor';
import { NgHttpRequestor } from './ng-http-requestor';

function createAuthService(): AuthService {
  const authService = new AuthService(inject(Browser), inject(StorageBackend), inject(Requestor));
  authService.authConfig = authConfig();

  if (Capacitor.isNativePlatform()) {
    // The identity provider redirects to the app's custom scheme, which reopens the app with that URL.
    App.addListener('appUrlOpen', ({ url }) => {
      if (url.startsWith(authService.authConfig.redirect_url)) {
        authService.authorizationCallback(url);
      } else if (url.startsWith(authService.authConfig.end_session_redirect_url)) {
        authService.endSessionCallback();
      }
    });
  }

  return authService;
}

export function provideAuth(): (Provider | EnvironmentProviders)[] {
  const native = Capacitor.isNativePlatform();
  return [
    provideHttpClient(),
    { provide: StorageBackend, useClass: CapacitorSecureStorage },
    { provide: Requestor, useExisting: native ? CapacitorHttpRequestor : NgHttpRequestor },
    // An in-app browser can't be closed on the web, so the web signs in by redirecting the current window.
    { provide: Browser, useClass: native ? CapacitorBrowser : DefaultBrowser },
    { provide: AuthService, useFactory: createAuthService },
    provideAppInitializer(() => inject(AuthService).init()),
  ];
}
