import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/cronograma',
      name: 'cronograma',
      component: () => import('../views/CronogramaView.vue'),
    },
    {
      path: '/minha-agenda',
      name: 'minhaagenda',
      component: () => import('../views/MinhaAgendaView.vue'),
    },
    {
      path: '/palestrantes-e-patrocinadores',
      name: 'palestrantes-e-patrocinadores',
      component: () => import('../views/ExtraView.vue'),
    },
  ],
})

export default router
