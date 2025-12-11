import { createRouter, createWebHistory } from 'vue-router';
import Home from './components/Home.vue';
import Recipes from './components/Recipes.vue';
import About from './components/About.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/recipes', component: Recipes },
  { path: '/about', component: About }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
