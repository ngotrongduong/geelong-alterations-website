// Price text for one prices.json row, in the language of text dictionary t (src/i18n/*.js).
export const priceText = (p, t) => {
  if (p.quote) return t.price.quote;
  const s = `$${p.price}${p.unit ? t.price.units[p.unit] : ''}`;
  return p.from ? t.price.from(s) : s;
};
