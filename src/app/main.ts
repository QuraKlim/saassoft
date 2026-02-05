import Aura from '@primeuix/themes/aura'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'

import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
    .use(PrimeVue, {
        theme: {
            preset: Aura,
        },
    })
    .mount('#app')
