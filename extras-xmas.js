/* The James NZ — Home › cute countdown to Christmas (December 2026).
   Shows from 1 October to 6 January: live countdown, twinkling tree, fairy lights,
   Santa's sleigh and a 24-door advent calendar with a little family idea each day. */
(function () {
  'use strict';
  var R = import_react, h = jH, useState = R.useState, useEffect = R.useEffect, Frag = R.Fragment;

  var DOORS = [
    ['⭐', 'Make a paper star for the window.'],
    ['📖', 'Read how the angel Gabriel visited Mary (Luke 1:26–38).'],
    ['🎨', 'Colour a Christmas page together in Little Learners.'],
    ['🍪', 'Bake biscuits and share some with a neighbour.'],
    ['🕯️', 'Light a candle and say a short prayer for someone you love.'],
    ['🎁', 'Put one toy or book aside to give to a family in need.'],
    ['🎶', 'Sing a Christmas carol in the car or at dinner.'],
    ['🌺', 'Spot a flowering pōhutukawa — New Zealand’s Christmas tree.'],
    ['✉️', 'Write a card to a grandparent or a friend far away.'],
    ['🐑', 'Make a cotton-wool sheep for your nativity scene.'],
    ['🙏', 'Say thank you for three good things from this year.'],
    ['🎄', 'Add a homemade decoration to the tree.'],
    ['🚶', 'Go for a summer evening walk and look at the Christmas lights.'],
    ['🫏', 'Read about Mary and Joseph’s journey to Bethlehem (Luke 2:1–5).'],
    ['🍓', 'Make a pavlova or fruit platter with summer berries.'],
    ['🧦', 'Do a secret kind job for someone at home.'],
    ['🌟', 'Find the brightest star tonight and remember the Wise Men.'],
    ['📞', 'Call someone who might be lonely this Christmas.'],
    ['✂️', 'Cut out paper snowflakes — even in a Kiwi summer!'],
    ['👼', 'Read the angels’ message to the shepherds (Luke 2:8–14).'],
    ['🏖️', 'Plan a Christmas picnic spot for the holidays.'],
    ['🥧', 'Help prepare food for Christmas Day.'],
    ['🎅', 'Leave a note for Santa (and a carrot for the reindeer).'],
    ['⛪', 'Christmas Eve! Go to Mass or a carol service together.']
  ];
  var LIGHTS = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#f72585', '#ffd166', '#06d6a0', '#ff4d6d', '#4cc9f0', '#ffd166', '#f72585', '#06d6a0', '#ff4d6d', '#4cc9f0'];

  var XURL = 'https://www.thejamesnz.com/christmas/?v=2';
  function copyText(text, done, fail) {
    function legacy() {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.contentEditable = 'true';
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';
      document.body.appendChild(ta);
      var range = document.createRange(); range.selectNodeContents(ta); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      sel.removeAllRanges(); ta.remove(); ok ? done() : fail();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, legacy); else legacy();
  }
  function shareLink(url, onCopied, onFail) { var data = { title: 'Countdown to Christmas 🎄', text: 'How many sleeps until Christmas? 🎄', url: url }; if (navigator.share && (!navigator.canShare || navigator.canShare(data))) { navigator.share(data).catch(function (e) { if (e && e.name !== 'AbortError') copyText(url, onCopied, onFail); }); } else copyText(url, onCopied, onFail); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function Tree() {
    return h('svg', { className: 'jx-xm-tree', viewBox: '0 0 120 150', 'aria-hidden': true },
      h('rect', { x: 52, y: 122, width: 16, height: 20, rx: 3, fill: '#8a5a3c' }),
      h('polygon', { points: '60,40 20,126 100,126', fill: '#1f7a4d' }),
      h('polygon', { points: '60,26 28,96 92,96', fill: '#23915a' }),
      h('polygon', { points: '60,14 36,66 84,66', fill: '#2aa866' }),
      h('path', { d: 'M38 60 Q60 72 82 58 M32 92 Q60 106 88 90 M26 120 Q60 132 96 118', stroke: '#ffd166', strokeWidth: 2.5, fill: 'none', strokeDasharray: '3 4' }),
      [[48, 52, '#ff4d6d'], [70, 46, '#4cc9f0'], [44, 84, '#ffd166'], [76, 80, '#f72585'], [58, 74, '#06d6a0'], [38, 112, '#4cc9f0'], [62, 108, '#ff4d6d'], [84, 112, '#ffd166']].map(function (b, i) { return h('circle', { key: i, className: 'jx-xm-bauble', cx: b[0], cy: b[1], r: 4.5, fill: b[2], style: { animationDelay: (i * 0.37) + 's' } }); }),
      h('polygon', { className: 'jx-xm-topstar', points: '60,2 63.5,10.5 72,11 65.5,16.5 67.5,25 60,20.5 52.5,25 54.5,16.5 48,11 56.5,10.5', fill: '#ffd166' }),
      h('rect', { x: 12, y: 128, width: 18, height: 14, rx: 2, fill: '#ff4d6d' }), h('rect', { x: 19, y: 128, width: 4, height: 14, fill: '#ffd166' }),
      h('rect', { x: 90, y: 130, width: 20, height: 12, rx: 2, fill: '#4cc9f0' }), h('rect', { x: 98, y: 130, width: 4, height: 12, fill: '#fff' }));
  }
  function Countdown() {
    var nw = useState(Date.now()), now = nw[0], setNow = nw[1];
    useEffect(function () { var id = setInterval(function () { setNow(Date.now()); }, 1000); return function () { clearInterval(id); }; }, []);
    var d = new Date(now), y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
    var hide = JNZX.useStored('jnzx-xmas-hide', ''), hidden = hide[0], setHidden = hide[1];
    var dr = useState(null), door = dr[0], setDoor = dr[1];
    var cp = useState(false), copied = cp[0], setCopied = cp[1];
    var season = (m >= 9) || (m === 0 && day <= 6);
    var seasonYear = m === 0 ? y - 1 : y;
    if (!season || hidden === String(seasonYear)) return null;
    var xmas = new Date(seasonYear, 11, 25), isDay = m === 11 && day === 25, after = (m === 11 && day > 25) || m === 0;
    var left = Math.max(0, xmas.getTime() - now), D = Math.floor(left / 864e5), H = Math.floor(left / 36e5) % 24, M = Math.floor(left / 6e4) % 60, S = Math.floor(left / 1e3) % 60;
    var sleeps = Math.ceil((new Date(seasonYear, 11, 25) - new Date(y, m, day)) / 864e5);
    var advent = m === 11 && !after ? Math.min(day, 24) : 0;
    var title = isDay ? 'Meri Kirihimete! Merry Christmas! 🎄' : after ? 'Meri Kirihimete! 🌟 The Christmas season continues until Epiphany.' : sleeps === 1 ? 'Just 1 more sleep until Christmas! 🎅' : sleeps + ' sleeps until Christmas!';
    return h('section', { className: 'jx-xm', 'aria-label': 'Countdown to Christmas' },
      h('div', { className: 'jx-xm-lights', 'aria-hidden': true }, LIGHTS.map(function (c, i) { return h('i', { key: i, style: { background: c, color: c, animationDelay: (i % 4) * 0.4 + 's' } }); })),
      h('div', { className: 'jx-xm-sleigh', 'aria-hidden': true }, '🛷🦌🦌'),
      h('div', { className: 'jx-xm-sparkles', 'aria-hidden': true }, [8, 22, 37, 51, 66, 80, 93].map(function (x, i) { return h('span', { key: i, style: { left: x + '%', animationDelay: (i * 1.1) + 's' } }, i % 2 ? '✦' : '✧'); })),
      h('button', { type: 'button', className: 'jx-xm-x', 'aria-label': 'Hide the Christmas countdown', title: 'Hide until next year', onClick: function () { setHidden(String(seasonYear)); } }, '×'),
      h('div', { className: 'jx-xm-main' },
        h(Tree),
        h('div', { className: 'jx-xm-text' },
          h('p', { className: 'jx-xm-kicker' }, isDay || after ? 'Christmas ' + seasonYear : 'Counting down to Christmas ' + seasonYear),
          h('h2', null, title),
          !isDay && !after && h('div', { className: 'jx-xm-tiles', role: 'timer', 'aria-live': 'off' },
            [[D, D === 1 ? 'day' : 'days'], [pad(H), 'hours'], [pad(M), 'mins'], [pad(S), 'secs']].map(function (t, i) { return h('div', { key: i, className: 'jx-xm-tile' + (i === 3 ? ' is-sec' : '') }, h('b', { key: i === 3 ? S : 'v' }, t[0]), h('small', null, t[1])); })),
          (isDay || after) && h('p', { className: 'jx-xm-msg' }, '“For, this day, is born to you a Saviour, who is Christ the Lord, in the city of David.” — Luke 2:11 (Douay-Rheims)'))),
      h('div', { className: 'jx-xm-share' },
        h('button', { type: 'button', className: 'jx-xm-copy', onClick: function () { shareLink(XURL, function () { setCopied(true); setTimeout(function () { setCopied(false); }, 2500); }, function () { window.prompt('Copy this link:', XURL); }); } }, copied ? '✓ Link copied' : '📤 Share')),
      advent > 0 && h('div', { className: 'jx-xm-advent' },
        h('p', { className: 'jx-xm-adv-h' }, '🎁 Advent doors — tap today’s door'),
        h('div', { className: 'jx-xm-doors' }, DOORS.map(function (dd, i) {
          var n = i + 1, open = n <= advent, today = n === advent;
          return h('button', { key: n, type: 'button', disabled: !open, className: 'jx-xm-door' + (open ? ' is-open' : '') + (today ? ' is-today' : '') + (door === n ? ' is-on' : ''), 'aria-label': open ? 'Door ' + n + ': ' + dd[1] : 'Door ' + n + ' opens on ' + n + ' December', onClick: function () { setDoor(door === n ? null : n); } }, open ? dd[0] : n);
        })),
        door && h('p', { className: 'jx-xm-idea' }, h('strong', null, door + ' December: '), DOORS[door - 1][1])));
  }

  try {
    var BeforeHome = BrowseHome;
    BrowseHome = function ChristmasHome(props) { return h(Frag, null, h(Countdown), h(BeforeHome, props)); };
  } catch (e) { console.warn('[JNZX] xmas', e); }
  JNZX.XmasCountdown = Countdown;
})();
