/* Simple slide show: shows one .slide at a time with Previous/Next
   buttons, arrow keys, swipe, and #slide-N links. Without JavaScript
   every slide is shown on one long page. */
(function () {
  var show = document.querySelector('.slideshow');
  if (!show) return;
  document.documentElement.classList.add('js');

  var slides = Array.prototype.slice.call(show.querySelectorAll('.slide'));
  var prev = document.querySelector('[data-prev]');
  var next = document.querySelector('[data-next]');
  var counter = document.querySelector('.slide-controls .counter');
  var current = 0;

  function go(i, updateHash) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach(function (s, n) { s.classList.toggle('active', n === current); });
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    counter.textContent = (current + 1) + ' of ' + slides.length;
    if (updateHash) history.replaceState(null, '', '#' + slides[current].id);
  }

  function fromHash() {
    var id = location.hash.slice(1);
    var i = slides.findIndex(function (s) { return s.id === id; });
    go(i >= 0 ? i : 0, false);
  }

  prev.addEventListener('click', function () { go(current - 1, true); });
  next.addEventListener('click', function () { go(current + 1, true); });

  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowLeft') go(current - 1, true);
    if (e.key === 'ArrowRight') go(current + 1, true);
  });

  var startX = null;
  show.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  show.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1), true);
    startX = null;
  });

  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
