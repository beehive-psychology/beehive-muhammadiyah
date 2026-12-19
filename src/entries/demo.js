import { createApp } from 'vue'
import { createPinia } from 'pinia'
import DemoView from '../views/DemoView.vue'
import '../styles/base.css'
import '../styles/demo.css'
import '../styles/reader.css'
import '../styles/motion-demo.css'

createApp(DemoView).use(createPinia()).mount('#app')
