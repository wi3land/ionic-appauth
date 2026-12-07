import { Component, inject } from '@angular/core';
import { IonContent, NavController } from '@ionic/angular';
import { AuthService } from 'ionic-appauth';

@Component({
  selector: 'app-end-session',
  template: '<ion-content class="ion-padding"><p>Signing out...</p></ion-content>',
  imports: [IonContent],
})
export class EndSessionPage {
  constructor() {
    inject(AuthService).endSessionCallback();
    inject(NavController).navigateRoot('landing');
  }
}
