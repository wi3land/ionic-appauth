import { createRouter, createWebHistory } from '@ionic/vue-router';
import { firstValueFrom } from 'rxjs';
import { filter, switchMap, take } from 'rxjs/operators';
import type { RouteRecordRaw } from 'vue-router';

import { Auth } from '@/services/AuthService';
import EndRedirectPage from '@/views/EndRedirectPage.vue';
import HomePage from '@/views/HomePage.vue';
import LandingPage from '@/views/LandingPage.vue';
import RedirectPage from '@/views/RedirectPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
    meta: { requiresAuth: true },
  },
  {
    path: '/landing',
    name: 'Landing',
    component: LandingPage,
  },
  {
    path: '/authcallback',
    name: 'Redirect',
    component: RedirectPage,
  },
  {
    path: '/endsession',
    name: 'EndRedirect',
    component: EndRedirectPage,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

const isAuthenticated = () =>
  firstValueFrom(
    Auth.Instance.initComplete$.pipe(
      filter((complete) => complete),
      switchMap(() => Auth.Instance.isAuthenticated$),
      take(1),
    ),
  );

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth && !(await isAuthenticated())) {
    return '/landing';
  }
});

export default router;
