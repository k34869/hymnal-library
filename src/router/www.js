import { createRouter, createWebHashHistory } from 'vue-router';
import MarkdownView from '~/views/MarkdownViewWww.vue';

const routes = [
  {
    path: '/:pathMatch(.*)*',
    component: MarkdownView,
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
