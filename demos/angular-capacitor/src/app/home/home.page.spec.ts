import { TestBed } from '@angular/core/testing';
import { provideIonicAngular } from '@ionic/angular';
import { AuthService } from 'ionic-appauth';
import { BehaviorSubject, Subject } from 'rxjs';

import { HomePage } from './home.page';

describe('HomePage', () => {
  const user$ = new BehaviorSubject<unknown>(undefined);
  const auth = {
    user$,
    events$: new Subject(),
    loadUserInfo: vi.fn(() => Promise.resolve()),
    refreshToken: vi.fn(() => Promise.resolve()),
    signOut: vi.fn(() => Promise.resolve()),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideIonicAngular(), { provide: AuthService, useValue: auth }],
    });
  });

  it('loads and shows user info', async () => {
    const fixture = TestBed.createComponent(HomePage);
    expect(auth.loadUserInfo).toHaveBeenCalled();

    user$.next({ name: 'Ada Lovelace' });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('#user-info').textContent).toContain('Ada Lovelace');
  });
});
