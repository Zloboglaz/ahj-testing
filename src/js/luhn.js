export default function isValidCardNumber(value) {
  if (typeof value !== 'string') {
    return false;
  }

  const number = value.replace(/ /g, '');

  if (number.length < 13 || number.length > 19 || /\D/.test(number) || /^0+$/.test(number)) {
    return false;
  }

  let sum = 0;
  let doubleDigit = false;

  for (let index = number.length - 1; index >= 0; index -= 1) {
    let digit = Number(number[index]);

    if (doubleDigit) {
      digit *= 2;

      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    doubleDigit = !doubleDigit;
  }

  return sum % 10 === 0;
}
