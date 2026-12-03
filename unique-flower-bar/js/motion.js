/* Unique Flower Bar: scroll motion layer (GSAP + ScrollTrigger, self-hosted). Kept deliberately light: no scroll hijacking, nothing that delays the quote form.
   Everything here is progressive: if this file or the libraries fail to load, or the visitor
   prefers reduced motion, the page renders exactly as before with all content visible. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.classList.contains('motion') || !window.gsap || !window.ScrollTrigger) {
    root.classList.remove('motion');
    return;
  }
  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  gsap.defaults({ ease: 'power3.out' });
  var mobile = window.matchMedia('(max-width: 800px)').matches;
  var header = document.querySelector('.bar');

  /* ---------- logo: the script writes itself, the rule draws, the bouquet blooms ---------- */
  var logo = document.querySelector('.logo-anim');
  if (logo) {
    var lt = gsap.timeline({ delay: 0.1 });
    lt.fromTo(logo.querySelector('.lg-wipe'), { attr: { width: 0 } }, { attr: { width: 910 }, duration: 1.5, ease: 'power2.inOut' })
      .from(logo.querySelector('.lg-rule'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.8, ease: 'power2.out' }, 0.7)
      .from(logo.querySelector('.lg-sub'), { autoAlpha: 0, y: 10, duration: 0.6 }, 0.95);
    var stems = logo.querySelectorAll('.lg-stems path');
    stems.forEach(function (p) {
      var L = p.getTotalLength ? p.getTotalLength() : 0;
      if (L) gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
    });
    lt.to(stems, { strokeDashoffset: 0, duration: 0.7, stagger: 0.02, ease: 'power1.out' }, 0.3)
      .from(logo.querySelectorAll('.hd > *'), { scale: 0, transformOrigin: '50% 50%', duration: 0.55, stagger: 0.035, ease: 'back.out(2.2)' }, 0.75);
  }

  /* ---------- scroll progress + header state ---------- */
  var prog = document.createElement('div');
  prog.className = 'scroll-prog';
  prog.setAttribute('aria-hidden', 'true');
  if (header) header.appendChild(prog);
  gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
  ST.create({ start: 40, end: 'max', onToggle: function (s) { header && header.classList.toggle('is-scrolled', s.isActive); } });

  /* ---------- split helper: wrap words in masks (text-only elements) ---------- */
  function splitWords(el) {
    if (!el || el.dataset.split) return [];
    for (var i = 0; i < el.childNodes.length; i++) if (el.childNodes[i].nodeType !== 3) return [];
    var text = el.textContent.trim();
    if (!text) return [];
    el.dataset.split = '1';
    el.setAttribute('aria-label', text);
    el.textContent = '';
    return text.split(/\s+/).map(function (w, i, arr) {
      var o = document.createElement('span'); o.className = 'wm'; o.setAttribute('aria-hidden', 'true');
      var n = document.createElement('span'); n.className = 'wi'; n.textContent = w;
      o.appendChild(n); el.appendChild(o);
      if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
      return n;
    });
  }

  /* ---------- hero: staged intro, slow push-in, parallax on scroll ---------- */
  var hero = document.getElementById('heroMedia');
  if (hero) {
    var title = hero.querySelector('.hero-title');
    var words = splitWords(title);
    var tl = gsap.timeline({ delay: 0.15 });
    if (words.length) tl.from(words, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: 'power4.out' });
    tl.from(hero.querySelectorAll('.hero-sub, .hero-actions, .hero-quote'), { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, words.length ? '-=0.6' : 0);

    var over = hero.querySelector('.hero-over');
    gsap.to(hero.querySelectorAll('img.hero-slide'), {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
    });
    if (over && !mobile) {
      gsap.to(over, {
        y: -60, autoAlpha: 0, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: true }
      });
    }
  }

  /* ---------- event-type ribbon: drifts on its own, speeds up with scroll ---------- */
  var track = document.querySelector('.ribbon-track');
  if (track) {
    track.parentNode.classList.add('is-live');
    track.innerHTML += track.innerHTML; /* duplicate for a seamless loop */
    var loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    ST.create({
      start: 0, end: 'max',
      onUpdate: function (s) {
        var v = Math.min(Math.abs(s.getVelocity()) / 400, 5);
        gsap.to(loop, { timeScale: 1 + v, duration: 0.25, overwrite: true });
        gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.25 });
      }
    });
  }

  /* ---------- section headings: words rise out of a mask ---------- */
  document.querySelectorAll('main .head h2, #shoot .sh, #packages .sub').forEach(function (h) {
    var w = splitWords(h);
    if (!w.length) return;
    gsap.from(w, {
      yPercent: 110, duration: 0.9, stagger: 0.05, ease: 'power4.out',
      scrollTrigger: { trigger: h, start: 'top 88%', once: true }
    });
  });
  gsap.utils.toArray('main .head .lede, #what .what-lede, #packages .sublede').forEach(function (p) {
    gsap.from(p, { y: 16, autoAlpha: 0, duration: 0.9, scrollTrigger: { trigger: p, start: 'top 90%', once: true } });
  });

  /* ---------- wide photos: curtain reveal, then gentle parallax ---------- */
  gsap.utils.toArray('.lead, #shoot .gallery.full figure, #gallery .gallery.two figure, .about-photo, .slush-pair figure').forEach(function (fig) {
    var img = fig.querySelector('img');
    var box = fig.querySelector('.zoom, .zoom45') || img;
    if (!img) return;
    gsap.fromTo(box, { clipPath: 'inset(14% 6% 14% 6%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: fig, start: 'top 95%', end: 'top 45%', scrub: 0.6 }
    });
    if (!img.closest('.zoom, .zoom45') && !fig.querySelector('figcaption')) {
      gsap.fromTo(img, { scale: 1.14 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      });
    }
  });

  /* ---------- grids: cards and tiles arrive in a soft cascade ---------- */
  var groups = [
    '#what .facts > div',
    '#shoot .gallery.three figure, #shoot .gallery.duo figure, #shoot .gallery.four figure',
    '#gallery .gallery.three figure',
    '#how .steps > div',
    '#packages .jump a',
    '.cmp-block, .cmp-stack .stk',
    '#addons .grp',
    '#reviews .review',
    '#faq .faq details',
    '#about .about > p',
    '.foot footer > *'
  ];
  groups.forEach(function (sel) {
    var els = gsap.utils.toArray(sel);
    if (!els.length) return;
    gsap.set(els, { y: 34, autoAlpha: 0 });
    ST.batch(els, {
      start: 'top 92%', once: true,
      onEnter: function (b) { gsap.to(b, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09, overwrite: true }); }
    });
  });

  /* layout can shift as photos, fonts and the "more photos" drawer open */
  window.addEventListener('load', function () { ST.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  document.querySelectorAll('details').forEach(function (d) { d.addEventListener('toggle', function () { ST.refresh(); }); });
})();
