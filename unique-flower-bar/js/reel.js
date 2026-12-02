/* Unique Flower Bar: "Moments" gallery. Cards ride an arc you can drag, swipe, wheel (sideways),
   step with the arrows or keys, and tap to open full size. Plain JS, no libraries needed.
   Without JS the strip is a normal swipeable row. */
(function () {
  'use strict';
  var reel = document.getElementById('reel');
  if (!reel || !window.requestAnimationFrame) return;
  var cards = Array.prototype.slice.call(reel.querySelectorAll('.card'));
  var n = cards.length;
  if (n < 4) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var elTitle = document.getElementById('reel-title'), elKicker = document.getElementById('reel-kicker'), elCount = document.getElementById('reel-count');

  reel.classList.add('is-live');
  var W, S, T, R, half, H;
  function measure() {
    var vw = reel.clientWidth;
    var small = vw < 700;
    W = Math.max(180, Math.min(small ? vw * 0.58 : vw * 0.2, 330));
    S = W * (small ? 1.06 : 1.12); /* card pitch: on phones the neighbours peek in */
    T = n * S;                    /* loop length */
    half = vw / 2;
    R = Math.max(vw * 1.15, 900); /* arc radius: wider screens bend more gently */
    H = W * 1.25;
    reel.style.setProperty('--card-w', W + 'px');
    reel.style.height = (H + (small ? W * 0.2 : W * 0.42) + 50) + 'px';
  }
  measure();

  var pos = 0, target = 0, vel = 0, dragging = false, lastX = 0, startX = 0, moved = 0, lastT = 0;
  var idleAt = 0, inView = false, active = -1, tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  function wrap(x) { x = ((x % T) + T) % T; return x > T / 2 ? x - T : x; }
  function snap(v) { return Math.round(v / S) * S; }
  function poke() { idleAt = performance.now() + 3500; }

  function render() {
    var best = 1e9, bi = 0;
    for (var i = 0; i < n; i++) {
      var x = wrap(i * S - pos);
      var ax = Math.abs(x);
      if (ax < best) { best = ax; bi = i; }
      var c = cards[i];
      if (ax > half + S * 1.5) { c.style.visibility = 'hidden'; continue; }
      c.style.visibility = '';
      var cx = Math.max(-R * 0.98, Math.min(R * 0.98, x));
      var y = R - Math.sqrt(R * R - cx * cx);           /* drop along the circle */
      var rot = Math.asin(cx / R) * 57.2958;             /* follow the tangent */
      var t = Math.min(ax / (half || 1), 1.6);
      var sc = 1 - t * 0.14;
      var tl = '';
      if (i === bi && finePointer && best < S * 0.3) tl = ' rotateX(' + tilt.y.toFixed(2) + 'deg) rotateY(' + tilt.x.toFixed(2) + 'deg)';
      c.style.transform = 'translate3d(' + (x - W / 2).toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')' + tl;
      c.style.zIndex = String(1000 - Math.round(ax));
      c.style.opacity = String(Math.max(0, Math.min(1, 1.55 - t * 0.6)).toFixed(3));
    }
    if (bi !== active) {
      if (active > -1) cards[active].classList.remove('is-active');
      active = bi; cards[bi].classList.add('is-active');
      if (elTitle) elTitle.textContent = cards[bi].getAttribute('data-title') || '';
      if (elKicker) elKicker.textContent = cards[bi].getAttribute('data-kicker') || '';
      if (elCount) elCount.textContent = String(bi + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    }
  }

  function frame(now) {
    if (!dragging) {
      if (!reduce && inView && now > idleAt && !document.hidden) target += 0.45; /* slow drift when idle */
      pos += (target - pos) * (reduce ? 1 : 0.085);
    }
    tilt.x += (tilt.tx - tilt.x) * 0.12; tilt.y += (tilt.ty - tilt.y) * 0.12;
    render();
    requestAnimationFrame(frame);
  }

  /* drag / swipe */
  reel.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    dragging = true; moved = 0; startX = lastX = e.clientX; lastT = performance.now(); vel = 0;
    reel.classList.add('is-drag'); poke();
  });
  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - lastX, now = performance.now();
    if (Math.abs(e.clientX - startX) > 6 && !reel.hasPointerCapture(e.pointerId)) { try { reel.setPointerCapture(e.pointerId); } catch (_) {} }
    lastX = e.clientX; moved = Math.max(moved, Math.abs(e.clientX - startX));
    pos -= dx * 1.15; target = pos;
    vel = dx / Math.max(1, now - lastT) * 16; lastT = now;
  });
  function release() {
    if (!dragging) return;
    dragging = false; reel.classList.remove('is-drag');
    target = snap(pos - vel * 14); poke();
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  /* a drag is not a tap: keep the photo viewer closed */
  reel.addEventListener('click', function (e) { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);

  /* sideways trackpad / shift+wheel only; vertical wheel keeps scrolling the page */
  reel.addEventListener('wheel', function (e) {
    var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!d) return;
    e.preventDefault(); target += d; poke();
    clearTimeout(reel._snapT); reel._snapT = setTimeout(function () { target = snap(target); }, 140);
  }, { passive: false });

  function step(k) { target = snap(target) + k * S; poke(); }
  document.getElementById('reel-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('reel-next').addEventListener('click', function () { step(1); });
  reel.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if ((e.key === 'Enter' || e.key === ' ') && e.target === reel && cards[active]) { e.preventDefault(); cards[active].click(); }
  });
  /* focusing a card (Tab) brings it to the centre */
  cards.forEach(function (c, i) {
    c.addEventListener('focus', function () { var cur = Math.round(pos / S); var d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n; target = (cur + d) * S; poke(); });
  });

  /* gentle 3D tilt on the centre card under the mouse */
  if (finePointer && !reduce) {
    reel.addEventListener('mousemove', function (e) {
      var c = cards[active]; if (!c || dragging) return;
      var r = c.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      if (Math.abs(px) > 0.7 || Math.abs(py) > 0.7) { tilt.tx = tilt.ty = 0; return; }
      tilt.tx = px * 14; tilt.ty = -py * 12; poke();
    });
    reel.addEventListener('mouseleave', function () { tilt.tx = tilt.ty = 0; });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { threshold: 0.25 }).observe(reel);
  } else inView = true;
  window.addEventListener('resize', function () { var k = pos / S; measure(); pos = target = k * S; });
  render();
  requestAnimationFrame(frame);
})();
