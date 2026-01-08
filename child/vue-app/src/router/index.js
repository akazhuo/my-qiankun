import Vue from 'vue';
import VueRouter from 'vue-router';
import HomeView from '@/HomeView.vue';
import AboutView from '@/AboutView.vue';

Vue.use(VueRouter);
const routes = [
  {
    name: 'Home',
    path: '/',
    component: HomeView,
  },
  {
    name: 'About',
    path: '/about',
    component: AboutView,
  },
];
export default routes;
