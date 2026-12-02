import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatTime, openStatus } from '../src/lib/hours.js';
import business from '../src/data/business.json' with { type: 'json' };

const H = business.hours;
// Times are given in UTC; Melbourne is UTC+11 in December (daylight saving).
const at = (iso) => openStatus(H, new Date(iso));

test('formatTime', () => {
  assert.equal(formatTime('07:30'), '7:30 am');
  assert.equal(formatTime('19:00'), '7 pm');
  assert.equal(formatTime('12:00'), '12 pm');
});

test('open on a Wednesday midday', () => {
  // Wed 2 Dec 2026, 12:00 Melbourne
  assert.deepEqual(at('2026-12-02T01:00:00Z'), { open: true, text: 'Open now until 7 pm' });
});

test('before opening on a Monday', () => {
  // Mon 7 Dec 2026, 08:00 Melbourne (opens 9)
  assert.deepEqual(at('2026-12-06T21:00:00Z'), { open: false, text: 'Closed now. Opens today at 9 am' });
});

test('after closing on Saturday, next open is Monday', () => {
  // Sat 5 Dec 2026, 16:00 Melbourne (closed 3 pm), Sunday closed
  assert.deepEqual(at('2026-12-05T05:00:00Z'), { open: false, text: 'Closed now. Opens Monday at 9 am' });
});

test('badge in other languages uses their words and the 24-hour clock', () => {
  assert.deepEqual(openStatus(H, new Date('2026-12-05T05:00:00Z'), 'vi'), { open: false, text: 'Đang đóng cửa. Mở lại Thứ Hai lúc 9:00' });
  assert.deepEqual(openStatus(H, new Date('2026-12-02T01:00:00Z'), 'zh'), { open: true, text: '营业中，营业至 19:00' });
  assert.equal(openStatus(H, new Date('2026-12-02T08:00:00Z'), 'pa').text, 'ਹੁਣ ਬੰਦ ਹੈ। ਕੱਲ੍ਹ 7:30 ਵਜੇ ਖੁੱਲ੍ਹੇਗਾ');
});

test('closing time itself counts as closed', () => {
  // Wed 2 Dec 2026, 19:00 Melbourne
  assert.deepEqual(at('2026-12-02T08:00:00Z'), { open: false, text: 'Closed now. Opens tomorrow at 7:30 am' });
});
