/* Σε υπολογιστή η σελίδα έχει zoom .93 (site.css): το getBoundingClientRect μετρά στην οθόνη,
   ενώ οι τιμές CSS μέσα στη σελίδα είναι πριν από το zoom· γι' αυτό διαιρούμε με το zoom. */
/* Η γλώσσα της σελίδας: <html lang="en"> για τις αγγλικές σελίδες (en/). */
var NE_EN = document.documentElement.lang === 'en';
function neL(el, en) { return NE_EN ? en : el; }

function neZoom(el) {
  if (el && typeof el.currentCSSZoom === 'number' && el.currentCSSZoom > 0) return el.currentCSSZoom;
  var z = parseFloat(getComputedStyle(document.documentElement).zoom); return z > 0 && isFinite(z) ? z : 1;
}

/* Κινήσεις των νέων ενοτήτων: εικόνες που «σηκώνονται», γραμμή βημάτων, κάρτες που παίζουν
   όταν φανούν, γραφή χαρακτήρα-χαρακτήρα, νούμερα που μετράνε, φως που ακολουθεί το ποντίκι. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function type(el) {
    var text = el.getAttribute('data-text') || '';
    if (reduce) { el.textContent = text; return; }
    var i = 0; el.textContent = '';
    (function step() { if (i > text.length) return; el.textContent = text.slice(0, i++); setTimeout(step, 55 + Math.random() * 45); })();
  }
  function count(el) {
    var to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '';
    if (reduce) { el.textContent = to + suf; return; }
    var t0 = null, dur = 1400;
    (function f(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e).toLocaleString('el-GR') + suf;
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  }
  function play(el) {
    el.classList.add('play');
    Array.prototype.forEach.call(el.querySelectorAll('[data-text]'), function (t, k) { setTimeout(function () { type(t); }, 300 + k * 200); });
    Array.prototype.forEach.call(el.querySelectorAll('[data-count]'), function (c) { setTimeout(function () { count(c); }, 500); });
  }

  /* κάρτες και νούμερα: παίζουν μία φορά, όταν φανούν */
  var targets = document.querySelectorAll('.b-card,.nums>div');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { play(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.35 });
    Array.prototype.forEach.call(targets, function (t) { io.observe(t); });
  } else {
    Array.prototype.forEach.call(targets, play);
  }

  /* φως που ακολουθεί το ποντίκι στις κάρτες */
  if (fine && !reduce) each('.b-card', function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      var z = neZoom(); c.style.setProperty('--x', ((e.clientX - r.left) / z) + 'px'); c.style.setProperty('--y', ((e.clientY - r.top) / z) + 'px');
    });
  });

  /* Βοηθός: κάθε έτοιμο κουμπί παίζει τη δική του σκηνή· χωρίς κλικ περνούν με τη σειρά */
  var vs = document.getElementById('vs');
  if (vs) {
    var pills = document.querySelectorAll('.chat-demo .q'), scenes = vs.querySelectorAll('.vs-sc');
    var ask = vs.querySelector('.vs-ask-t'), vcur = vs.querySelector('.vs-cur');
    var vT = [], vAuto = true, vNow = 0, vSeen = false;
    var vAt = function (ms, fn) { vT.push(setTimeout(fn, ms)); };
    var vStop = function () { vT.forEach(clearTimeout); vT = []; };
    var vAim = function (el) {
      var s = vs.getBoundingClientRect(), t = el.getBoundingClientRect();
      var z = neZoom();
      vs.style.setProperty('--vx', Math.round((t.left - s.left + t.width * 0.5) / z) + 'px');
      vs.style.setProperty('--vy', Math.round((t.top - s.top + t.height * 0.45) / z) + 'px');
    };
    var vHome = function () {
      vs.style.setProperty('--vx', Math.round(vs.clientWidth * 0.9) + 'px');
      vs.style.setProperty('--vy', Math.round(vs.clientHeight * 0.94) + 'px');
    };
    var vPress = function (el) {
      vcur.classList.remove('click'); void vcur.offsetWidth; vcur.classList.add('click');
      el.style.scale = '.9'; setTimeout(function () { el.style.scale = ''; }, 160);
    };
    var PLAN = [
      function (sc) {
        vAt(1000, function () { sc.classList.add('s1'); });
        vAt(2700, function () { sc.classList.add('s2'); });
        vAt(4300, function () { vAim(sc.querySelector('.vs-card .vs-go')); });
        vAt(5300, function () { vPress(sc.querySelector('.vs-card .vs-go')); sc.classList.add('s3'); });
        vAt(6100, vHome);
        return 8600;
      },
      function (sc) {
        vAt(1000, function () { sc.classList.add('s1'); });
        vAt(2600, function () { sc.classList.add('s2'); });
        vAt(3700, function () { sc.classList.add('s3'); });
        vAt(4300, function () { vAim(sc.querySelector('.miss1 .vs-pen')); });
        vAt(5300, function () { vPress(sc.querySelector('.miss1 .vs-pen')); sc.classList.add('s4'); });
        vAt(6100, vHome);
        return 8800;
      },
      function (sc) {
        vAt(1000, function () { sc.classList.add('s1'); });
        vAt(2700, function () { sc.classList.add('s2'); });
        vAt(3900, function () { vAim(sc.querySelector('.vs-go')); });
        vAt(4900, function () { vPress(sc.querySelector('.vs-go')); sc.classList.add('s3'); });
        vAt(5700, vHome);
        return 8800;
      }
    ];
    var vPlay = function (n) {
      vStop(); vNow = n;
      Array.prototype.forEach.call(pills, function (p, k) { p.classList.toggle('on', k === n); p.setAttribute('aria-pressed', String(k === n)); });
      vs.classList.add('snap');
      Array.prototype.forEach.call(scenes, function (s, k) { s.className = 'vs-sc sc' + k + (k === n ? ' act' : ''); });
      vHome(); void vs.offsetWidth; vs.classList.remove('snap');
      var text = pills[n].textContent;
      if (reduce) { ask.textContent = text; scenes[n].className += ' s1 s2 s3 s4'; return; }
      var i = 0;
      (function typeAsk() { ask.textContent = text.slice(0, i++); if (i <= text.length) vAt(26, typeAsk); })();
      var end = PLAN[n](scenes[n]);
      vAt(end, function () { vPlay(vAuto ? (n + 1) % scenes.length : n); });
    };
    Array.prototype.forEach.call(pills, function (p, k) {
      p.addEventListener('click', function () { vAuto = false; vPlay(k); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (e.isIntersecting && !vSeen) { vSeen = true; vPlay(vNow); }
          else if (!e.isIntersecting && vSeen) { vSeen = false; vStop(); }
        });
      }, { threshold: 0.35 }).observe(vs);
    } else vPlay(0);
  }

  /* scroll: οι εικόνες σηκώνονται, η γραμμή των βημάτων γεμίζει */
  var tilts = document.querySelectorAll('.frame.in-tilt'), line = document.querySelector('.steps-line');
  var ticking = false;
  function frame() {
    ticking = false;
    var h = window.innerHeight;
    if (!reduce) Array.prototype.forEach.call(tilts, function (f) {
      var r = f.getBoundingClientRect();
      if (r.top > h || r.bottom < 0) return;
      var t = Math.max(0, Math.min(1, (r.top - h * 0.3) / (h * 0.6)));
      f.style.setProperty('--tilt', t.toFixed(3));
    });
    if (line) {
      var lr = line.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (h * 0.85 - lr.top) / (h * 0.5)));
      line.style.setProperty('--fill', reduce ? 1 : p.toFixed(3));
    }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener('resize', frame);
  frame();
  /* hero: η λέξη που αλλάζει */
  var rot = document.querySelectorAll('.rot>span'), ri = 0;
  if (rot.length > 1 && !reduce) setInterval(function () {
    var cur = rot[ri]; ri = (ri + 1) % rot.length;
    cur.classList.remove('on'); cur.classList.add('out');
    setTimeout(function () { cur.classList.remove('out'); }, 650);
    rot[ri].classList.add('on');
  }, 2600);

  /* πριν και μετά: το χάος, και μετά η ταινία του «Γράψε» ως το πρόχειρο του WordPress */
  var ba = document.querySelector('.ba'), baAuto = true, baTimer = null;
  var film = document.querySelector('.bf'), stage = document.getElementById('ba-stage'), filmT = [];
  function at(ms, fn) { filmT.push(setTimeout(fn, ms)); }
  function filmStop() { filmT.forEach(clearTimeout); filmT = []; }
  function aim(sel) {
    var s = stage.getBoundingClientRect(), t = film.querySelector(sel).getBoundingClientRect();
    var z = neZoom();
    film.style.setProperty('--cx', Math.round((t.left - s.left + t.width * 0.5) / z) + 'px');
    film.style.setProperty('--cy', Math.round((t.top - s.top + t.height * 0.45) / z) + 'px');
  }
  function press(sel) {
    var c = film.querySelector('.bf-cur'), b = film.querySelector(sel);
    c.classList.remove('click'); void c.offsetWidth; c.classList.add('click');
    b.style.transform = 'scale(.9)'; setTimeout(function () { b.style.transform = ''; }, 160);
  }
  function step(n) { film.classList.add('s' + n); }
  function filmPlay() {
    filmStop();
    if (!film) return;
    if (reduce) { film.className = 'bf s2 s3 s5 s6'; return; }
    var s = stage.getBoundingClientRect();
    film.className = 'bf snap';
    film.style.setProperty('--cx', Math.round(s.width * 0.9 / neZoom()) + 'px');
    film.style.setProperty('--cy', Math.round(s.height * 0.92 / neZoom()) + 'px');
    void film.offsetWidth;
    film.className = 'bf';
    at(500, function () { aim('.r1 .bf-pen'); });
    at(1500, function () { press('.r1 .bf-pen'); step(2); });
    at(3000, function () { step(3); });
    at(5900, function () { aim('.bf-ok'); });
    at(6900, function () { press('.bf-ok'); step(5); });
    at(7700, function () { step(6); film.style.setProperty('--cx', Math.round(s.width * 0.9) + 'px'); film.style.setProperty('--cy', Math.round(s.height * 0.92) + 'px'); });
    at(12000, function () {
      if (baAuto) { baSet(false); baTimer = setTimeout(function () { if (baAuto) baSet(true); }, 2600); }
      else { film.classList.add('out'); at(600, filmPlay); }
    });
  }
  function baSet(on) {
    if (!ba) return;
    ba.classList.toggle('on', on);
    each('.ba-switch button', function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-ba') === 'on') === on)); });
    if (on) filmPlay(); else filmStop();
  }
  if (ba) {
    each('.ba-switch button', function (b) {
      b.addEventListener('click', function () { ba.classList.add('used'); baAuto = false; clearTimeout(baTimer); baSet(b.getAttribute('data-ba') === 'on'); });
    });
    if ('IntersectionObserver' in window) {
      var bio = new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          clearTimeout(baTimer);
          if (!e.isIntersecting) { filmStop(); if (baAuto) baSet(false); return; }
          if (baAuto) baTimer = setTimeout(function () { if (baAuto) baSet(true); }, reduce ? 0 : 4500);
          else if (ba.classList.contains('on')) filmPlay();
        });
      }, { threshold: 0.45 });
      bio.observe(stage);
    } else baSet(true);
  }

  /* ένα πρωινό: το ρολόι προχωρά με τα βήματα */
  var ms = document.querySelectorAll('.m-steps li'), mh = document.getElementById('m-h'), mm = document.getElementById('m-m'), mf = document.getElementById('m-fill');
  function digit(el, v) {
    if (!el || el.textContent === v) return;
    el.textContent = v;
    if (!reduce) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); }
  }
  function mSet(k) {
    Array.prototype.forEach.call(ms, function (li, j) { li.classList.toggle('on', reduce ? true : j === k); });
    var tt = (ms[k].getAttribute('data-time') || '').split(':');
    digit(mh, tt[0]); digit(mm, tt[1]);
    if (mf) mf.style.setProperty('--p', ((k + 1) / ms.length).toFixed(3));
  }
  if (ms.length) {
    mSet(0);
    if ('IntersectionObserver' in window) {
      var mio = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) mSet(Array.prototype.indexOf.call(ms, e.target)); });
      }, { rootMargin: '-45% 0px -45% 0px' });
      Array.prototype.forEach.call(ms, function (li) { mio.observe(li); });
    }
  }

  /* λέξεις που κυλούν και δήλωση που «διαβάζεται» με το scroll */
  var krows = document.querySelectorAll('.k-row'), read = document.querySelector('h2.read');
  function scrollFx() {
    var h = window.innerHeight;
    if (!reduce) Array.prototype.forEach.call(krows, function (r) {
      var b = r.getBoundingClientRect(); if (b.bottom < 0 || b.top > h) return;
      var p = (h - b.top) / (h + b.height), dir = +r.getAttribute('data-dir') || 1;
      r.style.transform = 'translate3d(' + (dir > 0 ? -p * 40 : -40 + p * 40).toFixed(2) + '%,0,0)';
    });
    if (read) {
      var ws = read.querySelectorAll('.w2'), rb = read.getBoundingClientRect();
      var q = reduce ? 1 : Math.max(0, Math.min(1, (h * 0.85 - rb.top) / (h * 0.5)));
      var n = Math.round(q * ws.length);
      Array.prototype.forEach.call(ws, function (w, j) { w.classList.toggle('lit', j < n); });
    }
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(scrollFx); }, { passive: true });
  window.addEventListener('resize', scrollFx);
  setTimeout(scrollFx, 50);
})();

