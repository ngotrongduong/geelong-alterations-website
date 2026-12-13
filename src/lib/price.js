// Price text for one prices.json row, in the language of text dictionary t (src/i18n/*.js).
export const priceText = (p, t) => {
  if (p.quote) return t.price.quote;
  const s = `$${p.price}${p.unit ? t.price.units[p.unit] : ''}`;
  return p.from ? t.price.from(s) : s;
};

// The same as HTML for the price rows of the new design: only the amount is bold, the words around it are small.
export const priceHtml = (p, t) => {
  if (p.quote) return t.price.quote;
  const unit = p.unit ? t.price.units[p.unit].replace(/\S.*/, '<small>$&</small>') : '';
  const [before, after] = p.from ? t.price.from('|').split('|').map((s) => s.trim()) : [];
  return (before ? `<small>${before}</small> ` : '') + `$${p.price}${unit}` + (after ? ` <small>${after}</small>` : '');
};

// The row's name on the page: the shorter one when there is one. Measurements ("20 cm") stay on one line.
export const rowName = (p, lang) => (p.short?.[lang] ?? p.item[lang]).replace(/\d+ (cm|厘米|ਸੈਂਟੀਮੀਟਰ)\)?/g, '[$&]');

// Prices by row id: { hem: 15, waist: 35, ... }
export const pricesById = (prices) =>
  Object.fromEntries(prices.flatMap((g) => g.items).filter((p) => p.id).map((p) => [p.id, p.price]));
