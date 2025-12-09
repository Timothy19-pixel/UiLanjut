import { createRouter, createWebHistory } from 'vue-router'

import Todo from '@/views/Todo.vue'
import Completed from '@/views/Completed.vue'
import EditTodo from '@/views/editodo.vue'
import History from '@/views/History.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Todo },
    { path: '/completed', component: Completed },
    { path: '/history', component: History },
    { path: '/edit/:id', component: EditTodo, props: true }
  ]
})

export default router