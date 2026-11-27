const summaryEl = document.getElementById('host-summary');

// Слушаем результат работы третьего блока (Angular)
window.addEventListener('discount-applied', (event) => {
  const { base, discount, final } = event.detail;
  
  summaryEl.innerHTML = `
    <strong>Итог из Host (Vanilla JS):</strong><br/>
    Базовая цена: ${base} руб.<br/>
    Скидка: ${discount}%<br/>
    <strong>К оплате со скидкой: ${final.toFixed(2)} руб.</strong>
  `;
});