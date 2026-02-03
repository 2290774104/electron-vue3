import { createMemoryHistory, createRouter } from 'vue-router';

import IndexView from '@/views/index.vue'
import SettingView from '@/views/setting.vue'

const routes = [
  { path: '/', component: IndexView },
  { path: '/setting', component: SettingView },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router
