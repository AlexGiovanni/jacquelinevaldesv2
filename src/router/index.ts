import { createRouter, createWebHistory } from 'vue-router'
import AboutPage from '../pages/AboutPage.vue'
import FaqPage from '../pages/FaqPage.vue'
import SchedulePage from '../pages/SchedulePage.vue'
import TeachingPage from '../pages/TeachingPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/about' },
    { path: '/about', name: 'about', component: AboutPage },
    { path: '/teaching', name: 'teaching', component: TeachingPage },
    { path: '/faq', name: 'faq', component: FaqPage },
    { path: '/schedule', name: 'schedule', component: SchedulePage },
    { path: '/:pathMatch(.*)*', redirect: '/about' },
  ],
})
