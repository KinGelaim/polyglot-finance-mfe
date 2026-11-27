# MFE 1: Vue Input Component

Микрофронтенд ввода базовой суммы в рублях. Реализован как изолированный Web Component на Vue 3.

## Контракт взаимодействия (API)

* **Тег:** `<mfe-vue-input>`
* **Входные параметры (Props):** Нет
* **События (Output Events):**
  * `rubles-changed` — отправляется при изменении поля ввода.
    * `detail: { amount: number }`

## Запуск в режиме разработки (Standalone)

В этом режиме доступна изолированная песочница для тестирования компонента:

```bash
npm install
npm run dev
```

Откройте http://localhost:5001 в браузере.

## Сборка бандла для Host

```bash
npm run build
```

Итоговый бандл попадает в директорию dist/vue-bundle.js.
