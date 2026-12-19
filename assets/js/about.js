/* About page: scroll entrances and staggered reveals. Index behaviour lives in main.js. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // Hides what is below the fold, then reveals it as it scrolls into view.
  window.initAbout = root => {
    if (reduced.matches || !('IntersectionObserver' in window) || !root.offsetHeight) return;
    const io = new IntersectionObserver(entries => { let n = 0; entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const group = el.closest('[data-stagger]');
      if (group) el.style.transitionDelay = (n++ * (+group.dataset.stagger || 90)) + 'ms';   // one after another
      el.classList.remove('will-enter');
      io.unobserve(el);
      setTimeout(() => { el.style.transitionDelay = ''; }, 1500);   // keep hover transitions instant
    }); }, { rootMargin: '0px 0px -8% 0px' });

    root.querySelectorAll('[data-enter]').forEach(el => {
      if (el.dataset.ready) return;
      el.dataset.ready = '1';
      if (el.getBoundingClientRect().top <= innerHeight) return;
      el.classList.add('will-enter');
      io.observe(el);
    });
  };

  const page = document.querySelector('main.ab-page:not([hidden])');
  if (page) window.initAbout(page);
})();
