// Reads the built inner pages of every language (run `npm run build` first) and checks that what they say equals
// src/data: every price on every page with its job, its "from" and its unit, the hours, the phone, the map.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import business from '../src/data/business.json' with { type: 'json' };
import prices from '../src/data/prices.json' with { type: 'json' };
import en from '../src/i18n/en.js';
import vi from '../src/i18n/vi.js';
import zh from '../src/i18n/zh.js';
import pa from '../src/i18n/pa.js';
import { priceText } from '../src/lib/price.js';

const read = (path) => fs.readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const phone = business.phone.replace(/\s/g, '');
const between = (page, start, end) => page.slice(page.indexOf(start), page.indexOf(end, page.indexOf(start)));
const all = (text, re) => [...text.matchAll(re)].map(([, value]) => value);
// Words without markup or spaces: the pages keep a measurement together with their own marks and no-break spaces.
const plain = (html) => html.replace(/<[^>]*>/g, '').replace(/&#39;/g, "'").replace(/[\s\[\]]/g, '');

const groupOf = (id) => prices.find((g) => g.id === id).items;
const row = (id) => prices.flatMap((g) => g.items).find((p) => p.id === id);
const nameOf = (p, code) => plain(p.short?.[code] ?? p.item[code]);
const perMetre = row('curtain').price;

// The prices page's index: [group, its job, price with "from" or the free quote, unit], in page order.
const pageIndex = (page) => between(page, '<ol class="ix">', '</ol>').split('<li>').slice(1).map((li) => [
  plain(li.match(/class="ix__name">(.*?)<\/span><span class="ix__job/s)[1]),
  plain(li.match(/class="ix__job">(.*?)<\/span>\s*<span class="ix__price/s)[1]),
  plain(li.match(/class="ix__price">(.*)<\/a>/s)[1]),
]);
// each row shows the group's headline job (flagged in prices.json, exactly one per group) with its own price
const headline = (g) => {
  const flagged = g.items.filter((i) => i.headline);
  assert.equal(flagged.length, 1, `${g.id} has one headline job`);
  return flagged[0];
};
const dataIndex = (code, t) => prices.map((g) => {
  const p = headline(g);
  const price = p.quote ? t.price.quote : (p.from ? t.price.from(`$${p.price}`) : `$${p.price}`) + (p.unit ? t.price.units[p.unit] : '');
  return [g.group[code], nameOf(p, code), price].map(plain);
});

// Every ruled list of a page: [[job, price text], ...] for each list, in page order.
const pageRows = (page) => all(page, /<ul class="rows">(.*?)<\/ul>/gs).map((ul) =>
  [...ul.matchAll(/<li><span>(.*?)<\/span><span class="row__price">(.*?)<\/span><\/li>/gs)].map(([, name, price]) => [plain(name), plain(price)]));
const lists = {
  prices: prices.map((g) => g.items),
  // where prices start: dresses; suits with the three trouser hems (the opening's docket has no prices)
  'wedding-formal': [
    groupOf('dresses').filter((p) => p.id !== 'schoolDress'),
    [...groupOf('suits').filter((p) => p.id !== 'puffer'), ...groupOf('pants').slice(0, 3)],
  ],
  'curtains-cushions': [groupOf('curtains')],
  privacy: [],
};
const dataRows = (name, code, t) => lists[name].map((list) => list.map((p) => [nameOf(p, code), plain(priceText(p, t))]));

// The curtains page's tape: one price for each whole metre, 1 to 4 m.
const pageTape = (page) => [...page.matchAll(/class="tape__price"><span class="label">(.*?)<\/span><span class="num">\$(\d+)</g)].map(([, label, price]) => [label, Number(price)]);
const dataTape = (t) => [1, 2, 3, 4].map((n) => [t.curtains.metre(n), n * perMetre]);

// Any amount anywhere on a page, its head included, comes from the price list: a price, whole metres of curtain, a lined
// dress hem (the second layer costs $5 less), or one of the two surcharges that the list names.
const hems = groupOf('dresses').filter((p) => p.unit === 'per layer').map((p) => 2 * p.price - 5);
const known = new Set([...prices.flatMap((g) => g.items).map((p) => p.price), ...dataTape(en).map(([, n]) => n), ...hems, 5, business.rushSmall]);
const strangers = (page) => all(page, /\$(\d+)/g).map(Number).filter((n) => !known.has(n));

for (const [code, t] of Object.entries({ en, vi, zh, pa })) {
  const open = (page) => read(`${code === 'en' ? '' : `${code}/`}${page}/index.html`);
  const pages = Object.fromEntries(Object.keys(lists).map((p) => [p, open(p)]));

  test(`${code}: the price index equals prices.json`, () => assert.deepEqual(pageIndex(pages.prices), dataIndex(code, t)));
  test(`${code}: the index check catches each wrong price and a lost unit (controls)`, () => {
    const [start, end] = [pages.prices.indexOf('<ol class="ix">'), pages.prices.indexOf('</ol>', pages.prices.indexOf('<ol class="ix">'))];
    const inIndex = (change) => pages.prices.slice(0, start) + change(pages.prices.slice(start, end)) + pages.prices.slice(end);
    const amounts = [...pages.prices.slice(start, end).matchAll(/class="num">\$(\d+)</g)];
    assert.equal(amounts.length, prices.filter((g) => g.items.some((i) => !i.quote)).length);
    for (const [i] of amounts.entries()) {
      let n = -1;
      const wrong = inIndex((ix) => ix.replace(/class="num">\$(\d+)</g, (m, p) => (++n === i ? `class="num">$${Number(p) + 1}<` : m)));
      assert.notEqual(wrong, pages.prices);
      assert.notDeepEqual(pageIndex(wrong), dataIndex(code, t));
    }
    const unit = inIndex((ix) => ix.replace(/(<\/span>\s*)<small( class="hangs")?>[^<]*<\/small>\s*<\/span>\s*<\/a>/, '$1</span></a>'));
    assert.notEqual(unit, pages.prices);
    assert.notDeepEqual(pageIndex(unit), dataIndex(code, t));
    // another job in a row (the group's cheapest one, say) is caught too
    const job = inIndex((ix) => ix.replace(/(class="ix__job">)[^<]+/, '$1Sew on a button'));
    assert.notEqual(job, pages.prices);
    assert.notDeepEqual(pageIndex(job), dataIndex(code, t));
  });

  test(`${code}: the Wedding docket says wedding and formal wear is a free quote, and names no price`, () => {
    const docket = between(pages['wedding-formal'], '<div class="wed__docket">', '<div class="open__copy">');
    assert.ok(plain(docket).includes(plain(prices.find((g) => g.id === 'wedding').group[code])));
    assert.ok(plain(docket).includes(plain(t.price.quote)));
    assert.deepEqual(all(docket, /\$(\d+)/g), []);
  });
  test(`${code}: the docket check catches a price in the docket (control)`, () => {
    const wrong = pages['wedding-formal'].replace('<span class="wed__quote">', '<span class="wed__quote">$40 ');
    const docket = between(wrong, '<div class="wed__docket">', '<div class="open__copy">');
    assert.notDeepEqual(all(docket, /\$(\d+)/g), []);
  });

  test(`${code}: the tape measure equals the curtain price times the metres`, () => assert.deepEqual(pageTape(pages['curtains-cushions']), dataTape(t)));
  test(`${code}: the tape check catches a wrong price (control)`, () => {
    const wrong = pages['curtains-cushions'].replace(`class="num">$${2 * perMetre}<`, `class="num">$${2 * perMetre + 5}<`);
    assert.notEqual(wrong, pages['curtains-cushions']);
    assert.notDeepEqual(pageTape(wrong), dataTape(t));
  });
  test(`${code}: the curtain example says the price of two metres`, () =>
    assert.ok(pages['curtains-cushions'].includes(`<p class="hang__example">${t.curtains.example(2 * perMetre)}</p>`)));

  for (const [name, page] of Object.entries(pages)) {
    test(`${code}/${name}: every row equals prices.json: job, price, "from" and unit`, () => assert.deepEqual(pageRows(page), dataRows(name, code, t)));
    test(`${code}/${name}: no amount that the price list does not have`, () => assert.deepEqual(strangers(page), []));
    test(`${code}/${name}: the amount check catches a stranger (control)`, () => assert.deepEqual(strangers(page.replace('</h1>', ' $37</h1>')), [37]));
    if (lists[name].length) {
      test(`${code}/${name}: the row check catches each wrong price, a lost "from" or unit and a lost row (controls)`, () => {
        const wrongs = [...page.matchAll(/class="row__price">(?:(?!<\/li>)[^$])*\$(\d+)/g)].map((m) => {
          const end = m.index + m[0].length;
          return `${page.slice(0, end - m[1].length)}${Number(m[1]) + 1}${page.slice(end)}`;
        });
        assert.equal(wrongs.length, lists[name].flat().filter((p) => !p.quote).length);
        wrongs.push(page.replace(/(class="row__price">.*?)<small.*?<\/small>/s, '$1'), page.replace(/<li><span>.*?<\/li>(?=\s*<li><span>)/s, ''));
        for (const wrong of wrongs) {
          assert.notEqual(wrong, page);
          assert.notDeepEqual(pageRows(wrong), dataRows(name, code, t));
        }
      });
    }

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
