<template>
  <ion-page>
    <ion-content class="ion-padding">
      <p>Signing in...</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonPage } from '@ionic/vue';
import { AuthActions } from 'ionic-appauth';
import { onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

import { Auth } from '@/services/AuthService';

const router = useRouter();

const sub = Auth.Instance.events$.subscribe((action) => {
  if (action.action === AuthActions.SignInSuccess) {
    router.replace('/home');
  } else if (action.action === AuthActions.SignInFailed) {
    router.replace('/landing');
  }
});

onUnmounted(() => sub.unsubscribe());

Auth.Instance.authorizationCallback(window.location.href);
</script>
