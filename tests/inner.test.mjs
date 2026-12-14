// Reads the built inner pages of every language (run `npm run build` first) and checks that what they say equals
// src/data: the prices of the index, of the tape measure and of the rows, the hours, the phone, the map.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import business from '../src/data/business.json' with { type: 'json' };
import prices from '../src/data/prices.json' with { type: 'json' };
import en from '../src/i18n/en.js';
import vi from '../src/i18n/vi.js';
import zh from '../src/i18n/zh.js';
import pa from '../src/i18n/pa.js';

const read = (path) => fs.readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const phone = business.phone.replace(/\s/g, '');
const between = (page, start, end) => page.slice(page.indexOf(start), page.indexOf(end, page.indexOf(start)));
const all = (text, re) => [...text.matchAll(re)].map(([, value]) => value);

// The prices page's index: [group name, price or null for a free quote, unit], in page order.
const pageIndex = (page) => between(page, '<ol class="ix">', '</ol>').split('<li>').slice(1).map((li) => [
  li.match(/class="ix__name">(.*?)</)[1],
  Number(li.match(/class="num">\$(\d+)</)?.[1]) || (li.includes('class="ix__quote"') ? null : 'no price'),
  li.match(/<\/span>\s*<small[^>]*>(.*?)<\/small>\s*<\/span>\s*<\/a>/)?.[1],
]);
const dataIndex = (code, t) => prices.map((g) => {
  const p = g.items.find((i) => i.id === g.lead) ?? g.items[0];
  return [g.group[code], p.quote ? null : p.price, p.unit && t.price.units[p.unit].trim()];
});

// The curtains page's tape: one price for each whole metre.
const pageTape = (page) => [...page.matchAll(/class="tape__price"><span class="label">(.*?)<\/span><span class="num">\$(\d+)</g)].map(([, label, price]) => [label, Number(price)]);
const perMetre = prices.flatMap((g) => g.items).find((p) => p.id === 'curtain').price;
const dataTape = (t) => [1, 2, 3, 4, 5].map((n) => [t.curtains.metre(n), n * perMetre]);

const pageRows = (page) => all(page, /<ul class="rows">(.*?)<\/ul>/gs).map((ul) =>
  all(ul, /<span class="row__price">(.*?)<\/span>\s*<\/li>/gs).map((cell) => (cell.includes('$') ? Number(cell.match(/\$(\d+)/)[1]) : null)));
const dataRows = prices.map((g) => g.items.map((p) => (p.quote ? null : p.price)));

// The wedding page's docket, the wedding dresses first: [name, "$30 per layer" or the free quote] of its three lines, as plain text (the page
// keeps a measurement together with a no-break space).
const plain = (html) => html.replace(/<[^>]*>/g, '').replace(/ /g, ' ');
const pageDocket = (page) => [...between(page, 'class="wed__docket"', '</ul>').matchAll(/<li><span>(.*?)<\/span><span class="row__price">(.*?)<\/span><\/li>/gs)].map(([, name, price]) => [plain(name), plain(price)]);
const dataDocket = (code, t) => {
  const row = (id) => prices.flatMap((g) => g.items).find((p) => p.id === id);
  const line = (p) => [p.short?.[code] ?? p.item[code], p.quote ? t.price.quote : `$${p.price}${p.unit ? t.price.units[p.unit] : ''}`];
  const dress = prices.find((g) => g.id === 'wedding').items[0];
  assert.ok(dress.quote);
  return [line(dress), line(row('dressHem')), line(row('suitSleeves'))];
};

for (const [code, t] of Object.entries({ en, vi, zh, pa })) {
  const open = (page) => read(`${code === 'en' ? '' : `${code}/`}${page}/index.html`);
  const pages = Object.fromEntries(['prices', 'wedding-formal', 'curtains-cushions', 'privacy'].map((p) => [p, open(p)]));

  test(`${code}: the price index equals prices.json`, () => assert.deepEqual(pageIndex(pages.prices), dataIndex(code, t)));
  test(`${code}: the index check catches a wrong price and a lost unit (controls)`, () => {
    const price = pages.prices.replace('class="num">$60<', 'class="num">$61<');
    assert.notEqual(price, pages.prices);
    assert.notDeepEqual(pageIndex(price), dataIndex(code, t));
    const unit = pages.prices.replace(/(class="num">\$30<\/span><\/span>\s*)<small>.*?<\/small>/, '$1');
    assert.notEqual(unit, pages.prices);
    assert.notDeepEqual(pageIndex(unit), dataIndex(code, t));
  });

  test(`${code}: the tape measure equals the curtain price times the metres`, () => assert.deepEqual(pageTape(pages['curtains-cushions']), dataTape(t)));
  test(`${code}: the tape check catches a wrong price (control)`, () => {
    const wrong = pages['curtains-cushions'].replace(`class="num">$${2 * perMetre}<`, `class="num">$${2 * perMetre + 5}<`);
    assert.notEqual(wrong, pages['curtains-cushions']);
    assert.notDeepEqual(pageTape(wrong), dataTape(t));
  });

  test(`${code}: the wedding docket equals prices.json`, () => assert.deepEqual(pageDocket(pages['wedding-formal']), dataDocket(code, t)));
  test(`${code}: the docket check catches a wrong price and a lost unit (controls)`, () => {
    const page = pages['wedding-formal'];
    for (const wrong of [page.replace('class="row__price">$30', 'class="row__price">$31'), page.replace(/(class="row__price">\$30).*?<\/small>/, '$1')]) {
      assert.notEqual(wrong, page);
      assert.notDeepEqual(pageDocket(wrong), dataDocket(code, t));
    }
  });

  test(`${code}: every row of the prices page equals prices.json`, () => assert.deepEqual(pageRows(pages.prices), dataRows));

  for (const [name, page] of Object.entries(pages)) {
    test(`${code}/${name}: phone, map, hours and head`, () => {
      const numbers = all(page, /href="(?:tel|sms):([^"]+)"/g);
      assert.ok(numbers.length > 3);
      for (const n of numbers) assert.equal(n, phone);
      assert.ok(page.includes(business.mapEmbedUrl.replaceAll('&', '&#38;')) || page.includes(business.mapEmbedUrl) || page.includes(business.mapEmbedUrl.replaceAll('&', '&amp;')));
      // the grouped hours rows still name every weekday once, the shut days as shut
      const days = [...page.matchAll(/<tr data-dow="(\d+)"><th[^>]*>.*?<\/th><td>(.*?)<\/td>/gs)].flatMap(([, dow, cell]) => [...dow].map((d) => [Number(d), cell !== t.closed]));
      assert.deepEqual(days.sort(([a], [b]) => a - b), business.hours.map((h, d) => [d, Boolean(h)]));
      assert.equal(all(page, /(<h1[ >])/g).length, 1);
      assert.equal(all(page, /(id="visit")/g).length, 1);
      assert.equal(all(page, /rel="alternate" hreflang="([^"]+)"/g).length, 4);
      assert.ok(page.includes(`rel="canonical" href="https://geelongalterations.com.au/${code === 'en' ? '' : `${code}/`}${name}/"`));
      assert.ok(!/noindex|Design preview|Website preview/i.test(page));
    });
  }
}
