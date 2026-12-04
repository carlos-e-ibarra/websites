document.documentElement.classList.add("js");
(function () {
  var btn = document.querySelector('.nav__toggle');
  var nav = document.querySelector('.nav');
  if (!btn || !nav) return;
  function set(open) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { set(!nav.classList.contains('is-open')); });
  nav.querySelectorAll('.nav__links a').forEach(function (a) {
    a.addEventListener('click', function () { set(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();

(function () {
  var i = document.getElementById('garland-ft'), o = document.getElementById('garland-total');
  if (!i || !o) return;
  function upd() {
    var n = parseFloat(i.value);
    o.textContent = (isFinite(n) && n > 0) ? '$' + Math.round(n * 22 * 100) / 100 : '$0';
  }
  i.addEventListener('input', upd);
  upd();
})();

(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  var lb = document.getElementById('lightbox');
  var btns = Array.prototype.slice.call(document.querySelectorAll('.gal__btn'));
  if (!lb || !btns.length) return;
  var img = new Image(), close = lb.querySelector('.lb__close');
  var prev = lb.querySelector('.lb__prev'), next = lb.querySelector('.lb__next');
  var idx = 0, opener = null;
  img.alt = ''; img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  lb.querySelector('.lb__fig').appendChild(img);
  function show(i) {
    idx = (i + btns.length) % btns.length;
    img.src = btns[idx].getAttribute('data-full');
    img.alt = btns[idx].getAttribute('data-alt');
  }
  function open(i) {
    opener = btns[i];
    show(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus();
  }
  function shut() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (opener) opener.focus();
  }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { open(i); }); });
  close.addEventListener('click', shut);
  prev.addEventListener('click', function () { show(idx - 1); });
  next.addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) shut(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); shut(); }
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'Tab') {
      var f = [close, prev, next], i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
})();

(function () {
  var car = document.querySelector('#gallery .car');
  if (!car) return;
  var track = car.querySelector('.gal');
  var prev = car.querySelector('.car__prev'), next = car.querySelector('.car__next');
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hover = false, focus = false, touch = false, hidden = document.hidden, touchT = null, timer = null;
  function step() {
    var l = track.querySelectorAll('li');
    return l.length > 1 ? l[1].offsetLeft - l[0].offsetLeft : track.clientWidth;
  }
  function go(dir) {
    var max = track.scrollWidth - track.clientWidth;
    var behavior = mq.matches ? 'auto' : 'smooth';
    var to = track.scrollLeft + dir * step();
    if (dir > 0 && track.scrollLeft >= max - 4) to = 0;
    else if (dir < 0 && track.scrollLeft <= 4) to = max;
    track.scrollTo({ left: to, behavior: behavior });
  }
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  var seen = !('IntersectionObserver' in window);
  if (!seen) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(car);
  function tick() { if (seen && !hover && !focus && !touch && !hidden && !mq.matches) go(1); }
  function start() {
    if (timer) clearInterval(timer), timer = null;
    if (!mq.matches) timer = setInterval(tick, 6000);
  }
  car.addEventListener('mouseenter', function () { hover = true; });
  car.addEventListener('mouseleave', function () { hover = false; });
  car.addEventListener('focusin', function () { focus = true; });
  car.addEventListener('focusout', function (e) { if (!car.contains(e.relatedTarget)) focus = false; });
  function hold() { touch = true; clearTimeout(touchT); }
  function release() { clearTimeout(touchT); touchT = setTimeout(function () { touch = false; }, 6000); }
  track.addEventListener('touchstart', hold, { passive: true });
  track.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') hold(); });
  track.addEventListener('touchend', release);
  track.addEventListener('touchcancel', release);
  track.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') release(); });
  document.addEventListener('visibilitychange', function () { hidden = document.hidden; });
  if (mq.addEventListener) mq.addEventListener('change', start);
  start();
})();

