import { JsonPipe } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  NavController,
} from '@ionic/angular';
import { AuthActions, AuthService } from 'ionic-appauth';
import { filter } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  imports: [JsonPipe, IonButton, IonCard, IonCardContent, IonCardHeader, IonContent, IonHeader, IonTitle, IonToolbar],
})
export class HomePage {
  private readonly auth = inject(AuthService);
  private readonly navCtrl = inject(NavController);

  readonly user = toSignal(this.auth.user$);
  readonly event = toSignal(this.auth.events$);

  constructor() {
    this.auth.events$
      .pipe(
        filter((action) => action.action === AuthActions.SignOutSuccess),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.navCtrl.navigateRoot('landing'));

    this.auth.loadUserInfo();
  }

  getUserInfo(): Promise<void> {
    return this.auth.loadUserInfo();
  }

  refreshToken(): Promise<void> {
    return this.auth.refreshToken();
  }

  signOut(): Promise<void> {
    return this.auth.signOut();
  }
}
