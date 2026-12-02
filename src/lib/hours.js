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
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

// Day names and the open/closed badge in each site language. Kept here, not in src/i18n,
// because the badge runs in the browser and should not pull in the whole site text.
const TEXT = {
  en: {
    days: DAYS,
    open: (t) => `Open now until ${t}`,
    opens: (when, t) => `Closed now. Opens ${when} at ${t}`,
    closed: 'Closed now', today: 'today', tomorrow: 'tomorrow',
  },
  vi: {
    days: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
    open: (t) => `Đang mở cửa đến ${t}`,
    opens: (when, t) => `Đang đóng cửa. Mở lại ${when} lúc ${t}`,
    closed: 'Đang đóng cửa', today: 'hôm nay', tomorrow: 'ngày mai',
  },
  zh: {
    days: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
    open: (t) => `营业中，营业至 ${t}`,
    opens: (when, t) => `已打烊，${when} ${t} 开门`,
    closed: '已打烊', today: '今天', tomorrow: '明天',
  },
  pa: {
    days: ['ਐਤਵਾਰ', 'ਸੋਮਵਾਰ', 'ਮੰਗਲਵਾਰ', 'ਬੁੱਧਵਾਰ', 'ਵੀਰਵਾਰ', 'ਸ਼ੁੱਕਰਵਾਰ', 'ਸ਼ਨੀਵਾਰ'],
    open: (t) => `ਹੁਣ ਖੁੱਲ੍ਹਾ ਹੈ, ${t} ਤੱਕ`,
    opens: (when, t) => `ਹੁਣ ਬੰਦ ਹੈ। ${when} ${t} ਵਜੇ ਖੁੱਲ੍ਹੇਗਾ`,
    closed: 'ਹੁਣ ਬੰਦ ਹੈ', today: 'ਅੱਜ', tomorrow: 'ਕੱਲ੍ਹ',
  },
};

export const dayName = (lang, d) => TEXT[lang].days[d];

// English uses "7:30 am"; the other languages use the 24-hour clock ("7:30", "19:00").
export const timeText = (lang, t) => (lang === 'en' ? formatTime(t) : `${Number(t.slice(0, 2))}:${t.slice(3)}`);

export function openStatus(hours, date, lang = 'en') {
  const L = TEXT[lang];
  const { day, minutes } = melbourneNow(date);
  const today = hours[day];
  if (today && minutes >= toMin(today[0]) && minutes < toMin(today[1])) {
    return { open: true, text: L.open(timeText(lang, today[1])) };
  }
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const h = hours[d];
    if (!h || (i === 0 && minutes >= toMin(h[0]))) continue;
    const when = i === 0 ? L.today : i === 1 ? L.tomorrow : L.days[d];
    return { open: false, text: L.opens(when, timeText(lang, h[0])) };
  }
  return { open: false, text: L.closed };
}