(function () {
  var app = document.querySelector('.app');
  if (!app) return;
  app.classList.add('try');
  app.addEventListener('click', function off(e) {
    if (!e.isTrusted) return;
    app.classList.remove('try'); app.removeEventListener('click', off);
  });
})();

/* «Ροή»: οι πηγές στέλνουν, η λέξη-κλειδί ξεχωρίζει, pop-up, «Γράψε». */
(function () {
  var fs = document.getElementById('fs'); if (!fs) return;
  var list = document.getElementById('fs-list');
  var srcs = fs.querySelectorAll('.fs-srcs span'), pkt = fs.querySelector('.fs-pkt');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  var BASE = NE_EN ? [
    ['09:31', 'Diavgeia', 'Region of Thessaly', '€412,000 approved for the regional road network', ''],
    ['09:20', '', 'University of Thessaly', 'New master’s programme in Agricultural Economics', ''],
    ['09:12', '', 'Larissa Water Utility', 'Water main replacement starts on Papanastasiou Street', ''],
    ['09:05', 'Press release', 'Thessaly Police', 'Traffic changes for Sunday’s parade', ''],
    ['08:58', '', 'Ephorate of Antiquities', 'Free entry to the Ancient Theatre on Sunday', '']
  ] : [
    ['09:31', 'Διαύγεια', 'Περιφέρεια Θεσσαλίας', 'Εγκρίθηκαν 412.000 ευρώ για το επαρχιακό οδικό δίκτυο', ''],
    ['09:20', '', 'Πανεπιστήμιο Θεσσαλίας', 'Νέο μεταπτυχιακό στην Αγροτική Οικονομία', ''],
    ['09:12', '', 'ΔΕΥΑ Λάρισας', 'Ξεκινά η αντικατάσταση αγωγού στην οδό Παπαναστασίου', ''],
    ['09:05', 'Δελτίο τύπου', 'Αστυνομία Θεσσαλίας', 'Κυκλοφοριακές ρυθμίσεις για την παρέλαση της Κυριακής', ''],
    ['08:58', '', 'Εφορεία Αρχαιοτήτων', 'Ελεύθερη είσοδος στο Αρχαίο Θέατρο την Κυριακή', '']
  ];
  var NEW = NE_EN ? [
    [3, 'Diavgeia', 'Municipality of Tyrnavos', 'Design contract awarded for the new municipal pool', ''],
    [4, 'Press release', 'Region of Thessaly', 'Applications open for young farmers', ''],
    [0, 'News site', 'Latest', 'Grass fire near Tyrnavos', 'Tyrnavos']
  ] : [
    [3, 'Διαύγεια', 'Δήμος Τυρνάβου', 'Ανατέθηκε η μελέτη για το νέο δημοτικό κολυμβητήριο', ''],
    [4, 'Δελτίο τύπου', 'Περιφέρεια Θεσσαλίας', 'Ανοίγουν οι αιτήσεις για τους νέους αγρότες', ''],
    [0, 'Ειδησεογραφικό site', 'Τελευταία', 'Φωτιά σε χορτολιβαδική έκταση κοντά στον Τύρναβο', 'Τύρναβο']
  ];
  function row(time, kind, src, text, kw) {
    var hl = kw ? text.replace(kw, '<mark>' + kw + '</mark>') : text;
    var d = document.createElement('div'); d.className = 'fs-it';
    d.innerHTML = '<time>' + time + '</time><div style="min-width:0"><div class="fs-src">' + (kind ? '<b>' + kind + '</b>' : '') + src +
      (kw ? '<span class="fs-kw">' + neL('λέξη-κλειδί', 'keyword') + '</span>' : '') + '</div><div class="fs-hl">' + hl + '</div></div>' +
      '<div class="fs-act"><span class="fs-pen">' + PEN + '</span><span class="fs-res">' + neL('Έρευνα', 'Research') + '</span>' +
      '<span class="fs-state w"><i></i>' + neL('γράφεται…', 'writing…') + '</span><span class="fs-state d">' + neL('Προσχέδιο →', 'Draft →') + '</span></div>';
    return d;
  }
  function home() { fs.style.setProperty('--cx', (fs.clientWidth - 46) + 'px'); fs.style.setProperty('--cy', (fs.clientHeight - 46) + 'px'); }
  function reset() {
    list.innerHTML = '';
    BASE.forEach(function (b) { list.appendChild(row.apply(null, b)); });
    fs.classList.remove('toast'); fs.classList.add('snap');
    home();
    void fs.offsetWidth; fs.classList.remove('snap');
  }
  function at(el, dx, dy) {
    var r = el.getBoundingClientRect(), s = fs.getBoundingClientRect(), z = neZoom();
    return [(r.left - s.left) / z + (dx == null ? r.width / 2 / z : dx), (r.top - s.top) / z + (dy == null ? r.height / 2 / z : dy)];
  }
  var timers = [], running = false;
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function send(n, t0) {
    var it = NEW[n], chip = srcs[it[0]];
    later(t0, function () {
      chip.classList.add('send');
      var a = at(chip), b = at(list, 40, 20);
      pkt.className = 'fs-pkt'; pkt.style.transform = 'translate(' + a[0] + 'px,' + a[1] + 'px)';
      void pkt.offsetWidth;
      pkt.className = 'fs-pkt go'; pkt.style.transform = 'translate(' + b[0] + 'px,' + b[1] + 'px)';
    });
    later(t0 + 750, function () {
      chip.classList.remove('send'); pkt.className = 'fs-pkt';
      var olds = list.querySelectorAll('.fs-it.fresh'); for (var i = 0; i < olds.length; i++) olds[i].classList.remove('fresh');
      var d = row(neL('τώρα', 'now'), it[1], it[2], it[3], it[4]); d.className = 'fs-it in fresh';
      list.insertBefore(d, list.firstChild);
      while (list.children.length > 6) list.removeChild(list.lastChild);
    });
  }
  function cycle() {
    if (!running) return;
    reset();
    send(0, 700); send(1, 2300); send(2, 3900);
    later(5100, function () { var k = list.firstChild; k.classList.remove('fresh'); k.classList.add('hit'); });
    later(6000, function () { fs.classList.add('toast'); });
    later(7200, function () {
      var p = at(list.firstChild.querySelector('.fs-pen'), 14, 16);
      fs.style.setProperty('--cx', p[0] + 'px'); fs.style.setProperty('--cy', p[1] + 'px');
    });
    later(8300, function () { list.firstChild.classList.add('press'); });
    later(8500, function () { var k = list.firstChild; k.classList.remove('press'); k.classList.add('writing'); fs.classList.remove('toast'); });
    later(9000, function () { home(); });
    later(10600, function () { var k = list.firstChild; k.classList.remove('writing'); k.classList.add('done'); });
    later(13600, cycle);
  }
  function start() { if (running) return; running = true; cycle(); }
  function stop() { running = false; timers.forEach(clearTimeout); timers = []; }
  if (reduce) {
    reset();
    NEW.forEach(function (it) { list.insertBefore(row(neL('τώρα', 'now'), it[1], it[2], it[3], it[4]), list.firstChild); });
    list.firstChild.classList.add('hit', 'done');
    while (list.children.length > 6) list.removeChild(list.lastChild);
    return;
  }
  reset();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }, { threshold: .35 }).observe(fs);
  } else start();
})();

