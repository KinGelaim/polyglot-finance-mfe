# Polyglot Finance MFE (Финансовый Полиглот)

Учебный демонстрационный проект, реализующий микрофронтенд-архитектуру на базе одной страницы с одновременным использованием **Vanilla JS, Vue 3, React 18/19 и Angular**.

## Концепция проекта

Каркас страницы (Host) управляет разметкой и связывает три независимых микроприложения (MFE), каждое из которых написано на своем фреймворке. Данные текут строго по цепочке: Vue шлёт сумму в рублях в React, React переводит её в евро по фиксированному курсу и передаёт дальше в Angular, Angular применяет скидку к сумме в евро и отправляет итог в Host:

```text
[ Host: Vanilla JS / HTML / CSS ]
↓
[ MFE 1: Vue 3 ]         -> Ввод базовой суммы (RUB)
↓ (CustomEvent rubles-changed, detail: { amount: number })
[ MFE 2: React ]         -> Конвертация в EUR по курсу 1 € = 100 ₽
↓ (CustomEvent euros-changed, detail: { amount: number })
[ MFE 3: Angular ]       -> Расчет скидки от суммы в EUR (Slider)
↓ (CustomEvent discount-applied, detail: { base, discount, final })
[ Host: Vanilla JS ]     -> Итоговое резюме (EUR)
```

## Стек технологий

*   **Host (Shell):** HTML5, CSS3, Vanilla JavaScript (Orchestrator).
*   **MFE 1:** Vue 3 (Composition API / Web Component).
*   **MFE 2:** React (Hooks / Web Component).
*   **MFE 3:** Angular (Standalone Components / Angular Elements).
*   **Интеграция:** Custom Elements (Web Components) + Browser Custom Events API.
*   **Сборка:** Vite / Webpack (Module Federation) или Web Component Bundles.

## Структура проекта

```text
polyglot-finance-mfe/
├── host/                  # Чистый HTML, CSS, JS
│   ├── index.html
│   ├── style.css
│   └── app.js
├── mfe-vue/               # Vue приложение
├── mfe-react/             # React приложение
├── mfe-angular/           # Angular приложение
└── package.json
```

## Как запустить проект

1. Клонируйте репозиторий:
```bash
git clone https://github.com/KinGelaim/polyglot-finance-mfe.git
cd polyglot-finance-mfe
```

2. Установите зависимости и соберите микрофронтенды:
```bash
npm run install:all
npm run start
```

3. Запустите хост-приложение:
```
npm run start
```

4. Откройте http://localhost:3000 в браузере.

## Лицензия

Проект разработан для внутреннего использования и поставляется по лицензии MIT "как есть" (AS IS), без каких-либо гарантий и обязательств по поддержке. Issues и Pull Requests рассматриваются исключительно по настроению и возможности автора.