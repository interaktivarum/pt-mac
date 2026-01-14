import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [{ path: '', name: 'Home', component: () => import('pages/IndexPage.vue') }]
  },
  {
    path: '/tales',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: ':id', name: 'TaleLobby', component: () => import('pages/TaleLobbyPage.vue') }
    ]
  },
  {
    path: '/play',
    component: () => import('layouts/PlayLayout.vue'),
    children: [
      { path: ':id', name: 'TalePlay', component: () => import('pages/TalePlayPage.vue') }
    ]
  },
  {
    path: '/create',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'GameCreate', component: () => import('pages/create/GameCreatePage.vue') },
      // { path: ':id', name: 'TaleEdit', component: () => import('pages/create/TaleEditPage.vue') }
    ]
  },
  {
    path: '/edit',
    component: () => import('layouts/EditLayout.vue'),
    children: [
      // { path: ':id', name: 'TaleEdit', component: () => import('pages/create/TaleEditPage.vue') },
      { path: ':id', name: 'GameEdit', component: () => import('pages/create/GameEditPage.vue') }
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
