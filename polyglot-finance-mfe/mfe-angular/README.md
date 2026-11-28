# MFE 3: Angular Discount Slider Component

Микрофронтенд-калькулятор скидок. Реализован как изолированный Web Component с помощью `@angular/elements`.

## Контракт взаимодействия (API)

* **Тег:** `<mfe-angular-slider>`
* **Входные события (Input Events):**
  * `euros-changed` — базовая цена в евро (после конвертации в React).
    * `detail: { amount: number }`
* **Выходные события (Output Events):**
  * `discount-applied` — отправляется при изменении процента скидки или входной суммы.
    * `detail: { base: number, discount: number, final: number }` (все суммы в EUR)

## Запуск песочницы (Standalone)

```bash
npm install
npm run start
```

Откройте http://localhost:5003 в браузере.
