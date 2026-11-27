import React from 'react';
import ReactDOM from 'react-dom/client';
import { Converter } from './Converter';

// Стили, которые попадут внутрь Shadow DOM
const styles = `
  .converter-card {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    font-family: inherit;
  }
  .rate-info {
    font-size: 0.8rem;
    color: #666;
    background: #eef8ff;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    display: inline-block;
    align-self: flex-start;
  }
  .result-display {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #f8fafc;
    padding: 0.75rem;
    border-radius: 6px;
    border: 1px dashed #61dafb;
  }
  .label {
    font-size: 0.95rem;
    color: #334155;
  }
  .value {
    font-size: 1.3rem;
    font-weight: bold;
    color: #0284c7;
  }
  .hint {
    font-size: 0.8rem;
    color: #94a3b8;
    font-style: italic;
  }
`;

class ReactConverterElement extends HTMLElement {
  connectedCallback() {
    // Создаем Shadow DOM для полной изоляции стилей
    const shadowRoot = this.attachShadow({ mode: 'open' });

    // Добавляем стили внутрь Shadow DOM
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    shadowRoot.appendChild(styleSheet);

    // Точка монтирования для React
    const mountPoint = document.createElement('div');
    shadowRoot.appendChild(mountPoint);

    this.root = ReactDOM.createRoot(mountPoint);
    this.root.render(<Converter />);
  }

  disconnectedCallback() {
    // Корректная очистка при удалении элемента из DOM
    if (this.root) {
      this.root.unmount();
    }
  }
}

// Регистрируем кастомный тег в браузере
if (!customElements.get('mfe-react-converter')) {
  customElements.define('mfe-react-converter', ReactConverterElement);
}