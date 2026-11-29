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
