(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const data = window.SITE;

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  /* ---------- mobile navigation ---------- */
  const toggle = $('.nav__toggle'), links = $('#nav-links');
  const setMenu = open => {
    links.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
  };
  toggle?.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) setMenu(false); });

  /* ---------- dark / light theme ---------- */
  const root = document.documentElement, themeButton = $('.theme');
  const applyTheme = t => {
    root.dataset.theme = t;
    themeButton.setAttribute('aria-label', `Switch to ${t === 'dark' ? 'light' : 'dark'} theme`);
    $('meta[name="theme-color"]').content = t === 'dark' ? '#1B1B1B' : '#EDEDEC';
  };
  applyTheme(root.dataset.theme || 'dark');
  themeButton.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------- hero headline: fit to its column, then type the roles ---------- */
  const typed = $('#typed');
  if (typed) {
    const ROLES = [['', 'Interior Designer'], ['', 'UX/UI Designer'], ['', 'Product Designer']];
    const title = $('.hero__title'), column = $('.hero__text'), role = $('.role'), box = $('.role__box'), mark = $('#marked'), article = $('#article');

    // make lines 1-2 and the role line as large as the column (and screen height) allow
    const fit = () => {
      const width = column.clientWidth - 6;
      const roleMax = width - 24; // room for the SM cursor at the end of the highlight
      const cap = innerWidth > 1023 ? Math.min(104, Math.max(60, innerHeight * .11)) : 88;
      title.style.fontSize = '100px';
      const widest = Math.max(...$$('.fit', title).map(s => s.offsetWidth));
      const size = Math.min(cap, 100 * width / widest);
      const current = [article.textContent, typed.textContent];
      role.style.setProperty('--role-size', '100px');
      const roleWidth = Math.max(...ROLES.map(([x, r]) => { article.textContent = x; typed.textContent = r; return article.offsetWidth + box.offsetWidth; }));
      [article.textContent, typed.textContent] = current;
      const shared = Math.min(size, 100 * roleMax / roleWidth);   // all three lines share one size
      title.style.fontSize = shared + 'px';
      role.style.setProperty('--role-size', shared + 'px');
    };
    fit();
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener('loadingdone', fit);
    addEventListener('resize', fit);

    // "length" counts the article and the role together, so "a " types first
    const show = (word, length) => {
      const [x, r] = ROLES[word];
      article.textContent = x.slice(0, length);
      typed.textContent = mark.textContent = r.slice(0, Math.max(0, length - x.length));
    };
    const full = word => ROLES[word].join('').length;
    if (reduced.matches) {
      show(1, full(1));
      box.classList.add('is-marked');
    } else {
      let word = 0, length = 0, phase = 'type';
      // type the word, the SM cursor drags a highlight across it, hold, clear, erase, next word
      const step = () => {
        let wait = 60;
        if (phase === 'type') {
          show(word, ++length);
          if (length === full(word)) { phase = 'point'; wait = 80; }
        } else if (phase === 'point') {
          box.classList.add('is-pointing');           // cursor arrives at the start of the word
          phase = 'mark'; wait = 300;
        } else if (phase === 'mark') {
          box.classList.add('is-marked');             // cursor and highlight move together
          phase = 'release'; wait = 750;
        } else if (phase === 'release') {
          box.classList.remove('is-pointing');        // cursor leaves, highlight stays
          phase = 'unmark'; wait = 800;
        } else if (phase === 'unmark') {
          box.classList.remove('is-marked');
          phase = 'erase'; wait = 300;
        } else {
          show(word, --length);
          wait = 28;
          if (length === 0) { phase = 'type'; word = (word + 1) % ROLES.length; wait = 200; }
        }
        setTimeout(step, wait);
      };
      show(0, 0);
      setTimeout(step, 700);
    }
  }

  /* ---------- Mumbai clock ---------- */
  const clock = $('#clock');
  const tick = () => clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date());
  tick();
  setInterval(tick, 15000);

  if (!data || !$('#projects')) return;

  /* ---------- project component ---------- */
  const Project = (p, i) => {
    const n = String(i + 1).padStart(2, '0');
    const media = p.video
      ? el('video', { src: p.video, poster: p.image, muted: true, loop: true, playsInline: true, preload: 'none' })
      : p.image
      ? el('img', { src: p.image, alt: p.alt || `${p.title} screen`, width: p.wide ? 1600 : 1600, height: p.wide ? 1000 : 1200, loading: 'lazy', decoding: 'async' })
      : el('div', { className: 'placeholder' },
          el('strong', { textContent: p.title }),
          el('span', { textContent: 'Placeholder: project screenshot to be added (4:3)' }));

    // NDA projects are not linked anywhere
    const frame = p.nda
      ? el('div', { className: 'project__frame' })
      : el('a', { className: 'project__frame', href: p.url || `/work/#${p.slug}`, tabIndex: -1, ...(p.url && { target: '_blank', rel: 'noopener noreferrer' }) }); // the button is the single keyboard stop
    if (p.wide) frame.style.aspectRatio = '8 / 5';   // full mockup shown uncropped
    frame.append(el('div', { className: 'project__media' }, media), el('i', { className: 'handles' }));
    if (!p.nda) frame.setAttribute('aria-label', `View project: ${p.title}`);

    const rows = [['Company', p.company], ['Category', p.category], ['Role', p.role]].filter(r => r[1])
      .map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v })));
    let cta;
    if (p.nda) {
      cta = el('p', { className: 'nda', textContent: 'Under NDA' });
    } else {
      cta = el('a', { className: 'btn btn--primary', href: p.url || `/work/#${p.slug}`, textContent: 'View Project', ...(p.url && { target: '_blank', rel: 'noopener noreferrer' }) });
      cta.append(el('span', { className: 'sr-only', textContent: `: ${p.title}${p.url ? ' (opens in a new tab)' : ''}` }));
    }

    const label = text => el('p', { className: 'inspector__label', textContent: text });
    const tabs = el('div', { className: 'inspector__tabs' },
      ...['Design', 'Prototype', 'Inspect'].map(t => el('span', { textContent: t })));
    tabs.setAttribute('aria-hidden', 'true');
    const swatch = el('div', { className: 'swatch' }, el('i'), el('span', { textContent: p.fill }), el('span', { textContent: '100%' }));
    const fill = el('div', { className: 'inspector__block' }, label('Fill'), swatch);
    fill.setAttribute('aria-hidden', 'true');

    const meta = el('div', { className: 'frame-meta' },
      el('span', { className: 'frame-label' }, el('b', { textContent: `Frame ${n} — ${p.title}` })),
      el('span', { className: 'frame-note', textContent: p.type }));
    // videos play only while visible; visitors can pause them
    let toggleVideo = '';
    if (p.video) {
      media.setAttribute('aria-label', p.alt);
      let wanted = !reduced.matches, visible = false;
      toggleVideo = el('button', { type: 'button', className: 'video-toggle' });
      const label = () => toggleVideo.textContent = wanted ? 'Pause video' : 'Play video';
      const sync = () => (wanted && visible) ? media.play().catch(() => { wanted = false; label(); }) : media.pause();
      toggleVideo.addEventListener('click', () => { wanted = !wanted; label(); sync(); });
      label();
      new IntersectionObserver(([entry]) => {
        const shown = getComputedStyle(media.closest('.project')).opacity !== '0' || media.closest('.project').classList.contains('is-active');
        visible = entry.isIntersecting && shown; sync();
      }, { threshold: .3 }).observe(media);
      media.addEventListener('stage-change', e => { visible = e.detail; sync(); });
    }

    const size = el('p', { className: 'project__size' }, el('span', { className: 'tag', textContent: p.wide ? '1600 × 1000' : '1600 × 1200' }));
    size.setAttribute('aria-hidden', 'true');

    const article = el('article', { className: 'project', id: `project-${p.slug}` },
      el('div', { className: 'project__canvas' }, meta, frame, p.video ? el('div', { className: 'project__under' }, size, toggleVideo) : size),
      el('div', { className: 'project__info panel' },
        tabs,
        el('div', { className: 'inspector__scroll' },
        el('div', { className: 'inspector__block' }, label('Frame'), el('h3', { textContent: p.title }), el('p', { textContent: p.description })),
        el('div', { className: 'inspector__block' }, el('dl', {}, ...rows)),
        fill),
        el('div', { className: 'inspector__export' }, label(p.nda ? 'Access' : 'Export'), cta)));
    article.style.setProperty('--fill', p.fill || '#009FFB');
    return article;
  };

  const work = $('.work'), wrap = $('#stage-wrap'), list = $('#projects');
  const cards = data.projects.map(Project);
  list.append(...cards);

  const goTo = i => {
    const top = wrap.getBoundingClientRect().top + scrollY - 76;
    scrollTo({ top: top + step() * (i + .5), behavior: reduced.matches ? 'auto' : 'smooth' });
  };

  const layerButtons = data.projects.map((p, i) => {
    const b = el('button', { type: 'button' },
      el('span', { textContent: p.title }),
      el('span', { textContent: String(i + 1).padStart(2, '0') }));
    b.addEventListener('click', () => goTo(i));
    // tabbing into a hidden project brings its frame into view
    cards[i].addEventListener('focusin', () => { if (work.classList.contains('is-pinned') && active !== i) goTo(i); });
    $('#layers').append(el('li', {}, b));
    return b;
  });
  $('#layer-count').textContent = `${cards.length} frames`;
  work.style.setProperty('--count', cards.length);

  /* ---------- pinned work view (large, tall screens only) ---------- */
  const canPin = matchMedia('(min-width: 1100px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
  const step = () => (wrap.offsetHeight - $('.stage').offsetHeight) / cards.length;
  const status = el('span');
  const bar = el('p', { className: 'stage__status' }, status, el('span', { textContent: '100%' }));
  bar.setAttribute('aria-hidden', 'true');
  $('.stage').append(bar);
  let active = -1;
  const setActive = i => {
    if (i === active) return;
    active = i;
    cards.forEach((c, n) => {
      c.classList.toggle('is-active', n === i);
      const video = c.querySelector('video');
      if (video && work.classList.contains('is-pinned')) video.dispatchEvent(new CustomEvent('stage-change', { detail: n === i }));
    });
    layerButtons.forEach((b, n) => b.setAttribute('aria-current', n === i));
    status.textContent = `Frame ${String(i + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')} · scroll ↓ to navigate`;
  };
  const updateStage = () => {
    if (!work.classList.contains('is-pinned')) return;
    const passed = 76 - wrap.getBoundingClientRect().top;
    setActive(Math.max(0, Math.min(cards.length - 1, Math.floor(passed / step()))));
  };
  const setPinned = () => { work.classList.toggle('is-pinned', canPin.matches); updateStage(); };
  setActive(0);
  canPin.addEventListener('change', setPinned);

  /* ---------- about statement: words sharpen as you scroll ---------- */
  const statement = $('[data-words]');
  statement.innerHTML = statement.textContent.trim().split(/\s+/).map(w => `<span class="word">${w}</span>`).join(' ');
  const words = $$('.word', statement);
  const updateWords = () => {
    const r = statement.getBoundingClientRect();
    const progress = reduced.matches ? 1 : (innerHeight * .9 - r.top) / (r.height + innerHeight * .3);
    words.forEach((w, i) => w.classList.toggle('is-dim', i / words.length > progress));
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; updateStage(); updateWords(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  setPinned();
  updateWords();

  /* ---------- scroll entrances (only hides what is below the fold) ---------- */
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove('will-enter'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('[data-enter]').forEach(node => {
      if (node.getBoundingClientRect().top > innerHeight) { node.classList.add('will-enter'); io.observe(node); }
    });
  }

  /* ---------- ticker: duplicate for a seamless loop ---------- */
  const skills = $('#skills');
  // Each half of the track must be wider than the screen, so repeat the set inside it.
  const half = el('ul', { className: 'ticker__list' });
  half.setAttribute('aria-hidden', 'true');
  [0, 1].forEach(() => $$('li', skills).forEach(li => half.append(li.cloneNode(true))));
  $('.ticker__track').append(half);
  const originals = $$('li', skills);
  originals.forEach(li => {
    const copy = li.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    if (!reduced.matches) skills.append(copy);
  });
  const pause = $('.ticker__pause');
  pause.addEventListener('click', () => {
    const paused = $('.ticker').classList.toggle('is-paused');
    pause.setAttribute('aria-pressed', paused);
    pause.textContent = paused ? 'Play motion' : 'Pause motion';
  });

  /* ---------- portrait + optional sketch-to-photo reveal (lo-fi / hi-fi) ---------- */
  const { photo, sketch } = data.portrait;
  if (photo) {
    const box = $('.portrait__frame');
    const img = (src, alt, cls = '') => el('img', { src, alt, className: cls, width: 1200, height: 1500, decoding: 'async' });
    $('.placeholder', box).replaceWith(img(photo, 'Portrait of Siddhi More'));
    $('#portrait-hint').textContent = '';
    if (sketch) {
      box.querySelector('img').after(img(sketch, '', 'portrait__sketch'));
      $('#portrait-hint').textContent = 'Move across to reveal';
      const buttons = $$('.segment button');
      const set = v => {
        box.style.setProperty('--reveal', Math.max(0, Math.min(100, v)) + '%');
        buttons.forEach(b => b.setAttribute('aria-pressed', (b.dataset.fi === 'lo') === (v >= 50)));
      };
      buttons.forEach(b => { b.disabled = false; b.addEventListener('click', () => set(b.dataset.fi === 'lo' ? 100 : 0)); });
      box.addEventListener('pointermove', e => {
        const r = box.getBoundingClientRect();
        set((e.clientX - r.left) / r.width * 100);
      });
      box.addEventListener('pointerleave', () => set(100));
    } else {
      $('.portrait__controls').hidden = true;
    }
  }

  /* ---------- "You" cursor tag and hero spotlight, mouse users only ---------- */
  const cursor = $('.cursor');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced.matches) {
    cursor.style.display = 'block';
    const hero = $('.hero');
    addEventListener('pointermove', e => {
      const interactive = e.target.closest('a, button, input');
      cursor.style.opacity = interactive ? 0 : 1;
      cursor.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
    document.addEventListener('pointerleave', () => cursor.style.opacity = 0);
  }
})();
