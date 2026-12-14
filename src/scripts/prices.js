// The thumb index beside the price groups (1280 px and up): it comes out when group 1 is reached, and the tabs of the
// groups being read are the current ones: both of a pair that stands side by side, none once the last group has passed.
const nav = document.querySelector('.tabs');
const tabs = [...nav.querySelectorAll('a')];
const groups = tabs.map((a) => document.querySelector(a.hash));
let shown = '';
const mark = () => {
  const boxes = groups.map((g) => g.getBoundingClientRect());
  const top = boxes.findLast((b) => b.top < innerHeight * 0.4)?.top; // undefined above group 1
  const lit = boxes.map((b) => Math.abs(b.top - top) < 1 && b.bottom > 120); // 120: under the banner and the first rows
  nav.classList.toggle('is-out', top !== undefined);
  if (shown === (shown = lit.join())) return;
  tabs.forEach((a, i) => (lit[i] ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
};
mark();
addEventListener('scroll', mark, { passive: true });
