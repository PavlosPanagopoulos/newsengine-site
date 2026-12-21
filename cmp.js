/* «Δείτε τη διαφορά σε ένα λεπτό»: ένα βίντεο φτιαγμένο από HTML.
   Ό,τι φαίνεται βγαίνει μόνο από τον χρόνο t (0–60″), οπότε η μπάρα πάει σε οποιοδήποτε σημείο.
   data-t="α-β,γ-δ" → τάξη on, data-a → act, data-p="t1,t2" → pr για 240ms,
   data-type='[[από,ως,"κείμενο",+1|-1],…]' → γράφεται/σβήνεται, data-timer="από" → λεπτά κλήσης,
   .cmp-cur data-path="t:x:y;…" (να είναι εκεί τη στιγμή t) data-press="t1,…". */
(function () {
  var root = document.getElementById('cmp');
  if (!root) return;
  var fit = root.querySelector('.cmp-fit'), cv = root.querySelector('.cmp-cv');
  var bar = root.querySelector('.cmp-bar i'), tm = root.querySelector('.cmp-tm'), clock = root.querySelector('.cmp-clock b');
  var DUR = 60000, t = 0, playing = false, userPaused = false, ended = false, last = 0, raf = 0, seen = false;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ranges(s) {
    return s.split(',').map(function (p) { var a = p.split('-'); return [+a[0], a[1] === '' || a[1] == null ? Infinity : +a[1]]; });
  }
  function inR(rs, x) { for (var i = 0; i < rs.length; i++) if (x >= rs[i][0] && x < rs[i][1]) return true; return false; }
  function pressed(ps, x) { for (var i = 0; i < ps.length; i++) if (x >= ps[i] && x < ps[i] + 240) return true; return false; }

  var items = Array.prototype.map.call(root.querySelectorAll('[data-t],[data-a],[data-p]'), function (el) {
    return {
      el: el, s: {},
      t: el.getAttribute('data-t') ? ranges(el.getAttribute('data-t')) : null,
      a: el.getAttribute('data-a') ? ranges(el.getAttribute('data-a')) : null,
      p: el.getAttribute('data-p') ? el.getAttribute('data-p').split(',').map(Number) : null
    };
  });
  function set(it, c, v) { if (it.s[c] !== v) { it.s[c] = v; it.el.classList.toggle(c, v); } }

  var typers = Array.prototype.map.call(root.querySelectorAll('[data-type]'), function (el) {
    return { el: el, steps: JSON.parse(el.getAttribute('data-type')), last: null };
  });
  function typed(steps, x) {
    var txt = '';
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i];
      if (x < s[0]) break;
      var n = Math.round(s[2].length * Math.min(1, (x - s[0]) / (s[1] - s[0])));
      txt = s[3] > 0 ? s[2].slice(0, n) : s[2].slice(0, s[2].length - n);
    }
    return txt;
  }

  var timers = Array.prototype.map.call(root.querySelectorAll('[data-timer]'), function (el) {
    return { el: el, from: +el.getAttribute('data-timer'), last: null };
  });

  var curs = Array.prototype.map.call(root.querySelectorAll('.cmp-cur'), function (el) {
    return {
      el: el,
      pts: el.getAttribute('data-path').split(';').map(function (p) { return p.split(':').map(Number); }),
      pr: (el.getAttribute('data-press') || '').split(',').filter(Boolean).map(Number)
    };
  });
  function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function curAt(pts, x) {
    if (x <= pts[0][0]) return pts[0];
    for (var i = 1; i < pts.length; i++) {
      if (x < pts[i][0]) {
        var a = pts[i - 1], b = pts[i], mv = Math.min(b[0] - a[0], 900);
        var k = ease(Math.max(0, (x - (b[0] - mv)) / mv));
        return [x, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
      }
    }
    return pts[pts.length - 1];
  }

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function render(x) {
    items.forEach(function (it) {
      if (it.t) set(it, 'on', inR(it.t, x));
      if (it.a) set(it, 'act', inR(it.a, x));
      if (it.p) set(it, 'pr', pressed(it.p, x));
    });
    typers.forEach(function (ty) { var s = typed(ty.steps, x); if (s !== ty.last) { ty.last = s; ty.el.textContent = s; } });
    timers.forEach(function (tt) {
      var sec = Math.max(0, Math.floor((x - tt.from) / 1000 * 60)), s = Math.floor(sec / 60) + ':' + two(sec % 60);
      if (s !== tt.last) { tt.last = s; tt.el.textContent = s; }
    });
    curs.forEach(function (c) {
      var p = curAt(c.pts, x);
      c.el.style.left = p[1] + '%'; c.el.style.top = p[2] + '%';
      c.el.classList.toggle('pr', pressed(c.pr, x));
    });
    var m = 30 + Math.floor(x / 1000);
    clock.textContent = two(7 + Math.floor(m / 60)) + ':' + two(m % 60);
    bar.style.width = (x / DUR * 100) + '%';
    var s = Math.floor(x / 1000);
    tm.textContent = Math.floor(s / 60) + ':' + two(s % 60) + ' / 1:00';
  }

  function frame(now) {
    if (!playing) return;
    t += Math.min(100, now - last); last = now;
    if (t >= DUR) { t = DUR; render(t); stop(true); return; }
    render(t);
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (playing) return;
    if (ended || t >= DUR) seek(0);
    playing = true; root.classList.add('playing');
    last = performance.now(); raf = requestAnimationFrame(frame);
  }
  function stop(end) {
    playing = false; cancelAnimationFrame(raf); root.classList.remove('playing');
    if (end) { ended = true; root.classList.add('ended'); }
  }
  function seek(x) {
    root.classList.add('snap');
    t = x; render(t);
    void cv.offsetWidth;
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('snap'); }); });
    if (x < DUR) { ended = false; root.classList.remove('ended'); }
  }

  root.querySelector('.cmp-play').addEventListener('click', function () {
    if (playing) { userPaused = true; stop(false); } else { userPaused = false; play(); }
  });
  root.querySelector('.cmp-end button').addEventListener('click', function () { userPaused = false; seek(0); play(); });
  root.querySelector('.cmp-bar').addEventListener('click', function (e) {
    var r = this.getBoundingClientRect();
    seek(Math.max(0, Math.min(.999, (e.clientX - r.left) / r.width)) * DUR);
  });

  function size() {
    var w = fit.clientWidth;
    root.classList.toggle('tall', w < 760);
    var s = w / cv.offsetWidth;
    cv.style.transform = 'scale(' + s + ')';
    fit.style.height = (cv.offsetHeight * s) + 'px';
  }
  size();
  window.addEventListener('resize', size);

  if (reduce) { seek(58000); return; }
  seek(0);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { seen = true; if (!userPaused && !ended) play(); }
      else if (playing) stop(false);
    }, { threshold: .5 }).observe(fit);
  } else play();
})();
