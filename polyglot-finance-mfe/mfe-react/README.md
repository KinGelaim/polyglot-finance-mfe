# MFE 2: React Currency Converter Component

Микрофронтенд-конвертер валюты (RUB -> EUR). Реализован как изолированный Web Component на React 18.

## Контракт взаимодействия (API)

* **Тег:** `<mfe-react-converter>`
* **Входные события (Input Events):**
  * `rubles-changed` — ожидает получение базовой суммы.
    * `detail: { amount: number }`
* **Выходные события (Output Events):** Нет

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
