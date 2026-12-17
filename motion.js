/* Κίνηση της σελίδας: λέξεις που ανεβαίνουν, ενότητες που εμφανίζονται στο scroll,
   parallax στο hero, μαγνητικά κουμπιά, μενού που κρύβεται, μετάβαση σελίδας. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* τίτλοι: κάθε λέξη ανεβαίνει με τη σειρά της */
  function split(h, cls, step, start) {
    var delay = start || 0, nodes = Array.prototype.slice.call(h.childNodes);
    h.innerHTML = '';
    nodes.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { h.appendChild(document.createTextNode(' ')); return; }
          var s = document.createElement('span'); s.className = cls; s.textContent = part;
          s.style.transitionDelay = s.style.animationDelay = (delay += step) + 'ms'; h.appendChild(s);
        });
      } else {
        var s2 = document.createElement('span'); s2.className = cls;
        s2.style.transitionDelay = s2.style.animationDelay = (delay += step) + 'ms'; s2.appendChild(n); h.appendChild(s2);
      }
    });
  }
  if (!reduce) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-split]'), function (h) { split(h, 'w', 70, 120); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-split-scroll]'), function (h) { split(h, 'w2', 60, 0); });
  }

  /* ενότητες: κρύβονται μόνο όσες είναι κάτω από την οθόνη, και εμφανίζονται όταν φτάσουν */
  var els = document.querySelectorAll('.rv');
  if (!reduce && 'IntersectionObserver' in window) {
    Array.prototype.forEach.call(els, function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) el.classList.add('pre');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); });
  }

  /* hero: τα φώτα και η οθόνη ακολουθούν ελαφρά το ποντίκι */
  var hero = document.querySelector('.hero');
  if (hero && fine && !reduce) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var mx = ((e.clientX - r.left) / r.width - 0.5) * 2, my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--my', my.toFixed(3));
    });
    hero.addEventListener('pointerleave', function () { hero.style.setProperty('--mx', '0'); hero.style.setProperty('--my', '0'); });
  }

  /* κουμπιά: έλκονται προς το ποντίκι */
  if (fine && !reduce) {
    Array.prototype.forEach.call(document.querySelectorAll('.btn'), function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var z = typeof neZoom === 'function' ? neZoom(b) : 1;
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.22 / z).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3 / z).toFixed(1) + 'px';
      });
      b.addEventListener('pointerleave', function () { b.style.translate = '0px 0px'; });
    });
  }

  /* εικόνες: αργό parallax στο scroll */
  var shots = document.querySelectorAll('.frame img, .phone-wrap img');
  var nav = document.querySelector('.nav'), bar = document.getElementById('progress');
  var lastY = window.scrollY, ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY, h = window.innerHeight;
    if (!reduce) Array.prototype.forEach.call(shots, function (img) {
      var r = img.getBoundingClientRect(); if (r.bottom < 0 || r.top > h) return;
      var c = (r.top + r.height / 2 - h / 2) / h;
      img.style.translate = '0 ' + (c * -28).toFixed(1) + 'px';
    });
    if (nav) {
      nav.classList.toggle('scrolled', y > 8);
      nav.classList.toggle('hide', y > 160 && y > lastY);
    }
    if (bar) {
      var max = document.documentElement.scrollHeight - h;
      bar.style.width = (max > 0 ? Math.min(100, y / max * 100) : 0) + '%';
    }
    lastY = y;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  /* το κινητό: κάθε ειδοποίηση ανοίγει με πάτημα, «Γράψε» γράφει προσχέδιο */
  var stage = document.getElementById('phone-stage');
  if (stage) {
    var phone = stage.querySelector('.phone');
    stage.addEventListener('click', function (e) {
      var w = e.target.closest('[data-write]');
      if (w) {
        var na = w.parentNode;
        w.disabled = true; w.textContent = 'Writing…';
        setTimeout(function () {
          w.textContent = 'In Drafts';
          var d = document.createElement('span'); d.className = 'done'; d.textContent = '✓ draft ready';
          na.appendChild(d);
        }, reduce ? 300 : 2600);
        return;
      }
      var b = e.target.closest('.ntb'); if (!b) return;
      var nt = b.parentNode, open = !nt.classList.contains('open');
      Array.prototype.forEach.call(stage.querySelectorAll('.nt.open'), function (o) { o.classList.remove('open'); o.querySelector('.ntb').setAttribute('aria-expanded', 'false'); });
      nt.classList.toggle('open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    /* μικρό «μπζζ» κάθε φορά που φτάνει ειδοποίηση */
    if (!reduce && 'IntersectionObserver' in window) {
      var buzzed = false;
      new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting || buzzed) return; buzzed = true;
        [900, 1500, 2100, 2700].forEach(function (t) {
          setTimeout(function () { phone.classList.remove('buzz'); void phone.offsetWidth; phone.classList.add('buzz'); }, t);
        });
      }, { threshold: 0.3 }).observe(stage);
    }
  }

  /* κουκκίδες πάνω στα dashboards */
  Array.prototype.forEach.call(document.querySelectorAll('.hs'), function (h) { h.setAttribute('aria-label', h.getAttribute('data-title')); });
  function showCard(hs, pin) {
    var f = hs.closest('.hsf'), card = f.querySelector('.hs-card'), lens = f.querySelector('.lens');
    var x = parseFloat(hs.style.left), y = parseFloat(hs.style.top);
    card.querySelector('b').textContent = hs.getAttribute('data-title');
    card.querySelector('p').textContent = hs.getAttribute('data-text');
    card.className = 'hs-card' + (x > 58 ? ' r' : '') + (y > 62 ? ' up' : '') + (pin ? ' pin' : '');
    card.style.left = (x > 58 ? x - 2 : x + 2) + '%';
    card.style.top = (y > 62 ? y - 3 : y + 3) + '%';
    card.hidden = false;
    lens.style.left = x + '%'; lens.style.top = y + '%';
    f.classList.add('spot');
    Array.prototype.forEach.call(f.querySelectorAll('.hs'), function (h) { h.classList.toggle('on', h === hs); });
  }
  function hideCard(f, force) {
    var card = f.querySelector('.hs-card');
    if (!force && card.classList.contains('pin')) return;
    card.hidden = true; card.classList.remove('pin'); f.classList.remove('spot');
    Array.prototype.forEach.call(f.querySelectorAll('.hs'), function (h) { h.classList.remove('on'); });
  }
  document.addEventListener('mouseover', function (e) {
    var hs = e.target.closest('.hs'); if (!hs) return;
    var f = hs.closest('.hsf'); if (f.querySelector('.hs-card').classList.contains('pin')) return;
    showCard(hs, false);
  });
  document.addEventListener('mouseout', function (e) {
    var hs = e.target.closest('.hs'); if (!hs) return;
    var to = e.relatedTarget; if (to && to.closest && to.closest('.hs-card')) return;
    hideCard(hs.closest('.hsf'), false);
  });
  var lb = document.getElementById('lightbox');
  document.addEventListener('click', function (e) {
    var hs = e.target.closest('.hs');
    if (hs) {
      e.stopPropagation();
      var f = hs.closest('.hsf'), card = f.querySelector('.hs-card');
      if (hs.classList.contains('on') && card.classList.contains('pin')) hideCard(f, true); else showCard(hs, true);
      return;
    }
    if (e.target.closest('.hs-card')) return;
    Array.prototype.forEach.call(document.querySelectorAll('.hsf'), function (f) { hideCard(f, true); });
    var z = e.target.closest('.hsf .zoom') || (e.target.closest('.hsf') && !e.target.closest('.lb') && e.target.tagName === 'IMG' ? e.target : null);
    if (z && lb) {
      var src = z.closest('.hsf');
      var clone = src.cloneNode(true); clone.classList.remove('rv', 'pre', 'in', 'spot'); clone.querySelector('.hs-card').hidden = true;
      lb.querySelector('.lb-in').innerHTML = ''; lb.querySelector('.lb-in').appendChild(clone);
      lb.hidden = false; document.body.style.overflow = 'hidden';
      return;
    }
    if (lb && !lb.hidden && (e.target === lb || e.target.closest('.lb-x'))) { lb.hidden = true; document.body.style.overflow = ''; }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb && !lb.hidden) { lb.hidden = true; document.body.style.overflow = ''; } });

  /* μετάβαση ανάμεσα στις σελίδες του site */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || reduce) return;
    var href = a.getAttribute('href');
    if (!/^[a-z-]+\.html(#.*)?$/.test(href) || e.metaKey || e.ctrlKey || a.target) return;
    e.preventDefault();
    document.body.classList.add('leave');
    setTimeout(function () { location.href = href; }, 320);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('leave'); });
})();
