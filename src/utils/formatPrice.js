const NUMERIC_RANGE_RE = /^\d+\s*-\s*\d+$/;

export const isNumericPrice = (price) =>
  typeof price === "number" || (typeof price === "string" && NUMERIC_RANGE_RE.test(price.trim()));

export const formatPrice = (price) => {
  if (price === null || price === undefined || price === "") return null;
  if (typeof price === "number") return `${price} ₺`;
  const trimmed = String(price).trim();
  if (!trimmed) return null;
  if (NUMERIC_RANGE_RE.test(trimmed)) return `${trimmed} ₺`;
  return trimmed;
};