/* «Γράψε» και «Έρευνα»: δύο σκηνές με κέρσορα, όπως η εφαρμογή. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function stage(el, plan, total, onReset, finalState) {
    if (!el) return;
    var timers = [], running = false;
    function home() { el.style.setProperty('--cx', (el.clientWidth - 46) + 'px'); el.style.setProperty('--cy', (el.clientHeight - 46) + 'px'); }
    function aim(sel, dx, dy) {
      var t = el.querySelector(sel); if (!t) return;
      var r = t.getBoundingClientRect(), s = el.getBoundingClientRect(), z = neZoom();
      el.style.setProperty('--cx', ((r.left - s.left) / z + (dx == null ? r.width / 2 / z : dx)) + 'px');
      el.style.setProperty('--cy', ((r.top - s.top) / z + (dy == null ? r.height / 2 / z : dy)) + 'px');
    }
    var api = { el: el, aim: aim, home: home };
    function reset() {
      el.className = el.className.split(' ')[0] + ' snap';
      onReset(api); home(); void el.offsetWidth; el.classList.remove('snap');
    }
    function cycle() {
      if (!running) return;
      reset();
      plan.forEach(function (p) { timers.push(setTimeout(function () { p[1](api); }, p[0])); });
      timers.push(setTimeout(cycle, total));
    }
    if (reduce) { onReset(api); finalState(api); return; }
    reset();
    var go = function () { if (!running) { running = true; cycle(); } };
    var stop = function () { running = false; timers.forEach(clearTimeout); timers = []; };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en[0].isIntersecting ? go() : stop(); }, { threshold: .35 }).observe(el);
    else go();
  }
  function typeInto(node, text, ms, timersOwner) {
    node.textContent = '';
    for (var i = 1; i <= text.length; i++) (function (k) { setTimeout(function () { node.textContent = text.slice(0, k); }, k * ms); })(i);
  }
  function add(c) { return function (a) { a.el.classList.add(c); }; }
  function rem(c) { return function (a) { a.el.classList.remove(c); }; }

  /* «Γράψε» */
  var ds = document.getElementById('ds');
  if (ds) {
    var T1 = neL('Φωτιά κοντά στον Τύρναβο, 18 πυροσβέστες στο σημείο', 'Fire near Tyrnavos, 18 firefighters on the scene'), T2 = neL('Φωτιά στον Τύρναβο, ισχυρές δυνάμεις της Πυροσβεστικής', 'Fire in Tyrnavos, strong fire service presence');
    var TONE = neL('πιο σύντομο', 'shorter');
    var title = document.getElementById('ds-title'), alt = document.getElementById('ds-alt'), tone = document.getElementById('ds-tone');
    var nEl = document.getElementById('ds-n'), proof = document.getElementById('ds-proof');
    var count = function (k) { return function () { if (nEl) nEl.textContent = String(k); }; };
    stage(ds, [
      [900, add('s1')], [2100, add('s2')], [3000, add('s3')],
      [4000, function (a) { a.el.classList.add('s4', 'chk'); }],
      [4350, count(1)], [4750, count(2)], [5150, count(3)], [5550, count(4)],
      [5900, function (a) { a.el.classList.remove('chk'); if (proof) proof.classList.add('on'); }],
      [6400, function (a) { a.aim('.ds-alts .a2', 30, 14); }],
      [7300, add('pa')], [7500, function (a) { a.el.classList.remove('pa'); title.textContent = T2; alt.textContent = T1; a.el.classList.add('s5'); }],
      [8400, function (a) { a.aim('.ds-tone', 60, 22); }],
      [9200, function (a) { a.el.classList.add('typing'); typeInto(tone, TONE, 75); }],
      [10400, function (a) { a.el.classList.remove('typing'); a.aim('.ds-re', null, 24); }],
      [11300, add('pr')], [11500, function (a) { a.el.classList.remove('pr'); a.el.classList.add('s6'); }],
      [12700, add('s7')],
      [13400, function (a) { a.aim('.ds-go', null, 24); }],
      [14300, add('pg')], [14500, function (a) { a.el.classList.remove('pg'); a.el.classList.add('s8'); }],
      [15200, function (a) { a.home(); }]
    ], 18300, function () { title.textContent = T1; alt.textContent = T2; tone.textContent = ''; if (nEl) nEl.textContent = '0'; },
    function (a) { ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'].forEach(function (c) { a.el.classList.add(c); }); title.textContent = T2; alt.textContent = T1; tone.textContent = TONE; if (nEl) nEl.textContent = '4'; if (proof) proof.classList.add('on'); });
  }

  /* «Αποδελτίωση»: οι αναφορές έρχονται, «Ανάλυση διάθεσης», η αναφορά σε PDF */
  var ms = document.getElementById('ms');
  if (ms) {
    var mn = document.getElementById('ms-n'), mplan = [];
    [600, 1300, 2000, 2700, 3400].forEach(function (t, i) {
      mplan.push([t, function (a) { a.el.classList.add('i' + (i + 1)); mn.textContent = String(i + 1); }]);
    });
    mplan.push([4300, function (a) { a.aim('.ms-an', null, 20); }]);
    mplan.push([5100, add('pan')]);
    mplan.push([5300, function (a) { a.el.classList.remove('pan'); a.el.classList.add('an'); }]);
    [5800, 6100, 6400, 6700, 7000].forEach(function (t, i) { mplan.push([t, add('m' + (i + 1))]); });
    mplan.push([7400, function (a) { a.el.classList.remove('an'); a.el.classList.add('sum'); }]);
    mplan.push([8600, function (a) { a.aim('.ms-pdf', null, 20); }]);
    mplan.push([9400, add('pp')]);
    mplan.push([9600, function (a) { a.el.classList.remove('pp'); a.el.classList.add('pdf'); }]);
    mplan.push([10600, function (a) { a.home(); }]);
    stage(ms, mplan, 13800, function () { mn.textContent = '0'; },
      function (a) { ['i1', 'i2', 'i3', 'i4', 'i5', 'm1', 'm2', 'm3', 'm4', 'm5', 'sum', 'pdf'].forEach(function (c) { a.el.classList.add(c); }); mn.textContent = '5'; });
  }

  /* «Το έκτακτο, πρώτοι»: φτάνει, επιβεβαιώνεται, pop-up, «Γράψε» */
  var bs = document.getElementById('bs');
  if (bs) {
    var bn = document.getElementById('bs-n'), bplan = [];
    var bcount = function (k) {
      return function (a) {
        bn.textContent = String(k); bn.classList.remove('bump'); void bn.offsetWidth; bn.classList.add('bump');
        if (k > 1) a.el.classList.add('n2');
      };
    };
    bplan.push([700, add('e1')]);
    [1900, 2500, 3000, 3450].forEach(function (t, i) { bplan.push([t, bcount(i + 2)]); });
    bplan.push([4000, add('hot')]);
    bplan.push([4500, add('pop')]);
    bplan.push([7300, rem('pop')]);
    bplan.push([7600, function (a) { a.aim('.bs-go', null, 17); }]);
    bplan.push([8500, add('pg')]);
    bplan.push([8700, function (a) { a.el.classList.remove('pg'); a.el.classList.add('wr'); }]);
    bplan.push([10300, function (a) { a.el.classList.remove('wr'); a.el.classList.add('done'); }]);
    bplan.push([11000, function (a) { a.home(); }]);
    stage(bs, bplan, 14500, function () { bn.textContent = '1'; bn.classList.remove('bump'); },
      function (a) { ['e1', 'n2', 'hot', 'done'].forEach(function (c) { a.el.classList.add(c); }); bn.textContent = '5'; });
  }

  /* «Έρευνα» */
  var rs = document.getElementById('rs');
  if (rs) {
    var pipe = document.querySelectorAll('.pipe li'), ph = document.getElementById('rs-ph'), q = document.getElementById('rs-q'), out = document.getElementById('rs-out');
    var NAMES = NE_EN ? ['Reading', 'Searching', 'Finding new angles', 'Writing', 'Done'] : ['Διαβάζει', 'Ψάχνει', 'Βρίσκει νέες πλευρές', 'Γράφει', 'Έτοιμο'];
    var QRY = neL('φωτιά Τύρναβος ανακοίνωση Πυροσβεστικής', 'fire Tyrnavos fire service announcement');
    var OUT = neL('Τύρναβος: η αντιπυρική μελέτη του δήμου και η φωτιά του πρωινού', 'Tyrnavos: the town’s fire-protection study and this morning’s fire');
    function phase(n) {
      return function (a) {
        for (var i = 1; i <= 5; i++) a.el.classList.toggle('p' + i, i === n || (n === 4 && i === 3 && false));
        if (n >= 3) a.el.classList.add('p3');
        if (n >= 4) a.el.classList.add('p4');
        ph.textContent = NAMES[n - 1];
        for (var j = 0; j < pipe.length; j++) pipe[j].classList.toggle('cur', j === Math.min(n, 4) - 1);
      };
    }
    stage(rs, [
      [300, phase(1)],
      [2700, phase(2)], [2900, function () { typeInto(q, QRY, 45); }],
      [4900, add('x1')], [5500, add('x2')], [6100, add('x3')],
      [7000, phase(3)],
      [9300, phase(4)], [9400, function (a) { a.aim('.rs-new', 30, 14); }],
      [10400, add('pr')], [10600, function (a) { a.el.classList.remove('pr'); a.el.classList.add('ch'); }],
      [11100, function (a) { a.el.classList.add('out'); typeInto(out, OUT, 28); }],
      [12000, function (a) { a.home(); }],
      [13400, function (a) { phase(4)(a); a.el.classList.add('p5'); ph.textContent = NAMES[4]; }]
    ], 17000, function () { q.textContent = ''; out.textContent = ''; ph.textContent = NAMES[0]; for (var j = 0; j < pipe.length; j++) pipe[j].classList.remove('cur'); },
    function (a) { ['p3', 'p4', 'p5', 'x1', 'x2', 'x3', 'ch', 'out'].forEach(function (c) { a.el.classList.add(c); }); q.textContent = QRY; out.textContent = OUT; ph.textContent = NAMES[4]; });
  }
})();