(function () {
  // Gallery parallax + mouse drag. Touch keeps native swipe; reduced motion turns it all off.
  var track = document.querySelector('#gallery .gal');
  if (!track) return;
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var items = [].slice.call(track.querySelectorAll('li'));
  var imgs = items.map(function (li) { return li.querySelector('img'); });
  var raf = 0, on = false, vis = false, AMT = 7; // max shift, % of the photo's width
  var geo = [], half = 0, last = [];
  function measure() {
    // read layout once (on load/resize), never inside the scroll loop
    half = track.clientWidth / 2;
    var r = track.getBoundingClientRect(), sl = track.scrollLeft;
    geo = items.map(function (li) { var b = li.getBoundingClientRect(); return { c: b.left - r.left + sl + b.width / 2, w: b.width }; });
  }
  function paint() {
    raf = 0;
    var mid = track.scrollLeft + half;
    for (var i = 0; i < geo.length; i++) {
      var g = geo[i], d = (g.c - mid) / (half + g.w / 2);
      if (d < -1.5 || d > 1.5) continue; // offscreen card: leave it
      d = d < -1 ? -1 : d > 1 ? 1 : d;
      var v = (-d * AMT).toFixed(1);
      if (v !== last[i]) { last[i] = v; imgs[i].style.setProperty('--px', v + '%'); }
    }
  }
  function queue() { if (on && vis && !raf) raf = requestAnimationFrame(paint); }
  function setup() {
    on = !mq.matches;
    track.classList.toggle('is-px', on);
    last = [];
    if (on) { measure(); paint(); }
    else imgs.forEach(function (im) { im.style.removeProperty('--px'); });
  }
  track.addEventListener('scroll', queue, { passive: true });
  var rt = 0;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (on) { measure(); last = []; queue(); } }, 150); });
  window.addEventListener('load', function () { if (on) { measure(); last = []; queue(); } });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; queue(); }, { rootMargin: '200px 0px' }).observe(track);
  } else vis = true;
  if (mq.addEventListener) mq.addEventListener('change', setup);
  setup();

  var down = false, moved = false, x0 = 0, s0 = 0, lastX = 0, lastT = 0, v = 0, glide = 0;
  track.addEventListener('pointerdown', function (e) {
    if (!on || e.pointerType !== 'mouse' || e.button !== 0) return;
    cancelAnimationFrame(glide);
    down = true; moved = false; x0 = lastX = e.clientX; s0 = track.scrollLeft; lastT = e.timeStamp; v = 0;
  });
  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - x0;
    if (!moved && Math.abs(dx) < 6) return;
    if (!moved) { moved = true; track.classList.add('is-drag'); }
    var dt = e.timeStamp - lastT;
    if (dt > 0) v = 0.8 * ((e.clientX - lastX) / dt) + 0.2 * v;
    lastX = e.clientX; lastT = e.timeStamp;
    track.scrollLeft = s0 - dx;
  });
  function end() {
    if (!down) return;
    down = false;
    if (!moved) return;
    var vel = Math.max(-40, Math.min(40, v * 16)); // px per frame
    (function coast() {
      vel *= 0.92;
      track.scrollLeft -= vel;
      if (Math.abs(vel) > 0.5) glide = requestAnimationFrame(coast);
      else settle();
    })();
  }
  function settle() {
    // land on the nearest card, the same spot scroll-snap would pick
    var r = track.getBoundingClientRect();
    var pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    var best = 0, bd = Infinity;
    items.forEach(function (li) {
      var off = li.getBoundingClientRect().left - r.left - pad;
      if (Math.abs(off) < bd) { bd = Math.abs(off); best = off; }
    });
    var to = track.scrollLeft + best, t0 = performance.now();
    (function ease() {
      var k = Math.min(1, (performance.now() - t0) / 350);
      track.scrollLeft += (to - track.scrollLeft) * (k < 1 ? 0.25 : 1);
      if (k < 1) glide = requestAnimationFrame(ease);
      else track.classList.remove('is-drag');
    })();
  }
  window.addEventListener('pointerup', end);
  window.addEventListener('blur', end);
  // a drag shouldn't open the lightbox
  track.addEventListener('click', function (e) {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);
})();

(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  function upd() { nav.classList.toggle('is-scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', upd, { passive: true });
  upd();
})();

(function () {
  var els = document.querySelectorAll('[data-reveal]');
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!els.length || !('IntersectionObserver' in window) || mq.matches) {
    els.forEach(function (e) { e.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// spotlight package: hover to magnify (mouse), click or tap to open a zoom viewer
(function () {
  var btn = document.getElementById('star-photo');
  var zm = document.getElementById('zoom');
  if (!btn || !zm) return;
  var pic = btn.querySelector('img');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  function magnify(e) {
    if (e.pointerType !== 'mouse' || !fine.matches || reduce.matches) return;
    var r = btn.getBoundingClientRect();
    pic.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%';
    btn.classList.add('is-hover');
  }
  btn.addEventListener('pointermove', magnify);
  btn.addEventListener('pointerenter', magnify);
  btn.addEventListener('pointerleave', function () { btn.classList.remove('is-hover'); });

  var stage = zm.querySelector('.zm__stage'), img = stage.querySelector('img');
  var close = zm.querySelector('.zm__close');
  var zoomed = false, drag = null, moved = false;

  function setZoom(on, fx, fy) {
    if (on) {
      var fit = img.getBoundingClientRect();
      var w = Math.max(fit.width * 2, Math.min(img.naturalWidth || 2400, fit.width * 3));
      var h = w * (img.naturalHeight || 1800) / (img.naturalWidth || 2400);
      zm.classList.add('is-zoomed');
      img.style.width = w + 'px';
      img.style.height = h + 'px';
      stage.scrollLeft = fx * w - stage.clientWidth / 2;
      stage.scrollTop = fy * h - stage.clientHeight / 2;
    } else {
      zm.classList.remove('is-zoomed');
      img.style.width = img.style.height = '';
    }
    zoomed = on;
  }
  function open() {
    btn.classList.remove('is-hover');
    if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
    zm.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus();
  }
  function shut() {
    setZoom(false);
    zm.hidden = true;
    document.body.style.overflow = '';
    btn.focus();
  }
  btn.addEventListener('click', open);
  close.addEventListener('click', shut);
  img.addEventListener('click', function (e) {
    if (moved) return;
    var r = img.getBoundingClientRect();
    setZoom(!zoomed, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  });
  stage.addEventListener('click', function (e) { if (e.target === stage && !zoomed && !moved) shut(); });
  // mouse drag to look around (touch scrolls natively)
  stage.addEventListener('pointerdown', function (e) {
    moved = false;
    if (!zoomed || e.pointerType !== 'mouse') return;
    drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop };
    e.preventDefault();
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) { moved = true; zm.classList.add('is-drag'); }
    stage.scrollLeft = drag.l - dx;
    stage.scrollTop = drag.t - dy;
  });
  window.addEventListener('pointerup', function () {
    drag = null;
    zm.classList.remove('is-drag');
    setTimeout(function () { moved = false; }, 0);
  });
  document.addEventListener('keydown', function (e) {
    if (zm.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); shut(); }
    else if (e.key === 'Tab') { e.preventDefault(); close.focus(); }
  });
})();

// Meet Marcy clip: play muted only while on screen; reduced motion keeps the poster with controls
(function () {
  var v = document.querySelector('.meet__video');
  if (!v) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  v.removeAttribute('controls');
  v.muted = true;
  new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () { v.setAttribute('controls', ''); }); }
      else v.pause();
    });
  }, { threshold: 0.25 }).observe(v);
})();
