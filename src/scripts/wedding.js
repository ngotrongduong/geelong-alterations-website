// "Along the hem": the ink that covers the thread slides off once, when the three stations come into view.
// Without JS, and under reduced motion, the thread simply lies there.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const hem = document.querySelector('.hem');
  hem.classList.add('will-sew');
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { hem.classList.add('is-sewn'); io.disconnect(); }
  }, { threshold: 0.25 });
  io.observe(hem);
}
