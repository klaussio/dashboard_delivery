import { createRouter, createWebHistory } from 'vue-router';

const DashboardView = () => import('@/pages/DashboardView.vue');

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
    meta: { title: 'Visão geral' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

router.afterEach((to) => {
  const base = 'Delivery Ops';
  document.title = to.meta.title ? `${to.meta.title} · ${base}` : base;
});

export default router;
