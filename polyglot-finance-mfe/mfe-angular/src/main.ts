import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { SliderComponent } from './app/slider/slider.component';
import 'zone.js'; // Важно для обнаружения изменений

// Инициализируем Angular без монтирования корневого app-root
createApplication()
  .then((appRef) => {
    // Оборачиваем standalone SliderComponent в Web Component
    const sliderElement = createCustomElement(SliderComponent, {
      injector: appRef.injector,
    });

    // Регистрируем кастомный HTML-тег
    if (!customElements.get('mfe-angular-slider')) {
      customElements.define('mfe-angular-slider', sliderElement);
    }
  })
  .catch((err) => console.error(err));
