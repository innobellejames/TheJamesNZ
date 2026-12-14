/* The James NZ — site-wide polish (December 2026):
   1. each section gets its own browser title, description and canonical address (helps Google and sharing);
   2. every picture gets alt text (screen readers) and loads lazily;
   3. a "Start here" strip at the top of Home with six popular tools. */
(function () {
  'use strict';
  var R = import_react, h = jH, Frag = R.Fragment;
  var SITE = 'The James NZ', DEFAULT_DESC = 'The James NZ: faith, family, learning and everyday inspiration.';

  /* ---------- 1. titles, descriptions, canonical ---------- */
  function meta(sel, attr, name) {
    var el = document.head.querySelector(sel);
    if (!el) { el = document.createElement(name === 'link' ? 'link' : 'meta'); if (name === 'link') el.rel = 'canonical'; else el.setAttribute(attr, sel.match(/"([^"]+)"/)[1]); document.head.appendChild(el); }
    return el;
  }
  var lastKey = '';
  function updateHead() {
    try {
      var main = document.querySelector('main') || document.body;
      var h1 = main.querySelector('h1');
      var heading = h1 ? h1.textContent.replace(/\s+/g, ' ').trim().replace(/\.$/, '') : '';
      var sec = (location.hash.match(/section=([^&]+)/) || [])[1];
      sec = sec ? decodeURIComponent(sec) : '';
      var p = new URLSearchParams(location.search).get('p') || '';
      if (!sec && p && p !== 'home' && JNZX.slugToTab) sec = JNZX.slugToTab(p) || '';
      var isHome = (!sec && (!p || p === 'home')) || sec === 'Home' || !heading;
      var label = ''; try { label = sec && JNZX.label ? String(JNZX.label(sec) || '') : ''; } catch (e) {}
      if (/^(x:|group:)/.test(label)) label = '';
      if (sec.indexOf('group:') === 0) label = sec.slice(6);
      var title = isHome ? SITE + ' · Faith, family & everyday inspiration in Aotearoa' : (label || heading) + ' · ' + SITE;
      var descEl = h1 && (h1.parentElement.querySelector('p:not([class*="kicker"]):not(:first-child)') || h1.nextElementSibling);
      var desc = (!isHome && descEl && descEl.tagName === 'P' ? descEl.textContent.trim() : '') || DEFAULT_DESC;
      if (desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, '') + '…';
      var key = title + '|' + desc + '|' + location.search;
      if (key === lastKey) return;
      lastKey = key;
      document.title = title;
      meta('meta[name="description"]', 'name').setAttribute('content', desc);
      var canon = 'https://www.thejamesnz.com/';
      if (!isHome) { try { canon = (sec && JNZX.pageUrl ? JNZX.pageUrl(sec) : canon + '?p=' + encodeURIComponent(p)).split('#')[0]; } catch (e) {} }
      meta('link[rel="canonical"]', 'rel', 'link').setAttribute('href', canon);
    } catch (e) {}
  }

  /* ---------- 2. alt text + lazy loading ---------- */
  function nice(s) { return String(s || '').replace(/\s+/g, ' ').replace(/\s*(Explore|Open)\s*→?\s*$/i, '').trim(); }
  function altFor(img) {
    var holder = img.closest('button, a, article, figure, [class*="card"], li');
    if (holder) {
      var cap = holder.querySelector('figcaption, h2, h3, h4, strong, .mk-card-title');
      var t = nice(cap && cap.textContent);
      if (t && t.length <= 90) return t;
    }
    return '';
  }
  function fixImg(img) {
    if (img.__jnzSeen) return; img.__jnzSeen = true;
    if (!img.hasAttribute('loading') && !img.closest('header, .jx-xm')) img.setAttribute('loading', 'lazy');
    if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
    if (img.getAttribute('alt') === null) {
      var labelled = img.closest('button, a');
      var t = labelled && nice(labelled.textContent) ? '' : altFor(img);
      img.setAttribute('alt', t);
    }
  }

  /* Builders and owners: LinkedIn links in the footer on every page and a card on About Us. */
  var OWNERS = [
    ['Sijoy James', 'https://www.linkedin.com/in/sijoy-james-b6390573'],
    ['Belle James', 'https://www.linkedin.com/in/belle-james-68676590']
  ];
  function ownerLink(o) {
    var a = document.createElement('a');
    a.href = o[1]; a.target = '_blank'; a.rel = 'noopener noreferrer author';
    a.textContent = o[0]; a.setAttribute('aria-label', o[0] + ' on LinkedIn (opens in a new tab)');
    return a;
  }
  function owners() {
    var f = document.querySelector('footer.page-footer');
    if (f && !f.querySelector('.jx-owners')) {
      var p = document.createElement('p'); p.className = 'jx-owners';
      p.append('Built and owned by ', ownerLink(OWNERS[0]), ' and ', ownerLink(OWNERS[1]), ' · LinkedIn');
      f.appendChild(p);
    }
    var onAbout = /^About Us\b/i.test(document.title) || /section=About(%20|\+| )us/i.test(location.hash) || /[?&]p=about-us\b/i.test(location.search);
    var old = document.querySelector('.jx-owners-card');
    if (!onAbout) { if (old) old.remove(); return; }
    if (old) {
      var prev = old.previousElementSibling;
      if (prev && /independent family website/i.test(prev.textContent) && document.body.contains(prev)) return;
      old.remove();
    }
    var ps = document.querySelectorAll('main p, .page p'), anchor = null;
    for (var i = 0; i < ps.length; i++) if (/independent family website/i.test(ps[i].textContent)) { anchor = ps[i]; break; }
    if (!anchor || !anchor.parentNode) return;
    var card = document.createElement('section'); card.className = 'jx-owners-card'; card.setAttribute('aria-label', 'Builders and owners');
    var h = document.createElement('h2'); h.textContent = 'The people behind The James NZ';
    var intro = document.createElement('p'); intro.textContent = 'The James NZ is built and owned by Sijoy and Belle James. Connect with us on LinkedIn.';
    var list = document.createElement('ul');
    OWNERS.forEach(function (o) {
      var li = document.createElement('li'), a = ownerLink(o), sm = document.createElement('small');
      a.className = 'jx-owners-link'; a.textContent = '';
      var badge = document.createElement('span'); badge.className = 'jx-owners-in'; badge.setAttribute('aria-hidden', 'true'); badge.textContent = 'in';
      var nm = document.createElement('b'); nm.textContent = o[0];
      sm.textContent = 'Builder and owner · LinkedIn profile';
      a.append(badge, nm, sm); li.appendChild(a); list.appendChild(li);
    });
    card.append(h, intro, list);
    anchor.parentNode.insertBefore(card, anchor.nextSibling);
  }
  var pending = false;
  function sweep() {
    pending = false;
    var imgs = document.images;
    for (var i = 0; i < imgs.length; i++) fixImg(imgs[i]);
    updateHead();
    try { owners(); } catch (e) {}
    try { document.querySelectorAll('[aria-label="Mateo · AI friend"]').forEach(function (n) { n.setAttribute('aria-label', 'Ask Mateo'); }); } catch (e) {}
  }
  function schedule() { if (!pending) { pending = true; setTimeout(sweep, 150); } }
  try {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
    ['pushState', 'replaceState'].forEach(function (k) { var o = history[k]; history[k] = function () { var r = o.apply(this, arguments); lastKey = ''; schedule(); return r; }; });
    window.addEventListener('popstate', schedule);
    schedule();
  } catch (e) {}

  /* ---------- 3. Start here strip on Home ---------- */
  var START = [
    ['Kids’ learning & activities', '🖍️', 'Little Learners', 'Colouring, mazes & dot-to-dot'],
    ['x:citizenship', '🇳🇿', 'Mock Citizenship Test', '20 questions, pass with 15'],
    ['x:exam', '📝', 'Exam English', 'IELTS, PTE, Cambridge, NZCEL'],
    ['x:design', '✨', 'Design Studio', 'Animated invitations & posters'],
    ['Reading nook', '📚', 'The Story Nook', 'Picture stories for families'],
    ['Today’s prayer', '🙏', 'Today’s Prayer', 'A short prayer for today']
  ];
  function StartHere(props) {
    var go = props.onNavigate;
    return h('section', { className: 'jx-start', 'aria-labelledby': 'jx-start-h' },
      h('div', { className: 'jx-start-head' }, h('h2', { id: 'jx-start-h' }, 'Start here'), h('span', null, 'Six favourites to try first')),
      h('div', { className: 'jx-start-row' }, START.map(function (s) {
        return h('button', { key: s[0], type: 'button', className: 'jx-start-card', onClick: function () { if (go) go(s[0]); } },
          h('span', { className: 'jx-start-emo', 'aria-hidden': true }, s[1]),
          h('span', { className: 'jx-start-txt' }, h('strong', null, s[2]), h('small', null, s[3])));
      })));
  }
  try {
    var PrevHome = BrowseHome;
    BrowseHome = function StartHereHome(props) { return h(Frag, null, h(StartHere, props), h(PrevHome, props)); };
  } catch (e) { console.warn('[JNZX] start here', e); }
})();
