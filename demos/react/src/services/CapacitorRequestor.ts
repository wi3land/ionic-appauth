import { CapacitorHttp } from '@capacitor/core';
import { AppAuthError, Requestor } from '@openid/appauth';

export class CapacitorRequestor extends Requestor {
  public async xhr<T>(settings: JQueryAjaxSettings): Promise<T> {
    const response = await CapacitorHttp.request({
      method: settings.method ?? 'GET',
      url: settings.url!,
      headers: settings.headers as Record<string, string> | undefined,
      data: settings.data,
    });

    if (response.status < 200 || response.status >= 300) {
      throw new AppAuthError(String(response.status), response.data);
    }
    return response.data as T;
  }
}
