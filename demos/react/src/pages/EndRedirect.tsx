import { IonContent, IonPage, useIonRouter, useIonViewDidEnter } from '@ionic/react';

import { Auth } from '../services/AuthService';

const EndRedirect: React.FC = () => {
  const router = useIonRouter();

  useIonViewDidEnter(() => {
    Auth.Instance.endSessionCallback();
    router.push('/landing', 'root', 'replace');
  });

  return (
    <IonPage>
      <IonContent className="ion-padding">Signing out...</IonContent>
    </IonPage>
  );
};

export default EndRedirect;
