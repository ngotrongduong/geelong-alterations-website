// Opening hours helpers, shared by the page build and the live open or closed status in the browser.
// hours: array indexed by weekday (0 = Sunday), each entry null (closed) or ["HH:MM", "HH:MM"].

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

// "07:30" -> "7:30 am", "19:00" -> "7 pm"
export function formatTime(t) {
  const h = Number(t.slice(0, 2));
  const m = t.slice(3);
  const h12 = h % 12 || 12;
  return `${h12}${m === '00' ? '' : ':' + m} ${h < 12 ? 'am' : 'pm'}`;
}

// Weekday and minutes since midnight in Geelong, whatever the viewer's own time zone.
export function melbourneNow(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Australia/Melbourne', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type).value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const ymd = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Melbourne' }).format(date); // "2026-12-24"
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')), ymd };
}

const NB = '\u00a0'; // times and dates never break across lines
const nb = (s) => s.replace(/ /g, NB);

// Day names and the open/closed words in each site language. Kept here, not in src/i18n,
// because they run in the browser and should not pull in the whole site text.
// short: the two-line status of the new design (a main line, and when it opens or closes under it).
const TEXT = {
  en: {
    locale: 'en-AU',
    days: DAYS,
    shortDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    open: (t) => `Open now until ${t}`,
    opens: (when, t) => `Closed now. Opens ${when} at ${t}`,
    closed: 'Closed now', today: 'today', tomorrow: 'tomorrow',
    short: {
      open: `Open${NB}now`, until: (t) => `until ${t}`,
      closed: `Closed${NB}now`, closedToday: 'Closed today', christmas: 'Closed for Christmas',
      today: (t) => t,
      onDay: (day, t) => `${TEXT.en.shortDays[day]}${NB}${t}`,
      onDate: (day, d, m, t) => `${nb(`${TEXT.en.shortDays[day]} ${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]}`)}, ${t}`,
      opens: (when) => `opens ${when}`,
      back: (when) => `back ${when}`,
    },
  },
  vi: {
    locale: 'vi',
    days: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
    shortDays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    open: (t) => `Đang mở cửa đến ${t}`,
    opens: (when, t) => `Đang đóng cửa. Mở lại ${when} lúc ${t}`,
    closed: 'Đang đóng cửa', today: 'hôm nay', tomorrow: 'ngày mai',
    short: {
      open: 'Đang mở cửa', until: (t) => `đến ${t}`,
      closed: 'Đang đóng cửa', closedToday: 'Hôm nay nghỉ', christmas: 'Nghỉ Giáng sinh',
      today: (t) => `lúc${NB}${t}`,
      onDay: (day, t) => `${nb(TEXT.vi.days[day])} lúc${NB}${t}`,
      onDate: (day, d, m, t) => `${nb(`${TEXT.vi.days[day]} ${d}/${m}`)}, ${t}`,
      opens: (when) => `mở cửa ${when}`,
      back: (when) => `mở lại ${when}`,
    },
  },
  zh: {
    locale: 'zh-CN',
    days: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
    shortDays: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
    open: (t) => `营业中，营业至 ${t}`,
    opens: (when, t) => `已打烊，${when} ${t} 开门`,
    closed: '已打烊', today: '今天', tomorrow: '明天',
    short: {
      open: '营业中', until: (t) => `营业至 ${t}`,
      closed: '已打烊', closedToday: '今天休息', christmas: '圣诞休息',
      today: (t) => `今天${NB}${t}`,
      onDay: (day, t) => `${TEXT.zh.shortDays[day]}${NB}${t}`,
      onDate: (day, d, m, t) => `${nb(`${m} 月 ${d} 日`)}（${TEXT.zh.shortDays[day]}）${t}`,
      opens: (when) => `${when}${NB}开门`,
      back: (when) => `${when} 恢复营业`,
    },
  },
  pa: {
    locale: 'pa',
    days: ['ਐਤਵਾਰ', 'ਸੋਮਵਾਰ', 'ਮੰਗਲਵਾਰ', 'ਬੁੱਧਵਾਰ', 'ਵੀਰਵਾਰ', 'ਸ਼ੁੱਕਰਵਾਰ', 'ਸ਼ਨੀਵਾਰ'],
    shortDays: ['ਐਤ', 'ਸੋਮ', 'ਮੰਗਲ', 'ਬੁੱਧ', 'ਵੀਰ', 'ਸ਼ੁੱਕਰ', 'ਸ਼ਨੀ'],
    open: (t) => `ਹੁਣ ਖੁੱਲ੍ਹਾ ਹੈ, ${t} ਤੱਕ`,
    opens: (when, t) => `ਹੁਣ ਬੰਦ ਹੈ। ${when} ${t} ਵਜੇ ਖੁੱਲ੍ਹੇਗਾ`,
    closed: 'ਹੁਣ ਬੰਦ ਹੈ', today: 'ਅੱਜ', tomorrow: 'ਕੱਲ੍ਹ',
    short: {
      open: 'ਹੁਣ ਖੁੱਲ੍ਹਾ ਹੈ', until: (t) => `${t} ਤੱਕ`,
      closed: 'ਹੁਣ ਬੰਦ ਹੈ', closedToday: 'ਅੱਜ ਬੰਦ ਹੈ', christmas: 'ਕ੍ਰਿਸਮਸ ਲਈ ਬੰਦ',
      today: (t) => `${t}${NB}ਵਜੇ`,
      onDay: (day, t) => `${TEXT.pa.days[day]} ${t}${NB}ਵਜੇ`,
      onDate: (day, d, m, t) => `${nb(`${TEXT.pa.days[day]} ${d} ${['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'][m - 1]}`)}, ${t}${NB}ਵਜੇ`,
      opens: (when) => `${when} ਖੁੱਲ੍ਹੇਗਾ`,
      back: (when) => `${when} ਖੁੱਲ੍ਹੇਗਾ`,
    },
  },
};

