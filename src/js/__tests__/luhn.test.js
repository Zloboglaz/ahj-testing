import isValidCardNumber from "../luhn";

describe("Проверка номера карты", () => {
  test.each([
    "4111111111111111",
    "5555555555554444",
    "378282246310005",
    "2200000000000004",
    "4222222222222",
    "0004111111111111111",
  ])("принимает правильный номер %s", (number) => {
    expect(isValidCardNumber(number)).toBe(true);
  });

  test.each(["4111 1111 1111 1111", "  5555 5555 5555 4444  "])(
    "принимает номер с пробелами %s",
    (number) => {
      expect(isValidCardNumber(number)).toBe(true);
    },
  );

  test.each(["4111111111111112", "5555555555554445"])(
    "отклоняет неправильную контрольную цифру %s",
    (number) => {
      expect(isValidCardNumber(number)).toBe(false);
    },
  );

  test.each([
    "",
    "   ",
    "4111-1111-1111-1111",
    "411111111111111a",
    "4111111111111111\n",
    null,
    4111111111111111,
    "0000000000000000",
  ])("отклоняет неправильное значение %p", (number) => {
    expect(isValidCardNumber(number)).toBe(false);
  });

  test("отклоняет слишком короткий номер", () => {
    expect(isValidCardNumber("422222222222")).toBe(false);
  });

  test("отклоняет слишком длинный номер", () => {
    expect(isValidCardNumber("00004111111111111111")).toBe(false);
  });
});
