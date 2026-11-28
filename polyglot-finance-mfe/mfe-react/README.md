# MFE 2: React Currency Converter Component

Микрофронтенд-конвертер валюты (RUB -> EUR). Реализован как изолированный Web Component на React 18.

## Контракт взаимодействия (API)

* **Тег:** `<mfe-react-converter>`
* **Входные события (Input Events):**
  * `rubles-changed` — ожидает получение базовой суммы в рублях.
    * `detail: { amount: number }`
* **Выходные события (Output Events):**
  * `euros-changed` — отправляется после конвертации в евро (курс 1 € = 100 ₽).
    * `detail: { amount: number }` — сумма в EUR

## 🛠 Запуск в режиме разработки (Standalone)

Запуск песочницы с панелью симуляции событий от Vue:

```bash
npm install
npm run dev
```

Откройте http://localhost:5002 в браузере.

## Сборка бандла для Host

```bash
npm run build
```

Бандл генерируется в dist/react-bundle.js.
