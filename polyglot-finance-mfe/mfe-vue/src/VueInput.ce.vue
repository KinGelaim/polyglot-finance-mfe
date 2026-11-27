<template>
  <div class="vue-container">
    <label for="rubles-input">Введите сумму в рублях:</label>
    <div class="input-wrapper">
      <input
        id="rubles-input"
        type="number"
        min="0"
        v-model.number="amount"
        @input="emitRublesChange"
        placeholder="Например: 1000"
      />
      <span class="currency-label">₽</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const amount = ref(0);

const emitRublesChange = () => {
  // Браузерная шина событий для общения с React, Angular и Host
  window.dispatchEvent(
    new CustomEvent('rubles-changed', {
      detail: { amount: amount.value || 0 },
      bubbles: true,
      composed: true // Позволяет событию выходить за пределы Shadow DOM
    })
  );
};
</script>

<style>
/* Эти стили попадут в Shadow DOM и будут изолированы от других MFE */
.vue-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-size: 0.9rem;
  color: #555;
}

.input-wrapper {
  display: flex;
  align-items: center;
  position: relative;
  width: 100%;
}

input {
  width: 100%;
  padding: 0.6rem 2rem 0.6rem 0.8rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  outline: none;
  box-sizing: border-box;
}

input:focus {
  border-color: #42b883;
  box-shadow: 0 0 0 2px rgba(66, 184, 131, 0.2);
}

.currency-label {
  position: absolute;
  right: 10px;
  color: #888;
  font-weight: bold;
}
</style>