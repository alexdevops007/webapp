import { createRouter, createWebHistory } from 'vue-router';
import ScreenPage from './pages/shared/ScreenPage.vue';
import { screens } from './config/screens';

const routes = screens.map((screen) => ({
  path: screen.path,
  name: screen.key,
  component: ScreenPage,
  meta: { screenKey: screen.key },
}));

routes.push({ path: '/:pathMatch(.*)*', redirect: '/'});

export default createRouter({
  history: createWebHistory(),
  routes,
});
