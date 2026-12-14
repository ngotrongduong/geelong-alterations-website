// The English home page is one finished file, public/index.html. Its prices, phone, hours and closed dates are
// written in it, so this checks they stay equal to src/data: change a price there and this test says what to change here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import business from '../src/data/business.json' with { type: 'json' };
import prices from '../src/data/prices.json' with { type: 'json' };

const html = fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

// [[price, isFrom], ...] for each group, in page order; a free quote is [null, false].
const pageGroups = (page) =>
  [...page.matchAll(/<ul class="rows">(.*?)<\/ul>/gs)].map(([, ul]) =>
    [...ul.matchAll(/<span class="row__price">(.*?)<\/span>\s*<\/li>/gs)].map(([, cell]) => [
      cell.includes('$') ? Number(cell.match(/\$(\d+)/)[1]) : null,
      /<small>from<\/small>/.test(cell),
    ]));
const groups = prices.map((g) => g.items.map((p) => [p.quote ? null : p.price, Boolean(p.from)]));
// The curtain list is on the page twice: in the price book and again in its own section.
const dataGroups = [...groups, groups[prices.findIndex((g) => g.group.en === 'Curtains and home')]];

test('every price on the home page equals prices.json', () => assert.deepEqual(pageGroups(html), dataGroups));

test('price check catches a wrong price (control)', () =>
  assert.notDeepEqual(pageGroups(html.replace('<span class="row__price">$35</span>', '<span class="row__price">$36</span>')), dataGroups));

test('closed dates and hours equal business.json', () => {
  assert.deepEqual(JSON.parse(html.match(/var CLOSED_DATES = (\[.*?\]);/)[1]), business.closedDates);
  const min = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const onPage = JSON.parse(html.match(/var HOURS = (\{.*?\});/)[1].replace(/(\d): /g, '"$1": '));
  business.hours.forEach((h, d) => assert.deepEqual(onPage[d], h && h.map(min), `day ${d}`));
});

test('phone and address are the shop\'s', () => {
  const digits = business.phone.replace(/\s/g, '');
  for (const [, n] of html.matchAll(/href="(?:tel|sms):([^"]+)"/g)) assert.equal(n, digits);
  assert.ok(html.includes(business.street) && html.includes(business.postcode));
});

test('the page keeps its questions and the quick-answer box', () => {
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

test("the page keeps the shop's before-and-after photos", () => {
  for (const name of ['work-jeans-tear', 'work-jumper-holes', 'work-knitwear-holes']) {
    assert.ok(html.includes(`<img src="img/${name}.webp"`), name);
    assert.ok(fs.existsSync(new URL(`../public/img/${name}.webp`, import.meta.url)), name);
  }
});

test('the page may be indexed and is not marked as a preview', () => {
  assert.ok(!/noindex/i.test(html));
  assert.ok(!/Design preview/i.test(html));
});
