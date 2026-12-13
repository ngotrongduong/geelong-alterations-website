// The site's languages. English lives at the root (/prices), the others under their code (/vi/prices).
import en from './en.js';
import vi from './vi.js';
import zh from './zh.js';
import pa from './pa.js';
import { url } from '../lib/url.js';

// short: the language's name in the new design's header and footer.
export const LANGS = [
  { code: 'en', html: 'en-AU', name: 'English', short: 'EN', t: en },
  { code: 'vi', html: 'vi', name: 'Tiếng Việt', short: 'Tiếng Việt', t: vi },
  { code: 'zh', html: 'zh-Hans', name: '中文', short: '中文', t: zh },
  { code: 'pa', html: 'pa', name: 'ਪੰਜਾਬੀ', short: 'ਪੰਜਾਬੀ', t: pa },
];

export const getLang = (code) => LANGS.find((l) => l.code === code);

// For getStaticPaths in src/pages/[...lang]/: one page per language.
export const langPaths = () =>
  LANGS.map((l) => ({ params: { lang: l.code === 'en' ? undefined : l.code }, props: { lang: l.code } }));

// Link to a page in a given language: lurl('vi', '/prices') -> '/vi/prices/' (plus the site base path).
// The trailing slash matches the built folder, so GitHub Pages serves it without a redirect.
export const lurl = (code, path) =>
  url((code === 'en' ? '' : '/' + code) + (/^[^#]*[^/#]$/.test(path) ? path + '/' : path));
