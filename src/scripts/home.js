// The home page only: price tabs and the stitch between the three steps.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- price tabs. Without JS every page of the price book shows and the chips are jump links. */
const list = document.querySelector('[data-tabs]');
const tabs = [...list.querySelectorAll('[data-tab]')];
const pages = tabs.map((t) => document.getElementById(t.getAttribute('href').slice(1)));
const select = (i) => {
  tabs.forEach((t, j) => {
    const on = j === i;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    pages[j].hidden = !on;
    pages[j].classList.toggle('is-shown', on);
  });
};
list.setAttribute('role', 'tablist');
tabs.forEach((t, i) => {
  t.setAttribute('role', 'tab');
  t.id = 'tab-' + pages[i].id;
  t.setAttribute('aria-controls', pages[i].id);
  pages[i].setAttribute('role', 'tabpanel');
  pages[i].setAttribute('aria-labelledby', t.id);
  /* the panel is not a Tab stop: it holds no controls, it follows its tab in reading order, and at 390 a
     730 px panel could never be wholly visible between the banner and the call bar (WCAG 2.4.11) */
  t.addEventListener('click', (e) => { e.preventDefault(); select(i); });
  t.addEventListener('keydown', (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const j = (to + tabs.length) % tabs.length;
    select(j);
    tabs[j].focus();
  });
});
const fromHash = (hash) => pages.findIndex((p) => '#' + p.id === hash);
select(Math.max(0, fromHash(location.hash)));
/* links elsewhere on the page that point at a price page open its tab */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#p-"]');
  if (!a || a.hasAttribute('data-tab')) return;
  const i = fromHash(a.getAttribute('href'));
  if (i < 0) return;
  e.preventDefault();
  select(i);
  document.getElementById('prices').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  tabs[i].focus({ preventScroll: true });
});

/* ---------------- the stitch between the stubs draws once on scroll (never under reduced motion) */
if (!reduce) {
  const steps = document.querySelector('[data-reveal]');
  steps.classList.add('will-reveal');
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { steps.classList.add('is-in'); io.disconnect(); }
  }, { threshold: 0.2 });
  io.observe(steps);
}
