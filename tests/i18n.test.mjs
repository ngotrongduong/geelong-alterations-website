// Every language must have the same text keys as English, and every price row a name in every language,
// so no page can show a blank or an English gap by accident.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import en from '../src/i18n/en.js';
import vi from '../src/i18n/vi.js';
import zh from '../src/i18n/zh.js';
import pa from '../src/i18n/pa.js';
import prices from '../src/data/prices.json' with { type: 'json' };

// Shape of a dictionary: keys, array lengths and value kinds (string/function), but not the words.
const shape = (v) =>
  typeof v === 'function' ? 'fn'
  : Array.isArray(v) ? v.map(shape)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]))
  : typeof v;

for (const [code, dict] of Object.entries({ vi, zh, pa })) {
  test(`${code} has the same keys as en`, () => assert.deepEqual(shape(dict), shape(en)));
}

test('shape check catches a missing key (control)', () => {
  const broken = { ...vi, site: { ...vi.site } };
  assert.ok(delete broken.site.parking && vi.site.parking);
  assert.notDeepEqual(shape(broken), shape(en));
});

test('every price group, row and note has all four languages', () => {
  const named = (o) => ['en', 'vi', 'zh', 'pa'].every((c) => typeof o[c] === 'string' && o[c].length > 0);
  for (const g of prices) {
    assert.ok(named(g.group), JSON.stringify(g.group));
    if (g.note) assert.ok(named(g.note), JSON.stringify(g.note));
    for (const p of g.items) {
      assert.ok(named(p.item), JSON.stringify(p.item));
      if (p.unit) for (const d of [en, vi, zh, pa]) assert.ok(d.price.units[p.unit], p.unit);
    }
  }
});
