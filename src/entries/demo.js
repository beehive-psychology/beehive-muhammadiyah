import { createApp } from 'vue'
import { createPinia } from 'pinia'
import DemoView from '../views/DemoView.vue'
import '../styles/base.css'

createApp(DemoView).use(createPinia()).mount('#app')
