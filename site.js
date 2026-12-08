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


  // «Разнесённый вид»: предметы разлетаются из центра при загрузке и расходятся дальше при прокрутке
  var hero = document.querySelector('.hero'), objs = [].slice.call(document.querySelectorAll('.explode .obj'));
  if (hero && objs.length) {
    var vec = objs.map(function (o) { var v = o.dataset.v.split(',').map(Number); return { el: o, x: v[0], y: v[1], r: v[2] }; });
    var spread = function () { return Math.min(innerWidth, 1400) * 0.16; };
    var place = function (p) {
      var k = spread();
      vec.forEach(function (o) { o.el.style.transform = 'translate3d(' + (o.x * p * k).toFixed(1) + 'px,' + (o.y * p * k).toFixed(1) + 'px,0) rotate(' + (o.r * p).toFixed(2) + 'deg)'; });
    };
    var scrollP = function () { return Math.min(1, Math.max(0, scrollY / (hero.offsetHeight || 1))); };
    if (reduced) { place(0); objs.forEach(function (o) { o.classList.add('in'); }); }
    else {
      // на старте предметы собраны ближе к центру (p = -1.4) и за 1.2 с разлетаются на места
      var t0 = null, D = 1200, done = false;
      var intro = function (t) {
        if (!t0) t0 = t + 150;
        var q = Math.min(1, Math.max(0, (t - t0) / D)), e = 1 - Math.pow(1 - q, 4);
        place(-1.4 * (1 - e) + scrollP() * 1.6);
        if (q < 1) requestAnimationFrame(intro); else done = true;
      };
      objs.forEach(function (o, i) { setTimeout(function () { o.classList.add('in'); }, 150 + i * 50); });
      requestAnimationFrame(intro);
      var tick = false;
      window.addEventListener('scroll', function () {
        if (!done || tick) return; tick = true;
        requestAnimationFrame(function () { tick = false; if (scrollY < hero.offsetHeight * 1.2) place(scrollP() * 1.6); });
      }, { passive: true });
    }
  }


  // шаги: монетка переворачивается по нажатию, свет за стеклом идёт за курсором
  document.querySelectorAll('.step').forEach(function (st) {
    st.addEventListener('pointermove', function (e) {
      var r = st.getBoundingClientRect();
      st.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      st.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    var n = st.querySelector('.num');
    if (n) n.addEventListener('click', function () {
      var on = n.classList.toggle('on');
      n.setAttribute('aria-pressed', on ? 'true' : 'false');
      n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop');
    });
  });

  // свой курсор: только для мыши
  if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var dot = document.createElement('div'), ring = document.createElement('div');
    dot.className = 'cur-dot'; ring.className = 'cur-ring';
    document.body.append(dot, ring); html.classList.add('cur-on', 'cur-hide');
    var x = -100, y = -100, rx = -100, ry = -100;
    document.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY; html.classList.remove('cur-hide');
      dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      var t = e.target.closest && e.target.closest('a,button,label,.theme,input[type=range]');
      ring.classList.toggle('hover', !!t);
      ring.classList.toggle('dark', !!(e.target.closest && e.target.closest('.hero,#how,.statement,.footer,.theme.t1,.theme.t4,.theme.t7')));
    });
    document.addEventListener('pointerdown', function () { ring.classList.add('down'); });
    document.addEventListener('pointerup', function () { ring.classList.remove('down'); });
    document.documentElement.addEventListener('pointerleave', function () { html.classList.add('cur-hide'); });
    (function loop() {
      var k = reduced ? 1 : 0.2;
      rx += (x - rx) * k; ry += (y - ry) * k;
      ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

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
