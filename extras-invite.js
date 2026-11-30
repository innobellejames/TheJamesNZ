/* The James NZ — Modern & Lifestyle › Design Studio › Animated invitations (December 2026).
   Pick a theme, type your details and watch the invitation come to life: balloons, confetti,
   petals, doves, bubbles or stars, with words that glide in. Save it as a video (MP4/WebM),
   a picture (PNG), or share a link that plays the animation for your guests. */
(function () {
  'use strict';
  var R = import_react, h = jH, useState = R.useState, useEffect = R.useEffect, useRef = R.useRef;
  var INIT_HASH = String(location.hash || '');

  var FORMATS = [['portrait', 'Portrait 4:5', 1080, 1350], ['story', 'Phone story 9:16', 1080, 1920], ['square', 'Square 1:1', 1080, 1080]];
  var FONTS = [['"Great Vibes", "Brush Script MT", cursive', 'Elegant script'], ['"Playfair Display", Georgia, serif', 'Classic serif'], ['"Trebuchet MS", "Arial Rounded MT Bold", Arial, sans-serif', 'Fun & friendly'], ['Georgia, serif', 'Simple serif']];
  // palettes: [bg top, bg bottom, ink, accent, soft]
  var THEMES = [
    { id: 'birthday', name: 'Birthday party', icon: '🎂', fx: ['balloons', 'confetti'], font: 0, pal: [['#fff1e6', '#ffc8a8', '#5a2a27', '#e4572e', '#ffffff'], ['#e8f4ff', '#b9dcff', '#1d3557', '#e63946', '#ffffff'], ['#2b1b3d', '#5b2a86', '#fff6e9', '#ffd166', '#f7a8c8']],
      d: { kicker: 'You’re invited to', title: 'Mia’s 30th Birthday', sub: 'Drinks, nibbles and good company', date: 'Saturday 20 February 2027', time: '7:00 pm', place: '12 Kōwhai Street, Auckland', rsvp: 'RSVP to Anna by 10 February · 021 000 0000' } },
    { id: 'kids', name: 'Kids’ party', icon: '🦖', fx: ['emoji', 'stars'], emo: ['🎈', '⭐', '🦖', '🍭', '🎁', '🧁'], font: 2, pal: [['#e0fbfc', '#98f5e1', '#073b4c', '#ef476f', '#ffd166'], ['#fff3b0', '#ffd6a5', '#3d2c8d', '#ff595e', '#8ac926'], ['#1b263b', '#415a77', '#ffffff', '#ffd166', '#06d6a0']],
      d: { kicker: 'Come and celebrate!', title: 'Mateo is turning 5', sub: 'Dinosaurs, games and lots of cake', date: 'Sunday 14 March 2027', time: '2:00 – 4:30 pm', place: 'Western Springs Park, Auckland', rsvp: 'Please RSVP to Mum by 7 March' } },
    { id: 'wedding', name: 'Wedding', icon: '💍', fx: ['petals', 'shimmer'], font: 0, pal: [['#fffaf3', '#f6e7d8', '#4a3b2c', '#b8925a', '#f4c7c3'], ['#f7f7f2', '#dfe7dc', '#2f3e34', '#9a8c5a', '#ffffff'], ['#1f2a37', '#3b4a5a', '#f8f1e7', '#d4af37', '#f4c7c3']],
      d: { kicker: 'Together with their families', title: 'Grace & Daniel', sub: 'invite you to celebrate their wedding', date: 'Saturday 9 October 2027', time: '2:30 pm ceremony', place: 'St Patrick’s Cathedral, Auckland', rsvp: 'Kindly reply by 1 August 2027' } },
    { id: 'baptism', name: 'Baptism / Christening', icon: '🕊️', fx: ['doves', 'sparkle'], font: 1, pal: [['#f2f8ff', '#cfe3f7', '#1e3a5f', '#4a78b5', '#ffffff'], ['#fff8fb', '#f6d9e6', '#5a2b45', '#c06c95', '#ffffff'], ['#fbfaf3', '#ece5c7', '#4a4228', '#b39b45', '#ffffff']],
      d: { kicker: 'Please join us for the Baptism of', title: 'Isabella Rose', sub: 'as she is welcomed into God’s family', date: 'Sunday 7 February 2027', time: '11:00 am', place: 'St Mary’s Church, Northcote', rsvp: 'Lunch to follow · RSVP to Maria' } },
    { id: 'communion', name: 'First Holy Communion', icon: '✝️', fx: ['rays', 'sparkle'], font: 1, pal: [['#fffdf5', '#f3e7c4', '#4a3d1f', '#c9a227', '#ffffff'], ['#f5f9ff', '#d9e6fb', '#203a63', '#c9a227', '#ffffff'], ['#fff8f8', '#f5dede', '#5a2a2a', '#c9a227', '#ffffff']],
      d: { kicker: 'Celebrating the First Holy Communion of', title: 'Lucas', sub: '“I am the bread of life” — John 6:35', date: 'Sunday 23 May 2027', time: '10:00 am Mass', place: 'St Joseph’s Church, Takapuna', rsvp: 'Morning tea to follow · RSVP by 16 May' } },
    { id: 'baby', name: 'Baby shower', icon: '🧸', fx: ['bubbles', 'clouds'], font: 2, pal: [['#eef7ff', '#cde6fb', '#2c4a6b', '#6fa8dc', '#ffffff'], ['#fff2f6', '#fbd3e0', '#6b2c46', '#e07a9f', '#ffffff'], ['#f4fbef', '#d8eecb', '#35522b', '#7fb069', '#ffffff']],
      d: { kicker: 'A little one is on the way!', title: 'Baby Shower for Sarah', sub: 'Games, gifts and sweet treats', date: 'Saturday 27 March 2027', time: '1:00 pm', place: '45 Rimu Road, Wellington', rsvp: 'RSVP to Jess by 20 March' } },
    { id: 'christmas', name: 'Christmas party', icon: '🎄', fx: ['snow', 'lights'], font: 1, pal: [['#0f4d32', '#14613f', '#ffffff', '#ffd166', '#ff4d6d'], ['#7a1020', '#b4182d', '#ffffff', '#ffd166', '#06d6a0'], ['#fffaf0', '#f3e5c8', '#7a1020', '#14613f', '#ffd166']],
      d: { kicker: 'Meri Kirihimete!', title: 'Family Christmas Lunch', sub: 'Bring a plate and your best Christmas cheer', date: 'Saturday 25 December 2027', time: '12:00 noon', place: 'Nana’s place, Tauranga', rsvp: 'Let us know by 18 December' } },
    { id: 'grad', name: 'Graduation', icon: '🎓', fx: ['caps', 'confetti'], font: 1, pal: [['#14213d', '#1f3b73', '#ffffff', '#fca311', '#e5e5e5'], ['#fbfbfb', '#e6e6e6', '#1b1b1b', '#7b2cbf', '#fca311'], ['#2d0a31', '#5a189a', '#ffffff', '#ffd166', '#e0aaff']],
      d: { kicker: 'Join us to celebrate', title: 'Ethan’s Graduation', sub: 'Bachelor of Engineering (Honours)', date: 'Friday 7 May 2027', time: '6:00 pm', place: 'The Boathouse, Christchurch', rsvp: 'RSVP to the family by 30 April' } }
  ];
  var FIELDS = [['kicker', 'Top line'], ['title', 'Main words (name or event)'], ['sub', 'Second line'], ['date', 'Date'], ['time', 'Time'], ['place', 'Place'], ['rsvp', 'RSVP / extra details']];

  function defaults(themeId) { var t = THEMES.find(function (x) { return x.id === themeId; }) || THEMES[0]; return Object.assign({ theme: t.id, pal: 0, font: t.font, fmt: 'portrait', credit: true }, t.d); }
  function enc(o) { try { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) { return ''; } }
  function dec(s) { try { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (e) { return null; } }
  function hashParam(k) { var m = new RegExp('[#&]' + k + '=([^&]*)').exec(INIT_HASH); return m ? decodeURIComponent(m[1]) : null; }

  // ---------- drawing ----------
  function rnd(i, k) { var x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
  function wrap(ctx, text, maxW) {
    var words = String(text || '').split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) { var test = cur ? cur + ' ' + w : w; if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test; });
    if (cur) lines.push(cur); return lines;
  }
  function fitFont(ctx, text, family, weight, size, maxW, maxLines) {
    var s = size, lines;
    for (var i = 0; i < 30; i++) { ctx.font = weight + ' ' + s + 'px ' + family; lines = wrap(ctx, text, maxW); if (lines.length <= maxLines) break; s *= 0.92; }
    return { size: s, lines: lines };
  }
  function roundRect(ctx, x, y, w, hh, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + hh, r); ctx.arcTo(x + w, y + hh, x, y + hh, r); ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function emoji(ctx, e, x, y, size, rot, alpha) { ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.font = size + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, 0, 0); ctx.restore(); }

  function drawFx(ctx, kind, t, W, H, P, theme, front) {
    var i, n, x, y, s, a;
    if (kind === 'balloons' && !front) {
      var cols = [P[3], P[4], '#ffd166', '#06d6a0', '#4cc9f0', '#f72585'];
      for (i = 0; i < 9; i++) {
        s = 46 + rnd(i, 1) * 30; var sp = 60 + rnd(i, 2) * 50; y = H + 160 - ((t * sp + rnd(i, 3) * (H + 320)) % (H + 320)); x = rnd(i, 4) * W + Math.sin(t * 0.9 + i) * 22;
        ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + s * 1.2); ctx.bezierCurveTo(x - 10, y + s * 1.6, x + 10, y + s * 2, x, y + s * 2.5); ctx.stroke();
        ctx.fillStyle = cols[i % cols.length]; ctx.beginPath(); ctx.ellipse(x, y, s, s * 1.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(x - s * 0.35, y - s * 0.45, s * 0.18, s * 0.3, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = cols[i % cols.length]; ctx.beginPath(); ctx.moveTo(x, y + s * 1.18); ctx.lineTo(x - 8, y + s * 1.32); ctx.lineTo(x + 8, y + s * 1.32); ctx.fill(); ctx.restore();
      }
    }
    if (kind === 'confetti' && front) {
      var cc = [P[3], P[4], '#ffd166', '#06d6a0', '#4cc9f0', '#f72585', '#ffffff'];
      for (i = 0; i < 70; i++) {
        var spd = 90 + rnd(i, 5) * 120; y = ((t * spd + rnd(i, 6) * (H + 100)) % (H + 100)) - 50; x = rnd(i, 7) * W + Math.sin(t * 2 + i) * 18; a = t * (2 + rnd(i, 8) * 4) + i;
        ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(1, Math.cos(a * 1.3)); ctx.fillStyle = cc[i % cc.length]; ctx.globalAlpha = 0.9; ctx.fillRect(-7, -4, 14, 8); ctx.restore();
      }
    }
    if (kind === 'petals' && front) {
      for (i = 0; i < 26; i++) {
        y = ((t * (45 + rnd(i, 9) * 40) + rnd(i, 10) * (H + 100)) % (H + 100)) - 50; x = rnd(i, 11) * W + Math.sin(t * 0.8 + i) * 50; a = Math.sin(t + i) * 1.2;
        ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = i % 3 ? P[4] : '#ffffff'; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.beginPath(); ctx.ellipse(3, 0, 8, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
    if (kind === 'shimmer' && front) {
      for (i = 0; i < 30; i++) { x = rnd(i, 12) * W; y = rnd(i, 13) * H; s = (Math.sin(t * 2.5 + i * 1.7) + 1) / 2; drawStar(ctx, x, y, 4 + s * 7, P[3], s * 0.9); }
    }
    if (kind === 'sparkle' && front) {
      for (i = 0; i < 26; i++) { x = rnd(i, 14) * W; y = rnd(i, 15) * H; s = (Math.sin(t * 2 + i * 2.1) + 1) / 2; drawStar(ctx, x, y, 5 + s * 9, i % 2 ? P[3] : '#ffffff', s * 0.85); }
    }
    if (kind === 'doves' && !front) {
      for (i = 0; i < 5; i++) { x = ((t * (40 + i * 8) + rnd(i, 16) * (W + 300)) % (W + 300)) - 150; y = H * (0.12 + rnd(i, 17) * 0.6) + Math.sin(t * 1.5 + i) * 20; emoji(ctx, '🕊️', x, y, 54 + rnd(i, 18) * 30, 0, 0.55); }
    }
    if (kind === 'rays' && !front) {
      ctx.save(); ctx.translate(W / 2, H * 0.17); ctx.rotate(t * 0.12);
      for (i = 0; i < 18; i++) { ctx.rotate(Math.PI * 2 / 18); ctx.fillStyle = 'rgba(255, 214, 102,' + (0.10 + 0.06 * Math.sin(t * 2 + i)) + ')'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-26, -W); ctx.lineTo(26, -W); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    }
    if (kind === 'bubbles' && !front) {
      for (i = 0; i < 22; i++) {
        s = 14 + rnd(i, 19) * 34; y = H + 60 - ((t * (35 + rnd(i, 20) * 40) + rnd(i, 21) * (H + 120)) % (H + 120)); x = rnd(i, 22) * W + Math.sin(t + i) * 26;
        ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = P[3]; ctx.lineWidth = 3; ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(x - s * 0.35, y - s * 0.35, s * 0.18, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
    if (kind === 'clouds' && !front) {
      for (i = 0; i < 4; i++) { x = ((t * (14 + i * 5) + rnd(i, 23) * (W + 400)) % (W + 400)) - 200; y = H * (0.08 + i * 0.22); cloud(ctx, x, y, 1 + rnd(i, 24) * 0.6); }
    }
    if (kind === 'snow' && front) {
      for (i = 0; i < 60; i++) { y = ((t * (40 + rnd(i, 25) * 60) + rnd(i, 26) * (H + 40)) % (H + 40)) - 20; x = rnd(i, 27) * W + Math.sin(t + i) * 20; s = 3 + rnd(i, 28) * 6; ctx.fillStyle = i % 5 ? 'rgba(255,255,255,.85)' : P[3]; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill(); }
    }
    if (kind === 'lights' && front) {
      var lc = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#f72585']; n = 14;
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 3; ctx.beginPath();
      for (i = 0; i <= n; i++) { x = i * W / n; y = 30 + Math.sin(i * Math.PI) * 0 + (i % 2 ? 28 : 12); if (!i) ctx.moveTo(x, y); else ctx.quadraticCurveTo(x - W / n / 2, y + 22, x, y); } ctx.stroke();
      for (i = 0; i < n; i++) { x = (i + 0.5) * W / n; y = 52; var on = (Math.sin(t * 3 + i * 1.3) + 1) / 2; ctx.shadowColor = lc[i % 5]; ctx.shadowBlur = 10 + on * 20; ctx.fillStyle = lc[i % 5]; ctx.globalAlpha = 0.45 + on * 0.55; ctx.beginPath(); ctx.ellipse(x, y, 9, 14, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    if (kind === 'caps' && !front) {
      for (i = 0; i < 7; i++) { var per = 4 + rnd(i, 29) * 2, ph = ((t + rnd(i, 30) * per) % per) / per; x = W * (0.1 + rnd(i, 31) * 0.8); y = H * 0.95 - Math.sin(ph * Math.PI) * H * (0.5 + rnd(i, 32) * 0.3); emoji(ctx, '🎓', x, y, 60 + rnd(i, 33) * 30, ph * 6, 0.8); }
    }
    if (kind === 'emoji' && !front) {
      var em = theme.emo || ['⭐'];
      for (i = 0; i < 14; i++) { y = ((t * (50 + rnd(i, 34) * 50) + rnd(i, 35) * (H + 160)) % (H + 160)) - 80; x = rnd(i, 36) * W; emoji(ctx, em[i % em.length], x, y, 44 + rnd(i, 37) * 30, Math.sin(t * 2 + i) * 0.4, 0.8); }
    }
    if (kind === 'stars' && front) {
      for (i = 0; i < 20; i++) { x = rnd(i, 38) * W; y = rnd(i, 39) * H; s = (Math.sin(t * 3 + i * 1.9) + 1) / 2; drawStar(ctx, x, y, 6 + s * 10, i % 2 ? P[3] : P[4], 0.3 + s * 0.7); }
    }
  }
  function drawStar(ctx, x, y, r, col, alpha) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.beginPath(); for (var k = 0; k < 8; k++) { var rr = k % 2 ? r * 0.28 : r, a = k * Math.PI / 4; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  function cloud(ctx, x, y, s) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.75)'; [[0, 0, 40], [40, -18, 52], [88, 0, 40], [44, 12, 44]].forEach(function (c) { ctx.beginPath(); ctx.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, Math.PI * 2); ctx.fill(); }); ctx.restore(); }

  function render(ctx, doc, t, photo) {
    var theme = THEMES.find(function (x) { return x.id === doc.theme; }) || THEMES[0], P = theme.pal[doc.pal] || theme.pal[0];
    var F = FORMATS.find(function (f) { return f[0] === doc.fmt; }) || FORMATS[0], W = F[2], H = F[3];
    var g = ctx.createLinearGradient(0, 0, W * 0.3, H); g.addColorStop(0, P[0]); g.addColorStop(1, P[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    theme.fx.forEach(function (k) { drawFx(ctx, k, t, W, H, P, theme, false); });
    // card panel
    var m = 70, pw = W - m * 2, ph = H - m * 2, pin = ease(t / 0.9);
    ctx.save(); ctx.globalAlpha = 0.72 * pin; ctx.fillStyle = (P[2] === '#ffffff' || P[2] === '#fff6e9' || P[2] === '#f8f1e7') ? 'rgba(0,0,0,.28)' : 'rgba(255,255,255,.62)'; roundRect(ctx, m, m, pw, ph, 36); ctx.fill(); ctx.restore();
    // border draws itself in
    var per = 2 * (pw + ph) - 8 * 18, bp = ease((t - 0.2) / 1.6);
    ctx.save(); ctx.strokeStyle = P[3]; ctx.lineWidth = 4; ctx.setLineDash([per * bp, per]); roundRect(ctx, m + 18, m + 18, pw - 36, ph - 36, 22); ctx.stroke();
    ctx.lineWidth = 1.5; ctx.setLineDash([per * bp, per]); roundRect(ctx, m + 30, m + 30, pw - 60, ph - 60, 16); ctx.stroke(); ctx.restore();
    var fam = FONTS[doc.font] ? FONTS[doc.font][0] : FONTS[0][0], script = doc.font === 0, maxW = pw - 140, unit = Math.min(W, H);
    var heroH = unit * 0.15, top = m + 60, bottom = H - m - (doc.credit ? 80 : 50);
    var contentH = heroH + words(true, 0) - 0;
    var hy = top + Math.max(0, (bottom - top - contentH) / 2) + heroH * 0.5, pop = ease((t - 0.3) / 0.7), bob = t > 1 ? Math.sin((t - 1) * 2.2) * 8 : 0;
    // hero
    if (photo) {
      var r = Math.min(W, H) * 0.12 * (0.6 + 0.4 * pop);
      ctx.save(); ctx.globalAlpha = pop; ctx.beginPath(); ctx.arc(W / 2, hy + bob, r, 0, Math.PI * 2); ctx.closePath(); ctx.save(); ctx.clip();
      var iw = photo.width, ih = photo.height, sc = Math.max(2 * r / iw, 2 * r / ih); ctx.drawImage(photo, W / 2 - iw * sc / 2, hy + bob - ih * sc / 2, iw * sc, ih * sc); ctx.restore();
      ctx.lineWidth = 8; ctx.strokeStyle = P[3]; ctx.stroke(); ctx.restore();
    } else emoji(ctx, theme.icon, W / 2, hy + bob, 150 * (0.4 + 0.6 * pop), Math.sin(t * 1.4) * 0.06, pop);
    words(false, hy + heroH * 0.5 + unit * 0.02);
    function words(measure, y0) {
    var y = y0;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    function line(text, font, size, colour, gap, k, opts) {
      if (!text) return;
      if (measure) { var fm = fitFont(ctx, text, font, (opts && opts.weight) || '400', size, maxW, (opts && opts.lines) || 2); y += fm.size + (fm.lines.length - 1) * fm.size * 1.08 + gap; return; }
      var f = fitFont(ctx, text, font, (opts && opts.weight) || '400', size, maxW, (opts && opts.lines) || 2);
      var appear = clamp((t - (0.9 + k * 0.28)) / 0.7), e2 = ease(appear);
      f.lines.forEach(function (ln, j) {
        y += f.size * (j ? 1.08 : 1);
        ctx.save(); ctx.globalAlpha = e2; ctx.font = ((opts && opts.weight) || '400') + ' ' + f.size + 'px ' + font;
        var dy = (1 - e2) * 34;
        if (opts && opts.shine && t > 2.6) { var sx = ((t - 2.6) * 380) % (W * 2) - W / 2, sg = ctx.createLinearGradient(sx - 160, 0, sx + 160, 0); sg.addColorStop(0, colour); sg.addColorStop(0.42, colour); sg.addColorStop(0.5, '#fff3c4'); sg.addColorStop(0.58, colour); sg.addColorStop(1, colour); ctx.fillStyle = sg; } else ctx.fillStyle = colour;
        if (opts && opts.glow) { ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; }
        ctx.fillText(ln, W / 2, y + dy); ctx.restore();
      });
      y += gap;
    }
    var big = unit * (script ? 0.135 : 0.1), story = doc.fmt === 'story' ? 1.12 : 1;
    line(doc.kicker, '"Playfair Display", Georgia, serif', unit * 0.048 * story, P[2], 28, 0, { lines: 2 });
    line(doc.title, fam, big * story, P[3], 22, 1, { lines: 2, shine: true, glow: true, weight: script ? '400' : '700' });
    line(doc.sub, '"Playfair Display", Georgia, serif', unit * 0.045 * story, P[2], 34, 2, { lines: 2 });
    // ornament
    if (!measure) { var oa = ease((t - 2.1) / 0.6), ow = 220 * oa;
      ctx.save(); ctx.strokeStyle = P[3]; ctx.lineWidth = 3; ctx.globalAlpha = oa; ctx.beginPath(); ctx.moveTo(W / 2 - ow, y); ctx.lineTo(W / 2 - 22, y); ctx.moveTo(W / 2 + 22, y); ctx.lineTo(W / 2 + ow, y); ctx.stroke(); drawStar(ctx, W / 2, y, 14, P[3], oa); ctx.restore(); }
    y += 34;
    var body = unit * 0.05 * story;
    line(doc.date, 'Georgia, serif', body * 1.05, P[2], 8, 3, { weight: '700', lines: 2 });
    line(doc.time, 'Georgia, serif', body, P[2], 22, 3.5, { lines: 1 });
    line(doc.place, 'Georgia, serif', body, P[2], 26, 4, { lines: 2 });
    line(doc.rsvp, 'Georgia, serif', body * 0.8, P[2], 0, 4.6, { lines: 3 });
    return y - y0;
    }
    theme.fx.forEach(function (k) { drawFx(ctx, k, t, W, H, P, theme, true); });
    if (doc.credit) { ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = P[2]; ctx.font = '22px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Made with The James NZ · thejamesnz.com', W / 2, H - m - 40); ctx.restore(); }
    return { W: W, H: H };
  }

  function useAnim(canvasRef, doc, photo, playing) {
    var startRef = useRef(performance.now());
    useEffect(function () { startRef.current = performance.now(); }, [doc.theme, doc.fmt]);
    useEffect(function () {
      var raf, cv = canvasRef.current; if (!cv) return;
      var F = FORMATS.find(function (f) { return f[0] === doc.fmt; }) || FORMATS[0]; cv.width = F[2]; cv.height = F[3];
      var ctx = cv.getContext('2d');
      function frame(now) { render(ctx, doc, playing ? (now - startRef.current) / 1000 : 6, photo); if (playing) raf = requestAnimationFrame(frame); }
      raf = requestAnimationFrame(frame);
      return function () { cancelAnimationFrame(raf); };
    }, [doc, photo, playing]);
    return function replay() { startRef.current = performance.now(); };
  }

  function pickMime() {
    var list = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    if (typeof MediaRecorder === 'undefined') return null;
    for (var i = 0; i < list.length; i++) if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(list[i])) return list[i];
    return '';
  }
  function slug(s) { return String(s || 'invitation').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'invitation'; }
  function download(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  function shareLink(doc) { var o = {}; ['theme', 'pal', 'font', 'fmt', 'credit'].concat(FIELDS.map(function (f) { return f[0]; })).forEach(function (k) { o[k] = doc[k]; }); return location.origin + location.pathname + '?p=design-studio#section=' + encodeURIComponent('x:design') + '&invite=' + enc(o); }

  function InviteStudio() {
    var st = JNZX.useStored('jnzx-invite', defaults('birthday')), doc = st[0], setDoc = st[1];
    var ph = useState(null), photo = ph[0], setPhoto = ph[1];
    var rc = useState(null), rec = rc[0], setRec = rc[1];
    var ms = useState(''), msg = ms[0], setMsg = ms[1];
    var cvRef = useRef(null);
    var replay = useAnim(cvRef, doc, photo, true);
    var theme = THEMES.find(function (x) { return x.id === doc.theme; }) || THEMES[0];
    function set(k, v) { var n = Object.assign({}, doc); n[k] = v; setDoc(n); }
    function chooseTheme(id) { var keepWords = FIELDS.some(function (f) { var old = (THEMES.find(function (x) { return x.id === doc.theme; }) || THEMES[0]).d[f[0]]; return doc[f[0]] !== old; }); var n = defaults(id); if (keepWords && window.confirm && !window.confirm('Use the sample words for this theme? (Cancel keeps your own words.)')) FIELDS.forEach(function (f) { n[f[0]] = doc[f[0]]; }); n.fmt = doc.fmt; n.credit = doc.credit; setDoc(n); }
    function onPhoto(e) { var f = e.target.files && e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { var im = new Image(); im.onload = function () { setPhoto(im); }; im.src = r.result; }; r.readAsDataURL(f); }
    function saveVideo() {
      var cv = cvRef.current, mime = pickMime();
      if (mime === null || !cv.captureStream) { setMsg('Sorry — this browser can’t record video. Try Chrome, Edge, Firefox or a recent Safari, or save a picture instead.'); return; }
      var stream = cv.captureStream(30), chunks = [], mr;
      try { mr = mime ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 }) : new MediaRecorder(stream); } catch (e) { setMsg('Video recording isn’t available here. Try saving a picture instead.'); return; }
      mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = function () {
        var type = mr.mimeType || mime || 'video/webm', ext = type.indexOf('mp4') >= 0 ? 'mp4' : 'webm', blob = new Blob(chunks, { type: type.split(';')[0] }), name = 'invitation-' + slug(doc.title) + '.' + ext;
        setRec(null);
        var file = typeof File !== 'undefined' ? new File([blob], name, { type: blob.type }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) { navigator.share({ files: [file], title: doc.title }).catch(function () { download(blob, name); }); }
        else download(blob, name);
        setMsg('🎬 Your ' + ext.toUpperCase() + ' video is ready (8 seconds).' + (ext === 'webm' ? ' WebM plays in most browsers; to post on Instagram, convert it to MP4 or use Chrome/Safari on a phone.' : ''));
      };
      replay(); mr.start(250); setRec(0); setMsg('');
      var t0 = Date.now(), iv = setInterval(function () { var p = Math.min(1, (Date.now() - t0) / 8000); setRec(p); if (p >= 1) { clearInterval(iv); mr.stop(); stream.getTracks().forEach(function (tr) { tr.stop(); }); } }, 200);
    }
    function savePng() { var cv = document.createElement('canvas'), d = cv.getContext('2d'); var F = FORMATS.find(function (f) { return f[0] === doc.fmt; }) || FORMATS[0]; cv.width = F[2]; cv.height = F[3]; render(d, doc, 6, photo); cv.toBlob(function (b) { download(b, 'invitation-' + slug(doc.title) + '.png'); }, 'image/png'); }
    function copyLink() { var url = shareLink(doc); if (navigator.share && /Android|iPhone|iPad/i.test(navigator.userAgent)) { navigator.share({ title: doc.title, text: doc.kicker + ' ' + doc.title, url: url }).catch(function () {}); return; } (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { setMsg('🔗 Link copied! Paste it in a message — your guests will see the moving invitation.' + (photo ? ' (Photos are not included in links.)' : '')); }, function () { window.prompt('Copy this link:', url); }); }
    return h('section', { className: 'jx-inv' },
      h('div', { className: 'jx-inv-themes' }, THEMES.map(function (t) { return h('button', { key: t.id, type: 'button', className: 'jx-inv-theme' + (t.id === doc.theme ? ' is-on' : ''), onClick: function () { chooseTheme(t.id); } }, h('span', { 'aria-hidden': true }, t.icon), t.name); })),
      h('div', { className: 'jx-inv-work' },
        h('div', { className: 'jx-inv-stage' },
          h('canvas', { ref: cvRef, className: 'jx-inv-canvas', role: 'img', 'aria-label': 'Animated invitation preview: ' + doc.kicker + ' ' + doc.title + ', ' + doc.date + ', ' + doc.place }),
          rec != null && h('div', { className: 'jx-inv-rec' }, h('span', null, '● Recording ' + Math.round(rec * 100) + '%'), h('i', { style: { width: (rec * 100) + '%' } }))),
        h('div', { className: 'jx-inv-form' },
          h('div', { className: 'jx-inv-row' },
            h('label', null, 'Colours', h('div', { className: 'jx-inv-pals' }, theme.pal.map(function (p, i) { return h('button', { key: i, type: 'button', 'aria-label': 'Colour set ' + (i + 1), className: 'jx-inv-pal' + (doc.pal === i ? ' is-on' : ''), style: { background: 'linear-gradient(135deg,' + p[0] + ' 0 45%,' + p[3] + ' 45% 70%,' + p[1] + ' 70%)' }, onClick: function () { set('pal', i); } }); }))),
            h('label', null, 'Lettering', h('select', { value: doc.font, onChange: function (e) { set('font', Number(e.target.value)); } }, FONTS.map(function (f, i) { return h('option', { key: i, value: i }, f[1]); }))),
            h('label', null, 'Shape', h('select', { value: doc.fmt, onChange: function (e) { set('fmt', e.target.value); } }, FORMATS.map(function (f) { return h('option', { key: f[0], value: f[0] }, f[1]); })))),
          FIELDS.map(function (f) { return h('label', { key: f[0], className: 'jx-inv-field' }, f[1], f[0] === 'rsvp' ? h('textarea', { rows: 2, value: doc[f[0]] || '', maxLength: 140, onChange: function (e) { set(f[0], e.target.value); } }) : h('input', { type: 'text', value: doc[f[0]] || '', maxLength: f[0] === 'title' ? 48 : 80, onChange: function (e) { set(f[0], e.target.value); } })); }),
          h('div', { className: 'jx-inv-row' },
            h('label', { className: 'jx-inv-file' }, '📷 Add a photo (optional)', h('input', { type: 'file', accept: 'image/*', onChange: onPhoto })),
            photo && h('button', { type: 'button', className: 'secondary', onClick: function () { setPhoto(null); } }, 'Remove photo'),
            h('label', { className: 'jx-inv-check' }, h('input', { type: 'checkbox', checked: !!doc.credit, onChange: function (e) { set('credit', e.target.checked); } }), ' Small “Made with The James NZ” line')),
          h('div', { className: 'jx-inv-btns' },
            h('button', { type: 'button', className: 'secondary', onClick: replay }, '▶ Replay'),
            h('button', { type: 'button', className: 'primary', onClick: saveVideo, disabled: rec != null }, rec != null ? 'Recording…' : '🎬 Save video'),
            h('button', { type: 'button', className: 'secondary', onClick: savePng }, '🖼️ Save picture'),
            h('button', { type: 'button', className: 'secondary', onClick: copyLink }, '🔗 Share link'),
            h('button', { type: 'button', className: 'secondary', onClick: function () { setDoc(defaults(doc.theme)); setPhoto(null); } }, '↺ Reset words')),
          msg && h('p', { className: 'jx-inv-msg', role: 'status' }, msg),
          h('p', { className: 'small-note' }, 'Your invitation is saved on this device. Videos are 8 seconds long — perfect for Messenger, WhatsApp, Instagram stories and email.'))));
  }

  function InviteViewer(props) {
    var cvRef = useRef(null), doc = props.doc;
    var replay = useAnim(cvRef, doc, null, true);
    return h('section', { className: 'jx-inv jx-inv-view' },
      h('canvas', { ref: cvRef, className: 'jx-inv-canvas', role: 'img', 'aria-label': doc.kicker + ' ' + doc.title + '. ' + doc.sub + '. ' + doc.date + ' ' + doc.time + '. ' + doc.place + '. ' + doc.rsvp }),
      h('div', { className: 'jx-inv-btns' }, h('button', { type: 'button', className: 'secondary', onClick: replay }, '▶ Play again'), h('button', { type: 'button', className: 'primary', onClick: props.onMake }, '✨ Make your own invitation')));
  }
  JNZX.InviteStudio = InviteStudio;
  JNZX.InviteViewer = InviteViewer;
  JNZX.inviteFromLink = function () { var s = hashParam('invite'); if (!s) return null; var o = dec(s); if (!o || !o.title) return null; var base = defaults(o.theme); FIELDS.forEach(function (f) { if (typeof o[f[0]] === 'string') base[f[0]] = o[f[0]].slice(0, 160); }); ['pal', 'font'].forEach(function (k) { if (typeof o[k] === 'number') base[k] = o[k]; }); if (FORMATS.some(function (f) { return f[0] === o.fmt; })) base.fmt = o.fmt; base.credit = o.credit !== false; return base; };
  JNZX._invite = { THEMES: THEMES, render: render, enc: enc, dec: dec };
})();
