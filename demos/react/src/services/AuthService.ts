import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { FetchRequestor } from '@openid/appauth';
import { AuthService, DefaultBrowser } from 'ionic-appauth';
import { CapacitorBrowser, CapacitorSecureStorage } from 'ionic-appauth/lib/capacitor';

import { CapacitorRequestor } from './CapacitorRequestor';

export class Auth {
  private static authService: AuthService | undefined;

  private static buildAuthInstance(): AuthService {
    const isNative = Capacitor.isNativePlatform();
    // The Capacitor Browser plugin has no window to close on the web, so the web
    // build redirects in the same window with DefaultBrowser instead.
    const browser = isNative ? new CapacitorBrowser() : new DefaultBrowser();
    const requestor = isNative ? new CapacitorRequestor() : new FetchRequestor();
    const authService = new AuthService(browser, new CapacitorSecureStorage(), requestor);
    authService.authConfig = {
      client_id: 'appauth',
      server_host: 'https://localhost:5001',
      redirect_url: isNative ? 'com.appauth.demo://callback' : window.location.origin + '/authcallback',
      end_session_redirect_url: isNative ? 'com.appauth.demo://endSession' : window.location.origin + '/endsession',
      scopes: 'openid offline_access',
      pkce: true,
    };

    if (isNative) {
      App.addListener('appUrlOpen', ({ url }) => {
        if (url.startsWith(authService.authConfig.redirect_url)) {
          authService.authorizationCallback(url);
        } else {
          authService.endSessionCallback();
        }
      });
    }

    authService.init();
    return authService;
  }

  public static get Instance(): AuthService {
    if (!this.authService) {
      this.authService = this.buildAuthInstance();
    }
    return this.authService;
  }
}
