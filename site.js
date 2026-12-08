// Общие скрипты: меню на мобильных и тень шапки при прокрутке
(function () {
  var b = document.getElementById('burger'), l = document.getElementById('navLinks'), h = document.querySelector('.header');
  if (b && l) {
    b.addEventListener('click', function () { l.classList.toggle('open'); });
    l.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { l.classList.remove('open'); }); });
  }
  function onScroll() { if (h) h.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll); onScroll();
})();
