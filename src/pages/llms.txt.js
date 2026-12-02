// /llms.txt: a plain-text summary of the shop for AI assistants (ChatGPT, Perplexity, Gemini, Claude).
// Built from the same data files as the pages, so prices and hours never drift.
import business from '../data/business.json';
import prices from '../data/prices.json';
import en from '../i18n/en.js';
import { dayName, formatTime } from '../lib/hours.js';
import { priceText } from '../lib/price.js';
import { lurl } from '../i18n/index.js';

export const GET = ({ site }) => {
  const b = business;
  const h = en.home;
  const link = (p) => new URL(lurl('en', p), site).href;
  const faqData = {
    hem: Math.min(...prices[0].items.filter((p) => p.item.en.startsWith('Shorten pants')).map((p) => p.price)),
    phone: b.phone,
    rush: en.rush(b.rushSmall, b.rushLargePercent),
    address: `${b.street}, ${b.suburb}`,
  };
  const lines = [
    `# ${b.name}`,
    '',
    `> Family-run clothes alterations and repairs shop at ${b.street}, ${b.suburb} ${b.state} ${b.postcode} (Geelong, Victoria, Australia). Walk in, no appointment needed. Most jobs are ready within 24 hours; urgent small jobs often in 15 minutes to an hour. Rated ${b.rating} out of 5 from ${b.reviewCountText} Google reviews.`,
    '',
    `- Phone and text: ${b.phone} (text a photo of the item for a price)`,
    `- Address: ${b.street}, ${b.suburb} ${b.state} ${b.postcode}. Street parking nearby.`,
    `- Serves: Geelong, Newtown, Geelong West, Hamlyn Heights, Highton, Belmont, Waurn Ponds`,
    `- Google Maps and reviews: ${b.googleMapsUrl}`,
    '',
    '## Opening hours (Melbourne time)',
    '',
    ...[1, 2, 3, 4, 5, 6, 0].map((d) => `- ${dayName('en', d)}: ${b.hours[d] ? `${formatTime(b.hours[d][0])} to ${formatTime(b.hours[d][1])}` : 'Closed'}`),
    '- Closed on Victorian public holidays, and over Christmas from 24 December to 2 January.',
    '',
    '## Services',
    '',
    ...h.services.map(([name, text]) => `- ${name}: ${text}`),
    '',
    '## Prices (AUD)',
    '',
    en.prices.lede,
    '',
    ...prices.flatMap((g) => [`### ${g.group.en}`, '', ...g.items.map((p) => `- ${p.item.en}: ${priceText(p, en)}`), ...(g.note ? ['', g.note.en] : []), '']),
    en.rush(b.rushSmall, b.rushLargePercent),
    '',
    '## Common questions',
    '',
    ...h.faq.flatMap(([q, a]) => [`### ${q}`, '', a(faqData), '']),
    '## Pages',
    '',
    `- [Home](${link('/')}): services, turnaround, reviews, map`,
    `- [Full price list](${link('/prices')})`,
    `- [Wedding and formal dress alterations](${link('/wedding-formal')})`,
    `- [Curtain shortening, cushion covers and custom sewing](${link('/curtains-cushions')})`,
    '- The site is also in Vietnamese (/vi/), Chinese (/zh/) and Punjabi (/pa/).',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
