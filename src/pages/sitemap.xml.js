// Sitemap for Google: every page in every language.
import { LANGS, lurl } from '../i18n/index.js';

const PAGES = ['/', '/prices', '/wedding-formal', '/curtains-cushions'];

export const GET = ({ site }) => {
  const urls = LANGS.flatMap((l) => PAGES.map((p) => `  <url><loc>${new URL(lurl(l.code, p), site).href}</loc></url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
