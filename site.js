// Общие скрипты: меню, шапка, появление первого экрана, счётчики, подсветка цитаты
(function () {
  var html = document.documentElement;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // меню на мобильных
  var b = document.getElementById('burger'), l = document.getElementById('navLinks'), h = document.querySelector('.header');
  if (b && l) {
    b.addEventListener('click', function () {
      var open = l.classList.toggle('open');
      b.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    l.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { l.classList.remove('open'); b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }); });
  }
  function onScroll() { if (h) h.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // первый экран появляется один раз при загрузке
  requestAnimationFrame(function () { requestAnimationFrame(function () { html.classList.add('ready'); }); });
  setTimeout(function () { html.classList.add('ready'); }, 400);

  // счётчики в первом экране
  if (!reduced) document.querySelectorAll('[data-count]').forEach(function (el) {
    var to = +el.dataset.count, t0 = null;
    el.textContent = '0';
    function step(t) {
      if (!t0) t0 = t + 500;
      var p = Math.min(1, Math.max(0, (t - t0) / 1000));
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // цитата загорается слово за словом при прокрутке
  var wh = document.querySelector('.wh');
  if (wh) {
    var nodes = [];
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); nodes.push(s);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) split(c);
      });
    })(wh);
    if (reduced) { nodes.forEach(function (n) { n.classList.add('on'); }); }
    else {
      var last = -1, ticking = false;
      var update = function () {
        ticking = false;
        var r = wh.getBoundingClientRect(), vh = innerHeight;
        var start = vh * 0.85, end = vh * 0.4;
        var t = Math.min(1, Math.max(0, (start - r.top) / ((start - end) + r.height)));
        var k = Math.round(t * nodes.length);
        if (k === last) return; last = k;
        nodes.forEach(function (n, i) { n.classList.toggle('on', i < k); });
      };
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update); update();
    }
  }
})();
