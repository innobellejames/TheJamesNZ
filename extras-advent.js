/* The James NZ — Faith & Hope › Advent wreath (December 2026).
   Lights one more candle on each Sunday of Advent (New Zealand date) and the white
   Christ candle from Christmas Eve, with a short note on what each candle means.
   Shows from the week before Advent until the Baptism of the Lord, then hides until next Advent. */
(function () {
  'use strict';
  var R = import_react, h = jH, useState = R.useState, useEffect = R.useEffect;

  var CANDLES = [
    { name: 'Hope', alt: 'The Prophecy candle', col: '#8f6ad9', dk: '#5b3ea6',
      note: 'We remember the prophets who promised a Saviour, and we wait for Jesus with hopeful hearts.' },
    { name: 'Peace', alt: 'The Bethlehem candle', col: '#8f6ad9', dk: '#5b3ea6',
      note: 'Jesus is the Prince of Peace. We recall Mary and Joseph’s journey to Bethlehem and make peace in our own homes.' },
    { name: 'Joy', alt: 'The Shepherds’ candle · Gaudete Sunday', col: '#f19bbd', dk: '#c9567f',
      note: 'The rose candle of Gaudete (“Rejoice!”) Sunday. Like the shepherds, we rejoice because the Lord is near.' },
    { name: 'Love', alt: 'The Angels’ candle', col: '#8f6ad9', dk: '#5b3ea6',
      note: 'God loved the world so much that he gave us his Son. This week we share that love with others.' },
    { name: 'Christ', alt: 'The Christ candle · centre', col: '#fbf7ee', dk: '#d8cfbd',
      note: 'The white centre candle is lit at Christmas. Jesus, the Light of the World, is born.' }
  ];
  var ORD = ['1st', '2nd', '3rd', '4th'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var AURL = 'https://www.thejamesnz.com/advent/?v=1';
  function copyText(text, done, fail) {
    function legacy() {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';
      document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove(); ok ? done() : fail();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, legacy); else legacy();
  }
  function shareLink(onCopied, onFail) {
    var data = { title: 'Advent Wreath 🕯️', text: 'Light a candle with us this Advent 🕯️', url: AURL };
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) navigator.share(data).catch(function (e) { if (e && e.name !== 'AbortError') copyText(AURL, onCopied, onFail); });
    else copyText(AURL, onCopied, onFail);
  }

  /* Today's date in New Zealand as a plain y/m/d number (yyyymmdd). */
  function nzToday() {
    try {
      var p = new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var g = function (t) { return +p.find(function (x) { return x.type === t; }).value; };
      return new Date(g('year'), g('month') - 1, g('day'));
    } catch (e) { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function key(d) { return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function label(d) { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; }

  /* Advent dates for the season that contains `today`. */
  function season(today) {
    var y = today.getMonth() === 0 ? today.getFullYear() - 1 : today.getFullYear();
    var xmas = new Date(y, 11, 25);
    var s4 = addDays(xmas, -(xmas.getDay() || 7));            /* Sunday before Christmas */
    var suns = [addDays(s4, -21), addDays(s4, -14), addDays(s4, -7), s4];
    var eve = new Date(y, 11, 24);
    var jan6 = new Date(y + 1, 0, 6), baptism = addDays(jan6, 7 - jan6.getDay());
    return { year: y, lights: suns.concat([eve]), start: addDays(suns[0], -7), end: baptism };
  }

  function rnd(s) { var x = Math.sin(s) * 10000; return x - Math.floor(x); }
  function Wreath(props) {
    var lit = props.lit, cx = 130, cy = 132, rx = 102, ry = 32;
    function leaves(front) {
      var out = [];
      for (var i = 0; i < 120; i++) {
        var a = i / 120 * Math.PI * 2, s = Math.sin(a);
        if (front ? s < 0 : s >= 0) continue;
        var r = 0.82 + rnd(i + 7) * 0.36, x = cx + Math.cos(a) * rx * r, y = cy + s * ry * r;
        var ang = a * 57.3 + 90 + (rnd(i + 3) - 0.5) * 70;
        out.push(h('ellipse', { key: 'l' + i, cx: x.toFixed(1), cy: y.toFixed(1), rx: 10, ry: 4, fill: ['#2f7a3f', '#1f5c2e', '#4c9a3a', '#16471f'][i % 4], transform: 'rotate(' + ang.toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' }));
        if (i % 10 === 0) out.push(h('circle', { key: 'b' + i, className: 'jx-adv-berry', cx: (x + 3).toFixed(1), cy: (y - 2).toFixed(1), r: 2.8, fill: '#d63a4a', style: { animationDelay: (i * 0.13) + 's' } }));
      }
      return out;
    }
    function candle(i, x, y, hgt, w) {
      var c = CANDLES[i], top = y - hgt, on = lit[i];
      return h('g', { key: 'c' + i },
        h('ellipse', { cx: x, cy: y, rx: w / 2, ry: 3, fill: c.dk }),
        h('rect', { x: x - w / 2, y: top, width: w, height: hgt, fill: c.col }),
        h('rect', { x: x + w / 2 - 5, y: top, width: 5, height: hgt, fill: c.dk, opacity: 0.35 }),
        h('ellipse', { cx: x, cy: top, rx: w / 2, ry: 3, fill: c.dk }),
        h('line', { x1: x, y1: top, x2: x, y2: top - 6, stroke: '#3a2a1a', strokeWidth: 1.5 }),
        on && h('g', { className: 'jx-adv-flame', style: { animationDelay: (i * 0.3) + 's' } },
          h('ellipse', { cx: x, cy: top - 14, rx: 13, ry: 15, fill: '#ffd166', opacity: 0.25 }),
          h('path', { d: 'M' + x + ' ' + (top - 26) + ' C ' + (x + 8) + ' ' + (top - 15) + ', ' + (x + 6) + ' ' + (top - 6) + ', ' + x + ' ' + (top - 5) + ' C ' + (x - 6) + ' ' + (top - 6) + ', ' + (x - 8) + ' ' + (top - 15) + ', ' + x + ' ' + (top - 26) + ' Z', fill: '#ffb627' }),
          h('path', { d: 'M' + x + ' ' + (top - 18) + ' C ' + (x + 3.5) + ' ' + (top - 12) + ', ' + (x + 2.5) + ' ' + (top - 8) + ', ' + x + ' ' + (top - 7) + ' C ' + (x - 2.5) + ' ' + (top - 8) + ', ' + (x - 3.5) + ' ' + (top - 12) + ', ' + x + ' ' + (top - 18) + ' Z', fill: '#fff6d6' })));
    }
    /* back row: Peace (left), Joy (right); front row: Hope (left), Love (right); Christ in the centre */
    return h('svg', { className: 'jx-adv-wreath', viewBox: '0 0 260 184', role: 'img', 'aria-label': 'Advent wreath with ' + lit.filter(Boolean).length + ' of 5 candles lit' },
      h('ellipse', { cx: cx, cy: cy + 6, rx: rx + 14, ry: ry + 10, fill: 'rgba(0,0,0,.18)' }),
      leaves(false),
      candle(1, cx - 0.55 * rx, cy - 0.84 * ry, 72, 20), candle(2, cx + 0.55 * rx, cy - 0.84 * ry, 72, 20),
      candle(4, cx, cy + 2, 94, 24),
      leaves(true),
      candle(0, cx - 0.93 * rx, cy + 0.36 * ry, 72, 22), candle(3, cx + 0.93 * rx, cy + 0.36 * ry, 72, 22));
  }

  function AdventWreath() {
    var t = useState(nzToday()), today = t[0], setToday = t[1];
    useEffect(function () { var id = setInterval(function () { setToday(nzToday()); }, 60000); return function () { clearInterval(id); }; }, []);
    var hide = JNZX.useStored('jnzx-advent-hide', ''), hidden = hide[0], setHidden = hide[1];
    var cp = useState(false), copied = cp[0], setCopied = cp[1];
    var s = season(today), k = key(today);
    if (k < key(s.start) || k > key(s.end) || hidden === String(s.year)) return null;
    var lit = s.lights.map(function (d) { return k >= key(d); });
    var n = lit.filter(Boolean).length, cur = n ? CANDLES[n - 1] : null;
    var kicker, title, msg;
    if (n === 0) { kicker = 'Advent wreath · Advent is coming'; title = 'Advent begins ' + label(s.lights[0]); msg = 'Each Sunday of Advent we light one more candle as we prepare our hearts for Christmas.'; }
    else if (n < 5) { kicker = 'Advent wreath · ' + ORD[n - 1] + ' week of Advent'; title = ['One candle', 'Two candles', 'Three candles', 'Four candles'][n - 1] + ' lit · ' + cur.name; msg = cur.note; }
    else { kicker = 'Advent wreath · Christmas season'; title = 'All five candles lit · Christ is born'; msg = CANDLES[4].note; }
    return h('section', { className: 'jx-adv jx-keep-colour', 'aria-label': 'Advent wreath' },
      h('div', { className: 'jx-adv-sparkles', 'aria-hidden': true }, ['✦', '✧', '★', '✦', '✧', '✦', '★', '✧'].map(function (c, i) { return h('span', { key: i, style: { left: (6 + i * 12) + '%', animationDelay: (i * 1.1) + 's' } }, c); })),
      h('button', { type: 'button', className: 'jx-xm-x', 'aria-label': 'Hide the Advent wreath', onClick: function () { setHidden(String(s.year)); } }, '×'),
      h('div', { className: 'jx-adv-main' },
        h(Wreath, { lit: lit }),
        h('div', { className: 'jx-adv-text' },
          h('p', { className: 'jx-adv-kicker' }, kicker),
          h('h2', null, title),
          h('p', { className: 'jx-adv-msg' }, msg))),
      h('ol', { className: 'jx-adv-tiles' }, CANDLES.map(function (c, i) {
        var d = s.lights[i], isNow = i === n - 1;
        return h('li', { key: i, className: 'jx-adv-tile' + (lit[i] ? ' is-lit' : '') + (isNow ? ' is-now' : '') },
          h('i', { 'aria-hidden': true, style: { background: c.col, borderColor: c.dk } }),
          h('b', null, c.name),
          h('small', null, i === 4 ? 'Christmas Eve' : ORD[i] + ' Sunday'),
          h('span', null, lit[i] ? '🕯️ Lit' : label(d)));
      })),
      h('div', { className: 'jx-xm-share jx-adv-share' },
        h('button', { type: 'button', className: 'jx-xm-copy jx-adv-copy', onClick: function () { shareLink(function () { setCopied(true); setTimeout(function () { setCopied(false); }, 2500); }, function () { window.prompt('Copy this link:', AURL); }); } }, copied ? '✓ Link copied' : '📤 Share')),
      h('p', { className: 'jx-adv-foot' }, 'Three purple candles for prayer and waiting, one rose candle for joy, and the white Christ candle for Christmas. Meanings follow the common Catholic tradition; some churches use a different order.'));
  }

  JNZX.AdventWreath = AdventWreath;
})();
