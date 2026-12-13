// d: the numbers and contact details the site's texts need (t.site and t.home), all from the data files.
// d.phone is a link that opens a text message; d.phonePlain is the bare number (pass linked = false to use it for both).
import business from '../data/business.json' with { type: 'json' };
import prices from '../data/prices.json' with { type: 'json' };
import { dateText, reopening, timeText } from './hours.js';
import { pricesById } from './price.js';

const digits = business.phone.replace(/\s/g, '');
export const tel = `tel:${digits}`;
export const sms = `sms:${digits}`;

export const facts = (lang, linked = true) => {
  const back = reopening(business);
  return {
    p: pricesById(prices),
    small: business.rushSmall,
    pct: business.rushLargePercent,
    street: business.street,
    suburb: business.suburb,
    postal: `${business.state} ${business.postcode}`,
    phone: linked ? `<a class="link nowrap" href="${sms}">${business.phone}</a>` : business.phone,
    phonePlain: business.phone,
    closedFrom: dateText(lang, business.christmas.from),
    backOn: dateText(lang, back.ymd),
    backAt: timeText(lang, back.at),
  };
};
