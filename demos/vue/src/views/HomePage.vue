<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Logged In</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-button @click="getUserDetails">Get User Details</ion-button>
      <ion-button @click="refreshToken">Refresh Token</ion-button>
      <ion-button @click="signOut">Sign Out</ion-button>

      <ion-card v-if="event">
        <ion-card-header>Action Data</ion-card-header>
        <ion-card-content>{{ event }}</ion-card-content>
      </ion-card>

      <ion-card v-if="user">
        <ion-card-header>User Info</ion-card-header>
        <ion-card-content>{{ user }}</ion-card-content>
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
const user = ref('');

const subs = [
  Auth.Instance.events$.subscribe((action) => {
    event.value = JSON.stringify(action);
    if (action.action === AuthActions.SignOutSuccess) {
      router.replace('/landing');
    }
  }),
  Auth.Instance.user$.subscribe((info) => {
    user.value = info ? JSON.stringify(info) : '';
  }),
];

onUnmounted(() => subs.forEach((sub) => sub.unsubscribe()));

const getUserDetails = () => Auth.Instance.loadUserInfo();
const refreshToken = () => Auth.Instance.refreshToken();
const signOut = () => Auth.Instance.signOut();
</script>
