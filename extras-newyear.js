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
    ['Venezuela', 'America/Caracas'], ['Vietnam', 'Asia/Ho_Chi_Minh'], ['Yemen', 'Asia/Aden'], ['Zambia', 'Africa/Lusaka'], ['Zimbabwe', 'Africa/Harare']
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
  function nzDate(t) { var p = parts('Pacific/Auckland', t); return { m: p.month, d: p.day, y: p.year }; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function nzTime(t) { return new Date(t).toLocaleString('en-NZ', { timeZone: 'Pacific/Auckland', weekday: 'short', hour: 'numeric', minute: '2-digit' }); }

  function Fireworks() {
    return h('svg', { className: 'jx-ny-fw', viewBox: '0 0 120 120', 'aria-hidden': true },
      [[60, 48, '#ffd166', 0], [28, 70, '#f72585', 0.7], [92, 74, '#4cc9f0', 1.4]].map(function (b, i) {
        return h('g', { key: i, className: 'jx-ny-burst', style: { animationDelay: b[3] + 's', transformOrigin: b[0] + 'px ' + b[1] + 'px' } },
          [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var r = a * Math.PI / 180; return h('line', { key: a, x1: b[0] + Math.cos(r) * 6, y1: b[1] + Math.sin(r) * 6, x2: b[0] + Math.cos(r) * 22, y2: b[1] + Math.sin(r) * 22, stroke: b[2], strokeWidth: 3, strokeLinecap: 'round' }); }),
          h('circle', { cx: b[0], cy: b[1], r: 3.5, fill: '#fff' }));
      }));
  }

  function NewYear() {
    var nw = useState(Date.now()), now = nw[0], setNow = nw[1];
    useEffect(function () { var id = setInterval(function () { setNow(Date.now()); }, 1000); return function () { clearInterval(id); }; }, []);
    var pick = JNZX.useStored('jnzx-ny-place', DEFAULT), place = pick[0], setPlace = pick[1];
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
    var title = st.celebrating ? 'Happy New Year ' + st.newYear + '! 🎆' : 'Counting down to ' + st.newYear;
    var url = 'https://www.thejamesnz.com/?v=2';
    function share() {
      var data = { title: 'New Year countdown 🎆', text: 'Counting down to ' + seasonYear + ' with The James NZ 🎆', url: url };
      function copy() { try { navigator.clipboard.writeText(url).then(function () { setCopied(true); setTimeout(function () { setCopied(false); }, 2500); }); } catch (e) { window.prompt('Copy this link:', url); } }
      if (navigator.share) navigator.share(data).catch(function (e) { if (e && e.name !== 'AbortError') copy(); }); else copy();
    }
    return h('section', { className: 'jx-xm jx-ny jx-keep-colour', 'aria-label': 'New Year countdown' },
      h('div', { className: 'jx-xm-lights', 'aria-hidden': true }, LIGHTS.map(function (c, i) { return h('i', { key: i, style: { background: c, color: c, animationDelay: (i % 4) * 0.4 + 's' } }); })),
      h('div', { className: 'jx-xm-sparkles', 'aria-hidden': true }, [8, 22, 37, 51, 66, 80, 93].map(function (x, i) { return h('span', { key: i, style: { left: x + '%', animationDelay: (i * 1.1) + 's' } }, i % 2 ? '✦' : '✧'); })),
      h('button', { type: 'button', className: 'jx-xm-x', 'aria-label': 'Hide the New Year countdown', title: 'Hide until next year', onClick: function () { setHidden(String(seasonYear)); } }, '×'),
      h('div', { className: 'jx-xm-main' },
        h(Fireworks),
        h('div', { className: 'jx-xm-text' },
          h('p', { className: 'jx-xm-kicker' }, 'New Year ' + seasonYear + ' · ' + cur[0]),
          h('h2', null, title),
          !st.celebrating && h('div', { className: 'jx-xm-tiles', role: 'timer', 'aria-live': 'off' },
            [[D, D === 1 ? 'day' : 'days'], [pad(H), 'hours'], [pad(M), 'mins'], [pad(S), 'secs']].map(function (t, i) { return h('div', { key: i, className: 'jx-xm-tile' + (i === 3 ? ' is-sec' : '') }, h('b', { key: i === 3 ? S : 'v' }, t[0]), h('small', null, t[1])); })),
          st.celebrating && h('p', { className: 'jx-xm-msg' }, 'Ngā mihi o te Tau Hou! Wishing you a happy, healthy and blessed New Year.'),
          h('label', { className: 'jx-ny-pick' }, h('span', null, 'Country'),
            h('select', { value: cur[0], onChange: function (e) { setPlace(e.target.value); } },
              PLACES.map(function (p) { return h('option', { key: p[0], value: p[0] }, p[0]); }))))),
      h('div', { className: 'jx-ny-board' },
        h('p', null, h('strong', null, done), done === 1 ? ' place has' : ' places have', ' already welcomed ' + seasonYear + (done ? ' 🎉' : '.')),
        nextGroups.length > 0 && h('div', null,
          h('p', { className: 'jx-ny-h' }, 'Next to celebrate (New Zealand time)'),
          h('ul', null, nextGroups.map(function (g, i) {
            return h('li', { key: i }, h('b', null, nzTime(g.t)), ' — ', g.names.slice(0, 3).join(', ') + (g.names.length > 3 ? ' +' + (g.names.length - 3) + ' more' : ''));
          })))),
      h('div', { className: 'jx-xm-share' },
        h('button', { type: 'button', className: 'jx-xm-copy', onClick: share }, copied ? '✓ Link copied' : '📤 Share')));
  }

  try {
    var BeforeHome = BrowseHome;
    BrowseHome = function NewYearHome(props) { return h(Frag, null, h(NewYear), h(BeforeHome, props)); };
  } catch (e) { console.warn('[JNZX] newyear', e); }
  JNZX.NewYearCountdown = NewYear;
})();
