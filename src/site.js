/* ==========================================================================
   Dagan Web Services — shared behaviour (no dependencies)
   Everything here is an enhancement: the pages read fine without it.
   ========================================================================== */

window.__site = true;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const doc = document.documentElement;

/* ---------- one rAF-throttled scroll/resize loop for every scroll-linked effect ---------- */
const jobs = new Set();
let queued = false;
const tick = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    const vh = window.innerHeight;
    jobs.forEach((job) => job(vh));
  });
};
const onScroll = (job) => { jobs.add(job); tick(); };
addEventListener('scroll', tick, { passive: true });
addEventListener('resize', tick);
addEventListener('load', tick);

/* ---------- small things ---------- */
$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// honest speed line in the footer: only shown when the visitor's own load was quick
addEventListener('load', () => setTimeout(() => {
  const el = $('[data-load-time]');
  const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (!el || !nav || nav.type === 'back_forward' || !nav.loadEventEnd) return;
  const s = (nav.loadEventEnd - nav.startTime) / 1000;
  if (s > 0.05 && s < 2.5) el.textContent = `This page loaded in ${s.toFixed(2)}s for you.`;
}, 0));

// button label roll-over (wraps the text node, leaves icons alone)
$$('.btn').forEach((btn) => {
  const node = Array.from(btn.childNodes).find((n) => n.nodeType === 3 && n.textContent.trim());
  if (!node) return;
  const text = node.textContent.trim();
  const roll = document.createElement('span');
  roll.className = 'btn-roll';
  const inner = document.createElement('span');
  inner.dataset.t = text;
  inner.textContent = text;
  roll.appendChild(inner);
  btn.replaceChild(roll, node);
});

/* ---------- nav ---------- */
const nav = $('#nav');
const menu = $('#menu');
const burger = $('#burger');
let menuOpen = false;

if (nav) {
  let lastY = window.scrollY;
  onScroll(() => {
    const y = window.scrollY;
    nav.classList.toggle('is-stuck', y > 24);
    if (!menuOpen) {
      if (y > lastY + 6 && y > 520) nav.classList.add('is-hidden');
      else if (y < lastY - 6 || y <= 520) nav.classList.remove('is-hidden');
    }
    lastY = y;
  });
}

function setMenu(open) {
  if (!menu || !burger) return;
  menuOpen = open;
  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  if (open) menu.removeAttribute('inert'); else menu.setAttribute('inert', '');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('menu-open', open);
  if (open) nav.classList.remove('is-hidden');
}
if (menu && burger) {
  menu.setAttribute('inert', '');
  burger.addEventListener('click', () => setMenu(!menuOpen));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width: 921px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
}

// highlight the nav link for the section in view
(() => {
  const links = $$('.nav-links a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const map = new Map();
  links.forEach((a) => { const sec = $(a.getAttribute('href')); if (sec) map.set(sec, a); });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      map.get(e.target).setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, sec) => io.observe(sec));
  const top = $('#top');
  if (top) new IntersectionObserver((es) => { if (es[0].isIntersecting) links.forEach((a) => a.removeAttribute('aria-current')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(top);
})();

/* ---------- scroll reveals ---------- */
(() => {
  const els = $$('[data-r]');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0.08 });
  els.forEach((el) => io.observe(el));
})();

/* ---------- statement: words light up as you read down the page ---------- */
(() => {
  const el = $('[data-words]');
  if (!el) return;
  const words = [];
  const walk = (node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = part;
          words.push(s);
          frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  if (reduceMotion.matches) return;
  const n = words.length;
  const spread = 7;
  let last = -1;
  onScroll((vh) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    const p = clamp((vh * 0.88 - r.top) / (r.height + vh * 0.42));
    const head = Math.round(p * (n + spread) * 20) / 20;
    if (head === last) return;
    last = head;
    for (let i = 0; i < n; i++) {
      words[i].style.setProperty('--o', (0.14 + 0.86 * clamp((head - i) / spread)).toFixed(2));
    }
  });
})();

