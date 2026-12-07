import { IonCard, IonCardContent, IonCardHeader, IonCardTitle } from '@ionic/react';

const UserInfoCard: React.FC<{ user: unknown }> = ({ user }) => (
  <IonCard>
    <IonCardHeader>
      <IonCardTitle>User Info</IonCardTitle>
    </IonCardHeader>
    <IonCardContent>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </IonCardContent>
  </IonCard>
);

export default UserInfoCard;