export const dayName = (lang, d) => TEXT[lang].days[d];
export const shortDay = (lang, d) => TEXT[lang].shortDays[d];

// English uses "7:30 am"; the other languages use the 24-hour clock ("7:30", "19:00").
export const timeText = (lang, t) => (lang === 'en' ? formatTime(t) : `${Number(t.slice(0, 2))}:${t.slice(3)}`);

// ["07:30", "19:00"] -> "7:30 am – 7 pm", kept on one line.
export const timeRange = (lang, h) => h.map((t) => nb(timeText(lang, t))).join('\u2009–\u2009');

// "2026-12-24" -> "Thursday 24 December" in the page's language.
export const dateText = (lang, ymd) =>
  new Intl.DateTimeFormat(TEXT[lang].locale, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(ymd));

// Days in a row with the same hours, Monday first: [{ from: 1, to: 1, h }, { from: 2, to: 5, h }, ...]
export const dayGroups = (hours) =>
  [1, 2, 3, 4, 5, 6, 0].reduce((out, d) => {
    const last = out.at(-1);
    if (last && String(last.h) === String(hours[d])) last.to = d;
    else out.push({ from: d, to: d, h: hours[d] });
    return out;
  }, []);

// The first open day after the Christmas break: { ymd: "2027-01-04", at: "09:00" }
export function reopening({ hours, closedDates, christmas }) {
  for (let t = Date.parse(christmas.to) + 864e5; ; t += 864e5) {
    const date = new Date(t);
    const ymd = date.toISOString().slice(0, 10);
    const h = hours[date.getUTCDay()];
    if (h && !closedDates.includes(ymd)) return { ymd, at: h[0] };
  }
}

// Looks up to three weeks ahead, enough to get past the Christmas break. Open now: { until }. Closed: the next opening,
// i days ahead; crossed is true when a closed date lies between now and then. null when nothing opens in that time.
function nextChange(hours, date, isClosed) {
  let crossed = false;
  for (let i = 0; i < 21; i++) {
    // shortcut: steps 24 h at a time, so late on the night daylight saving starts a day can be skipped; that night is a Saturday and Sunday is closed anyway.
    const then = new Date(date.getTime() + i * 864e5);
    const { day, minutes, ymd } = melbourneNow(then);
    if (isClosed(ymd)) { crossed = true; continue; }
    const h = hours[day];
    if (!h) continue;
    if (i === 0 && minutes >= toMin(h[0])) {
      if (minutes < toMin(h[1])) return { until: h[1] };
      continue;
    }
    return { i, day, ymd, then, at: h[0], crossed };
  }
  return null;
}

// closed: dates the shop is shut although it normally opens that weekday (public holidays), as "YYYY-MM-DD".
export function openStatus(hours, date, lang = 'en', closed = []) {
  const L = TEXT[lang];
  const next = nextChange(hours, date, (ymd) => closed.includes(ymd));
  if (!next) return { open: false, text: L.closed };
  if (next.until) return { open: true, text: L.open(timeText(lang, next.until)) };
  const { i, day, then, at } = next;
  const when = i === 0 ? L.today : i === 1 ? L.tomorrow : i < 7 ? L.days[day]
    : new Intl.DateTimeFormat(L.locale, { timeZone: 'Australia/Melbourne', weekday: 'long', day: 'numeric', month: 'long' }).format(then);
  return { open: false, text: L.opens(when, timeText(lang, at)) };
}

// The new design's status in two lines: { open, main: "Closed now", sub: "opens Tue 7:30 am" }, or null.
// A weekday alone is only safe when the opening is within 6 days and no closed date lies before it; otherwise the date
// is said ("Mon 4 Jan, 9 am").
export function shortStatus({ hours, closedDates, christmas }, date, lang = 'en') {
  const S = TEXT[lang].short;
  const inChristmas = (ymd) => ymd >= christmas.from && ymd <= christmas.to;
  const isClosed = (ymd) => inChristmas(ymd) || closedDates.includes(ymd);
  const next = nextChange(hours, date, isClosed);
  if (!next) return null;
  if (next.until) return { open: true, main: S.open, sub: S.until(nb(timeText(lang, next.until))) };
  const t = nb(timeText(lang, next.at));
  const [, m, d] = next.ymd.split('-').map(Number);
  const when = next.i === 0 ? S.today(t) : next.crossed || next.i > 6 ? S.onDate(next.day, d, m, t) : S.onDay(next.day, t);
  const today = melbourneNow(date).ymd;
  if (isClosed(today)) return { open: false, main: inChristmas(today) ? S.christmas : S.closedToday, sub: S.back(when) };
  return { open: false, main: S.closed, sub: S.opens(when) };
}
