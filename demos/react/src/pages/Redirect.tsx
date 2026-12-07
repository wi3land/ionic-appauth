import { IonContent, IonPage, useIonRouter, useIonViewDidEnter, useIonViewDidLeave } from '@ionic/react';
import { AuthActions } from 'ionic-appauth';
import { useRef } from 'react';
import type { Subscription } from 'rxjs';

import { Auth } from '../services/AuthService';

const Redirect: React.FC = () => {
  const router = useIonRouter();
  const sub = useRef<Subscription>(undefined);

  useIonViewDidEnter(() => {
    sub.current = Auth.Instance.events$.subscribe((action) => {
      if (action.action === AuthActions.SignInSuccess) {
        router.push('/home', 'root', 'replace');
      }
      if (action.action === AuthActions.SignInFailed) {
        router.push('/landing', 'root', 'replace');
      }
    });
    Auth.Instance.authorizationCallback(window.location.href);
  });

  useIonViewDidLeave(() => {
    sub.current?.unsubscribe();
  });

  return (
    <IonPage>
      <IonContent className="ion-padding">Signing in...</IonContent>
    </IonPage>
  );
};

export default Redirect;
