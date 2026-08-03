export const formatPrice = (value) => {
  if (value >= 1000000) {
    const millions = value / 1000000;
    return `$${millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(2)}M`;
  }
  return `$${value.toLocaleString("en-US")}`;
};

export const formatFullPrice = (value) =>
  `$${value.toLocaleString("en-US")}`;

export const formatSqft = (value) => `${value.toLocaleString("en-US")} sq ft`;
