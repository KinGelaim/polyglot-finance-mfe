import React, { useState, useEffect } from 'react';

const EXCHANGE_RATE = 100; // 1 EUR = 100 RUB

export const Converter = () => {
  const [rubles, setRubles] = useState(0);

  useEffect(() => {
    // Подписываемся на событие от Vue (или от песочницы)
    const handleRublesChange = (event) => {
      if (event.detail && typeof event.detail.amount === 'number') {
        setRubles(event.detail.amount);
      }
    };

    window.addEventListener('rubles-changed', handleRublesChange);

    // Отписка при размонтировании
    return () => {
      window.removeEventListener('rubles-changed', handleRublesChange);
    };
  }, []);

  const euros = rubles / EXCHANGE_RATE;

  // После каждого изменения базовой суммы передаем рассчитанную сумму
  // в евро следующему звену цепочки — Angular
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('euros-changed', {
        detail: { amount: euros },
        bubbles: true,
        composed: true
      })
    );
  }, [euros]);

  return (
    <div className="converter-card">
      <div className="rate-info">
        Курс: 1 € = {EXCHANGE_RATE} ₽
      </div>
      <div className="result-display">
        <span className="label">Эквивалент в EUR:</span>
        <span className="value">{euros.toFixed(2)} €</span>
      </div>
      {rubles === 0 && (
        <span className="hint">Ожидание ввода суммы в блоке Vue...</span>
      )}
    </div>
  );
};