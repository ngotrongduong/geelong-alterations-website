// The behaviour every page of the new design shares. Without JS the page still shows the week's hours and a plain menu.
import { hours, closedDates, christmas } from '../data/business.json';
import { melbourneNow, shortStatus } from '../lib/hours.js';

const $ = (s) => document.querySelector(s);
const all = (s) => document.querySelectorAll(s);

/* ---------------- live open / closed status, today's row and the Christmas notes (Melbourne time) */
const lang = document.documentElement.dataset.lang;
function paint() {
  const now = new Date();
  const { day, ymd } = melbourneNow(now);
  const s = shortStatus({ hours, closedDates, christmas }, now, lang);
  if (s) {
    all('[data-status]').forEach((el) => { el.textContent = s.main; el.dataset.state = s.open ? 'open' : 'closed'; });
    all('[data-status-sub]').forEach((el) => { el.textContent = s.sub; });
  }
  if (ymd > christmas.to) all('[data-christmas]').forEach((el) => { el.hidden = true; });
  all('.hours tr[data-dow]').forEach((tr) => {
    const on = tr.dataset.dow.includes(day); // one weekday ("1") or several in one row ("2345")
    if (on === tr.classList.contains('is-today')) return;
    tr.classList.toggle('is-today', on);
    if (on) {
      tr.setAttribute('aria-current', 'date');
      const tag = document.createElement('span');
      tag.className = 'today-tag label';
      tag.textContent = tr.closest('table').dataset.today;
      tr.querySelector('th').append(tag);
    } else {
      tr.removeAttribute('aria-current');
      tr.querySelector('.today-tag')?.remove();
    }
  });
}
try { paint(); setInterval(paint, 60000); } catch { /* the week's hours stay */ }

/* ---------------- menu sheet (under 1000) with its paper scrim; scroll is locked while it is open.
   The sheet is a modal: everything outside the header (banner, skip link, main, footer, call bar) is inert while it is
   open, and Tab loops through the header controls and the sheet. */
const btn = $('[data-menu-btn]');
const sheet = $('#menu-sheet');
const scrim = $('[data-scrim]');
const header = sheet.closest('header');
sheet.setAttribute('role', 'dialog');
sheet.setAttribute('aria-modal', 'true');
sheet.setAttribute('aria-label', btn.textContent.trim());
const outside = [...document.body.children].filter((el) => el !== header && el !== scrim && el.tagName !== 'SCRIPT');
const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
const stops = () => [...header.querySelectorAll('a[href], button')].filter((el) => el.getClientRects().length > 0);
const setOpen = (open, focusBack) => {
  btn.setAttribute('aria-expanded', String(open));
  sheet.classList.toggle('is-open', open);
  scrim.classList.toggle('is-open', open);
  document.documentElement.classList.toggle('menu-open', open);
  outside.forEach((el) => el.toggleAttribute('inert', open));
  if (open) sheet.querySelector('a').focus({ preventScroll: true });
  else if (focusBack) btn.focus();
};
btn.addEventListener('click', () => setOpen(!isOpen()));
sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
scrim.addEventListener('click', () => setOpen(false, true));
document.addEventListener('keydown', (e) => {
  if (!isOpen()) return;
  if (e.key === 'Escape') { setOpen(false, true); return; }
  if (e.key !== 'Tab') return;
  const s = stops();
  const i = s.indexOf(document.activeElement);
  if (e.shiftKey && i <= 0) { e.preventDefault(); s.at(-1).focus(); }
  else if (!e.shiftKey && (i === -1 || i === s.length - 1)) { e.preventDefault(); s[0].focus(); }
});
/* the sheet does not exist at 1000 px and up: close it if the window grows past that */
const wide = window.matchMedia('(min-width: 1000px)');
wide.addEventListener('change', () => { if (wide.matches && isOpen()) setOpen(false); });

/* ---------------- call bar (under 1000): hidden only while the opening's own Call button is wholly on the screen, so a
   page whose opening Call sits below the fold still has a Call in its first screen */
const bar = $('.callbar');
const firstActions = $('[data-first-actions]');
if (firstActions) {
  const call = firstActions.querySelector('a[href^="tel:"]') ?? firstActions;
  new IntersectionObserver((entries) => {
    bar.classList.toggle('is-shown', entries.at(-1).intersectionRatio < 0.99);
  }, { threshold: [0, 0.99] }).observe(call);
} else {
  bar.classList.add('is-shown');
}

/* ---------------- language disclosure (1000-1279): closes on Escape or a click outside it */
const langMenu = $('[data-lang-menu]');
document.addEventListener('click', (e) => { if (langMenu.open && !langMenu.contains(e.target)) langMenu.open = false; });
langMenu.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && langMenu.open) { langMenu.open = false; langMenu.querySelector('summary').focus(); }
});
