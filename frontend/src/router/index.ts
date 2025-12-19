import { createRouter, createWebHistory } from 'vue-router'
import AnalyzerView from '../views/AnalyzerView.vue'
import UploadView from '../views/UploadView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            redirect: '/upload'
        },
        {
            path: '/upload',
            name: 'upload',
            component: UploadView
        },
        {
            path: '/analyze/:id?',
            name: 'analyze',
            component: AnalyzerView
        },
        {
            path: '/graph',
            name: 'graph',
            component: () => import('../views/KnowledgeGraphView.vue')
        },
        {
            path: '/gallery',
            name: 'gallery',
            component: () => import('../views/GalleryView.vue')
        },
        {
            path: '/history',
            name: 'history',
            component: () => import('../views/HistoryView.vue')
        }
    ]
})

export default router
