import { Injectable } from '@angular/core';
import { CapacitorHttp } from '@capacitor/core';
import type { Requestor } from '@openid/appauth';

// Sends requests through the native HTTP stack, so the identity provider doesn't need CORS headers for the app's origin.
@Injectable({ providedIn: 'root' })
export class CapacitorHttpRequestor implements Requestor {
  async xhr<T>(settings: JQueryAjaxSettings): Promise<T> {
    const method = settings.method ?? 'GET';
    const response = await CapacitorHttp.request({
      url: settings.url ?? '',
      method,
      headers: (settings.headers ?? {}) as Record<string, string>,
      data: settings.data,
    });
    if (response.status >= 400) {
      throw new Error(`${method} ${settings.url} failed with HTTP ${response.status}`);
    }
    return response.data as T;
  }
}
