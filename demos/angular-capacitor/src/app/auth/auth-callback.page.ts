import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { IonContent, NavController } from '@ionic/angular';
import { AuthActions, AuthService } from 'ionic-appauth';

@Component({
  selector: 'app-auth-callback',
  template: '<ion-content class="ion-padding"><p>Signing in...</p></ion-content>',
  imports: [IonContent],
})
export class AuthCallbackPage {
  private readonly auth = inject(AuthService);
  private readonly navCtrl = inject(NavController);

  constructor() {
    this.auth.events$.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe((action) => {
      if (action.action === AuthActions.SignInSuccess) {
        this.navCtrl.navigateRoot('home');
      } else if (action.action === AuthActions.SignInFailed) {
        this.navCtrl.navigateRoot('landing');
      }
    });

    this.auth.authorizationCallback(window.location.origin + inject(Router).url);
  }
}
