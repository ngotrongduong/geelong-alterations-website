import { rich } from './rich.js';

// Price text for one prices.json row, in the language of text dictionary t (src/i18n/*.js).
export const priceText = (p, t) => {
  if (p.quote) return t.price.quote;
  const s = `$${p.price}${p.unit ? t.price.units[p.unit] : ''}`;
  return p.from ? t.price.from(s) : s;
};

// The same as HTML for the price rows of the new design: only the amount is bold, the words around it are small.
export const priceHtml = (p, t) => {
  if (p.quote) return `<span class="quote">${t.price.quote}</span>`;
  // hangs: the empty half of a full-width bracket at its end hangs out, so the ink ends with the price
  const unit = p.unit ? t.price.units[p.unit].replace(/\S.*/, (u) => `<small class="unit${u.endsWith('）') ? ' hangs' : ''}">${u}</small>`) : '';
  const [before, after] = p.from ? t.price.from('|').split('|').map((s) => s.trim()) : [];
  return (before ? `<small>${before}</small> ` : '') + `$${p.price}${unit}` + (after ? ` <small>${after}</small>` : '');
};

// The row's name on the page: the shorter one when there is one. Measurements ("20 cm") stay on one line.
export const rowName = (p, lang) => (p.short?.[lang] ?? p.item[lang]).replace(/\d+ (cm|厘米|ਸੈਂਟੀਮੀਟਰ)\)?/g, '[$&]');

// The same as HTML for the rows: what it says in brackets goes to the next line as one piece. A Chinese bracket gets a
// space before it, in place of its own empty half, which inner.css hangs out.
export const rowHtml = (p, lang) =>
  rich(rowName(p, lang).replace(/[(（].*[)）]\]?/, '{$&}').replace('{（', ' {（')).replace('{', '<span class="bracket">').replace('}', '</span>');

// Prices by row id: { hem: 15, waist: 35, ... }
export const pricesById = (prices) =>
  Object.fromEntries(prices.flatMap((g) => g.items).filter((p) => p.id).map((p) => [p.id, p.price]));
