import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useThemeStore } from '@perfect-design/ui'
import '@fontsource-variable/ibm-plex-sans'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import App from './App.vue'
import router from './router'
import './main.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
// Editorial pack: serif display, hairline rules, reading-first.
useThemeStore().setStyle('editorial')
useThemeStore().init()
app.mount('#app')
