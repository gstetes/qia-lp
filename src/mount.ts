import { createApp, type Component } from 'vue';
import { i18n } from './i18n';
import './style.css';

/** Cada HTML monta a sua página com o mesmo setup. */
export function mount(page: Component) {
    createApp(page).use(i18n).mount('#app');
}
