import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { FetchRequestor } from '@openid/appauth';
import { AuthService, DefaultBrowser } from 'ionic-appauth';
import { CapacitorBrowser, CapacitorSecureStorage } from 'ionic-appauth/lib/capacitor';

import { CapacitorRequestor } from './CapacitorRequestor';

const isNative = Capacitor.isNativePlatform();

function buildAuthService(): AuthService {
  const authService = new AuthService(
    isNative ? new CapacitorBrowser() : new DefaultBrowser(),
    new CapacitorSecureStorage(),
    // Native requests bypass the WebView, so the identity provider doesn't need CORS for the app's origin.
    isNative ? new CapacitorRequestor() : new FetchRequestor(),
  );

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

  return authService;
}

export const Auth = {
  Instance: buildAuthService(),
};
