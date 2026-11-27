import { defineCustomElement } from 'vue';
import VueInputComponent from './VueInput.ce.vue';

// Превращаем Vue-компонент в нативный Custom Element (Web Component)
const VueInputElement = defineCustomElement(VueInputComponent);

// Регистрируем его в браузере, чтобы тег <mfe-vue-input> заработал в Host
if (!customElements.get('mfe-vue-input')) {
  customElements.define('mfe-vue-input', VueInputElement);
}