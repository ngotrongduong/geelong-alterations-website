// Reads the built home page of every language (run `npm run build` first) and checks that what it says equals src/data:
// prices, hours, phone, address, rating, closed dates. Also that the live pages may be indexed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import business from '../src/data/business.json' with { type: 'json' };
import prices from '../src/data/prices.json' with { type: 'json' };
import en from '../src/i18n/en.js';
import vi from '../src/i18n/vi.js';
import zh from '../src/i18n/zh.js';
import pa from '../src/i18n/pa.js';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => fs.readFileSync(new URL(path, dist), 'utf8');
const phone = business.phone.replace(/\s/g, '');

// [[price, isFrom], ...] for each group, in page order; a free quote is [null, false].
const pageGroups = (page, from) =>
  [...page.matchAll(/<ul class="rows">(.*?)<\/ul>/gs)].map(([, ul]) =>
    [...ul.matchAll(/<span class="row__price">(.*?)<\/span>\s*<\/li>/gs)].map(([, cell]) => [
      cell.includes('$') ? Number(cell.match(/\$(\d+)/)[1]) : null,
      cell.includes(`<small>${from}</small>`),
    ]));
const groups = prices.map((g) => g.items.map((p) => [p.quote ? null : p.price, Boolean(p.from)]));
// The curtain list is on the page twice: in the price book and again in its own section.
const dataGroups = [...groups, groups[prices.findIndex((g) => g.id === 'curtains')]];

// The opening times as printed, as weekday -> ["HH:MM", "HH:MM"] or null. English prints "7:30 am", the others "7:30".
const pageHours = (page) => Object.fromEntries(
  [...page.matchAll(/<tr data-dow="(\d)"><th[^>]*>.*?<\/th><td>(.*?)<\/td>/gs)].map(([, day, cell]) => [day,
    cell.includes('–') ? cell.split('–').map((t) => {
      const [, h, m = '00', half] = t.match(/(\d+)(?::(\d\d))?\s*(am|pm)?/);
      return `${String((Number(h) % (half ? 12 : 24)) + (half === 'pm' ? 12 : 0)).padStart(2, '0')}:${m}`;
    }) : null]));
const dataHours = Object.fromEntries(business.hours.map((h, d) => [String(d), h]));

for (const [code, htmlLang, t] of [['en', 'en-AU', en], ['vi', 'vi', vi], ['zh', 'zh-Hans', zh], ['pa', 'pa', pa]]) {
  const page = read(code === 'en' ? 'index.html' : `${code}/index.html`);
  const from = t.price.from('|').replace('|', '').trim();

  test(`${code}: every price equals prices.json`, () => assert.deepEqual(pageGroups(page, from), dataGroups));
  test(`${code}: price check catches a wrong price (control)`, () => {
    const wrong = page.replace('<span class="row__price">$35</span>', '<span class="row__price">$36</span>');
    assert.notEqual(wrong, page);
    assert.notDeepEqual(pageGroups(wrong, from), dataGroups);
  });

  test(`${code}: opening hours equal business.json`, () => assert.deepEqual(pageHours(page), dataHours));
  test(`${code}: hours check catches a wrong time (control)`, () => {
    const wrong = page.replace(/(<tr data-dow="1">.*?<td>)9/s, '$18');
    assert.notEqual(wrong, page);
    assert.notDeepEqual(pageHours(wrong), dataHours);
  });

  test(`${code}: phone, address and rating are the shop's`, () => {
    const numbers = [...page.matchAll(/href="(?:tel|sms):([^"]+)"/g)].map((m) => m[1]);
    assert.ok(numbers.length > 5);
    for (const n of numbers) assert.equal(n, phone);
    assert.ok(page.includes(business.street) && page.includes(business.postcode));
    assert.ok(page.includes(String(business.rating).replace('.', '<span class="num__pt">.</span>')));
    assert.ok(page.includes(business.reviewCountText));
  });

  test(`${code}: the page is in its language, may be indexed and is not marked as a preview`, () => {
    assert.ok(page.includes(`<html lang="${htmlLang}"`));
    assert.ok(!/noindex/i.test(page));
    assert.ok(!/Design preview|Website preview/i.test(page));
  });
}

test('the script that shows open or closed knows every closed date', () => {
  // the build writes small scripts into the page itself; _astro/ exists only when one is too large for that
  const files = fs.existsSync(new URL('_astro/', dist)) ? fs.readdirSync(new URL('_astro/', dist)) : [];
  const script = files.filter((f) => f.endsWith('.js')).map((f) => read(`_astro/${f}`)).join('') + read('index.html');
  for (const date of [...business.closedDates, business.christmas.from, business.christmas.to]) assert.ok(script.includes(date), date);
});
