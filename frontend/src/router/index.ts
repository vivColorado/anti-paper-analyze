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
        }
    ]
})

export default router
