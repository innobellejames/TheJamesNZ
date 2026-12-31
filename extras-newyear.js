/* The James NZ — Home › New Year countdown for every country (December 2026).
   Shows from 26 December to 2 January (New Zealand date): a live countdown to
   midnight in the chosen country (New Zealand by default), who celebrates next,
   and how many places have already welcomed the New Year. */
(function () {
  'use strict';
  var R = import_react, h = jH, useState = R.useState, useEffect = R.useEffect, Frag = R.Fragment;

  /* [name, IANA time zone]. Countries with several time zones are listed once per main zone. */
  var PLACES = [
    ['New Zealand', 'Pacific/Auckland'], ['New Zealand (Chatham Islands)', 'Pacific/Chatham'],
    ['Afghanistan', 'Asia/Kabul'], ['Albania', 'Europe/Tirane'], ['Algeria', 'Africa/Algiers'], ['American Samoa', 'Pacific/Pago_Pago'],
    ['Andorra', 'Europe/Andorra'], ['Angola', 'Africa/Luanda'], ['Antigua and Barbuda', 'America/Antigua'], ['Argentina', 'America/Argentina/Buenos_Aires'],
    ['Armenia', 'Asia/Yerevan'], ['Australia (Sydney, Melbourne, Canberra)', 'Australia/Sydney'], ['Australia (Brisbane)', 'Australia/Brisbane'],
    ['Australia (Adelaide)', 'Australia/Adelaide'], ['Australia (Darwin)', 'Australia/Darwin'], ['Australia (Perth)', 'Australia/Perth'],
    ['Australia (Hobart)', 'Australia/Hobart'], ['Austria', 'Europe/Vienna'], ['Azerbaijan', 'Asia/Baku'], ['Bahamas', 'America/Nassau'],
    ['Bahrain', 'Asia/Bahrain'], ['Bangladesh', 'Asia/Dhaka'], ['Barbados', 'America/Barbados'], ['Belarus', 'Europe/Minsk'], ['Belgium', 'Europe/Brussels'],
    ['Belize', 'America/Belize'], ['Benin', 'Africa/Porto-Novo'], ['Bhutan', 'Asia/Thimphu'], ['Bolivia', 'America/La_Paz'],
    ['Bosnia and Herzegovina', 'Europe/Sarajevo'], ['Botswana', 'Africa/Gaborone'], ['Brazil (Brasília, São Paulo, Rio)', 'America/Sao_Paulo'],
    ['Brazil (Manaus)', 'America/Manaus'], ['Brunei', 'Asia/Brunei'], ['Bulgaria', 'Europe/Sofia'], ['Burkina Faso', 'Africa/Ouagadougou'],
    ['Burundi', 'Africa/Bujumbura'], ['Cabo Verde', 'Atlantic/Cape_Verde'], ['Cambodia', 'Asia/Phnom_Penh'], ['Cameroon', 'Africa/Douala'],
    ['Canada (St John’s)', 'America/St_Johns'], ['Canada (Halifax)', 'America/Halifax'], ['Canada (Toronto, Ottawa, Montréal)', 'America/Toronto'],
    ['Canada (Winnipeg)', 'America/Winnipeg'], ['Canada (Calgary, Edmonton)', 'America/Edmonton'], ['Canada (Vancouver)', 'America/Vancouver'],
    ['Central African Republic', 'Africa/Bangui'], ['Chad', 'Africa/Ndjamena'], ['Chile', 'America/Santiago'], ['China', 'Asia/Shanghai'],
    ['Colombia', 'America/Bogota'], ['Comoros', 'Indian/Comoro'], ['Congo', 'Africa/Brazzaville'], ['Congo (DR, Kinshasa)', 'Africa/Kinshasa'],
    ['Cook Islands', 'Pacific/Rarotonga'], ['Costa Rica', 'America/Costa_Rica'], ['Côte d’Ivoire', 'Africa/Abidjan'], ['Croatia', 'Europe/Zagreb'],
    ['Cuba', 'America/Havana'], ['Cyprus', 'Asia/Nicosia'], ['Czechia', 'Europe/Prague'], ['Denmark', 'Europe/Copenhagen'], ['Djibouti', 'Africa/Djibouti'],
    ['Dominica', 'America/Dominica'], ['Dominican Republic', 'America/Santo_Domingo'], ['Ecuador', 'America/Guayaquil'], ['Egypt', 'Africa/Cairo'],
    ['El Salvador', 'America/El_Salvador'], ['Equatorial Guinea', 'Africa/Malabo'], ['Eritrea', 'Africa/Asmara'], ['Estonia', 'Europe/Tallinn'],
    ['Eswatini', 'Africa/Mbabane'], ['Ethiopia', 'Africa/Addis_Ababa'], ['Fiji', 'Pacific/Fiji'], ['Finland', 'Europe/Helsinki'], ['France', 'Europe/Paris'],
    ['French Polynesia (Tahiti)', 'Pacific/Tahiti'], ['Gabon', 'Africa/Libreville'], ['Gambia', 'Africa/Banjul'], ['Georgia', 'Asia/Tbilisi'],
    ['Germany', 'Europe/Berlin'], ['Ghana', 'Africa/Accra'], ['Greece', 'Europe/Athens'], ['Greenland (Nuuk)', 'America/Nuuk'], ['Grenada', 'America/Grenada'],
    ['Guam', 'Pacific/Guam'], ['Guatemala', 'America/Guatemala'], ['Guinea', 'Africa/Conakry'], ['Guinea-Bissau', 'Africa/Bissau'], ['Guyana', 'America/Guyana'],
    ['Haiti', 'America/Port-au-Prince'], ['Honduras', 'America/Tegucigalpa'], ['Hong Kong', 'Asia/Hong_Kong'], ['Hungary', 'Europe/Budapest'],
    ['Iceland', 'Atlantic/Reykjavik'], ['India', 'Asia/Kolkata'], ['Indonesia (Jakarta)', 'Asia/Jakarta'], ['Indonesia (Bali, Makassar)', 'Asia/Makassar'],
    ['Indonesia (Jayapura)', 'Asia/Jayapura'], ['Iran', 'Asia/Tehran'], ['Iraq', 'Asia/Baghdad'], ['Ireland', 'Europe/Dublin'], ['Israel', 'Asia/Jerusalem'],
    ['Italy', 'Europe/Rome'], ['Jamaica', 'America/Jamaica'], ['Japan', 'Asia/Tokyo'], ['Jordan', 'Asia/Amman'], ['Kazakhstan', 'Asia/Almaty'],
    ['Kenya', 'Africa/Nairobi'], ['Kiribati (Kiritimati)', 'Pacific/Kiritimati'], ['Kiribati (Tarawa)', 'Pacific/Tarawa'], ['Kosovo', 'Europe/Belgrade'],
    ['Kuwait', 'Asia/Kuwait'], ['Kyrgyzstan', 'Asia/Bishkek'], ['Laos', 'Asia/Vientiane'], ['Latvia', 'Europe/Riga'], ['Lebanon', 'Asia/Beirut'],
    ['Lesotho', 'Africa/Maseru'], ['Liberia', 'Africa/Monrovia'], ['Libya', 'Africa/Tripoli'], ['Liechtenstein', 'Europe/Vaduz'], ['Lithuania', 'Europe/Vilnius'],
    ['Luxembourg', 'Europe/Luxembourg'], ['Macau', 'Asia/Macau'], ['Madagascar', 'Indian/Antananarivo'], ['Malawi', 'Africa/Blantyre'],
    ['Malaysia', 'Asia/Kuala_Lumpur'], ['Maldives', 'Indian/Maldives'], ['Mali', 'Africa/Bamako'], ['Malta', 'Europe/Malta'], ['Marshall Islands', 'Pacific/Majuro'],
    ['Mauritania', 'Africa/Nouakchott'], ['Mauritius', 'Indian/Mauritius'], ['Mexico (Mexico City)', 'America/Mexico_City'], ['Mexico (Tijuana)', 'America/Tijuana'],
    ['Mexico (Cancún)', 'America/Cancun'], ['Micronesia (Pohnpei)', 'Pacific/Pohnpei'], ['Moldova', 'Europe/Chisinau'], ['Monaco', 'Europe/Monaco'],
    ['Mongolia', 'Asia/Ulaanbaatar'], ['Montenegro', 'Europe/Podgorica'], ['Morocco', 'Africa/Casablanca'], ['Mozambique', 'Africa/Maputo'],
    ['Myanmar', 'Asia/Yangon'], ['Namibia', 'Africa/Windhoek'], ['Nauru', 'Pacific/Nauru'], ['Nepal', 'Asia/Kathmandu'], ['Netherlands', 'Europe/Amsterdam'],
    ['New Caledonia', 'Pacific/Noumea'], ['Nicaragua', 'America/Managua'], ['Niger', 'Africa/Niamey'], ['Nigeria', 'Africa/Lagos'], ['Niue', 'Pacific/Niue'],
    ['North Korea', 'Asia/Pyongyang'], ['North Macedonia', 'Europe/Skopje'], ['Norway', 'Europe/Oslo'], ['Oman', 'Asia/Muscat'], ['Pakistan', 'Asia/Karachi'],
    ['Palau', 'Pacific/Palau'], ['Palestine', 'Asia/Gaza'], ['Panama', 'America/Panama'], ['Papua New Guinea', 'Pacific/Port_Moresby'],
    ['Paraguay', 'America/Asuncion'], ['Peru', 'America/Lima'], ['Philippines', 'Asia/Manila'], ['Poland', 'Europe/Warsaw'], ['Portugal', 'Europe/Lisbon'],
    ['Puerto Rico', 'America/Puerto_Rico'], ['Qatar', 'Asia/Qatar'], ['Romania', 'Europe/Bucharest'], ['Russia (Kaliningrad)', 'Europe/Kaliningrad'],
    ['Russia (Moscow)', 'Europe/Moscow'], ['Russia (Yekaterinburg)', 'Asia/Yekaterinburg'], ['Russia (Novosibirsk)', 'Asia/Novosibirsk'],
    ['Russia (Vladivostok)', 'Asia/Vladivostok'], ['Russia (Kamchatka)', 'Asia/Kamchatka'], ['Rwanda', 'Africa/Kigali'],
    ['Saint Kitts and Nevis', 'America/St_Kitts'], ['Saint Lucia', 'America/St_Lucia'], ['Saint Vincent and the Grenadines', 'America/St_Vincent'],
    ['Samoa', 'Pacific/Apia'], ['San Marino', 'Europe/San_Marino'], ['São Tomé and Príncipe', 'Africa/Sao_Tome'], ['Saudi Arabia', 'Asia/Riyadh'],
    ['Senegal', 'Africa/Dakar'], ['Serbia', 'Europe/Belgrade'], ['Seychelles', 'Indian/Mahe'], ['Sierra Leone', 'Africa/Freetown'], ['Singapore', 'Asia/Singapore'],
    ['Slovakia', 'Europe/Bratislava'], ['Slovenia', 'Europe/Ljubljana'], ['Solomon Islands', 'Pacific/Guadalcanal'], ['Somalia', 'Africa/Mogadishu'],
    ['South Africa', 'Africa/Johannesburg'], ['South Korea', 'Asia/Seoul'], ['South Sudan', 'Africa/Juba'], ['Spain', 'Europe/Madrid'],
    ['Spain (Canary Islands)', 'Atlantic/Canary'], ['Sri Lanka', 'Asia/Colombo'], ['Sudan', 'Africa/Khartoum'], ['Suriname', 'America/Paramaribo'],
    ['Sweden', 'Europe/Stockholm'], ['Switzerland', 'Europe/Zurich'], ['Syria', 'Asia/Damascus'], ['Taiwan', 'Asia/Taipei'], ['Tajikistan', 'Asia/Dushanbe'],
    ['Tanzania', 'Africa/Dar_es_Salaam'], ['Thailand', 'Asia/Bangkok'], ['Timor-Leste', 'Asia/Dili'], ['Togo', 'Africa/Lome'], ['Tokelau', 'Pacific/Fakaofo'],
    ['Tonga', 'Pacific/Tongatapu'], ['Trinidad and Tobago', 'America/Port_of_Spain'], ['Tunisia', 'Africa/Tunis'], ['Türkiye', 'Europe/Istanbul'],
    ['Turkmenistan', 'Asia/Ashgabat'], ['Tuvalu', 'Pacific/Funafuti'], ['Uganda', 'Africa/Kampala'], ['Ukraine', 'Europe/Kyiv'],
    ['United Arab Emirates', 'Asia/Dubai'], ['United Kingdom', 'Europe/London'], ['United States (New York, Washington DC)', 'America/New_York'],
    ['United States (Chicago, Texas)', 'America/Chicago'], ['United States (Denver)', 'America/Denver'], ['United States (Phoenix)', 'America/Phoenix'],
    ['United States (Los Angeles, Seattle)', 'America/Los_Angeles'], ['United States (Alaska)', 'America/Anchorage'], ['United States (Hawaiʻi)', 'Pacific/Honolulu'],
    ['Uruguay', 'America/Montevideo'], ['Uzbekistan', 'Asia/Tashkent'], ['Vanuatu', 'Pacific/Efate'], ['Vatican City', 'Europe/Vatican'],
    ['Venezuela', 'America/Caracas'], ['Vietnam', 'Asia/Ho_Chi_Minh'], ['Yemen', 'Asia/Aden'], ['Zambia', 'Africa/Lusaka'], ['Zimbabwe', 'Africa/Harare'],
    ['Baker Island & Howland Island (USA, uninhabited)', 'Etc/GMT+12']
  ].filter(function (p) { try { new Intl.DateTimeFormat('en', { timeZone: p[1] }); return true; } catch (e) { return false; } });
  var DEFAULT = 'New Zealand';
  var LIGHTS = ['#ffd166', '#f72585', '#4cc9f0', '#06d6a0', '#ffd166', '#b5179e', '#4cc9f0', '#ffd166', '#06d6a0', '#f72585', '#4cc9f0', '#ffd166'];

  var FMT = {};
  function parts(tz, t) {
    var f = FMT[tz] || (FMT[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }));
    var o = {}; f.formatToParts(new Date(t)).forEach(function (p) { if (p.type !== 'literal') o[p.type] = Number(p.value); });
    return o;
  }
  /* Where the New Year stands for a time zone at time t. */
  function status(tz, t) {
    var p = parts(tz, t);
    var wall = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second), offset = wall - Math.floor(t / 1000) * 1000;
    var celebrating = p.month === 1 && p.day === 1;
    var target = Date.UTC(p.year + 1, 0, 1) - offset;
    return { year: p.year, celebrating: celebrating, newYear: celebrating ? p.year : p.year + 1, left: celebrating ? 0 : target - t, target: target };
  }
  /* Midnight starting 1 January of `year` in time zone tz, as a timestamp. */
  function nyTarget(tz, year, t) {
    var p = parts(tz, t), wall = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
    return Date.UTC(year, 0, 1) - (wall - Math.floor(t / 1000) * 1000);
  }
  function short(ms) {
    var D = Math.floor(ms / 864e5), H = Math.floor(ms / 36e5) % 24, M = Math.floor(ms / 6e4) % 60, S = Math.floor(ms / 1e3) % 60;
    return (D ? D + 'd ' : '') + H + 'h ' + pad(M) + 'm ' + pad(S) + 's';
  }
  function words(ms) {
    var D = Math.floor(ms / 864e5), H = Math.floor(ms / 36e5) % 24, M = Math.floor(ms / 6e4) % 60, out = [];
    if (D) out.push(D + (D === 1 ? ' day' : ' days'));
    if (H) out.push(H + (H === 1 ? ' hour' : ' hours'));
    if (!D) out.push(M + (M === 1 ? ' minute' : ' minutes'));
    return out.join(' ');
  }
  function fromUrl() {
    try { var q = new URLSearchParams(location.search).get('ny'); if (!q) return null; q = q.toLowerCase(); var m = PLACES.filter(function (p) { return p[0].toLowerCase() === q; })[0]; return m ? m[0] : null; } catch (e) { return null; }
  }
  function nzDate(t) { var p = parts('Pacific/Auckland', t); return { m: p.month, d: p.day, y: p.year }; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function nzTime(t) { return new Date(t).toLocaleString('en-NZ', { timeZone: 'Pacific/Auckland', weekday: 'short', hour: 'numeric', minute: '2-digit' }); }

  /* Real fireworks: rockets rise, burst into glowing sparks that fall and fade. */
  var COLS = [[255, 209, 102], [247, 37, 133], [76, 201, 240], [6, 214, 160], [255, 255, 255], [199, 125, 255], [255, 140, 66]];
  function Fireworks() {
    var ref = R.useRef(null);
    useEffect(function () {
      var c = ref.current; if (!c || !c.getContext) return;
      var g = c.getContext('2d'), W = 0, H = 0, raf = 0, last = 0, nextLaunch = 0, visible = true, rockets = [], sparks = [];
      var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      function size() {
        var r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
        W = r.width; H = r.height; c.width = Math.max(1, W * dpr); c.height = Math.max(1, H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function pick() { return COLS[Math.random() * COLS.length | 0]; }
      function launch() {
        rockets.push({ x: W * (0.12 + Math.random() * 0.76), y: H, vx: (Math.random() - 0.5) * 0.8, vy: -(Math.sqrt(H) * 0.36 + Math.random() * 1.6), ty: H * (0.1 + Math.random() * 0.28), col: pick() });
      }
      function burst(x, y, col) {
        var n = 70 + (Math.random() * 60 | 0), sp = 1.6 + Math.random() * 2.4, ring = Math.random() < 0.3, col2 = Math.random() < 0.45 ? pick() : col;
        for (var i = 0; i < n; i++) {
          var a = Math.PI * 2 * i / n + Math.random() * 0.12, s = ring ? sp : sp * (0.25 + Math.random() * 0.75);
          sparks.push({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, decay: 0.007 + Math.random() * 0.01, col: i % 2 ? col : col2, tw: Math.random() < 0.35 });
        }
      }
      function line(x1, y1, x2, y2, col, a, w) { g.strokeStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + a.toFixed(3) + ')'; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
      function frame(t) {
        raf = requestAnimationFrame(frame);
        if (!visible || !W) { last = t; return; }
        var dt = last ? Math.min(3, (t - last) / 16.7) : 1; last = t;
        g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,' + Math.min(1, 0.2 * dt) + ')'; g.fillRect(0, 0, W, H);
        g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
        if (t > nextLaunch) { launch(); if (Math.random() < 0.35) launch(); nextLaunch = t + 450 + Math.random() * 900; }
        rockets = rockets.filter(function (r) {
          var ox = r.x, oy = r.y; r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.045 * dt;
          line(ox, oy, r.x, r.y, [255, 228, 170], 0.95, 2.2);
          if (Math.random() < 0.6) sparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: (Math.random() - 0.5) * 0.4, vy: Math.random() * 0.6, life: 0.6, decay: 0.03, col: [255, 200, 120], tw: true });
          if (r.y <= r.ty || r.vy >= -0.5) { burst(r.x, r.y, r.col); return false; }
          return true;
        });
        sparks = sparks.filter(function (p) {
          p.px = p.x; p.py = p.y; var f = Math.pow(0.984, dt);
          p.vx *= f; p.vy = p.vy * f + 0.035 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.decay * dt;
          if (p.life <= 0) return false;
          line(p.px, p.py, p.x, p.y, p.col, p.life * (p.tw ? 0.45 + Math.random() * 0.55 : 1), 2);
          return true;
        });
      }
      function still() {
        cancelAnimationFrame(raf); raf = 0; size(); g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
        [[0.22, 0.2], [0.55, 0.12], [0.8, 0.24]].forEach(function (b, k) {
          var x = W * b[0], y = H * b[1], col = COLS[k * 2 % COLS.length];
          for (var i = 0; i < 48; i++) { var a = Math.PI * 2 * i / 48, r1 = 6, r2 = 26 + (i % 3) * 8; line(x + Math.cos(a) * r1, y + Math.sin(a) * r1, x + Math.cos(a) * r2, y + Math.sin(a) * r2, col, 0.85, 2); }
        });
      }
      function start() { if (mq && mq.matches) { still(); return; } size(); if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
      start();
      var onResize = function () { if (mq && mq.matches) still(); else size(); };
      window.addEventListener('resize', onResize);
      var onMq = function () { cancelAnimationFrame(raf); raf = 0; rockets = []; sparks = []; start(); };
      if (mq) { if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq); }
      var onVis = function () { visible = !document.hidden; };
      document.addEventListener('visibilitychange', onVis);
      var io = window.IntersectionObserver ? new IntersectionObserver(function (es) { visible = es[0].isIntersecting && !document.hidden; }) : null;
      if (io) io.observe(c);
      return function () {
        cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis);
        if (mq) { if (mq.removeEventListener) mq.removeEventListener('change', onMq); else if (mq.removeListener) mq.removeListener(onMq); }
        if (io) io.disconnect();
      };
    }, []);
    return h('canvas', { ref: ref, className: 'jx-ny-canvas', 'aria-hidden': true });
  }

  /* A square picture of the countdown as it stands right now, for sharing. */
  function cardUrl(name, st, left, nowT) {
    var S = 1080, c = document.createElement('canvas'); c.width = S; c.height = S;
    var g = c.getContext('2d'); if (!g) return null;
    var bg = g.createLinearGradient(0, 0, 0, S); bg.addColorStop(0, '#060a26'); bg.addColorStop(0.55, '#10164a'); bg.addColorStop(1, '#2a1450');
    g.fillStyle = bg; g.fillRect(0, 0, S, S); g.lineCap = 'round';
    [[190, 180, 0, 1], [880, 165, 1, 0.9], [540, 100, 2, 0.7], [70, 420, 3, 0.5], [1010, 420, 5, 0.5], [130, 990, 6, 0.6], [950, 990, 4, 0.6]].forEach(function (b) {
      var col = COLS[b[2]];
      for (var i = 0; i < 40; i++) {
        var a = Math.PI * 2 * i / 40, r1 = 14 * b[3], r2 = (60 + (i % 3) * 24) * b[3];
        g.strokeStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (0.45 + (i % 2) * 0.4) + ')'; g.lineWidth = 5;
        g.beginPath(); g.moveTo(b[0] + Math.cos(a) * r1, b[1] + Math.sin(a) * r1); g.lineTo(b[0] + Math.cos(a) * r2, b[1] + Math.sin(a) * r2); g.stroke();
      }
    });
    function fit(text, weight, size, family, max) { var s = size; do { g.font = weight + ' ' + s + 'px ' + family; s -= 2; } while (g.measureText(text).width > max && s > 16); }
    function rr(x, y, w, hh, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    var SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', SERIF = '"Playfair Display", Georgia, serif';
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    var kick = ('New Year ' + st.newYear + ' · ' + name).toUpperCase();
    g.fillStyle = '#ffd166'; fit(kick, '700', 38, SANS, 960); g.fillText(kick, S / 2, 350);
    var title = st.celebrating ? 'Happy New Year ' + st.newYear + '!' : 'Counting down to ' + st.newYear;
    g.fillStyle = '#ffffff'; fit(title, '700', 76, SERIF, 960); g.fillText(title, S / 2, 450);
    if (!st.celebrating) {
      var D = Math.floor(left / 864e5), H = Math.floor(left / 36e5) % 24, M = Math.floor(left / 6e4) % 60, Sx = Math.floor(left / 1e3) % 60;
      var tiles = [[D, D === 1 ? 'DAY' : 'DAYS'], [pad(H), 'HOURS'], [pad(M), 'MINS'], [pad(Sx), 'SECS']], w = 205, gap = 26, x0 = (S - (w * 4 + gap * 3)) / 2;
      tiles.forEach(function (t, i) {
        var x = x0 + i * (w + gap), y = 510;
        rr(x, y, w, 220, 28); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2; g.stroke();
        g.fillStyle = i === 3 ? '#ffd166' : '#ffffff'; g.font = '700 112px ' + SANS; g.fillText(String(t[0]), x + w / 2, y + 140);
        g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = '600 28px ' + SANS; g.fillText(t[1], x + w / 2, y + 190);
      });
      var mid = 'Midnight in ' + name + ': ' + nzTime(st.target) + ' NZ time';
      g.fillStyle = '#ffffff'; fit(mid, '600', 36, SANS, 960); g.fillText(mid, S / 2, 810);
    } else {
      var done = 'It is already ' + st.newYear + ' in ' + name + ' 🎉';
      g.fillStyle = '#ffffff'; fit(done, '600', 48, SANS, 960); g.fillText(done, S / 2, 640);
    }
    var snap = 'Counted at ' + nzTime(nowT) + ' NZ time · see it live at thejamesnz.com';
    g.fillStyle = 'rgba(255,255,255,0.75)'; fit(snap, '500', 28, SANS, 960); g.fillText(snap, S / 2, 868);
    g.fillStyle = '#ffd166'; g.font = '700 40px ' + SERIF; g.fillText('The James NZ', S / 2, 990);
    try { return c.toDataURL('image/png'); } catch (e) { return null; }
  }
  function dataFile(url, name) {
    try { var b = atob(url.split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new File([u], name, { type: 'image/png' }); } catch (e) { return null; }
  }

  function NewYear() {
    var nw = useState(Date.now()), now = nw[0], setNow = nw[1];
    useEffect(function () { var id = setInterval(function () { setNow(Date.now()); }, 1000); return function () { clearInterval(id); }; }, []);
    var pick = useState(function () { return fromUrl() || DEFAULT; }), place = pick[0], setPlace = pick[1];
    var hide = JNZX.useStored('jnzx-ny-hide', ''), hidden = hide[0], setHidden = hide[1];
    var cp = useState(false), copied = cp[0], setCopied = cp[1];
    var nz = nzDate(now);
    var season = (nz.m === 12 && nz.d >= 26) || (nz.m === 1 && nz.d <= 2);
    var seasonYear = nz.m === 12 ? nz.y + 1 : nz.y;
    if (!season || hidden === String(seasonYear)) return null;
    var cur = PLACES.filter(function (p) { return p[0] === place; })[0] || PLACES[0];
    var st = status(cur[1], now);
    var left = Math.max(0, st.left), D = Math.floor(left / 864e5), H = Math.floor(left / 36e5) % 24, M = Math.floor(left / 6e4) % 60, S = Math.floor(left / 1e3) % 60;
    var all = PLACES.map(function (p) { return { p: p, s: status(p[1], now) }; });
    var done = all.filter(function (x) { return x.s.celebrating || x.s.newYear > seasonYear; }).length;
    var next = all.filter(function (x) { return !x.s.celebrating && x.s.newYear === seasonYear; }).sort(function (a, b) { return a.s.left - b.s.left; });
    var seen = {}, nextGroups = [];
    next.forEach(function (x) { var k = Math.round(x.s.target / 6e4); if (!seen[k]) { seen[k] = { t: x.s.target, names: [] }; nextGroups.push(seen[k]); } seen[k].names.push(x.p[0]); });
    nextGroups = nextGroups.slice(0, 4);
    var tg = all.map(function (x) { return { name: x.p[0], t: nyTarget(x.p[1], seasonYear, now) }; }).sort(function (a, b) { return a.t - b.t; });
    var ends = [['🌅 First to celebrate', tg[0]], ['🌙 Last to celebrate', tg[tg.length - 1]]].map(function (e) {
      var d = e[1].t - now, state = d > 0 ? short(d) : d > -864e5 ? 'Celebrating now 🎉' : 'Already in ' + seasonYear;
      return { label: e[0], name: e[1].name, state: state, at: nzTime(e[1].t) };
    });
    var title = st.celebrating ? 'Happy New Year ' + st.newYear + '! 🎆' : 'Counting down to ' + st.newYear;
    var url = 'https://www.thejamesnz.com/?v=2&ny=' + encodeURIComponent(cur[0]);
    function share() {
      var txt = st.celebrating ? 'Happy New Year ' + st.newYear + ' from ' + cur[0] + '! 🎆 It is already ' + st.newYear + ' there.' : '🎆 New Year countdown · ' + cur[0] + '\n⏳ ' + words(left) + ' to go until ' + st.newYear + '\n🕛 Midnight in ' + cur[0] + ' is ' + nzTime(st.target) + ' New Zealand time\nWatch it live:';
      var title = 'New Year countdown · ' + cur[0] + ' 🎆', slug = cur[0].replace(/[^A-Za-z0-9]+/g, '-').toLowerCase();
      var pic = cardUrl(cur[0], st, left, now), file = pic && dataFile(pic, 'new-year-countdown-' + slug + '.png');
      function copy() { try { navigator.clipboard.writeText(txt + '\n' + url).then(function () { setCopied(true); setTimeout(function () { setCopied(false); }, 2500); }); } catch (e) { window.prompt('Copy this link:', url); } }
      function plain() { if (navigator.share) navigator.share({ title: title, text: txt, url: url }).catch(function (e) { if (e && e.name !== 'AbortError') copy(); }); else copy(); }
      if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ title: title, text: txt + ' ' + url, files: [file] }).catch(function (e) { if (e && e.name !== 'AbortError') plain(); });
      else plain();
    }
    function save() {
      var pic = cardUrl(cur[0], st, left, now); if (!pic) return;
      var a = document.createElement('a'); a.href = pic; a.download = 'new-year-countdown-' + cur[0].replace(/[^A-Za-z0-9]+/g, '-').toLowerCase() + '.png';
      document.body.appendChild(a); a.click(); a.remove();
    }
    return h('section', { className: 'jx-xm jx-ny jx-keep-colour', 'aria-label': 'New Year countdown' },
      h(Fireworks),
      h('div', { className: 'jx-xm-lights', 'aria-hidden': true }, LIGHTS.map(function (c, i) { return h('i', { key: i, style: { background: c, color: c, animationDelay: (i % 4) * 0.4 + 's' } }); })),
      h('button', { type: 'button', className: 'jx-xm-x', 'aria-label': 'Hide the New Year countdown', title: 'Hide until next year', onClick: function () { setHidden(String(seasonYear)); } }, '×'),
      h('div', { className: 'jx-xm-main' },
        h('div', { className: 'jx-xm-text' },
          h('p', { className: 'jx-xm-kicker' }, 'New Year ' + seasonYear + ' · ' + cur[0]),
          h('h2', null, title),
          !st.celebrating && h('div', { className: 'jx-xm-tiles', role: 'timer', 'aria-live': 'off' },
            [[D, D === 1 ? 'day' : 'days'], [pad(H), 'hours'], [pad(M), 'mins'], [pad(S), 'secs']].map(function (t, i) { return h('div', { key: i, className: 'jx-xm-tile' + (i === 3 ? ' is-sec' : '') }, h('b', { key: i === 3 ? S : 'v' }, t[0]), h('small', null, t[1])); })),
          st.celebrating && h('p', { className: 'jx-xm-msg' }, 'Ngā mihi o te Tau Hou! Wishing you a happy, healthy and blessed New Year.'),
          h('label', { className: 'jx-ny-pick' }, h('span', null, 'Country'),
            h('select', { value: cur[0], onChange: function (e) { setPlace(e.target.value); } },
              PLACES.map(function (p) { return h('option', { key: p[0], value: p[0] }, p[0]); }))))),
      h('div', { className: 'jx-ny-ends' }, ends.map(function (e, i) {
        return h('div', { key: i, className: 'jx-ny-end' }, h('small', null, e.label), h('strong', null, e.name), h('b', null, e.state), h('span', null, e.at + ' NZ time'));
      })),
      h('div', { className: 'jx-ny-board' },
        h('p', null, h('strong', null, done), done === 1 ? ' place has' : ' places have', ' already welcomed ' + seasonYear + (done ? ' 🎉' : '.')),
        nextGroups.length > 0 && h('div', null,
          h('p', { className: 'jx-ny-h' }, 'Next to celebrate (New Zealand time)'),
          h('ul', null, nextGroups.map(function (g, i) {
            return h('li', { key: i }, h('b', null, nzTime(g.t)), ' — ', g.names.slice(0, 3).join(', ') + (g.names.length > 3 ? ' +' + (g.names.length - 3) + ' more' : ''));
          })))),
      h('div', { className: 'jx-xm-share' },
        h('button', { type: 'button', className: 'jx-xm-copy', onClick: share }, copied ? '✓ Copied' : '📤 Share'),
        h('button', { type: 'button', className: 'jx-xm-copy', onClick: save }, '🖼️ Save picture')));
  }

  try {
    var BeforeHome = BrowseHome;
    BrowseHome = function NewYearHome(props) { return h(Frag, null, h(NewYear), h(BeforeHome, props)); };
  } catch (e) { console.warn('[JNZX] newyear', e); }
  JNZX.NewYearCountdown = NewYear;
})();
