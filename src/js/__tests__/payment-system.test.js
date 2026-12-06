import getPaymentSystem, { getAllowedLengths } from "../payment-system";

describe("Определение платёжной системы", () => {
  test.each([
    ["4111111111111111", "visa"],
    ["5555555555554444", "mastercard"],
    ["2221000000000009", "mastercard"],
    ["378282246310005", "amex"],
    ["340000000000009", "amex"],
    ["2200000000000004", "mir"],
    ["4111 1111 1111 1111", "visa"],
  ])("определяет %s как %s", (number, expected) => {
    expect(getPaymentSystem(number)).toBe(expected);
  });

  test.each([
    "",
    "   ",
    "6011111111111117",
    "4111-1111-1111-1111",
    "411111111111111a",
    null,
  ])("не определяет систему для %p", (number) => {
    expect(getPaymentSystem(number)).toBe("unknown");
  });

  test.each([
    ["4111111111111", "visa"],
    ["411111111111111", "unknown"],
    ["4111111111111111111", "visa"],
    ["555555555555444", "unknown"],
    ["370000000000002", "amex"],
    ["3700000000000020", "unknown"],
    ["22000000000000040", "mir"],
  ])("проверяет длину номера %s", (number, expected) => {
    expect(getPaymentSystem(number)).toBe(expected);
  });

  test.each([
    ["50", "unknown"],
    ["51", "mastercard"],
    ["55", "mastercard"],
    ["56", "unknown"],
    ["2221", "mastercard"],
    ["2720", "mastercard"],
    ["2721", "unknown"],
    ["2200", "mir"],
    ["2204", "mir"],
    ["2205", "unknown"],
  ])("проверяет префикс %s", (prefix, expected) => {
    const number = prefix + "2221000000000009".slice(prefix.length);
    expect(getPaymentSystem(number)).toBe(expected);
  });
});

describe("Допустимые длины карт", () => {
  test.each([
    ["4111111111111111", [13, 16, 19]],
    ["5555555555554444", [16]],
    ["378282246310005", [15]],
    ["2200000000000004", [16, 17, 18, 19]],
    ["6011111111111117", []],
    ["", []],
  ])("проверяет длины для %s", (number, expected) => {
    expect(getAllowedLengths(number)).toEqual(expected);
  });
});
