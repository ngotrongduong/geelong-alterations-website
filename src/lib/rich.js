// Small marks in the site's own texts (src/i18n, prices.json, reviews.js), used with set:html:
// [words] stay on one line, _words_ get the stitched underline. "20 cm" gets a no-break space too.
export const rich = (s) =>
  s.replace(/(\d) (?=cm\b)/g, '$1\u00a0').replace(/_([^_]+)_/g, '<span class="stitch">$1</span>').replace(/\[([^\]]+)\]/g, '<span class="nowrap">$1</span>');

// The same text without marks, for JSON-LD and attributes.
export const plain = (s) => s.replace(/<[^>]+>|[[\]_]/g, '');

// The last two words stay together, so a note never ends on a lone price.
export const tie = (s) => s.replace(/ (\S+)$/, '\u00a0$1');

// A heading or lede: marks, and the last two words kept together in Vietnamese and Punjabi. Chinese has no word
// spaces, and English balances its lines in CSS.
export const lede = (lang, s) => rich(lang === 'vi' || lang === 'pa' ? tie(s) : s);

// The same on the inner pages, where English keeps its last two words together too.
export const headed = (lang, s) => rich(lang === 'zh' ? s : tie(s));
