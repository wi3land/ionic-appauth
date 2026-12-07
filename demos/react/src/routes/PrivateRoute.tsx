import { IonContent, IonPage } from '@ionic/react';
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { filter, switchMap } from 'rxjs';

import { Auth } from '../services/AuthService';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authenticated, setAuthenticated] = useState<boolean>();

  useEffect(() => {
    const sub = Auth.Instance.initComplete$
      .pipe(
        filter((complete) => complete),
        switchMap(() => Auth.Instance.isAuthenticated$),
      )
      .subscribe(setAuthenticated);
    return () => sub.unsubscribe();
  }, []);

  if (authenticated === undefined) {
    return (
      <IonPage>
        <IonContent className="ion-padding">Loading...</IonContent>
      </IonPage>
    );
  }
  return authenticated ? children : <Navigate to="/landing" replace />;
};

export default PrivateRoute;
