// Opening hours helpers, shared by the page build and the "open now" badge in the browser.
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

// Day names and the open/closed badge in each site language. Kept here, not in src/i18n,
// because the badge runs in the browser and should not pull in the whole site text.
const TEXT = {
  en: {
    locale: 'en-AU',
    days: DAYS,
    open: (t) => `Open now until ${t}`,
    opens: (when, t) => `Closed now. Opens ${when} at ${t}`,
    closed: 'Closed now', today: 'today', tomorrow: 'tomorrow',
  },
  vi: {
    locale: 'vi',
    days: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
    open: (t) => `Đang mở cửa đến ${t}`,
    opens: (when, t) => `Đang đóng cửa. Mở lại ${when} lúc ${t}`,
    closed: 'Đang đóng cửa', today: 'hôm nay', tomorrow: 'ngày mai',
  },
  zh: {
    locale: 'zh-CN',
    days: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
    open: (t) => `营业中，营业至 ${t}`,
    opens: (when, t) => `已打烊，${when} ${t} 开门`,
    closed: '已打烊', today: '今天', tomorrow: '明天',
  },
  pa: {
    locale: 'pa',
    days: ['ਐਤਵਾਰ', 'ਸੋਮਵਾਰ', 'ਮੰਗਲਵਾਰ', 'ਬੁੱਧਵਾਰ', 'ਵੀਰਵਾਰ', 'ਸ਼ੁੱਕਰਵਾਰ', 'ਸ਼ਨੀਵਾਰ'],
    open: (t) => `ਹੁਣ ਖੁੱਲ੍ਹਾ ਹੈ, ${t} ਤੱਕ`,
    opens: (when, t) => `ਹੁਣ ਬੰਦ ਹੈ। ${when} ${t} ਵਜੇ ਖੁੱਲ੍ਹੇਗਾ`,
    closed: 'ਹੁਣ ਬੰਦ ਹੈ', today: 'ਅੱਜ', tomorrow: 'ਕੱਲ੍ਹ',
  },
};

export const dayName = (lang, d) => TEXT[lang].days[d];

// English uses "7:30 am"; the other languages use the 24-hour clock ("7:30", "19:00").
export const timeText = (lang, t) => (lang === 'en' ? formatTime(t) : `${Number(t.slice(0, 2))}:${t.slice(3)}`);

// closed: dates the shop is shut although it normally opens that weekday (public holidays), as "YYYY-MM-DD".
export function openStatus(hours, date, lang = 'en', closed = []) {
  const L = TEXT[lang];
  // Up to three weeks ahead, enough to get past the Christmas break.
  for (let i = 0; i < 21; i++) {
    // shortcut: steps 24 h at a time, so late on the night daylight saving starts a day can be skipped; that night is a Saturday and Sunday is closed anyway.
    const then = new Date(date.getTime() + i * 864e5);
    const { day, minutes, ymd } = melbourneNow(then);
    const h = closed.includes(ymd) ? null : hours[day];
    if (!h) continue;
    if (i === 0 && minutes >= toMin(h[0])) {
      if (minutes < toMin(h[1])) return { open: true, text: L.open(timeText(lang, h[1])) };
      continue;
    }
    const when = i === 0 ? L.today : i === 1 ? L.tomorrow : i < 7 ? L.days[day]
      : new Intl.DateTimeFormat(L.locale, { timeZone: 'Australia/Melbourne', weekday: 'long', day: 'numeric', month: 'long' }).format(then);
    return { open: false, text: L.opens(when, timeText(lang, h[0])) };
  }
  return { open: false, text: L.closed };
}
