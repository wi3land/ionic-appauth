import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Requestor } from '@openid/appauth';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NgHttpRequestor implements Requestor {
  private readonly http = inject(HttpClient);

  xhr<T>(settings: JQueryAjaxSettings): Promise<T> {
    const url = settings.url ?? '';
    const headers = new HttpHeaders((settings.headers ?? {}) as Record<string, string>);
    const body = settings.data;

    switch (settings.method ?? 'GET') {
      case 'POST':
        return firstValueFrom(this.http.post<T>(url, body, { headers }));
      case 'PUT':
        return firstValueFrom(this.http.put<T>(url, body, { headers }));
      case 'DELETE':
        return firstValueFrom(this.http.delete<T>(url, { headers }));
      default:
        return firstValueFrom(this.http.get<T>(url, { headers }));
    }
  }
}
