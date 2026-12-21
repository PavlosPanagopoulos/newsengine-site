/* Η ζωντανή οθόνη του hero, όπως η εφαρμογή σήμερα: Ροή · Προσχέδια · Ραντάρ · Έκτακτα · Έρευνα. */
(function () {
  var desk = document.getElementById('desk');
  if (!desk) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EN = document.documentElement.lang === 'en';
  function L(el, en) { return EN ? en : el; }
  var panel = document.getElementById('panel');
  var head = document.getElementById('app-head');
  var navs = desk.querySelectorAll('[data-tab]');
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function now() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  var PEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  var LENS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v5M6 3v18h6M6 3H5M14 3v4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16.5" cy="16.5" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M19 19l2 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  var queue = EN ? [
    ['Volos Port Authority', 'Ferries to the Sporades held in port by gale-force winds', 'Sporades'],
    ['Thessaly Police', 'Traffic changes in the centre for Sunday’s parade', ''],
    ['Diavgeia · Municipality of Tyrnavos', 'Design contract awarded for the new municipal pool', 'Tyrnavos'],
    ['Ephorate of Antiquities', 'Free entry to the Ancient Theatre on Sunday', ''],
    ['Region of Thessaly', 'Applications for young farmers open until 20 December', ''],
    ['Larissa Water Utility', 'Water supply restored in Agios Thomas', 'Agios Thomas']
  ] : [
    ['Λιμεναρχείο Βόλου', 'Δεμένα τα πλοία για τις Σποράδες λόγω θυελλωδών ανέμων', 'Σποράδες'],
    ['Αστυνομία Θεσσαλίας', 'Κυκλοφοριακές ρυθμίσεις στο κέντρο για την παρέλαση της Κυριακής', ''],
    ['Διαύγεια · Δήμος Τυρνάβου', 'Ανατέθηκε η μελέτη για το νέο δημοτικό κολυμβητήριο', 'Τυρνάβου'],
    ['Εφορεία Αρχαιοτήτων', 'Ελεύθερη είσοδος στο Αρχαίο Θέατρο την Κυριακή', ''],
    ['Περιφέρεια Θεσσαλίας', 'Ανοίγουν οι αιτήσεις για τους νέους αγρότες, ως τις 20 Δεκεμβρίου', ''],
    ['ΔΕΥΑ Λάρισας', 'Αποκαταστάθηκε η υδροδότηση στον Άγιο Θωμά', 'Άγιο Θωμά']
  ];
  var S = {
    tab: 'feed', current: null, qi: 0, mins: 9 * 60 + 42, total: 37, nextId: 10, research: null,
    feed: [
      { id: 1, time: '09:42', src: 'Δήμος Λαρισαίων', text: 'Διακοπή νερού στον Άγιο Θωμά την Πέμπτη από 08:00 έως 14:00', kw: 'Άγιο Θωμά', draft: 1 },
      { id: 2, time: '09:38', src: 'Ειδησεογραφικό site · Τελευταία', text: 'Φωτιά σε χορτολιβαδική έκταση κοντά στον Τύρναβο, 18 πυροσβέστες', kw: 'Τύρναβο', draft: 0 },
      { id: 3, time: '09:31', src: 'Διαύγεια · Περιφέρεια Θεσσαλίας', text: 'Εγκρίθηκαν 412.000 ευρώ για το επαρχιακό οδικό δίκτυο', kw: '', draft: 0 },
      { id: 4, time: '09:20', src: 'Πανεπιστήμιο Θεσσαλίας', text: 'Νέο μεταπτυχιακό στην Αγροτική Οικονομία, αιτήσεις ως τις 30 Νοεμβρίου', kw: '', draft: 0 },
      { id: 5, time: '09:12', src: 'ΔΕΥΑ Λάρισας', text: 'Ξεκινά η αντικατάσταση αγωγού στην οδό Παπαναστασίου', kw: '', draft: 0 }
    ],
    drafts: [
      { id: 1, src: 'Δήμος Λαρισαίων', time: '09:42', status: 'pending', title: 'Χωρίς νερό ο Άγιος Θωμάς την Πέμπτη', alts: ['Άγιος Θωμάς: Διακοπή νερού την Πέμπτη 08:00–14:00', 'Διακοπή υδροδότησης στον Άγιο Θωμά για νέο αγωγό'], lead: 'Έξι ώρες χωρίς νερό θα μείνει την Πέμπτη ο Άγιος Θωμάς, όσο συνδέεται ο νέος αγωγός.', body: 'Η διακοπή θα κρατήσει από τις 8 το πρωί έως τις 2 το μεσημέρι. Η ΔΕΥΑ ζητά από τους κατοίκους να κρατήσουν νερό για <mark>τρεις</mark> ημέρες.', tags: ['Άγιος Θωμάς', 'ΔΕΥΑ', 'Υδροδότηση'], checked: false, note: '' },
      { id: 2, src: 'Διαύγεια · Περιφέρεια Θεσσαλίας', time: '08:51', status: 'approved', title: '412.000 ευρώ από την Περιφέρεια για το οδικό δίκτυο', alts: [], lead: 'Η Περιφέρεια Θεσσαλίας ενέκρινε 412.000 ευρώ για την επισκευή του επαρχιακού δικτύου.', body: 'Οι εργασίες αφορούν οδοστρώματα που χάλασαν από τις φθινοπωρινές βροχές.', tags: ['Περιφέρεια', 'Οδικό δίκτυο'], checked: true, note: 'Στο WordPress ως προσχέδιο στις 08:58.' }
    ],
    gaps: [
      { id: 'g1', title: 'Κλειστή η εθνική οδός στα Τέμπη για εργασίες', meta: 'πρώτη φορά 07:55 · έχετε υλικό: δελτίο της Αστυνομίας', n: 2, src: 'Αστυνομία Θεσσαλίας', draft: 0 },
      { id: 'g2', title: 'Νέος διοικητής στο Γενικό Νοσοκομείο', meta: 'πρώτη φορά 08:40 · έχετε υλικό: απόφαση στη Διαύγεια', n: 3, src: 'Διαύγεια · Γενικό Νοσοκομείο', draft: 0 },
      { id: 'g3', title: 'Αλλαγές στα δρομολόγια του ΚΤΕΛ για τα χωριά', meta: 'πρώτη φορά 09:15 · από τους τίτλους τους', n: 2, src: 'τους τίτλους τους', draft: 0 }
    ],
    breaking: [
      { time: '09:40', level: 'hot', kind: 'Φυσική καταστροφή', title: 'Σεισμός 5,1 Ρίχτερ ανοιχτά της Σκύρου, αισθητός στη Θεσσαλία', n: 6, copies: 4 },
      { time: '09:22', level: 'maybe', kind: 'Δυστύχημα', title: 'Εκτροπή λεωφορείου στην εθνική οδό, τραυματίες', n: 2, copies: 1 },
      { time: '08:57', level: 'maybe', kind: 'Καιρός', title: 'Έκτακτο δελτίο για ισχυρές βροχές από το απόγευμα', n: 3, copies: 2 }
    ]
  };
  var DATA_EN = {
    feed: [
      { id: 1, time: '09:42', src: 'Municipality of Larissa', text: 'Water cut in Agios Thomas on Thursday from 08:00 to 14:00', kw: 'Agios Thomas', draft: 1 },
      { id: 2, time: '09:38', src: 'News site · Latest', text: 'Grass fire near Tyrnavos, 18 firefighters', kw: 'Tyrnavos', draft: 0 },
      { id: 3, time: '09:31', src: 'Diavgeia · Region of Thessaly', text: '€412,000 approved for the regional road network', kw: '', draft: 0 },
      { id: 4, time: '09:20', src: 'University of Thessaly', text: 'New master’s in Agricultural Economics, applications until 30 November', kw: '', draft: 0 },
      { id: 5, time: '09:12', src: 'Larissa Water Utility', text: 'Water main replacement starts on Papanastasiou Street', kw: '', draft: 0 }
    ],
    drafts: [
      { id: 1, src: 'Municipality of Larissa', time: '09:42', status: 'pending', title: 'Agios Thomas without water on Thursday', alts: ['Agios Thomas: water cut on Thursday 08:00–14:00', 'Water supply interrupted in Agios Thomas for a new main'], lead: 'Agios Thomas will be without water for six hours on Thursday while the new main is connected.', body: 'The cut will last from 8 in the morning until 2 in the afternoon. The water utility asks residents to store water for <mark>three</mark> days.', tags: ['Agios Thomas', 'Water utility', 'Water supply'], checked: false, note: '' },
      { id: 2, src: 'Diavgeia · Region of Thessaly', time: '08:51', status: 'approved', title: '€412,000 from the Region for the road network', alts: [], lead: 'The Region of Thessaly approved €412,000 to repair the regional road network.', body: 'The works cover road surfaces damaged by the autumn rains.', tags: ['Region', 'Road network'], checked: true, note: 'In WordPress as a draft at 08:58.' }
    ],
    gaps: [
      { id: 'g1', title: 'National road at Tempi closed for works', meta: 'first seen 07:55 · you have material: police notice', n: 2, src: 'Thessaly Police', draft: 0 },
      { id: 'g2', title: 'New director at the General Hospital', meta: 'first seen 08:40 · you have material: decision on Diavgeia', n: 3, src: 'Diavgeia · General Hospital', draft: 0 },
      { id: 'g3', title: 'Bus timetable changes for the villages', meta: 'first seen 09:15 · from their headlines', n: 2, src: 'their headlines', draft: 0 }
    ],
    breaking: [
      { time: '09:40', level: 'hot', kind: 'Natural disaster', title: 'Magnitude 5.1 earthquake off Skyros, felt in Thessaly', n: 6, copies: 4 },
      { time: '09:22', level: 'maybe', kind: 'Accident', title: 'Bus leaves the road on the national highway, injuries', n: 2, copies: 1 },
      { time: '08:57', level: 'maybe', kind: 'Weather', title: 'Severe weather warning for heavy rain from the afternoon', n: 3, copies: 2 }
    ]
  };
  if (EN) { S.feed = DATA_EN.feed; S.drafts = DATA_EN.drafts; S.gaps = DATA_EN.gaps; S.breaking = DATA_EN.breaking; }
  var LABEL = EN ? { pending: 'to review', approved: 'in WordPress', rejected: 'in the bin', writing: 'writing…' } : { pending: 'για έλεγχο', approved: 'στο WordPress', rejected: 'στον κάδο', writing: 'γράφεται…' };
  var TITLE = EN ? { feed: ['Feed', '37 sources · last 72 hours'], drafts: ['Drafts', ''], radar: ['Radar', 'last 48 hours'], breaking: ['Breaking', 'last 24 hours'], research: ['Research', ''] } : { feed: ['Ροή', '37 πηγές · οι τελευταίες 72 ώρες'], drafts: ['Προσχέδια', ''], radar: ['Ραντάρ', 'οι τελευταίες 48 ώρες'], breaking: ['Έκτακτα', 'οι τελευταίες 24 ώρες'], research: ['Έρευνα', ''] };
  function draft(id) { for (var i = 0; i < S.drafts.length; i++) if (S.drafts[i].id === id) return S.drafts[i]; return null; }
  function acts(writeAttr, researchAttr, d) {
    if (d) return '<button type="button" class="a-open" data-open="' + d.id + '">' + (d.status === 'writing' ? L('γράφεται…', 'writing…') : L('Προσχέδιο →', 'Draft →')) + '</button>';
    return '<button type="button" class="a-pen" ' + writeAttr + ' aria-label="' + L('Γράψε', 'Write') + '">' + PEN + '</button>' +
      '<button type="button" class="a-res" ' + researchAttr + '>' + LENS + L('Έρευνα', 'Research') + '</button>';
  }
  function itemHtml(f, isNew) {
    var i = f.kw ? f.text.indexOf(f.kw) : -1;
    var hl = i >= 0 ? esc(f.text.slice(0, i)) + '<mark>' + esc(f.kw) + '</mark>' + esc(f.text.slice(i + f.kw.length)) : esc(f.text);
    var d = f.draft ? draft(f.draft) : null;
    var cut = f.src.indexOf(' · '), src = cut > 0 ? '<span class="a-kind">' + esc(f.src.slice(0, cut)) + '</span>' + esc(f.src.slice(cut + 3)) : esc(f.src);
    return '<div class="a-it' + (isNew ? ' new' : '') + '"><time>' + f.time + '</time><div><div class="a-src">' + src +
      (f.kw ? '<span class="a-dot">' + L('λέξη-κλειδί', 'keyword') + '</span>' : '') + '</div><div class="a-hl">' + hl + '</div><div class="a-acts">' +
      acts('data-write="' + f.id + '"', 'data-research="' + f.id + '"', d) + '</div></div></div>';
  }
  function setHead() {
    var t = TITLE[S.tab];
    var pending = S.drafts.filter(function (d) { return d.status === 'pending'; }).length;
    var sub = S.tab === 'drafts' ? pending + L(' για έλεγχο', ' to review') : t[1];
    head.innerHTML = '<small>' + esc(sub) + '</small><b>' + esc(t[0]) + '</b>';
    for (var n = 0; n < navs.length; n++) {
      var on = navs[n].getAttribute('data-tab') === S.tab;
      navs[n].classList.toggle('on', on);
      if (navs[n].getAttribute('role') === 'tab') navs[n].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var c = document.getElementById('n-drafts');
    if (c) {
      var txt = pending ? String(pending) : '';
      if (c.textContent !== txt && c.textContent !== '') { c.classList.remove('bump'); c.offsetWidth; c.classList.add('bump'); }
      c.textContent = txt;
    }
  }
  function draftView(d) {
    var alts = d.alts.length ? '<div class="a-alts"><span>' + L('Άλλοι τίτλοι', 'Other headlines') + '</span>' + d.alts.map(function (a, i) { return '<button type="button" data-alt="' + i + '">' + esc(a) + '</button>'; }).join('') + '</div>' : '';
    var yellow = d.body.indexOf('<mark>') >= 0;
    var ok = !yellow || d.checked;
    return '<div class="a-dv"><button type="button" class="a-back" data-tab="drafts">' + L('← Όλα τα προσχέδια', '← All drafts') + '</button>' +
      '<div class="a-meta">' + esc(d.src) + ' · ' + d.time + ' <span class="a-st ' + d.status + '">' + LABEL[d.status] + '</span></div>' +
      '<h5>' + esc(d.title) + '</h5><div class="a-seo"><span>✓ ' + d.title.length + L('/70 χαρακτήρες', '/70 characters') + '</span><span>' + L('✓ η κύρια φράση στον τίτλο', '✓ key phrase in the headline') + '</span></div>' + alts +
      '<p class="a-lead">' + esc(d.lead) + '</p><p>' + d.body + '</p>' +
      '<div class="a-tags">' + d.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      (d.note ? '<div class="a-note">' + esc(d.note) + '</div>' : '') +
      (d.status === 'pending' ? (yellow ? '<label class="a-chk"><input type="checkbox" data-check' + (d.checked ? ' checked' : '') + '> ' + L('Έλεγξα τα κίτρινα με τις πηγές', 'I checked the yellow parts against the sources') + '</label>' : '') +
        '<div class="a-go"><button type="button" class="go" data-act="approve"' + (ok ? '' : ' disabled') + '>' + L('Έγκριση → WordPress', 'Approve → WordPress') + '</button><button type="button" data-act="reject">' + L('Στον κάδο', 'To the bin') + '</button></div>' : '') +
      (d.status === 'rejected' ? '<div class="a-go"><button type="button" data-act="restore">' + L('Επαναφορά', 'Restore') + '</button></div>' : '') + '</div>';
  }
  function angleOf(title) { return title.split(/[,:]/)[0] + L(': τι σημαίνει για τους κατοίκους και τι ακολουθεί', ': what it means for residents and what comes next'); }
  function researchView() {
    var r = S.research;
    var steps = EN ? ['Reading the story', 'Searching the web · 3 searches', 'Found 24 sources', 'Angles it does not cover'] : ['Διαβάζω το δημοσίευμα', 'Ψάχνω στο ίντερνετ · 3 αναζητήσεις', 'Βρήκα 24 πηγές', 'Πλευρές που δεν καλύπτει'];
    var html = '<div class="a-rs"><div class="a-meta">' + esc(r.src) + '</div><h5>' + esc(r.title) + '</h5><ol class="a-steps">' +
      steps.map(function (s, i) { return '<li class="' + (i < r.step ? 'done' : i === r.step ? 'now' : '') + '">' + s + '</li>'; }).join('') + '</ol>';
    if (r.step >= 4) {
      html += '<div class="a-angle"><small>' + L('Πλευρά', 'Angle') + '</small><b>' + esc(angleOf(r.title)) + '</b>' +
        '<p>' + L('Το δημοσίευμα λέει τι έγινε, όχι τι σημαίνει για όσους ζουν εκεί. Οι αναγνώστες θέλουν να ξέρουν αν τους αφορά.', 'The story says what happened, not what it means for the people who live there. Readers want to know if it affects them.') + ' <span class="a-cite">' + L('Ε3', 'S3') + '</span><span class="a-cite">' + L('Ε7', 'S7') + '</span></p>' +
        (r.draft ? '<button type="button" class="a-open" data-open="' + r.draft + '">' + L('Προσχέδιο →', 'Draft →') + '</button>' : '<button type="button" class="a-new" data-angle>' + L('Νέο άρθρο από αυτή την πλευρά', 'New article from this angle') + '</button>') + '</div>';
    }
    return html + '</div>';
  }
  function render() {
    setHead();
    var html = '';
    if (S.tab === 'feed') {
      html = '<div class="a-filters" aria-hidden="true"><label class="a-f wide"><small>' + L('Αναζήτηση', 'Search') + '</small><span></span></label>' +
        '<label class="a-f"><small>' + L('Πηγή', 'Source') + '</small><span class="sel">' + L('Όλες οι πηγές', 'All sources') + '</span></label>' +
        '<label class="a-f"><small>' + L('Λέξη-κλειδί', 'Keyword') + '</small><span class="sel">' + L('Όλες οι λέξεις', 'All keywords') + '</span></label></div>' +
        '<div class="a-body a-list"><div class="a-day">' + L('Σήμερα', 'Today') + '</div><div id="feed">' + S.feed.map(function (f) { return itemHtml(f, false); }).join('') + '</div></div>';
    } else if (S.tab === 'drafts' && !S.current) {
      html = '<div class="a-body">' + S.drafts.map(function (d) {
        return '<button type="button" class="a-dl" data-open="' + d.id + '"><span><span class="a-src">' + esc(d.src) + ' · ' + d.time + '</span><span class="a-hl">' + esc(d.title) + '</span></span><span class="a-st ' + d.status + '">' + LABEL[d.status] + '</span></button>';
      }).join('') + '</div>';
    } else if (S.tab === 'drafts') {
      html = '<div class="a-body">' + draftView(draft(S.current)) + '</div>';
    } else if (S.tab === 'radar') {
      html = '<div class="a-body"><div class="a-rh">' + L('Λείπουν από το site', 'Missing from your site') + '</div>' + S.gaps.map(function (g) {
        var d = g.draft ? draft(g.draft) : null;
        return '<div class="a-gap"><div><div class="a-hl">' + esc(g.title) + '</div><small>' + esc(g.meta) + '</small></div><div class="a-who"><span class="a-n">' + g.n + L(' το έχουν', ' have it') + '</span>' +
          acts('data-gap="' + g.id + '"', 'data-gapr="' + g.id + '"', d) + '</div></div>';
      }).join('') + '</div>';
    } else if (S.tab === 'breaking') {
      html = '<div class="a-body">' + S.breaking.map(function (b) {
        return '<div class="a-it"><time>' + b.time + '</time><div><div class="a-src"><span class="a-lv ' + b.level + '">' + (b.level === 'hot' ? L('Έκτακτο', 'Breaking') : L('Πιθανό έκτακτο', 'Possibly breaking')) + '</span> ' + esc(b.kind) + '</div><div class="a-hl">' + esc(b.title) + '</div><div class="a-src">' + b.n + L(' ανεξάρτητες πηγές · +', ' independent sources · +') + b.copies + L(' ίδιο κείμενο', ' same text') + '</div></div></div>';
      }).join('') + '</div>';
    } else if (S.tab === 'research') {
      html = '<div class="a-body">' + (S.research ? researchView() : '<div class="a-empty">' + L('Πατήστε «Έρευνα» σε μια είδηση της Ροής.', 'Press “Research” on a story in the Feed.') + '</div>') + '</div>';
    }
    panel.innerHTML = html;
    var key = S.tab + ':' + (S.current || '');
    if (key !== S.lastKey) { S.lastKey = key; panel.classList.remove('swap'); panel.offsetWidth; panel.classList.add('swap'); }
    if (S.tab === 'drafts' && S.current) {
      var od = draft(S.current), dv = panel.querySelector('.a-dv');
      if (od && dv && od.status === 'pending' && !od.shown) { od.shown = true; dv.classList.add('fresh'); }
    }
  }
  function addItem() {
    var q = queue[S.qi % queue.length]; S.qi++;
    S.mins += 3 + (S.qi % 4);
    var item = { id: S.nextId++, time: pad(Math.floor(S.mins / 60) % 24) + ':' + pad(S.mins % 60), src: q[0], text: q[1], kw: q[2], draft: 0 };
    S.feed.unshift(item); S.feed = S.feed.slice(0, 8);
    if (S.tab === 'feed') {
      var feed = document.getElementById('feed');
      if (feed) {
        var kids = Array.prototype.slice.call(feed.children), tops = kids.map(function (k) { return k.offsetTop; });
        feed.insertAdjacentHTML('afterbegin', itemHtml(item, true));
        while (feed.children.length > 8) feed.removeChild(feed.lastChild);
        /* FLIP: όσες ήταν ήδη εκεί γλιστρούν κάτω αντί να πηδούν */
        kids.forEach(function (k, i) {
          if (!k.parentNode) return;
          var dy = tops[i] - k.offsetTop; if (!dy) return;
          k.style.transition = 'none'; k.style.transform = 'translateY(' + dy + 'px)';
          requestAnimationFrame(function () { requestAnimationFrame(function () {
            k.style.transition = 'transform .6s cubic-bezier(.23,1,.32,1)'; k.style.transform = '';
          }); });
        });
      }
    }
  }
  function write(title, src, link) {
    var id = S.nextId++;
    S.drafts.unshift({ id: id, src: src, time: now(), status: 'writing', title: title, alts: [], lead: L('Το μοντέλο διαβάζει το κείμενο της πηγής και γράφει στο ύφος του site.', 'The model reads the source text and writes in your site’s voice.'), body: L('Συνήθως 30–40 δευτερόλεπτα.', 'Usually 30–40 seconds.'), tags: [], checked: false, note: '' });
    link(id);
    S.tab = 'drafts'; S.current = null; render();
    setTimeout(function () {
      var d = draft(id); if (!d) return;
      d.status = 'pending';
      d.lead = title + '.';
      d.body = EN ? 'Written from “' + esc(src) + '” in your own words, in your site’s voice. Every name and every number was checked against the source.' : 'Γραμμένο από «' + esc(src) + '» με δικά σας λόγια, στο ύφος του site. Κάθε όνομα και κάθε αριθμός ελέγχθηκε με την πηγή.';
      d.alts = EN ? [title.split(',')[0] + ': what changes', 'What you need to know: ' + title.split(',')[0].toLowerCase()] : [title.split(',')[0] + ': τι αλλάζει', 'Όσα πρέπει να ξέρετε: ' + title.split(',')[0].toLowerCase()];
      d.tags = [src.split(' · ').pop()];
      render();
      var st = panel.querySelector('.a-dl .a-st.pending'); if (st) st.classList.add('pop');
    }, reduce ? 400 : 2600);
  }
  function research(title, src) {
    S.research = { title: title, src: src, step: 0, draft: 0 };
    S.tab = 'research'; render();
    (function tick() {
      if (!S.research || S.research.step >= 4) return;
      setTimeout(function () { S.research.step++; if (S.tab === 'research') render(); tick(); }, reduce ? 150 : 900);
    })();
  }
  function sent() {
    if (reduce) return;
    var t = document.createElement('div');
    t.className = 'a-sent';
    t.innerHTML = '<i></i>' + L('Στάλθηκε στο WordPress ως προσχέδιο', 'Sent to WordPress as a draft');
    desk.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 2600);
    setTimeout(function () { t.remove(); }, 3100);
  }
  function popup(b) {
    if (reduce) return;
    var t = document.createElement('div');
    t.className = 'a-toast';
    t.innerHTML = '<span class="a-lv hot">' + L('Έκτακτο', 'Breaking') + '</span><b>' + esc(b.title) + '</b><small>' + b.n + L(' ανεξάρτητες πηγές', ' independent sources') + '</small>';
    t.addEventListener('click', function () { S.tab = 'breaking'; S.current = null; render(); t.remove(); });
    desk.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 5200);
    setTimeout(function () { t.remove(); }, 5800);
  }
  desk.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-open],[data-write],[data-research],[data-gap],[data-gapr],[data-act],[data-alt],[data-angle]');
    if (!t || !desk.contains(t)) return;
    if (t.hasAttribute('data-tab')) { S.tab = t.getAttribute('data-tab'); S.current = null; render(); return; }
    if (t.hasAttribute('data-open')) { S.tab = 'drafts'; S.current = +t.getAttribute('data-open'); render(); return; }
    if (t.hasAttribute('data-write')) { var f = S.feed.filter(function (x) { return x.id === +t.getAttribute('data-write'); })[0]; if (f) write(f.text, f.src, function (id) { f.draft = id; }); return; }
    if (t.hasAttribute('data-research')) { var f2 = S.feed.filter(function (x) { return x.id === +t.getAttribute('data-research'); })[0]; if (f2) research(f2.text, f2.src); return; }
    if (t.hasAttribute('data-gap')) { var g = S.gaps.filter(function (x) { return x.id === t.getAttribute('data-gap'); })[0]; if (g) write(g.title, g.src, function (id) { g.draft = id; }); return; }
    if (t.hasAttribute('data-gapr')) { var g2 = S.gaps.filter(function (x) { return x.id === t.getAttribute('data-gapr'); })[0]; if (g2) research(g2.title, g2.src); return; }
    if (t.hasAttribute('data-angle')) { var r = S.research; write(angleOf(r.title), L('Έρευνα', 'Research'), function (id) { r.draft = id; }); return; }
    var d = draft(S.current); if (!d) return;
    if (t.hasAttribute('data-alt')) { var i = +t.getAttribute('data-alt'), old = d.title; d.title = d.alts[i]; d.alts[i] = old; render(); return; }
    var act = t.getAttribute('data-act');
    if (act === 'approve') { sent(); d.status = 'approved'; d.note = L('Στο WordPress ως προσχέδιο στις ', 'In WordPress as a draft at ') + now() + L('. Τη δημοσίευση την πατάει ο επιμελητής.', '. The editor presses publish.'); }
    if (act === 'reject') { d.status = 'rejected'; d.note = L('Στον κάδο για 30 ημέρες. Το θέμα μένει στη Ροή.', 'In the bin for 30 days. The story stays in the Feed.'); }
    if (act === 'restore') { d.status = 'pending'; d.note = ''; }
    render();
  });
  desk.addEventListener('change', function (e) {
    if (!e.target.hasAttribute('data-check')) return;
    var d = draft(S.current); if (d) { d.checked = e.target.checked; render(); }
  });
  render();
  /* το ύψος της Ροής κρατά την οθόνη σταθερή όταν αλλάζει καρτέλα */
  function lockHeight() {
    desk.style.minHeight = '';
    if (S.tab !== 'feed') return;
    desk.style.minHeight = desk.offsetHeight + 'px';
  }
  requestAnimationFrame(lockHeight);
  window.addEventListener('resize', function () { if (S.tab === 'feed') lockHeight(); });
  if (!reduce) {
    setInterval(addItem, 4200);
    /* το έκτακτο φαίνεται αμέσως πάνω στο hero, και ξανά κάθε λίγο */
    setTimeout(function () { popup(S.breaking[0]); }, 1400);
    setInterval(function () { if (!document.hidden) popup(S.breaking[0]); }, 15000);
    tour();
  }

  /* Ξενάγηση: ένας κέρσορας πατά «Γράψε» στην πιο νέα είδηση, ανοίγει το προσχέδιο και γυρίζει στη Ροή.
     Σταματά για πάντα με το πρώτο κλικ του επισκέπτη μέσα στην εφαρμογή. */
  function tour() {
    var cur = document.createElement('i'), touched = false, seen = false, busy = false;
    cur.className = 'a-cur'; cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L9.6 19z" fill="#FFF" stroke="#15171C" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    desk.appendChild(cur);
    desk.addEventListener('pointerdown', function () { touched = true; cur.classList.remove('on'); }, true);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: .35 }).observe(desk);
    } else seen = true;
    function k() { var w = desk.offsetWidth; return w ? desk.getBoundingClientRect().width / w : 1; }
    function place(x, y, jump) {
      if (jump) cur.style.transition = 'none';
      cur.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      if (jump) { cur.offsetWidth; cur.style.transition = ''; }
    }
    function aim(el) {
      var r = el.getBoundingClientRect(), s = desk.getBoundingClientRect(), z = k();
      place((r.left - s.left + r.width * .5) / z, (r.top - s.top + r.height * .55) / z);
    }
    function press(el, then) {
      cur.classList.add('press'); el.classList.add('hit');
      setTimeout(function () { cur.classList.remove('press'); el.classList.remove('hit'); el.click(); if (then) then(); }, 220);
    }
    function run(list) {
      if (!list.length) { busy = false; return; }
      var s = list.shift();
      setTimeout(function () {
        if (touched) { cur.classList.remove('on'); busy = false; return; }
        s.fn(); run(list);
      }, s.wait);
    }
    function find(sel) { return desk.querySelector(sel); }
    function start() {
      if (touched) return;
      if (busy || document.hidden || !seen || S.tab !== 'feed') return;
      var pen = find('#feed .a-pen'); if (!pen) return;
      busy = true;
      place(desk.offsetWidth * .62, desk.offsetHeight * .9, true);
      cur.classList.add('on');
      function at(sel, then) { return function () { var el = find(sel); if (el) then(el); }; }
      run([
        { wait: 80, fn: at('#feed .a-pen', aim) },
        { wait: 1000, fn: at('#feed .a-pen', function (el) { press(el); }) },
        { wait: 650, fn: at('.a-dl', aim) },
        { wait: 2500, fn: at('.a-dl', function (el) { press(el); }) },
        { wait: 1700, fn: at('.a-alts button', aim) },
        { wait: 950, fn: at('.a-alts button', function (el) { press(el); }) },
        { wait: 900, fn: at('.a-go .go', aim) },
        { wait: 950, fn: at('.a-go .go', function (el) { press(el); }) },
        { wait: 2300, fn: at('.app-menu [data-tab=feed]', aim) },
        { wait: 950, fn: at('.app-menu [data-tab=feed]', function (el) { press(el, function () { S.drafts = S.drafts.slice(0, 6); }); }) },
        { wait: 600, fn: function () { cur.classList.remove('on'); } }
      ]);
    }
    setTimeout(start, 6200);
    setInterval(start, 24000);
  }

  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
})();
(function () {
  /* Οι φόρμες demo πάνε στην εφαρμογή (app.newsengine.gr/demo-request). Χωρίς JavaScript
     στέλνονται κανονικά και η εφαρμογή γυρίζει στη demo.html με ?sent=1 ή ?failed=1. */
  var forms = document.querySelectorAll('form.lead');
  var back = /[?&](sent|failed)=1/.exec(location.search);
  if (back && forms.length) forms[0].classList.add(back[1]);
  for (var i = 0; i < forms.length; i++) {
    forms[i].addEventListener('submit', function (e) {
      e.preventDefault();
      var f = this, btn = f.querySelector('button[type=submit]');
      f.classList.remove('failed');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      btn.disabled = true;
      fetch(f.getAttribute('action') || '/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(f)).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        f.classList.add('sent');
      }).catch(function () {
        f.classList.add('failed'); btn.disabled = false;
      });
    });
  }
})();
