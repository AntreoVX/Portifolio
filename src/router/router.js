import { createRouter, createWebHistory } from 'vue-router'

import HomeView               from "@/components/views/HomeView.vue"
import TrabalhosView          from '@/components/views/TrabalhosView.vue'
import TrabalhosDeitaledView  from '@/components/views/TrabalhosDeitaledView.vue'
import AboutView              from '@/components/views/AboutView.vue'
import ArtesView              from '@/components/views/ArtesView.vue'

import homeIco     from '@/assets/ico/favicon.ico'

const routes = [
  { 
    path: '/', 
    name: 'Home', 
    component: HomeView,
    meta: { favicon: homeIco }
  },
  { 
    path: '/trabalhos', 
    name: 'Trabalhos', 
    component: TrabalhosView,
    meta: { favicon: homeIco }
  },
  {
    path: '/trabalhos/:id',
    name: 'trabalho-detalhado',
    component:TrabalhosDeitaledView,
  },
  { 
    path: '/about', 
    name: 'About', 
    component: AboutView,
    meta: { favicon: homeIco }
  },
    { 
    path: '/artes', 
    name: 'Artes', 
    component: ArtesView,
    meta: { favicon: homeIco }
  },

  

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return { top: 0, left: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  if (to.name === 'Dogten') {
    sessionStorage.removeItem('unlocked_dogten')
  }

  const faviconUrl = to.meta.favicon || homeIco
  let link = document.querySelector("link[rel~='icon']")

  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }

  link.href = faviconUrl
})

export default router