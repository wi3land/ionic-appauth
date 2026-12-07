import { mount } from '@vue/test-utils';
import { describe, expect, test } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';

import LandingPage from '@/views/LandingPage.vue';

describe('LandingPage.vue', () => {
  test('renders a sign in button', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', component: LandingPage }],
    });
    await router.push('/');

    const wrapper = mount(LandingPage, { global: { plugins: [router] } });
    expect(wrapper.text()).toMatch('Sign In');
  });
});
