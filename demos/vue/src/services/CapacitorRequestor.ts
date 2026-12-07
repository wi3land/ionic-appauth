import { CapacitorHttp } from '@capacitor/core';
import { AppAuthError, Requestor } from '@openid/appauth';

interface XhrSettings {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: any;
  headers?: Record<string, string>;
}

export class CapacitorRequestor extends Requestor {
  async xhr<T>(settings: XhrSettings): Promise<T> {
    const response = await CapacitorHttp.request({
      url: settings.url,
      method: settings.method ?? 'GET',
      headers: settings.headers,
      data: settings.data,
    });

    // CapacitorHttp resolves for every status code, so errors have to be raised here.
    if (response.status < 200 || response.status >= 300) {
      throw new AppAuthError(String(response.status), response.data);
    }

    return response.data as T;
  }
}
