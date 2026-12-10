/* Unique Flower Bar: "dolly" gallery. As the visitor scrolls through #moments, a camera glides
   forward through event photos hung in 3D space, with a gentle dolly-zoom (the field of view
   widens as the camera pushes in). The trip ends on the "Request a quote" card.
   Plain JS, transform/opacity only. Without JS, or with reduced motion, it is a simple photo grid. */
(function () {
  'use strict';
  var box = document.getElementById('dolly');
  if (!box || !window.requestAnimationFrame) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var stage = box.querySelector('.dolly-stage');
  var world = box.querySelector('.dolly-world');
  var cards = Array.prototype.slice.call(world.querySelectorAll('.card'));
  var end = box.querySelector('.dolly-end');
  var elTitle = document.getElementById('dolly-title'), elKicker = document.getElementById('dolly-kicker'), elCount = document.getElementById('dolly-count');
  var n = cards.length;
  if (n < 3) return;

  box.classList.add('is-live');
  var D, X, Y, W, total, small, vh, active = -1, ticking = false;
  var slots = cards.map(function (c, i) {
    /* alternate sides, with a little vertical scatter so it never feels like a corridor of tiles */
    var side = i % 2 ? 1 : -1;
    var lift = [0.12, -0.18, 0.2, -0.08, -0.22, 0.1][i % 6];
    return { side: side, lift: lift };
  });

  function measure() {
    var vw = stage.clientWidth;
    vh = stage.clientHeight;
    small = vw < 700;
    /* big photos: sized from the stage, with a flatter perspective so cards stay large while they approach */
    W = small ? Math.min(vw * 1.02, vh * 0.62) : Math.min(vw * 0.52, vh * 0.8, 880);
    D = small ? 620 : 900;                     /* depth between photos */
    X = small ? vw * 0.04 : vw * 0.13;         /* sideways offset */
    Y = vh * 0.32;
    total = (n + 1.25) * D;                    /* camera travel, ending right at the CTA card so it renders crisp at full size */
    box.style.setProperty('--card-w', W + 'px');
    box.style.height = (small ? n * 24 + 90 : n * 28 + 100) + 'vh';
    cards.forEach(function (c, i) {
      var s = slots[i];
      c.style.setProperty('--x', (s.side * X - W / 2).toFixed(1) + 'px');
      c.style.setProperty('--y', (s.lift * Y - W * 0.625).toFixed(1) + 'px');
      c.style.setProperty('--z', (-(i + 1) * D) + 'px');
    });
    if (end) end.style.setProperty('--z', (-(n + 1.25) * D) + 'px');
  }

  function progress() {
    var r = box.getBoundingClientRect();
    var span = r.height - vh;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  }

  function render() {
    ticking = false;
    var p = progress();
    var cam = p * total;
    /* dolly zoom: perspective tightens slightly as the camera pushes in */
    var persp = (small ? 1600 : 2800) + p * (small ? 250 : 500);
    stage.style.perspective = persp.toFixed(0) + 'px';
    world.style.transform = 'translate3d(0,0,' + cam.toFixed(1) + 'px)';
    var best = 1e9, bi = 0;
    for (var i = 0; i < n; i++) {
      var rel = cam - (i + 1) * D;             /* 0 = at the camera; negative = ahead */
      var c = cards[i];
      var o;
      if (rel > 120) o = 0;                     /* already flown past */
      else if (rel > -160) o = Math.max(0, (120 - rel) / 280);
      else o = small ? Math.max(0, Math.min(1, 1 - (-rel - D * 0.75) / (D * 0.5))) : Math.max(0, Math.min(1, 1 - (-rel - D * 1.1) / (D * 0.8)));
      c.style.opacity = o.toFixed(3);
      c.style.visibility = o < 0.02 ? 'hidden' : '';
      var d = Math.abs(rel + D * 0.55);         /* the card about to pass reads as "current" */
      if (rel < 120 && d < best) { best = d; bi = i; }
    }
    if (end) {
      var er = cam - (n + 1.25) * D;
      end.style.opacity = Math.max(0, Math.min(1, 1 - (-er - D * 1.4) / (D * 1.2))).toFixed(3);
      end.classList.toggle('is-near', er > -D * 1.2);
    }
    if (bi !== active) {
      if (active > -1) cards[active].classList.remove('is-active');
      active = bi; cards[bi].classList.add('is-active');
      if (elTitle) elTitle.textContent = cards[bi].getAttribute('data-title') || '';
      if (elKicker) elKicker.textContent = cards[bi].getAttribute('data-kicker') || '';
      if (elCount) elCount.textContent = String(bi + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    }
    box.classList.toggle('is-done', p > 0.93);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }

  measure();
  render();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); onScroll(); });

  /* keyboard / screen reader: focusing a photo scrolls the camera to it */
  cards.forEach(function (c, i) {
    c.addEventListener('focus', function () {
      var r = box.getBoundingClientRect();
      var span = r.height - vh;
      var p = ((i + 1) * D - D * 0.55) / total;
      window.scrollTo({ top: window.scrollY + r.top + span * p, behavior: 'auto' });
    });
  });
  /* skip link for people who just want to keep moving */
  var skip = box.querySelector('.dolly-skip');
  if (skip) skip.addEventListener('click', function (e) {
    e.preventDefault();
    var nx = document.getElementById('how');
    if (nx) nx.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
