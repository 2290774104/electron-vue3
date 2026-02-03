import { createApp } from 'vue';
import router from './router';
import App from './App.vue';

import '@/styles/base.scss';

createApp(App).use(router).mount('#app');
