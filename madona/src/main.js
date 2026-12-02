import { createApp } from 'vue'
import App from './App.vue'
import { revealDirective } from './directives/reveal'

import './assets/styles/main.css'
import './assets/styles/base.css'

const app = createApp(App)
app.directive('reveal', revealDirective)
app.mount('#app')