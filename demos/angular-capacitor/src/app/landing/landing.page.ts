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
  selector: 'app-landing',
  templateUrl: 'landing.page.html',
  imports: [JsonPipe, IonButton, IonCard, IonCardContent, IonCardHeader, IonContent, IonHeader, IonTitle, IonToolbar],
})
export class LandingPage {
  private readonly auth = inject(AuthService);
  private readonly navCtrl = inject(NavController);

  readonly event = toSignal(this.auth.events$);

  constructor() {
    this.auth.events$
      .pipe(
        filter((action) => action.action === AuthActions.SignInSuccess),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.navCtrl.navigateRoot('home'));
  }

  signIn(): void {
    this.auth.signIn();
  }
}
