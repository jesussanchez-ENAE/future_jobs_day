/* Hero orbital. Escala el escenario y construye el anillo de paneles curvos alrededor del campus.
   Cada panel se corta en tiras verticales colocadas sobre un cilindro (R) para que se curve; el anillo se
   inclina (.orb) y se ve desde abajo. Gira con rAF solo cuando el hero está en pantalla y la pestaña visible;
   con prefers-reduced-motion queda quieto. */
(function () {
  const root = document.querySelector('.oh');
  if (!root) return;
  const spin = root.querySelector('.spin');
  const W = 1440, MOBILE = matchMedia('(max-width: 899.98px)');
  const still = navigator.webdriver || /[?&]still/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) root.classList.add('still');

  /* ---- escala ---- */
  function fit() {
    const w = root.clientWidth;
    if (MOBILE.matches) {
      // en móvil se ve la franja central (~880px de escenario) y solo la parte baja: campus + anillo
      const s = Math.min(1, w / 880);
      root.style.setProperty('--s', s.toFixed(4));
      root.style.setProperty('--ox', (w / 2 - 720 * s).toFixed(1) + 'px');
      root.style.setProperty('--oy', (-390 * s).toFixed(1) + 'px');
    } else {
      const s = Math.min(1, w / W);
      root.style.setProperty('--s', s.toFixed(4));
      root.style.setProperty('--ox', Math.max(0, (w - W * s) / 2).toFixed(1) + 'px');
      root.style.setProperty('--oy', '0px');
    }
  }
  new ResizeObserver(fit).observe(root);
  MOBILE.addEventListener('change', fit);
  fit();

  /* ---- anillo ---- */
  const ICON = {
    talent: '<svg viewBox="0 0 12 12"><circle cx="6" cy="3.9" r="2.1"/><path d="M2 10.8c0-2.4 1.8-4 4-4s4 1.6 4 4"/></svg>',
    company: '<svg viewBox="0 0 12 12"><path d="M2 10.8V3.2l4.2-1.6v9.2M6.2 5h3.8v5.8M1 10.8h10M3.8 5h.6M3.8 7.4h.6M8 7.4h.4"/></svg>',
    chat: '<svg viewBox="0 0 12 12"><path d="M6 1.6c-2.6 0-4.5 1.7-4.5 3.8 0 1.1.5 2.1 1.5 2.8l-.4 1.9 2-1c.5.1.9.1 1.4.1 2.6 0 4.5-1.7 4.5-3.8S8.6 1.6 6 1.6z"/></svg>',
    grid: '<svg viewBox="0 0 12 12"><rect x="1.6" y="1.6" width="3.6" height="3.6" rx=".8"/><rect x="6.8" y="1.6" width="3.6" height="3.6" rx=".8"/><rect x="1.6" y="6.8" width="3.6" height="3.6" rx=".8"/><rect x="6.8" y="6.8" width="3.6" height="3.6" rx=".8"/></svg>',
    match: '<svg viewBox="0 0 12 12"><path d="M1.8 4.2h7.6L7.6 2.4M10.2 7.8H2.6l1.8 1.8"/></svg>',
    loop: '<svg viewBox="0 0 12 12"><path d="M10 6.6A4 4 0 1 1 8.9 3.2M9.6 1.4v2.2H7.4"/></svg>',
  };
  const FIG = (n) => 'assets/img/fig' + n + '.webp';
  const PHOTO = (n) => 'assets/img/evento-' + n + '.webp'; // fotos de ediciones anteriores
  // [ángulo, arco (grados), y, alto, tipo, extra]
  const P = [
    [-18, 34, -34, 84, 'card', ['ic-t', 'talent', 'Talento', 'Validado por ENAE.']],
    [-4.9, 33, 102, 74, 'card', ['ic-l', 'company', 'Empresas', 'Necesidades reales.']],
    [49, 46, 43.6, 74, 'card', ['ic-a', 'chat', 'Speed Job Dating', 'Entrevistas cara a cara.']],
    [-41.5, 29.6, 86.4, 89.7, 'tile', 12],
    [44.3, 29, 157.6, 75.6, 'tile', 14],
    [-103.8, 35, -30, 92, 'card', ['ic-k', 'grid', 'Sectores', '10 áreas estratégicas.']],
    [112.6, 20.8, -22, 90, 'drk'],
    [-105.2, 21, 90.9, 73, 'tile', 15],
    [-127.3, 17, 72.5, 80, 'photo', [1, '50% 30%']],
    [115.5, 31, 120, 70, 'card', ['ic-t', 'match', 'Matching', 'Perfil y empresa.']],
    [150, 35, -30, 92, 'card', ['ic-l', 'loop', 'Seguimiento', 'Después de la jornada.']],
    [178, 26, 70, 84, 'tile', 16],
    [-150, 24, -25, 100, 'photo', [2, '50% 40%']],
    [-175, 20, 150, 66, 'photo', [3, '30% 35%']],
    [86, 22, 62, 88, 'photo', [4, '62% 30%']],
  ];
  function inner(k, x, Wd, H) {
    if (k === 'card') return '<div class="pn glass" style="width:' + Wd + 'px;height:' + H + 'px"><div class="ct"><i class="' + x[0] + '">' + ICON[x[1]] +
      '</i><b style="top:' + (H / 2 - 21) + 'px">' + x[2] + '</b><small style="top:' + (H / 2 + 5) + 'px">' + x[3] + '</small></div></div>';
    if (k === 'tile') return '<div class="pn oh-tile" style="width:' + Wd + 'px;height:' + H + 'px;background-image:url(' + FIG(x) + ');background-size:auto 300%;background-position:50% 7%"></div>';
    if (k === 'photo') return '<div class="pn photo" style="width:' + Wd + 'px;height:' + H + 'px;background-image:url(' + PHOTO(x[0]) + ');background-position:' + x[1] + '"></div>';
    if (k === 'drk') return '<div class="pn drk" style="width:' + Wd + 'px;height:' + H + 'px"><div class="ct">&rsquo;27</div></div>';
    return '<div class="pn glass" style="width:' + Wd + 'px;height:' + H + 'px"></div>';
  }
  const R = 330, MAXSTEP = 3.4, SPEED = 360 / 50; // una vuelta cada 50 s
  const path = document.createElement('div');
  path.className = 'path';
  path.style.cssText = 'width:' + 2 * (R + 3) + 'px;height:' + 2 * (R + 3) + 'px;left:' + -(R + 3) + 'px;top:' + -(R + 3) + 'px;transform:translateY(-52px) rotateX(90deg)';
  spin.parentNode.insertBefore(path, spin);
  const rad = Math.PI / 180;
  const panels = P.map(function (p) {
    const phi = p[0], arc = p[1], y = p[2], H = p[3], k = p[4];
    const n = Math.ceil(arc / MAXSTEP), d = arc / n, Wd = R * arc * rad, slice = Wd / n;
    const chord = 2 * R * Math.sin(d * rad / 2) + 1.2, el = document.createElement('div');
    let html = '';
    el.className = 'pnl';
    for (let i = 0; i < n; i++) {
      const a = phi - arc / 2 + d * (i + .5);
      html += '<div class="st" style="width:' + chord.toFixed(2) + 'px;height:' + H + 'px;left:' + (-chord / 2).toFixed(2) + 'px;top:' + (y - H / 2) +
        'px;transform:rotateY(' + a.toFixed(3) + 'deg) translateZ(' + (R * Math.cos(d * rad / 2)).toFixed(2) + 'px)"><div style="position:absolute;top:0;left:' +
        (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' + inner(k, p[5], Wd.toFixed(1), H) + '</div></div>';
    }
    el.innerHTML = html;
    spin.appendChild(el);
    return { el: el, phi: phi, back: null };
  });
  function place(a) {
    spin.style.transform = 'rotateY(' + a.toFixed(2) + 'deg)';
    panels.forEach(function (p) {
      const b = Math.cos((p.phi + a) * rad) < 0.02;
      if (b !== p.back) { p.back = b; p.el.classList.toggle('bk', b); }
    });
  }
  place(-12);
  if (still) return;

  /* ---- giro: solo visible y en pantalla ---- */
  let raf = 0, angle = -12, last = 0, onScreen = true;
  function frame(now) {
    if (last) angle += (now - last) / 1000 * SPEED;
    last = now;
    place(angle);
    raf = requestAnimationFrame(frame);
  }
  function run() {
    const go = onScreen && !document.hidden;
    root.classList.toggle('is-idle', !go);
    if (go && !raf) { last = 0; raf = requestAnimationFrame(frame); }
    if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; run(); }).observe(root);
  document.addEventListener('visibilitychange', run);
  run();
})();

/* cabecera: hairline al hacer scroll y sección activa en la píldora */
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const onScroll = function () { nav.classList.toggle('is-scrolled', scrollY > 8); };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const links = [...nav.querySelectorAll('.nav__links a[href^="#"]')];
  const map = new Map(links.map(function (a) { return [document.querySelector(a.getAttribute('href')), a]; }).filter(function (e) { return e[0]; }));
  const io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      map.get(e.target).setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach(function (_, sec) { io.observe(sec); });
  // en el hero no hay ninguna sección activa
  new IntersectionObserver(function (es) {
    if (es[0].isIntersecting) links.forEach(function (a) { a.removeAttribute('aria-current'); });
  }, { rootMargin: '-45% 0px -50% 0px' }).observe(document.querySelector('.oh') || document.body);
})();
