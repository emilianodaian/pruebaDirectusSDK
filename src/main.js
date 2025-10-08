import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import directus from './services/directus';

const token = localStorage.getItem('directus_token');
if (token) {
  directus.setToken(token);
}

createApp(App).use(router).mount('#app');
