import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'dashboard', component: () => import('../pages/Dashboard.vue') },
  { path: '/settings', name: 'settings', component: () => import('../pages/Settings.vue') },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
