<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Logged Out</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-button @click="signIn">Sign In</ion-button>

      <ion-card v-if="event">
        <ion-card-header>Action Data</ion-card-header>
        <ion-card-content>{{ event }}</ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { AuthActions } from 'ionic-appauth';
import { onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';

import { Auth } from '@/services/AuthService';

const router = useRouter();
const event = ref('');

const sub = Auth.Instance.events$.subscribe((action) => {
  event.value = JSON.stringify(action);
  if (action.action === AuthActions.SignInSuccess) {
    router.replace('/home');
  }
});

onUnmounted(() => sub.unsubscribe());

const signIn = () => Auth.Instance.signIn();
</script>
