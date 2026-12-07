import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonRouter,
  useIonViewDidLeave,
  useIonViewWillEnter,
} from '@ionic/react';
import { AuthActionBuilder, AuthActions } from 'ionic-appauth';
import { useRef, useState } from 'react';
import type { Subscription } from 'rxjs';

import ActionCard from '../components/ActionCard';
import { Auth } from '../services/AuthService';

const Landing: React.FC = () => {
  const router = useIonRouter();
  const [action, setAction] = useState(AuthActionBuilder.Init());
  const sub = useRef<Subscription>(undefined);

  useIonViewWillEnter(() => {
    sub.current = Auth.Instance.events$.subscribe((action) => {
      setAction(action);
      if (action.action === AuthActions.SignInSuccess) {
        router.push('/home', 'root', 'replace');
      }
    });
  });

  useIonViewDidLeave(() => {
    sub.current?.unsubscribe();
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Logged Out</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonButton onClick={() => Auth.Instance.signIn()}>Sign In</IonButton>
        <ActionCard action={action} />
      </IonContent>
    </IonPage>
  );
};

export default Landing;