/* ---------- hero: auto-touring browser with real tabs ---------- */
$$('[data-tour]').forEach((root) => {
  const tabs = $$('.b-tab', root);
  const screen = $('.screen', root);
  const pscreen = $('.phone-screen', root);
  const shots = $$('.screen .shot', root);
  const mshots = pscreen ? $$('.shot', pscreen) : [];
  const urlEl = $('[data-tour-url]', root);
  const linkEl = $('[data-tour-link]', root);
  const capEl = $('[data-tour-cap]', root);
  if (!tabs.length || !screen) return;
  let cur = 0;
  let token = 0;

  const size = () => {
    screen.style.setProperty('--sh', `${screen.clientHeight}px`);
    if (pscreen) pscreen.style.setProperty('--sh', `${pscreen.clientHeight}px`);
  };
  size();
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(screen);
  addEventListener('resize', size);
  root.style.setProperty('--dur', `${tabs[0].dataset.dur || 15}s`);

  const ensure = (i) => Promise.all([shots[i], mshots[i]].filter(Boolean).map((img) => {
    if (img.dataset.src) {
      if (img.dataset.srcset) { img.srcset = img.dataset.srcset; delete img.dataset.srcset; }
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
    return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
  }));

  const freeze = (img) => {
    if (!img) return;
    const t = getComputedStyle(img).transform;
    img.style.transform = t && t !== 'none' ? t : '';
    setTimeout(() => { if (!img.classList.contains('is-on')) img.style.transform = ''; }, 560);
  };

  function show(i) {
    if (i === cur) return;
    const mine = ++token;
    ensure(i).then(() => {
      if (mine !== token) return;
      const prev = cur;
      cur = i;
      [shots, mshots].forEach((list) => {
        if (!list.length) return;
        freeze(list[prev]);
        list[prev].classList.remove('is-on');
        list[i].style.transform = '';
        list[i].classList.add('is-on');
      });
      const tab = tabs[i];
      root.style.setProperty('--dur', `${tab.dataset.dur || 15}s`);
      tabs.forEach((t, k) => {
        t.classList.toggle('is-on', k === i);
        t.setAttribute('aria-selected', String(k === i));
        t.tabIndex = k === i ? 0 : -1;
      });
      if (urlEl) urlEl.textContent = tab.dataset.url;
      if (linkEl) linkEl.href = tab.dataset.href;
      if (capEl) capEl.innerHTML = `<b>${tab.dataset.name}</b> · ${tab.dataset.cap}`;
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      show(next);
      tabs[next].focus();
    });
  });
  // when a tour reaches the bottom of the page, move on to the next client
  screen.addEventListener('animationend', (e) => {
    if (e.animationName === 'tour-scroll' && e.target === shots[cur]) show((cur + 1) % tabs.length);
  });

  // pause off-screen and in background tabs
  let visible = true;
  const pause = () => root.classList.toggle('is-paused', !visible || document.hidden);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; pause(); }, { threshold: 0.05 }).observe(root);
  }
  document.addEventListener('visibilitychange', pause);

  // fetch the other clients' screenshots once the page has settled, or as soon as someone reaches for the tour
  let warmed = false;
  const warm = () => {
    if (warmed) return;
    warmed = true;
    ensure(1).then(() => (tabs.length > 2 ? ensure(2) : null));
  };
  const later = () => setTimeout(warm, 5000);
  if (document.readyState === 'complete') later();
  else addEventListener('load', later);
  ['pointerenter', 'touchstart', 'focusin'].forEach((ev) => root.addEventListener(ev, warm, { once: true, passive: true }));

  // a little depth on scroll and a hint of tilt under the cursor (desktop only)
  const stage = $('.tour-stage', root);
  const phone = $('.phone', root);
  const browser = $('.browser', root);
  if (!reduceMotion.matches && stage) {
    onScroll((vh) => {
      if (window.innerWidth < 921) { if (phone) phone.style.transform = ''; if (browser) browser.style.transform = ''; return; }
      const y = window.scrollY;
      if (y > vh * 1.2) return;
      if (browser) browser.style.transform = `translate3d(0, ${(y * 0.05).toFixed(1)}px, 0)`;
      if (phone) phone.style.transform = `translate3d(0, ${(-y * 0.07).toFixed(1)}px, 0)`;
    });
    if (finePointer.matches) {
      const hero = root.closest('.hero') || root;
      let raf = 0;
      hero.addEventListener('pointermove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = stage.getBoundingClientRect();
          const dx = clamp((e.clientX - (r.left + r.width / 2)) / window.innerWidth, -0.5, 0.5);
          const dy = clamp((e.clientY - (r.top + r.height / 2)) / window.innerHeight, -0.5, 0.5);
          stage.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
          stage.style.transform = `perspective(1400px) rotateY(${(dx * 5).toFixed(2)}deg) rotateX(${(-dy * 4).toFixed(2)}deg)`;
        });
      });
      hero.addEventListener('pointerleave', () => { stage.style.transform = ''; });
    }
  }
});

