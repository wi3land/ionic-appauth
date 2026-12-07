import { IonCard, IonCardContent, IonCardHeader, IonCardTitle } from '@ionic/react';
import type { IAuthAction } from 'ionic-appauth';

const ActionCard: React.FC<{ action: IAuthAction }> = ({ action }) => (
  <IonCard>
    <IonCardHeader>
      <IonCardTitle>Action Data</IonCardTitle>
    </IonCardHeader>
    <IonCardContent>
      <pre>{JSON.stringify(action, null, 2)}</pre>
    </IonCardContent>
  </IonCard>
);

export default ActionCard;
