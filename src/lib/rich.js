// Small marks in the site's own texts (src/i18n, prices.json, reviews.js), used with set:html:
// [words] stay on one line, _words_ get the stitched underline. "20 cm" gets a no-break space too, and so do the
// Vietnamese words "dạ hội", "sơ mi", "phù dâu" and "quần jeans".
const together = /(?<=\d) (?=cm\b)|(?<=dạ) (?=hội)|(?<=sơ) (?=mi\b)|(?<=phù) (?=dâu)|(?<=quần) (?=jeans)/gi;
export const rich = (s) =>
  s.replace(together, ' ').replace(/_([^_]+)_/g, '<span class="stitch">$1</span>').replace(/\[([^\]]+)\]/g, '<span class="nowrap">$1</span>');

// The same text without marks, for JSON-LD and attributes.
export const plain = (s) => s.replace(/<[^>]+>|[[\]_]/g, '');

// The last two words stay together, so a note never ends on a lone price.
export const tie = (s) => s.replace(/ (\S+)$/, ' $1');

// A heading or lede: marks, and the last two words kept together in Vietnamese and Punjabi. Chinese has no word
// spaces, and English balances its lines in CSS.
export const lede = (lang, s) => rich(lang === 'vi' || lang === 'pa' ? tie(s) : s);

// Chinese with a <wbr> between its words: with word-break keep-all (inner.css) a line ends after a word, not inside one.
// The segmenter splits a few of the shop's words (婚 / 纱, 缝纫 / 活); those stay whole, like [words].
const segmenter = new Intl.Segmenter('zh', { granularity: 'word' });
const zhKeep = /(婚纱|缝纫活)/;
const zhWords = (s) => s.split(/(\[[^\]]*\])/)
  .flatMap((part) => (part.startsWith('[') ? [part] : part.split(zhKeep).map((p, i) => (i % 2 ? `[${p}]` : p))))
  .map((part) => (part.startsWith('[') ? part
  : [...segmenter.segment(part)].map(({ segment, isWordLike }, i, all) => (isWordLike && all[i - 1]?.isWordLike ? '<wbr>' : '') + segment).join('')))
  .join('').replace(/(?<=\p{L})(?=\[)|(?<=\])(?=\p{L})/gu, '<wbr>');

// The same on the inner pages, where English keeps its last two words together too.
export const headed = (lang, s) => rich(lang === 'zh' ? zhWords(s) : tie(s));
