const visa = {
  name: "visa",
  lengths: [13, 16, 19],
};

const mastercard = {
  name: "mastercard",
  lengths: [16],
};

const amex = {
  name: "amex",
  lengths: [15],
};

const mir = {
  name: "mir",
  lengths: [16, 17, 18, 19],
};

function findSystem(value) {
  if (typeof value !== "string") {
    return undefined;
  }

  const number = value.replace(/ /g, "");

  if (number.length === 0 || /\D/.test(number)) {
    return undefined;
  }

  const firstTwo = Number(number.slice(0, 2));
  const firstFour = Number(number.slice(0, 4));

  if (number.startsWith("4")) {
    return visa;
  }

  if (
    (firstTwo >= 51 && firstTwo <= 55) ||
    (firstFour >= 2221 && firstFour <= 2720)
  ) {
    return mastercard;
  }

  if (number.startsWith("34") || number.startsWith("37")) {
    return amex;
  }

  if (firstFour >= 2200 && firstFour <= 2204) {
    return mir;
  }

  return undefined;
}

export function getAllowedLengths(value) {
  const system = findSystem(value);

  if (system) {
    return system.lengths.slice();
  }

  return [];
}

export default function getPaymentSystem(value) {
  const system = findSystem(value);

  if (!system) {
    return "unknown";
  }

  const number = value.replace(/ /g, "");

  if (!system.lengths.includes(number.length)) {
    return "unknown";
  }

  return system.name;
}
