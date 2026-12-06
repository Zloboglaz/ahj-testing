import isValidCardNumber from './luhn';
import getPaymentSystem, { getAllowedLengths } from './payment-system';
import visa from '../images/visa.svg';
import mastercard from '../images/mastercard.svg';
import amex from '../images/amex.svg';
import mir from '../images/mir.svg';

export default function initValidator() {
  const form = document.querySelector('.validator-form');
  const input = document.querySelector('#card-number');
  const result = document.querySelector('.result');
  const cards = document.querySelectorAll('.payment-card');
  const images = { visa, mastercard, amex, mir };
  const names = {
    visa: 'Visa',
    mastercard: 'Mastercard',
    amex: 'American Express',
    mir: 'Мир',
  };

  cards.forEach((card) => {
    card.src = images[card.dataset.system];
  });

  function highlightSystem(system) {
    cards.forEach((card) => {
      card.classList.toggle('is-active', card.dataset.system === system);
      card.classList.toggle('is-muted', system !== 'unknown' && card.dataset.system !== system);
    });
  }

  function showResult(message, isValid) {
    result.textContent = message;
    result.className = isValid ? 'result result-success' : 'result result-error';
    input.setAttribute('aria-invalid', String(!isValid));
  }

  input.addEventListener('input', () => {
    result.textContent = '';
    result.className = 'result';
    input.removeAttribute('aria-invalid');
    highlightSystem(getPaymentSystem(input.value));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const number = input.value.replace(/ /g, '');
    const system = getPaymentSystem(number);
    highlightSystem(system);

    if (number.length === 0) {
      showResult('Введите номер карты.', false);
      return;
    }

    if (/\D/.test(number)) {
      showResult('Используйте только цифры и пробелы.', false);
      return;
    }

    if (number.length < 13 || number.length > 19) {
      showResult('Номер карты должен содержать от 13 до 19 цифр.', false);
      return;
    }

    const lengths = getAllowedLengths(number);

    if (lengths.length > 0 && !lengths.includes(number.length)) {
      showResult(`Неправильная длина номера. Допустимо цифр: ${lengths.join(', ')}.`, false);
      return;
    }

    if (system === 'unknown') {
      showResult('Неизвестная платёжная система. Поддерживаются Visa, Mastercard, American Express и Мир.', false);
      return;
    }

    if (!isValidCardNumber(number)) {
      showResult('Номер некорректен: проверка по алгоритму Луна не пройдена.', false);
      return;
    }

    showResult(`Номер корректен. Платёжная система: ${names[system]}.`, true);
  });
}