/* «Ραντάρ»: οι τίτλοι τους έρχονται, συγκρίνονται με το site, τα κενά ανεβαίνουν, «Γράψε». */
(function () {
  var ra = document.getElementById('ra'); if (!ra) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tl = document.getElementById('ra-tl'), gl = document.getElementById('ra-gl'), cnt = document.getElementById('ra-n'), beam = ra.querySelector('.ra-beam');
  var PEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>', WHO = NE_EN ? ['A', 'B', 'C'] : ['Α', 'Β', 'Γ'];
  var T = NE_EN ? [
    [0, '09:41', 'National road at Tempi closed for works', 2],
    [1, '09:35', 'Water cut in Agios Thomas on Thursday', 0],
    [2, '09:28', 'New director at the General Hospital', 3],
    [0, '09:20', '€412,000 approved for the road network', 0],
    [1, '09:12', 'Free entry to the Ancient Theatre on Sunday', 0]
  ] : [
    [0, '09:41', 'Κλειστή η εθνική οδός στα Τέμπη για εργασίες', 2],
    [1, '09:35', 'Διακοπή νερού στον Άγιο Θωμά την Πέμπτη', 0],
    [2, '09:28', 'Νέος διοικητής στο Γενικό Νοσοκομείο', 3],
    [0, '09:20', 'Εγκρίθηκαν 412.000 ευρώ για το οδικό δίκτυο', 0],
    [1, '09:12', 'Ελεύθερη είσοδος στο Αρχαίο Θέατρο την Κυριακή', 0]
  ];
  var timers = [], running = false;
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function home() { ra.style.setProperty('--cx', (ra.clientWidth - 46) + 'px'); ra.style.setProperty('--cy', (ra.clientHeight - 46) + 'px'); }
  function aim(el, dx, dy) {
    var r = el.getBoundingClientRect(), s = ra.getBoundingClientRect(), z = neZoom();
    ra.style.setProperty('--cx', ((r.left - s.left) / z + dx) + 'px'); ra.style.setProperty('--cy', ((r.top - s.top) / z + dy) + 'px');
  }
  function row(t) {
    var d = document.createElement('div'); d.className = 'ra-t';
    d.innerHTML = '<i class="w' + t[0] + '">' + WHO[t[0]] + '</i><time>' + t[1] + '</time><span>' + t[2] + '</span><em>' + (t[3] ? neL('λείπει', 'missing') : neL('✓ το έχετε', '✓ you have it')) + '</em>';
    return d;
  }
  function gap(t) {
    var d = document.createElement('div'); d.className = 'ra-g';
    d.innerHTML = '<b>' + t[2] + '</b><small>' + t[3] + neL(' το έχουν', ' have it') + '</small><div class="ra-act"><span class="ra-pen">' + PEN + '</span><span class="ra-res">' + neL('Έρευνα', 'Research') + '</span>' +
      '<span class="ra-st w"><i></i>' + neL('γράφεται…', 'writing…') + '</span><span class="ra-st d">' + neL('Προσχέδιο →', 'Draft →') + '</span></div>';
    return d;
  }
  function setN(n) { cnt.textContent = n; cnt.classList.remove('bump'); void cnt.offsetWidth; cnt.classList.add('bump'); }
  function reset() {
    ra.className = 'ra snap'; tl.innerHTML = ''; gl.innerHTML = ''; cnt.textContent = '0'; home();
    void ra.offsetWidth; ra.classList.remove('snap');
  }
  function cycle() {
    if (!running) return;
    reset();
    T.forEach(function (t, i) { later(500 + i * 420, function () { tl.appendChild(row(t)); }); });
    later(3000, function () { ra.classList.add('scan'); });
    T.forEach(function (t, i) {
      later(3300 + i * 480, function () {
        var r = tl.children[i]; if (!r) return;
        beam.style.transform = 'translateY(' + (r.offsetTop + r.offsetHeight) + 'px)';
        r.classList.add(t[3] ? 'miss' : 'have');
      });
    });
    later(5900, function () { ra.classList.remove('scan'); });
    var n = 0;
    T.forEach(function (t, i) {
      if (!t[3]) return;
      later(6200 + n * 550, function () { tl.children[i].classList.add('gone'); gl.appendChild(gap(t)); ra.classList.add('got'); setN(gl.children.length); });
      n++;
    });
    later(7700, function () { var p = gl.firstChild && gl.firstChild.querySelector('.ra-pen'); if (p) aim(p, 14, 16); });
    later(8600, function () { gl.firstChild.classList.add('press'); });
    later(8800, function () { gl.firstChild.classList.remove('press'); gl.firstChild.classList.add('writing'); });
    later(9300, home);
    later(10400, function () { gl.firstChild.classList.remove('writing'); gl.firstChild.classList.add('done'); setN(1); });
    later(14000, cycle);
  }
  if (reduce) {
    T.forEach(function (t) { var r = row(t); r.classList.add(t[3] ? 'miss' : 'have'); tl.appendChild(r); if (t[3]) gl.appendChild(gap(t)); });
    gl.firstChild.classList.add('done'); ra.classList.add('got'); cnt.textContent = '1';
    return;
  }
  reset();
  var go = function () { if (!running) { running = true; cycle(); } };
  var stop = function () { running = false; timers.forEach(clearTimeout); timers = []; };
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en[0].isIntersecting ? go() : stop(); }, { threshold: .35 }).observe(ra);
  else go();
})();
