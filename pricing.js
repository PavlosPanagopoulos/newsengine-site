/* Σελίδα τιμών: οι τιμές μετρούν ως τον αριθμό τους, φως που ακολουθεί το ποντίκι στις κάρτες,
   τα «σε όλα τα πακέτα» και τα βήματα της ενεργοποίησης εμφανίζονται όταν φτάσουν στην οθόνη. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var EN = document.documentElement.lang === 'en';
  function fmt(n) { return EN ? n.toLocaleString('en-GB') : n.toLocaleString('el-GR'); }

  /* τιμές: από το 0 ως την τιμή, ease-out, 0,9″ */
  Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (el, i) {
    var to = +el.getAttribute('data-count');
    if (reduce || !window.requestAnimationFrame) { el.textContent = fmt(to); return; }
    var dur = 900, delay = 180 + i * 70, t0 = null;
    el.textContent = '0';
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, Math.max(0, (ts - t0 - delay) / dur));
      var e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(Math.round(to * e));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  /* φως που ακολουθεί το ποντίκι */
  if (fine) {
    Array.prototype.forEach.call(document.querySelectorAll('.pp-card'), function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });
  }

  /* εμφάνιση στο scroll, με κλιμάκωση 45 ms ανά στοιχείο */
  var groups = document.querySelectorAll('.pp-feats, .pp-steps');
  Array.prototype.forEach.call(document.querySelectorAll('.pp-feats li'), function (li, i) {
    li.style.transitionDelay = reduce ? '0s' : (i * 45) + 'ms';
  });
  if (reduce || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(groups, function (g) { g.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .25 });
  Array.prototype.forEach.call(groups, function (g) { io.observe(g); });
})();
