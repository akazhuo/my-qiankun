import { registerMicroApps, start } from 'qiankun';
import { createApp } from 'vue';
import { createWebHistory, createRouter } from 'vue-router';
import App from './App.vue';
import VueApp from './VueApp.vue';

registerMicroApps([
  {
    name: 'react app', // app name registered
    entry: '//localhost:7100',
    container: '#yourContainer',
    activeRule: '/yourActiveRule',
  },
  {
    name: 'vue app',
    entry: '//localhost:7100',
    container: '#vue-app',
    activeRule: '/vue-app',
  },
]);

const routes = [{ path: '/vue-app', name: 'Home', component: VueApp }];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

start();
createApp(App).use(router).mount('#app');
