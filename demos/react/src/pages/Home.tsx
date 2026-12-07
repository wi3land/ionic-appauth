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
import UserInfoCard from '../components/UserInfoCard';
import { Auth } from '../services/AuthService';

const Home: React.FC = () => {
  const router = useIonRouter();
  const [action, setAction] = useState(AuthActionBuilder.Init());
  const [user, setUser] = useState<unknown>();
  const subs = useRef<Subscription[]>([]);

  useIonViewWillEnter(() => {
    subs.current = [
      Auth.Instance.events$.subscribe((action) => {
        setAction(action);
        if (action.action === AuthActions.SignOutSuccess) {
          router.push('/landing', 'root', 'replace');
        }
      }),
      Auth.Instance.user$.subscribe(setUser),
    ];
    Auth.Instance.loadUserInfo();
  });

  useIonViewDidLeave(() => {
    subs.current.forEach((sub) => sub.unsubscribe());
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Logged In</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonButton onClick={() => Auth.Instance.loadUserInfo()}>Get User Details</IonButton>
        <IonButton onClick={() => Auth.Instance.refreshToken()}>Refresh Token</IonButton>
        <IonButton onClick={() => Auth.Instance.signOut()}>Sign Out</IonButton>
        <ActionCard action={action} />
        {user !== undefined && <UserInfoCard user={user} />}
      </IonContent>
    </IonPage>
  );
};

export default Home;