/* ---------- case studies: pinned, scroll-driven site tours ---------- */
(() => {
  const cases = $$('[data-case]');
  const loose = $$('[data-scrub]').filter((img) => !img.closest('[data-case]'));
  if (!cases.length && !loose.length) return;
  const pinMQ = matchMedia('(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
  const cuts = [0, 0.3, 0.64, 1];

  const mk = (img) => ({ img, box: img.parentElement, max: 0 });
  const items = cases.map((el) => ({
    el,
    pin: $('.case-pin', el),
    inner: $('.case-inner', el),
    beats: $$('.beat', el),
    navs: $$('.beat-nav span', el),
    meter: $('.case-meter', el),
    scrubs: $$('[data-scrub]', el).map(mk),
    beat: -1,
  }));
  const looseItems = loose.map(mk);

  const measure = () => {
    [...items.flatMap((it) => it.scrubs), ...looseItems].forEach((s) => {
      s.max = Math.max(0, s.img.offsetHeight - s.box.clientHeight);
    });
  };
  measure();
  addEventListener('resize', measure);
  addEventListener('load', measure);
  $$('[data-scrub]').forEach((img) => img.addEventListener('load', () => { measure(); tick(); }));

  const move = (s, p) => { s.img.style.transform = `translate3d(0, ${(-p * s.max).toFixed(1)}px, 0)`; };
  // progress of a frame as it travels up through the viewport
  const through = (box, vh) => clamp((vh * 0.84 - box.getBoundingClientRect().top) / (vh * 0.74));

  let wasPinned = null;
  onScroll((vh) => {
    if (reduceMotion.matches) return;
    const pinned = pinMQ.matches && doc.classList.contains('js');
    if (wasPinned !== pinned) {
      wasPinned = pinned;
      measure();
      items.forEach((it) => {
        it.beat = -1;
        it.inner.style.transform = '';
        it.inner.style.opacity = '';
        it.beats.forEach((b, k) => b.classList.toggle('is-on', k === 0));
      });
    }
    items.forEach((it) => {
      const r = it.el.getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return;
      let p;
      if (pinned) {
        const pinH = it.pin.offsetHeight;
        const travel = Math.max(1, r.height - pinH * 2);
        p = clamp(-r.top / travel);
        const exit = clamp((-r.top - travel) / pinH);
        const b = p < cuts[1] ? 0 : p < cuts[2] ? 1 : 2;
        if (b !== it.beat) {
          it.beat = b;
          it.beats.forEach((el, k) => el.classList.toggle('is-on', k === b));
          it.navs.forEach((el, k) => el.classList.toggle('is-on', k === b));
        }
        it.navs.forEach((el, k) => el.style.setProperty('--f', clamp((p - cuts[k]) / (cuts[k + 1] - cuts[k])).toFixed(3)));
        it.inner.style.transform = exit > 0 ? `scale(${(1 - exit * 0.07).toFixed(4)})` : '';
        it.inner.style.opacity = exit > 0 ? (1 - exit * 0.7).toFixed(3) : '';
        if (it.meter) it.meter.style.setProperty('--p', p.toFixed(3));
      } else {
        p = it.scrubs.length ? through(it.scrubs[0].box, vh) : 0;
      }
      it.scrubs.forEach((s) => move(s, p));
    });
    looseItems.forEach((s) => {
      const r = s.box.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      move(s, through(s.box, vh));
    });
  });
  pinMQ.addEventListener('change', tick);
})();

/* ---------- pricing: plan tabs + the estimate sheet ---------- */
$$('[data-plans]').forEach((root) => {
  const tabs = $$('.plan-tab', root);
  const sheets = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  if (!tabs.length || sheets.some((s) => !s)) return;
  let cur = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
  const money = (v) => `$${Math.round(v).toLocaleString('en-US')}`;

  const count = (el, from, to) => {
    if (!el || reduceMotion.matches || from === to) { if (el) el.textContent = money(to); return; }
    const t0 = performance.now();
    const dur = 650;
    const step = (now) => {
      const k = clamp((now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = money(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const select = (i, animate) => {
    const from = Number(sheets[cur].dataset.price);
    tabs.forEach((t, k) => {
      t.setAttribute('aria-selected', String(k === i));
      t.tabIndex = k === i ? 0 : -1;
    });
    sheets.forEach((s, k) => { s.hidden = k !== i; s.classList.remove('is-in'); });
    if (animate) {
      void sheets[i].offsetWidth;
      sheets[i].classList.add('is-in');
      count($('[data-total]', sheets[i]), from, Number(sheets[i].dataset.price));
    }
    cur = i;
  };
  select(cur, false);

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { if (i !== cur) select(i, true); });
    tab.addEventListener('keydown', (e) => {
      const fwd = e.key === 'ArrowDown' || e.key === 'ArrowRight';
      const back = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
      if (!fwd && !back) return;
      e.preventDefault();
      const next = (i + (fwd ? 1 : tabs.length - 1)) % tabs.length;
      select(next, true);
      tabs[next].focus();
    });
  });
});

// "Request this quote" style links pre-select the matching option in the form
$$('[data-pick]').forEach((a) => {
  a.addEventListener('click', () => {
    const sel = $('#f-service');
    if (!sel) return;
    const opt = Array.from(sel.options).find((o) => o.text === a.dataset.pick);
    if (opt) sel.value = opt.value || opt.text;
  });
});

/* ---------- process: the rail fills and steps light up ---------- */
$$('[data-steps]').forEach((root) => {
  const rail = $('.rail i', root);
  const steps = $$('.step', root);
  onScroll((vh) => {
    const r = root.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    if (rail) rail.style.setProperty('--p', clamp((vh * 0.62 - r.top) / r.height).toFixed(3));
    steps.forEach((s) => s.classList.toggle('is-on', s.getBoundingClientRect().top < vh * 0.66));
  });
});

/* ---------- FAQ accordion ---------- */
$$('[data-faq]').forEach((root) => {
  const items = $$('.faq-item', root);
  const set = (item, open) => {
    item.classList.toggle('is-open', open);
    $('.faq-q', item).setAttribute('aria-expanded', String(open));
  };
  items.forEach((item) => {
    $('.faq-q', item).addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      items.forEach((other) => { if (other !== item) set(other, false); });
      set(item, open);
    });
  });
});

/* ---------- sample dashboard ---------- */
$$('[data-dash]').forEach((root) => {
  const line = $('[data-dash-line]', root);
  const area = $('[data-dash-area]', root);
  const label = $('[data-dash-label]', root);
  const feed = $('[data-dash-feed]', root);
  const buttons = $$('[data-range]', root);
  const W = 400;
  const H = 150;
  const DATA = {
    7: { n: 7, seed: 11, label: 'Last 7 days', rev: 11240, vis: 3118, ord: 92, led: 15, d: ['+6.1%', '+3.4%', '+4.0%', '-1.2%'] },
    30: { n: 12, seed: 4, label: 'Last 30 days', rev: 48320, vis: 12847, ord: 391, led: 64, d: ['+12.4%', '+8.2%', '-2.1%', '+5.0%'] },
    90: { n: 16, seed: 27, label: 'Last 90 days', rev: 139870, vis: 36410, ord: 1124, led: 187, d: ['+18.9%', '+11.6%', '+7.3%', '+9.4%'] },
  };
  const keys = ['rev', 'vis', 'ord', 'led'];
  const fmt = (k, v) => (k === 'rev' ? `$${Math.round(v).toLocaleString('en-US')}` : Math.round(v).toLocaleString('en-US'));
  const state = { rev: 48320, vis: 12847, ord: 391, led: 64 };

  const series = (n, seed) => {
    let s = seed;
    const rnd = () => { s = (s * 16807) % 2147483647; return (s % 1000) / 1000; };
    return Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1);
      return clamp(0.2 + t * 0.52 + (rnd() - 0.5) * 0.3, 0.06, 0.94);
    });
  };
  const paths = (pts) => {
    const xy = pts.map((v, i) => [(i / (pts.length - 1)) * W, H - v * H]);
    let d = `M${xy[0][0].toFixed(1)} ${xy[0][1].toFixed(1)}`;
    for (let i = 0; i < xy.length - 1; i++) {
      const p0 = xy[Math.max(0, i - 1)];
      const p1 = xy[i];
      const p2 = xy[i + 1];
      const p3 = xy[Math.min(xy.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return { line: d, area: `${d} L${W} ${H} L0 ${H}Z` };
  };
  const draw = (animate) => {
    if (!line) return;
    if (!animate || reduceMotion.matches) { line.style.strokeDasharray = ''; line.style.strokeDashoffset = ''; return; }
    line.style.transition = 'none';
    line.style.strokeDasharray = '1';
    line.style.strokeDashoffset = '1';
    if (area) { area.style.transition = 'none'; area.style.opacity = '0'; }
    void line.getBoundingClientRect();
    line.style.transition = 'stroke-dashoffset 1.3s cubic-bezier(.65,0,.35,1)';
    line.style.strokeDashoffset = '0';
    if (area) { area.style.transition = 'opacity .9s ease .5s'; area.style.opacity = '1'; }
  };
  const tween = (k, to) => {
    const el = $(`[data-kpi="${k}"]`, root);
    if (!el) return;
    const from = state[k];
    state[k] = to;
    if (reduceMotion.matches) { el.textContent = fmt(k, to); return; }
    const t0 = performance.now();
    const step = (now) => {
      const q = clamp((now - t0) / 800);
      el.textContent = fmt(k, from + (to - from) * (1 - Math.pow(1 - q, 4)));
      if (q < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const setRange = (key, animate) => {
    const d = DATA[key];
    const p = paths(series(d.n, d.seed));
    if (line) line.setAttribute('d', p.line);
    if (area) area.setAttribute('d', p.area);
    if (label) label.textContent = d.label;
    keys.forEach((k, i) => {
      if (animate) tween(k, d[k]); else { state[k] = d[k]; const el = $(`[data-kpi="${k}"]`, root); if (el) el.textContent = fmt(k, d[k]); }
      const delta = $(`[data-kpi-d="${k}"]`, root);
      if (delta) { delta.textContent = d.d[i]; delta.classList.toggle('down', d.d[i].startsWith('-')); }
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.range === String(key))));
    draw(animate);
  };
  setRange(30, false);
  buttons.forEach((b) => b.addEventListener('click', () => setRange(b.dataset.range, true)));

  // simulated activity feed — clearly sample data, only ticks while on screen
  const EVENTS = [
    ['New order #', '+$', 'order'], ['New lead via contact form', 'Lead', 'lead'], ['New order #', '+$', 'order'],
    ['Booking request received', 'Lead', 'lead'], ['New order #', '+$', 'order'],
  ];
  let order = 4821;
  let ev = 0;
  let timer = 0;
  const push = () => {
    if (!feed || document.hidden) return;
    const [text, tag, kind] = EVENTS[ev++ % EVENTS.length];
    const li = document.createElement('li');
    li.className = 'is-new';
    const amount = 120 + ((order * 37) % 46) * 15;
    li.innerHTML = kind === 'order'
      ? `<span>${text}${++order}<small>just now</small></span><b>${tag}${amount}</b>`
      : `<span>${text}<small>just now</small></span><b class="lead-tag">${tag}</b>`;
    const ages = ['2 min ago', '9 min ago'];
    $$('li small', feed).slice(0, 2).forEach((s, i) => { s.textContent = ages[i]; });
    feed.prepend(li);
    while (feed.children.length > 3) feed.lastElementChild.remove();
  };
  if ('IntersectionObserver' in window) {
    let drawn = false;
    new IntersectionObserver((es) => {
      const on = es[0].isIntersecting;
      if (on && !drawn) { drawn = true; draw(true); }
      clearInterval(timer);
      if (on && !reduceMotion.matches) timer = setInterval(push, 4200);
    }, { threshold: 0.3 }).observe(root);
  }
});

/* ---------- contact form (Web3Forms) ---------- */
(() => {
  const form = $('#contactForm');
  if (!form) return;
  const card = form.closest('.form-card');
  const btn = $('#formBtn');
  const status = $('#formStatus');
  const done = $('#formDone');

  const fail = (input, msg) => {
    const field = input.closest('.field');
    field.classList.add('bad');
    input.setAttribute('aria-invalid', 'true');
    let err = $('.err', field);
    if (!err) {
      err = document.createElement('span');
      err.className = 'err';
      err.id = `${input.id}-err`;
      field.appendChild(err);
      input.setAttribute('aria-describedby', err.id);
    }
    err.textContent = msg;
  };
  const clear = (input) => {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.remove('bad');
    input.removeAttribute('aria-invalid');
    const err = $('.err', field);
    if (err) err.textContent = '';
  };
  $$('input, textarea, select', form).forEach((el) => el.addEventListener('input', () => clear(el)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (btn.classList.contains('is-busy')) return; // already sending
    const name = form.elements.name;
    const email = form.elements.email;
    let bad = null;
    if (!name.value.trim()) { fail(name, 'Please add your name.'); bad = bad || name; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { fail(email, 'Please add an email I can reply to.'); bad = bad || email; }
    if (bad) { bad.focus(); return; }
    if (form.elements.botcheck.checked) return;

    btn.classList.add('is-busy');
    btn.setAttribute('aria-disabled', 'true');
    status.classList.remove('bad');
    status.textContent = 'Sending…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Send failed');
      status.textContent = '';
      card.classList.add('is-done');
      form.reset();
      if (done) done.focus({ preventScroll: true });
    } catch (err) {
      status.classList.add('bad');
      status.textContent = 'That didn\'t send. Please email me at daganwebservices@gmail.com instead.';
    } finally {
      btn.classList.remove('is-busy');
      btn.removeAttribute('aria-disabled');
    }
  });
})();

/* ---------- floating "free quote" button on phones ---------- */
(() => {
  const fab = $('#fab');
  if (!fab || !('IntersectionObserver' in window)) return;
  const cta = $('.hero-cta') || $('.page-head') || $('.article-head');
  const contact = $('#contact') || $('.cta-band');
  const foot = $('.foot');
  const seen = { cta: true, contact: false, foot: false };
  const update = () => fab.classList.toggle('is-on', !seen.cta && !seen.contact && !seen.foot && !menuOpen);
  const watch = (el, key, margin) => {
    if (!el) { if (key === 'cta') seen.cta = false; return; }
    new IntersectionObserver((es) => { seen[key] = es[0].isIntersecting; update(); }, { rootMargin: margin }).observe(el);
  };
  watch(cta, 'cta', '0px');
  watch(contact, 'contact', '0px 0px -20% 0px');
  watch(foot, 'foot', '0px');
  if (burger) burger.addEventListener('click', () => setTimeout(update, 0));
})();

/* ---------- footer wordmark: letters rise in ---------- */
$$('[data-chars]').forEach((el) => {
  const text = el.textContent.trim();
  el.textContent = '';
  let i = 0;
  text.split(' ').forEach((word, w, all) => {
    const ws = document.createElement('span');
    ws.className = 'w';
    Array.from(word).forEach((ch) => {
      const c = document.createElement('span');
      c.className = 'ch';
      c.style.setProperty('--i', i++);
      c.textContent = ch;
      ws.appendChild(c);
    });
    el.appendChild(ws);
    if (w < all.length - 1) el.appendChild(document.createTextNode(' '));
  });
  if (!('IntersectionObserver' in window)) { el.classList.add('in'); return; }
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.35 });
  io.observe(el);
});

/* ---------- blog index filters ---------- */
$$('[data-filters]').forEach((root) => {
  const buttons = $$('button', root);
  const rows = $$('[data-cat]');
  buttons.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    rows.forEach((row) => { row.hidden = f !== 'all' && row.dataset.cat !== f; });
  }));
});

/* ---------- article reading progress ---------- */
(() => {
  const bar = $('.read-bar');
  const body = $('.prose');
  if (!bar || !body) return;
  onScroll((vh) => {
    const r = body.getBoundingClientRect();
    bar.style.setProperty('--p', clamp((vh * 0.5 - r.top) / r.height).toFixed(3));
  });
})();
