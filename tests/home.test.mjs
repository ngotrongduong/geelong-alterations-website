// The home pages. The English home is one finished file, public/index.html, copied as it is to dist/index.html; the
// Vietnamese, Chinese and Punjabi homes are built by Astro (run `npm run build` first). Prices, phone, hours and closed
// dates are written in all of them, so this checks they stay equal to src/data: change a price there and this test says
// what to change here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import business from '../src/data/business.json' with { type: 'json' };
import prices from '../src/data/prices.json' with { type: 'json' };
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

// ---------------------------------------------------------------- the English home: public/index.html
const html = fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

test('en: the built home is public/index.html, byte for byte (Astro builds no English home)', () => {
  assert.ok(fs.readFileSync(new URL('index.html', dist)).equals(fs.readFileSync(new URL('../public/index.html', import.meta.url))));
});

test('en: every price on the home page equals prices.json', () => assert.deepEqual(pageGroups(html, 'from'), dataGroups));

test('en: price check catches a wrong price (control)', () =>
  assert.notDeepEqual(pageGroups(html.replace('<span class="row__price">$35</span>', '<span class="row__price">$36</span>'), 'from'), dataGroups));

test('en: closed dates and hours equal business.json', () => {
  assert.deepEqual(JSON.parse(html.match(/var CLOSED_DATES = (\[.*?\]);/)[1]), business.closedDates);
  const min = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const onPage = JSON.parse(html.match(/var HOURS = (\{.*?\});/)[1].replace(/(\d): /g, '"$1": '));
  business.hours.forEach((h, d) => assert.deepEqual(onPage[d], h && h.map(min), `day ${d}`));
});

test('en: phone and address are the shop\'s', () => {
  for (const [, n] of html.matchAll(/href="(?:tel|sms):([^"]+)"/g)) assert.equal(n, phone);
  assert.ok(html.includes(business.street) && html.includes(business.postcode));
});

test('en: the page keeps its questions and the quick-answer box', () => {
  assert.match(html, /<section class="faq [^>]*id="questions"/);
  assert.match(html, /<div class="qa" data-qa>/);
  // Search engines must be told the same questions and answers that visitors read.
  const text = (s) => s.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').trim();
  const shown = [...html.matchAll(/<details>\s*<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>/gs)].map(([, q, a]) => [text(q), text(a)]);
  const told = JSON.parse(html.match(/<script type="application\/ld\+json">(\{[^\n]*"FAQPage"[^\n]*\})<\/script>/)[1])
    .mainEntity.map((q) => [q.name, q.acceptedAnswer.text]);
  assert.ok(shown.length > 5);
  assert.deepEqual(told, shown);
});

test("en: the page keeps the shop's before-and-after photos", () => {
  for (const name of ['work-jeans-tear', 'work-jumper-holes', 'work-knitwear-holes']) {
    assert.ok(html.includes(`<img src="img/${name}.webp"`), name);
    assert.ok(fs.existsSync(new URL(`../public/img/${name}.webp`, import.meta.url)), name);
  }
});

test('en: the page may be indexed and is not marked as a preview', () => {
  assert.ok(!/noindex/i.test(html));
  assert.ok(!/Design preview/i.test(html));
});

// ---------------------------------------------------------------- the homes Astro builds: vi, zh, pa

// The opening times as printed, as weekday -> ["HH:MM", "HH:MM"] or null (printed as "7:30").
const pageHours = (page) => Object.fromEntries(
  [...page.matchAll(/<tr data-dow="(\d)"><th[^>]*>.*?<\/th><td>(.*?)<\/td>/gs)].map(([, day, cell]) => [day,
    cell.includes('–') ? cell.split('–').map((t) => {
      const [, h, m = '00', half] = t.match(/(\d+)(?::(\d\d))?\s*(am|pm)?/);
      return `${String((Number(h) % (half ? 12 : 24)) + (half === 'pm' ? 12 : 0)).padStart(2, '0')}:${m}`;
    }) : null]));
const dataHours = Object.fromEntries(business.hours.map((h, d) => [String(d), h]));

for (const [code, htmlLang, t] of [['vi', 'vi', vi], ['zh', 'zh-Hans', zh], ['pa', 'pa', pa]]) {
  const page = read(`${code}/index.html`);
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
  const script = files.filter((f) => f.endsWith('.js')).map((f) => read(`_astro/${f}`)).join('') + read('vi/index.html');
  for (const date of [...business.closedDates, business.christmas.from, business.christmas.to]) assert.ok(script.includes(date), date);
});
