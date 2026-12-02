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

export function openStatus(hours, date) {
  const { day, minutes } = melbourneNow(date);
  const today = hours[day];
  if (today && minutes >= toMin(today[0]) && minutes < toMin(today[1])) {
    return { open: true, text: `Open now until ${formatTime(today[1])}` };
  }
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const h = hours[d];
    if (!h || (i === 0 && minutes >= toMin(h[0]))) continue;
    const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAYS[d];
    return { open: false, text: `Closed now. Opens ${when} at ${formatTime(h[0])}` };
  }
  return { open: false, text: 'Closed now' };
}
