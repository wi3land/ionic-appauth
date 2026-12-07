import { Capacitor } from '@capacitor/core';
import type { IAuthConfig } from 'ionic-appauth';

export const callbackPath = '/auth/callback';
export const endSessionPath = '/auth/endsession';

export function authConfig(): IAuthConfig {
  const native = Capacitor.isNativePlatform();
  return {
    client_id: 'appauth',
    server_host: 'https://localhost:5001',
    redirect_url: native ? 'com.appauth.demo://callback' : window.location.origin + callbackPath,
    end_session_redirect_url: native ? 'com.appauth.demo://endsession' : window.location.origin + endSessionPath,
    scopes: 'openid offline_access',
    pkce: true,
  };
}
