/* The James NZ — Learning › Little Learners › Colouring & activities (November 2026):
   tap-to-colour pages, colour-by-number, mandalas, dot-to-dot and mazes.
   Everything is drawn here as SVG, so it can be coloured on screen, saved as a picture or printed. */
(function () {
  'use strict';
  var R = import_react, h = jH, useState = R.useState, useEffect = R.useEffect, useRef = R.useRef, Frag = R.Fragment;

  // ---- colour key (used by colour-by-number) ----
  var KEY = [null, ['#e63946', 'Red'], ['#f4a261', 'Orange'], ['#ffd166', 'Yellow'], ['#57cc99', 'Green'], ['#2d6a4f', 'Dark green'], ['#a8dcf0', 'Sky blue'], ['#3a86ff', 'Blue'], ['#9b5de5', 'Purple'], ['#f7a8c8', 'Pink'], ['#9c6644', 'Brown'], ['#b8bec4', 'Grey'], ['#343a40', 'Black'], ['#ffffff', 'White'], ['#ffdcb5', 'Peach']];
  var PALETTE = KEY.slice(1).map(function (k) { return k[0]; }).concat(['#ff7eb6', '#00b4d8', '#c9f27b', '#7f4f24', '#ffe5ec', '#6a4c93']);

  // ---- tiny drawing helpers: [tag, attrs, colourNumber, labelPos?] ----
  function C(cx, cy, r, n, lab) { return ['circle', { cx: cx, cy: cy, r: r }, n, lab]; }
  function E(cx, cy, rx, ry, n, lab) { return ['ellipse', { cx: cx, cy: cy, rx: rx, ry: ry }, n, lab]; }
  function Q(x, y, w, hh, n, lab, rx) { return ['rect', { x: x, y: y, width: w, height: hh, rx: rx || 0 }, n, lab]; }
  function P(d, n, lab) { return ['path', { d: d }, n, lab]; }
  function L(d) { return ['line', { d: d }]; }
  function pt(cx, cy, r, a) { return [Math.round((cx + r * Math.cos(a)) * 10) / 10, Math.round((cy + r * Math.sin(a)) * 10) / 10]; }
  function STAR(cx, cy, r, n, k) { var s = []; for (var i = 0; i < 10; i++) { var p = pt(cx, cy, i % 2 ? r * (k || 0.45) : r, -Math.PI / 2 + i * Math.PI / 5); s.push(p.join(' ')); } return P('M' + s.join(' L') + ' Z', n, [cx, cy + 2]); }
  function HEX(cx, cy, r, n) { var s = []; for (var i = 0; i < 6; i++) s.push(pt(cx, cy, r, i * Math.PI / 3).join(' ')); return P('M' + s.join(' L') + ' Z', n, [cx, cy]); }
  function ARC(cx, cy, r1, r2, n) { return P('M' + (cx - r2) + ' ' + cy + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + (cx + r2) + ' ' + cy + ' L' + (cx + r1) + ' ' + cy + ' A' + r1 + ' ' + r1 + ' 0 0 0 ' + (cx - r1) + ' ' + cy + ' Z', n, [cx, cy - (r1 + r2) / 2]); }
  function LEAF(x, y, len, ang, n) { var a = ang * Math.PI / 180, tip = [x + len * Math.cos(a), y + len * Math.sin(a)], m = [(x + tip[0]) / 2, (y + tip[1]) / 2], o = len * 0.35, nx = -Math.sin(a) * o, ny = Math.cos(a) * o; return P('M' + x + ' ' + y + ' Q' + (m[0] + nx) + ' ' + (m[1] + ny) + ' ' + tip[0] + ' ' + tip[1] + ' Q' + (m[0] - nx) + ' ' + (m[1] - ny) + ' ' + x + ' ' + y + ' Z', n, m); }
  function FLUFF(list, n, c0) { return list.map(function (c) { var dx = c[0] - c0[0], dy = c[1] - c0[1], d = Math.sqrt(dx * dx + dy * dy) || 1; return C(c[0], c[1], c[2], n, d < c0[2] + c[2] * 0.2 ? [c[0] + dx / d * c[2] * 0.6, c[1] + dy / d * c[2] * 0.6] : null); }); }
  function CLOUD(x, y, s) { return [C(x, y, 22 * s, 13), C(x + 28 * s, y - 10 * s, 28 * s, 13), C(x + 58 * s, y, 22 * s, 13)]; }
  function BG(n, lab) { return Q(0, 0, 400, 400, n, lab || [22, 24]); }

  // ---- colouring pages ----
  var PAGES = [
    { id: 'kiwi', name: 'Kiwi at night', theme: 'Aotearoa', s: [Q(0, 0, 400, 280, 8, [24, 24]), C(70, 70, 32, 3), STAR(170, 50, 14, 3), STAR(250, 90, 10, 3), STAR(340, 40, 12, 3), Q(0, 280, 400, 120, 4, [24, 380]), P('M0 285 Q90 215 190 285 Z', 5), P('M30 300 L40 270 L48 300 L58 268 L64 300 Z', 5), P('M330 300 L340 268 L348 300 L358 272 L366 300 Z', 5), Q(150, 318, 12, 40, 3), Q(205, 318, 12, 40, 3), E(156, 360, 20, 6, 3), E(211, 360, 20, 6, 3), E(185, 250, 105, 78, 10), C(285, 205, 38, 10), P('M318 214 Q352 250 366 300 L358 303 Q340 258 310 224 Z', 14), C(296, 196, 6, 12)] },
    { id: 'sheep', name: 'Woolly sheep', theme: 'Aotearoa', s: [Q(0, 0, 400, 250, 6, [24, 24]), C(340, 60, 36, 3)].concat(CLOUD(60, 80, 1), [Q(0, 250, 400, 150, 4, [24, 380]), Q(0, 222, 400, 10, 10, [380, 228]), Q(0, 252, 400, 10, 10, [380, 258]), Q(20, 205, 14, 80, 10), Q(350, 205, 14, 80, 10), Q(150, 290, 14, 55, 12), Q(185, 295, 14, 55, 12), Q(230, 295, 14, 55, 12), Q(262, 290, 14, 55, 12)], FLUFF([[150, 240, 40], [190, 215, 45], [240, 215, 45], [275, 245, 40], [240, 275, 40], [190, 280, 40]], 13, [210, 245, 50]), [C(210, 245, 50, 13), E(76, 205, 14, 7, 12), E(144, 205, 14, 7, 12), E(110, 225, 28, 36, 12), C(100, 220, 5, 13), C(120, 220, 5, 13)]) },
    { id: 'fish', name: 'Under the sea', theme: 'Sea', s: [Q(0, 0, 400, 330, 6, [24, 24]), P('M0 330 Q100 310 200 330 T400 330 L400 400 L0 400 Z', 3, [24, 385]), P('M60 340 Q40 290 62 250 Q80 210 60 170 L72 168 Q92 212 74 252 Q54 292 74 338 Z', 5), P('M330 340 Q310 290 332 250 Q350 210 330 170 L342 168 Q362 212 344 252 Q324 292 344 338 Z', 4), P('M170 112 Q210 70 250 118 Z', 1), P('M190 225 Q210 260 235 222 Z', 1, [212, 242]), P('M290 170 L350 120 L340 170 L350 220 Z', 1), E(200, 170, 95, 60, 2), P('M170 115 Q155 170 170 225 L190 228 Q176 170 190 112 Z', 3), C(140, 155, 14, 13, [146, 145]), C(137, 156, 6, 12), L('M108 182 Q120 190 130 182'), C(110, 90, 10, 13), C(95, 60, 7, 13), C(118, 35, 5, 13), STAR(270, 360, 28, 2, 0.5)] },
    { id: 'turtle', name: 'Sea turtle', theme: 'Sea', s: [BG(7), E(120, 140, 30, 22, 4), E(280, 140, 30, 22, 4), E(120, 285, 30, 22, 4), E(280, 285, 30, 22, 4), P('M188 325 L200 362 L212 325 Z', 4), C(200, 80, 30, 4), C(190, 72, 4, 12), C(210, 72, 4, 12), E(200, 210, 100, 120, 5, [200, 312]), HEX(200, 210, 30, 3), HEX(200, 150, 26, 2), HEX(200, 270, 26, 2), HEX(148, 180, 26, 2), HEX(252, 180, 26, 2), HEX(148, 240, 26, 2), HEX(252, 240, 26, 2), C(340, 60, 10, 13), C(360, 30, 6, 13), C(60, 350, 8, 13)] },
    { id: 'car', name: 'Road trip', theme: 'On the go', s: [Q(0, 0, 400, 240, 6, [24, 24]), C(70, 60, 34, 3)].concat(CLOUD(230, 70, 0.9), [Q(0, 240, 400, 60, 4, [24, 258]), Q(0, 300, 400, 100, 11, [24, 385]), Q(30, 345, 60, 8, 13), Q(170, 345, 60, 8, 13), Q(310, 345, 60, 8, 13), P('M70 300 L70 250 Q72 236 90 234 L130 232 L165 185 Q172 178 185 178 L270 178 Q284 178 292 188 L325 232 L345 236 Q360 240 360 256 L360 300 Z', 1, [200, 268]), P('M140 232 L172 192 L218 192 L218 232 Z', 6), P('M230 192 L268 192 Q276 192 280 198 L304 232 L230 232 Z', 6), L('M224 238 L224 296'), E(352, 262, 7, 10, 3), Q(70, 255, 10, 16, 2), C(130, 305, 32, 12, [104, 316]), C(295, 305, 32, 12, [269, 316]), C(130, 305, 13, 11), C(295, 305, 13, 11)]) },
    { id: 'rocket', name: 'Space rocket', theme: 'On the go', s: [BG(8), STAR(60, 60, 14, 3), STAR(120, 200, 10, 3), STAR(340, 230, 12, 3), STAR(300, 360, 10, 3), C(320, 90, 40, 2), C(305, 80, 8, 10), C(334, 104, 6, 10), C(80, 320, 30, 11), P('M150 230 L110 300 L150 290 Z', 1), P('M250 230 L290 300 L250 290 Z', 1), P('M165 290 Q200 380 235 290 Z', 2, [200, 327]), P('M182 290 Q200 345 218 290 Z', 3), P('M200 60 Q250 110 250 200 L250 290 L150 290 L150 200 Q150 110 200 60 Z', 13, [200, 255]), P('M200 60 Q232 92 242 130 L158 130 Q168 92 200 60 Z', 1), C(200, 185, 32, 11, [200, 156]), C(200, 185, 26, 6)] },
    { id: 'boat', name: 'Sailing boat', theme: 'On the go', s: [Q(0, 0, 400, 260, 6, [24, 24]), C(80, 70, 34, 3)].concat(CLOUD(270, 110, 0.8), [Q(0, 260, 400, 140, 7, [24, 385]), Q(196, 60, 8, 210, 10, [200, 262]), P('M190 70 L190 255 L90 255 Z', 13, [165, 210]), P('M210 80 L210 255 L300 255 Z', 3, [235, 210]), P('M204 60 L240 70 L204 82 Z', 1), P('M90 270 L310 270 L280 320 L120 320 Z', 1), L('M30 350 q20 -12 40 0 q20 -12 40 0'), L('M250 360 q20 -12 40 0 q20 -12 40 0'), L('M300 50 q10 -10 20 0 q10 -10 20 0')]) },
    { id: 'house', name: 'Our house', theme: 'Home & family', s: [Q(0, 0, 400, 260, 6, [24, 24]), C(340, 60, 34, 3), Q(0, 260, 400, 140, 4, [24, 380]), Q(250, 95, 26, 50, 10), P('M90 170 L200 80 L310 170 Z', 1), Q(110, 170, 180, 140, 9, [150, 290]), P('M180 310 L180 245 Q200 225 220 245 L220 310 Z', 10), C(212, 280, 3, 3), Q(128, 195, 40, 38, 6), Q(232, 195, 40, 38, 6), L('M148 195 L148 233 M128 214 L168 214 M252 195 L252 233 M232 214 L272 214'), P('M180 310 L220 310 L250 400 L150 400 Z', 11), Q(40, 200, 20, 90, 10), C(50, 180, 42, 5), C(130, 330, 8, 1), C(275, 330, 8, 8), C(350, 320, 8, 3)] },
    { id: 'teddy', name: 'Teddy bear', theme: 'Home & family', s: [BG(9), C(130, 90, 32, 10, [130, 64]), C(270, 90, 32, 10, [270, 64]), C(130, 90, 16, 14), C(270, 90, 16, 14), E(110, 260, 28, 55, 10), E(290, 260, 28, 55, 10), E(150, 340, 38, 40, 10, [120, 345]), E(250, 340, 38, 40, 10, [280, 345]), E(200, 270, 85, 95, 10, [138, 228]), E(200, 285, 50, 60, 14), E(150, 350, 20, 22, 14), E(250, 350, 20, 22, 14), C(200, 150, 80, 10, [200, 100]), E(200, 180, 34, 26, 14, [200, 194]), E(200, 168, 12, 8, 12), C(172, 135, 8, 12), C(228, 135, 8, 12), P('M200 236 L172 222 L172 250 Z', 1), P('M200 236 L228 222 L228 250 Z', 1), C(200, 236, 7, 1)] },
    { id: 'cat', name: 'Cuddly cat', theme: 'Home & family', s: [BG(6), Q(0, 340, 400, 60, 10, [24, 385]), P('M270 330 Q350 330 340 250 Q335 220 350 210 L360 218 Q348 230 352 255 Q362 345 270 345 Z', 2, [345, 290]), E(200, 290, 85, 80, 2), P('M130 110 L145 40 L185 85 Z', 2, [150, 56]), P('M270 110 L255 40 L215 85 Z', 2, [250, 56]), P('M145 95 L150 60 L172 85 Z', 9), P('M255 95 L250 60 L228 85 Z', 9), C(200, 140, 75, 2, [200, 100]), E(170, 130, 10, 14, 4, [170, 120]), E(230, 130, 10, 14, 4, [230, 120]), E(170, 134, 4, 9, 12), E(230, 134, 4, 9, 12), P('M192 158 L208 158 L200 168 Z', 9), L('M150 165 L110 158 M150 172 L110 178 M250 165 L290 158 M250 172 L290 178 M200 168 Q190 182 180 176 M200 168 Q210 182 220 176'), E(165, 360, 24, 14, 13), E(235, 360, 24, 14, 13)] },
    { id: 'flowers', name: 'Flower garden', theme: 'Nature', s: [Q(0, 0, 400, 280, 6, [24, 24]), C(345, 55, 30, 3), Q(0, 280, 400, 120, 4, [24, 380])].concat([[100, 170, 1], [200, 130, 8], [300, 180, 9]].reduce(function (out, f) { var x = f[0], y = f[1]; out.push(Q(x - 4, y, 8, 290 - y, 5), LEAF(x, 250, 40, f[0] < 200 ? 200 : -20, 4)); for (var i = 0; i < 6; i++) { var p = pt(x, y, 30, i * Math.PI / 3); out.push(C(p[0], p[1], 22, f[2])); } out.push(C(x, y, 20, 3)); return out; }, []), [C(60, 330, 7, 1), C(150, 350, 7, 8), C(250, 340, 7, 9), C(350, 355, 7, 3)]) },
    { id: 'butterfly', name: 'Butterfly', theme: 'Nature', s: [BG(4), P('M200 200 Q120 60 60 110 Q30 170 200 200 Z', 8), P('M200 200 Q280 60 340 110 Q370 170 200 200 Z', 8), P('M200 205 Q110 230 110 300 Q150 340 200 210 Z', 9, [132, 258]), P('M200 205 Q290 230 290 300 Q250 340 200 210 Z', 9, [268, 258]), C(110, 132, 16, 3), C(290, 132, 16, 3), C(150, 285, 12, 2), C(250, 285, 12, 2), E(200, 215, 12, 70, 10), C(200, 140, 16, 10), L('M195 128 Q180 95 165 85 M205 128 Q220 95 235 85'), C(165, 85, 5, 12), C(235, 85, 5, 12)] },
    { id: 'rainbow', name: 'Rainbow day', theme: 'Nature', s: [BG(6), C(60, 60, 30, 3), ARC(200, 320, 150, 170, 1), ARC(200, 320, 130, 150, 2), ARC(200, 320, 110, 130, 3), ARC(200, 320, 90, 110, 4), ARC(200, 320, 70, 90, 7), ARC(200, 320, 50, 70, 8), Q(0, 320, 400, 80, 4, [200, 370])].concat(CLOUD(10, 320, 1.1), CLOUD(330, 320, 1.1)) },
    { id: 'icecream', name: 'Ice cream', theme: 'Yummy', s: [BG(6), P('M140 200 L200 380 L260 200 Z', 2, [200, 290]), L('M160 220 L240 220 M170 250 L230 250 M180 280 L220 280 M190 310 L210 310'), C(200, 200, 62, 9), C(200, 130, 55, 10), P('M150 150 Q160 185 170 160 Q185 190 200 165 Q215 192 230 160 Q240 185 250 150 Z', 13), C(205, 66, 14, 1), L('M207 54 Q212 36 226 30'), Q(178, 112, 5, 14, 3, null, 2), Q(214, 104, 5, 14, 7, null, 2), Q(196, 124, 5, 14, 4, null, 2), Q(230, 126, 5, 14, 1, null, 2)] },
    { id: 'xmas-tree', name: 'Christmas tree', theme: 'Christmas', s: [BG(6), Q(0, 330, 400, 70, 11, [24, 385]), Q(180, 300, 40, 40, 10), P('M200 180 L80 305 L320 305 Z', 5, [205, 292]), P('M200 120 L100 240 L300 240 Z', 5), P('M200 60 L120 170 L280 170 Z', 5), L('M130 280 Q200 300 270 270 M150 215 Q200 232 250 205'), C(170, 150, 9, 1), C(230, 215, 10, 7), C(150, 270, 10, 8), C(255, 282, 10, 1), C(195, 255, 9, 3), STAR(200, 58, 26, 3), Q(55, 300, 60, 50, 1, [70, 312]), Q(81, 300, 8, 50, 3), Q(55, 321, 60, 8, 3), Q(285, 310, 70, 40, 7, [300, 322]), Q(316, 310, 8, 40, 13), Q(285, 326, 70, 8, 13)] },
    { id: 'xmas-beach', name: 'Kiwi Christmas at the beach', theme: 'Christmas', s: [Q(0, 0, 400, 200, 6, [24, 24]), C(320, 60, 36, 3), Q(0, 200, 400, 60, 7, [24, 230]), Q(0, 260, 400, 140, 14, [24, 385]), Q(118, 150, 6, 170, 10, [121, 300]), P('M40 160 Q121 70 202 160 Z', 1, [70, 145]), P('M100 160 Q121 85 142 160 Z', 13), E(80, 340, 14, 28, 8), E(118, 346, 14, 28, 8), P('M240 330 Q280 250 330 300 L320 330 Z', 1), Q(232, 325, 100, 16, 13, null, 8), C(332, 296, 10, 13), Q(300, 230, 50, 40, 9, [312, 242]), Q(321, 230, 8, 40, 3), L('M30 220 q15 -8 30 0 q15 -8 30 0 M240 215 q15 -8 30 0 q15 -8 30 0')] },
    { id: 'church', name: 'Our church', theme: 'Faith', s: [Q(0, 0, 400, 300, 6, [24, 24]), Q(0, 300, 400, 100, 4, [24, 380]), Q(196, 10, 8, 32, 3), Q(186, 18, 28, 8, 3), P('M165 90 L200 40 L235 90 Z', 1), Q(170, 90, 60, 120, 13, [200, 182]), C(200, 140, 14, 8), P('M95 210 L170 160 L170 210 Z', 1), P('M230 160 L305 210 L230 210 Z', 1), Q(100, 210, 200, 100, 13, [160, 232]), P('M180 310 L180 260 Q200 235 220 260 L220 310 Z', 10), P('M120 290 L120 245 Q132 230 144 245 L144 290 Z', 6), P('M256 290 L256 245 Q268 230 280 245 L280 290 Z', 6), C(50, 250, 30, 5), Q(45, 270, 10, 35, 10), C(350, 250, 30, 5), Q(345, 270, 10, 35, 10)] },
    { id: 'dove', name: 'Peace dove', theme: 'Faith', s: [BG(6)].concat(CLOUD(40, 320, 1), CLOUD(260, 340, 0.9), [P('M100 220 L40 190 L50 240 Z', 13), P('M90 220 Q150 160 250 180 Q300 185 330 160 Q345 175 322 202 Q290 240 220 250 Q140 260 90 220 Z', 13), P('M180 190 Q200 90 290 60 Q270 140 240 190 Z', 13), P('M340 162 L364 172 L340 180 Z', 2), C(326, 167, 3, 12), L('M336 182 Q330 230 300 262'), LEAF(332, 205, 26, 20, 4), LEAF(326, 225, 26, 160, 4), LEAF(316, 242, 26, 30, 4), LEAF(306, 255, 24, 150, 5)]) }
  ];
  // ---- mandalas (generated) ----
  function mandala(id, name, N, set) {
    var s = [BG(set[0])], cx = 200, cy = 200;
    function petal(a, w, r0, r1, n) { var b1 = pt(cx, cy, r0, a - w), b2 = pt(cx, cy, r0, a + w), c1 = pt(cx, cy, (r0 + r1) / 2, a - w * 1.15), c2 = pt(cx, cy, (r0 + r1) / 2, a + w * 1.15), tp = pt(cx, cy, r1, a); return P('M' + b1.join(' ') + ' Q' + c1.join(' ') + ' ' + tp.join(' ') + ' Q' + c2.join(' ') + ' ' + b2.join(' ') + ' Z', n, pt(cx, cy, (r0 + r1) / 2 + 12, a)); }
    var st = Math.PI * 2 / N, i;
    for (i = 0; i < N; i++) s.push(petal(-Math.PI / 2 + i * st, st * 0.42, 118, 188, set[1 + (i % 2)]));
    s.push(C(cx, cy, 125, set[3], pt(cx, cy, 116, -Math.PI / 2 + st / 2)));
    for (i = 0; i < N; i++) s.push(petal(-Math.PI / 2 + i * st, st * 0.38, 55, 118, set[4]));
    for (i = 0; i < N; i++) { var d = pt(cx, cy, 96, -Math.PI / 2 + st / 2 + i * st); s.push(C(d[0], d[1], 7, set[5])); }
    var M = Math.max(4, Math.round(N / 2)), st2 = Math.PI * 2 / M;
    s.push(C(cx, cy, 55, set[6], pt(cx, cy, 44, -Math.PI / 2 + st2 / 2)));
    for (i = 0; i < M; i++) s.push(petal(-Math.PI / 2 + i * st2, st2 * 0.36, 18, 52, set[7]));
    s.push(C(cx, cy, 20, set[8]));
    return { id: id, name: name, theme: 'Mandalas', s: s, older: true };
  }
  [['m6', 'Mandala · sun flower', 6, [6, 2, 3, 1, 3, 8, 9, 1, 3]], ['m8', 'Mandala · star bloom', 8, [13, 8, 9, 6, 7, 3, 3, 8, 1]], ['m10', 'Mandala · rose window', 10, [9, 1, 2, 3, 4, 7, 6, 2, 3]], ['m12', 'Mandala · koru garden', 12, [13, 4, 5, 3, 4, 1, 6, 5, 3]], ['m16', 'Mandala · fireworks', 16, [12, 1, 3, 8, 2, 13, 9, 7, 3]], ['m9', 'Mandala · ocean', 9, [6, 7, 6, 13, 7, 3, 4, 7, 3]]].forEach(function (m) { PAGES.push(mandala(m[0], m[1], m[2], m[3])); });

  // ---- dot-to-dot ----
  function starPts() { var a = []; for (var i = 0; i < 10; i++) a.push(pt(200, 205, i % 2 ? 72 : 172, -Math.PI / 2 + i * Math.PI / 5)); return a; }
  function heartPts() { var a = []; for (var i = 0; i < 20; i++) { var t = Math.PI + i * Math.PI * 2 / 20, s = Math.sin(t); a.push([Math.round(200 + 10 * 16 * s * s * s), Math.round(185 - 10 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)))]); } return a; }
  var DOTS = [
    { id: 'star', name: 'A shining star', emoji: '⭐', fill: '#ffd166', p: starPts() },
    { id: 'heart', name: 'A big heart', emoji: '❤️', fill: '#f7a8c8', p: heartPts() },
    { id: 'house', name: 'A house', emoji: '🏠', fill: '#ffdcb5', p: [[100, 350], [100, 200], [200, 100], [250, 145], [250, 110], [275, 110], [275, 168], [300, 200], [300, 350], [230, 350], [230, 280], [170, 280], [170, 350]] },
    { id: 'tree', name: 'A Christmas tree', emoji: '🎄', fill: '#57cc99', p: [[200, 40], [250, 120], [225, 120], [280, 200], [250, 200], [320, 290], [220, 290], [220, 350], [180, 350], [180, 290], [80, 290], [150, 200], [120, 200], [175, 120], [150, 120]] },
    { id: 'fish', name: 'A fish', emoji: '🐟', fill: '#f4a261', p: [[60, 200], [110, 140], [180, 110], [250, 120], [300, 160], [340, 110], [350, 200], [340, 290], [300, 240], [250, 280], [180, 290], [110, 260]] },
    { id: 'boat', name: 'A sailing boat', emoji: '⛵', fill: '#a8dcf0', p: [[200, 40], [290, 240], [210, 240], [210, 265], [330, 265], [290, 320], [110, 320], [70, 265], [190, 265], [190, 240], [100, 240]] },
    { id: 'rocket', name: 'A rocket', emoji: '🚀', fill: '#e8e8f0', p: [[200, 40], [240, 90], [255, 160], [255, 260], [300, 320], [255, 300], [230, 330], [170, 330], [145, 300], [100, 320], [145, 260], [145, 160], [160, 90]] },
    { id: 'kiwi', name: 'A kiwi bird', emoji: '🥝', fill: '#c49a6c', p: [[60, 240], [80, 180], [140, 145], [220, 140], [270, 150], [305, 140], [330, 160], [335, 185], [380, 290], [370, 292], [318, 205], [300, 230], [280, 280], [240, 305], [235, 350], [255, 356], [215, 356], [215, 312], [170, 316], [165, 352], [182, 358], [142, 358], [148, 312], [100, 295]] },
    { id: 'butterfly', name: 'A butterfly', emoji: '🦋', fill: '#c9a7f0', p: [[200, 120], [150, 60], [80, 70], [60, 130], [110, 190], [70, 250], [100, 310], [160, 290], [200, 230], [240, 290], [300, 310], [330, 250], [290, 190], [340, 130], [320, 70], [250, 60]] }
  ];

  // ---- mazes ----
  var MAZE_THEMES = [['🥝', '🥚', 'Help the kiwi find its egg'], ['🎅', '🎁', 'Help Santa reach the present'], ['🚀', '🌙', 'Fly the rocket to the moon'], ['🐟', '🐚', 'Swim the fish to the shell'], ['🐑', '🌾', 'Lead the sheep to the grass']];
  var MAZE_SIZES = [['Easy', 6], ['Medium', 10], ['Hard', 14], ['Tricky', 20]];
  function makeMaze(n) {
    var cells = [], i, stack = [0], seen = { 0: 1 };
    for (i = 0; i < n * n; i++) cells.push({ n: 1, e: 1, s: 1, w: 1 });
    while (stack.length) {
      var c = stack[stack.length - 1], x = c % n, y = Math.floor(c / n), nb = [];
      if (y > 0 && !seen[c - n]) nb.push(['n', c - n, 's']);
      if (x < n - 1 && !seen[c + 1]) nb.push(['e', c + 1, 'w']);
      if (y < n - 1 && !seen[c + n]) nb.push(['s', c + n, 'n']);
      if (x > 0 && !seen[c - 1]) nb.push(['w', c - 1, 'e']);
      if (!nb.length) { stack.pop(); continue; }
      var k = nb[Math.floor(Math.random() * nb.length)];
      cells[c][k[0]] = 0; cells[k[1]][k[2]] = 0; seen[k[1]] = 1; stack.push(k[1]);
    }
    return { n: n, cells: cells };
  }
  var MOVE = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
  function solveMaze(m) {
    var n = m.n, goal = n * n - 1, prev = { 0: -1 }, q = [0];
    while (q.length) { var c = q.shift(); if (c === goal) break; ['n', 'e', 's', 'w'].forEach(function (d) { if (m.cells[c][d]) return; var nx = c + MOVE[d][0] + MOVE[d][1] * n; if (!(nx in prev)) { prev[nx] = c; q.push(nx); } }); }
    var path = [], at = goal; while (at !== -1 && at !== undefined) { path.unshift(at); at = prev[at]; } return path;
  }

  // ---- print / save ----
  function svgText(svg) { var c = svg.cloneNode(true); c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', '1200'); c.setAttribute('height', '1200'); return new XMLSerializer().serializeToString(c); }
  function printSvg(svg, title, note) {
    var f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.appendChild(f);
    var d = f.contentWindow.document;
    d.open(); d.write('<!DOCTYPE html><html><head><title>' + title + '</title><style>@page{size:A4;margin:14mm}body{margin:0;font-family:Poppins,Arial,sans-serif;text-align:center;color:#222}h1{font-size:22pt;margin:0 0 6mm}svg{width:100%;height:auto;max-height:230mm}p{font-size:10pt;color:#555;margin:4mm 0 0}</style></head><body><h1>' + title + '</h1>' + svgText(svg) + '<p>' + (note || '') + ' · The James NZ · thejamesnz.com</p></body></html>'); d.close();
    setTimeout(function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) {} setTimeout(function () { f.remove(); }, 60000); }, 400);
  }
  function savePng(svg, name) {
    var img = new Image(), url = URL.createObjectURL(new Blob([svgText(svg)], { type: 'image/svg+xml' }));
    img.onload = function () { var cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1200; var x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1200, 1200); x.drawImage(img, 0, 0, 1200, 1200); URL.revokeObjectURL(url); cv.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'thejamesnz-' + name + '.png'; document.body.appendChild(a); a.click(); a.remove(); }, 'image/png'); };
    img.src = url;
  }

  // ---- shape renderer ----
  function shapeEl(sh, i, fill, onPick, extra) {
    var tag = sh[0], a = Object.assign({ key: i }, sh[1]);
    if (tag === 'line') return h('path', Object.assign(a, { fill: 'none', stroke: '#222', strokeWidth: 3, strokeLinecap: 'round', pointerEvents: 'none' }));
    Object.assign(a, { fill: fill || '#fff', stroke: '#222', strokeWidth: 3, strokeLinejoin: 'round', 'data-i': i, onClick: onPick ? function () { onPick(i); } : undefined, style: onPick ? { cursor: 'pointer' } : undefined }, extra || {});
    return h(tag, a);
  }
  function Thumb(props) {
    return h('svg', { viewBox: '0 0 400 400', 'aria-hidden': true, className: 'jx-cb-thumb' }, props.page.s.map(function (sh, i) { return sh[0] === 'line' ? shapeEl(sh, i) : h(sh[0], Object.assign({ key: i }, sh[1], { fill: props.fills && props.fills[i] || '#fff', stroke: '#222', strokeWidth: 5 })); }));
  }
  function Palette(props) {
    return h('div', { className: 'jx-cb-palette', role: 'radiogroup', 'aria-label': 'Colours' }, props.colours.map(function (c, i) {
      var lab = props.numbers ? String(i + 1) : '';
      return h('button', { key: c + i, type: 'button', role: 'radio', 'aria-checked': props.value === c, 'aria-label': props.numbers ? (i + 1) + ' ' + KEY[i + 1][1] : 'Colour ' + c, className: 'jx-cb-sw' + (props.value === c ? ' is-on' : ''), style: { background: c, color: (c === '#343a40' || c === '#2d6a4f' || c === '#3a86ff' || c === '#9b5de5' || c === '#9c6644' || c === '#e63946' || c === '#6a4c93' || c === '#7f4f24') ? '#fff' : '#222' }, onClick: function () { props.onChange(c); } }, lab);
    }));
  }

  // ---- colouring (free or by number) ----
  function Colouring(props) {
    var byNum = props.byNumber, list = PAGES.filter(function (p) { return props.mandala ? p.theme === 'Mandalas' : p.theme !== 'Mandalas'; });
    var store = JNZX.useStored(byNum ? 'jnzx-cbn-fills' : 'jnzx-colour-fills', {}), all = store[0], setAll = store[1];
    var pg = useState(list[0].id), pid = pg[0], setPid = pg[1];
    var co = useState(byNum ? KEY[1][0] : PALETTE[0]), colour = co[0], setColour = co[1];
    var hi = useState([]), hist = hi[0], setHist = hi[1];
    var lb = useState({}), labels = lb[0], setLabels = lb[1];
    var ok = useState(false), shown = ok[0], setShown = ok[1];
    var th = useState('All'), theme = th[0], setTheme = th[1];
    var svgRef = useRef(null);
    var page = list.find(function (p) { return p.id === pid; }) || list[0], fills = all[page.id] || {};
    useEffect(function () {
      setHist([]); setShown(false);
      if (!byNum) return;
      var t = setTimeout(function () {
        var svg = svgRef.current; if (!svg) return; var out = {};
        page.s.forEach(function (sh, i) { if (sh[0] === 'line') return; if (sh[3]) { out[i] = [sh[3][0], sh[3][1], 13]; return; } var el = svg.querySelector('[data-i="' + i + '"]'); if (!el) return; var b = el.getBBox(); out[i] = [b.x + b.width / 2, b.y + b.height / 2, Math.max(8, Math.min(15, Math.min(b.width, b.height) * 0.55))]; });
        setLabels(out);
      }, 30);
      return function () { clearTimeout(t); };
    }, [page.id]);
    function paint(i) { var prevF = fills[i]; setHist(hist.concat([[i, prevF]]).slice(-60)); var nf = Object.assign({}, fills); nf[i] = colour; var na = Object.assign({}, all); na[page.id] = nf; setAll(na); }
    function undo() { if (!hist.length) return; var last = hist[hist.length - 1], nf = Object.assign({}, fills); if (last[1]) nf[last[0]] = last[1]; else delete nf[last[0]]; var na = Object.assign({}, all); na[page.id] = nf; setAll(na); setHist(hist.slice(0, -1)); }
    function clear() { var na = Object.assign({}, all); delete na[page.id]; setAll(na); setHist([]); setShown(false); }
    var regions = page.s.map(function (sh, i) { return sh[0] === 'line' ? null : i; }).filter(function (x) { return x !== null; });
    var right = byNum ? regions.filter(function (i) { return (fills[i] || '').toLowerCase() === KEY[page.s[i][2]][0]; }).length : 0;
    var done = byNum && right === regions.length;
    var themes = ['All'].concat(Array.from(new Set(list.map(function (p) { return p.theme; }))));
    var shownList = list.filter(function (p) { return theme === 'All' || p.theme === theme; });
    var used = byNum ? Array.from(new Set(regions.map(function (i) { return page.s[i][2]; }))).sort(function (a, b) { return a - b; }) : [];
    return h('div', { className: 'jx-cb' },
      !props.mandala && themes.length > 2 && h(JNZX.Chips, { label: 'Theme', options: themes, value: theme, onChange: setTheme }),
      h('div', { className: 'jx-cb-pages' }, shownList.map(function (p) { return h('button', { key: p.id, type: 'button', className: 'jx-cb-page' + (p.id === page.id ? ' is-on' : ''), onClick: function () { setPid(p.id); }, 'aria-label': p.name }, h(Thumb, { page: p, fills: all[p.id] }), h('span', null, p.name)); })),
      h('div', { className: 'jx-cb-work' },
        h('div', { className: 'jx-cb-paper jx-keep-colour' },
          h('svg', { ref: svgRef, viewBox: '0 0 400 400', role: 'img', 'aria-label': page.name + ' — tap a shape to colour it' },
            page.s.map(function (sh, i) { return shapeEl(sh, i, shown ? KEY[sh[2]] && KEY[sh[2]][0] : fills[i], paint); }),
            byNum && !shown && Object.keys(labels).map(function (i) { var l = labels[i]; if (fills[i]) return null; return h('text', { key: 't' + i, x: l[0], y: l[1], fontSize: l[2], textAnchor: 'middle', dominantBaseline: 'central', fill: '#333', fontFamily: 'Poppins, Arial, sans-serif', fontWeight: 700, pointerEvents: 'none' }, page.s[i][2]); }))),
        h('div', { className: 'jx-cb-tools' },
          h('h3', null, page.name),
          byNum && h('div', { className: 'jx-cb-key' }, used.map(function (n) { return h('span', { key: n }, h('i', { style: { background: KEY[n][0] } }), n + ' ' + KEY[n][1]); })),
          h(Palette, { colours: byNum ? KEY.slice(1).map(function (k) { return k[0]; }) : PALETTE, value: colour, onChange: setColour, numbers: byNum }),
          byNum && h('p', { className: 'jx-cb-score' + (done ? ' is-done' : '') }, done ? '🎉 All ' + regions.length + ' shapes are the right colour. Well done!' : '✔️ ' + right + ' of ' + regions.length + ' shapes coloured correctly'),
          h('div', { className: 'jx-cb-btns' },
            h('button', { type: 'button', className: 'secondary', onClick: undo, disabled: !hist.length }, '↶ Undo'),
            h('button', { type: 'button', className: 'secondary', onClick: clear }, '🧽 Start again'),
            byNum && h('button', { type: 'button', className: 'secondary', onClick: function () { setShown(!shown); } }, shown ? '🙈 Hide answer' : '👀 Show answer'),
            h('button', { type: 'button', className: 'secondary', onClick: function () { savePng(svgRef.current, page.id); } }, '💾 Save picture'),
            h('button', { type: 'button', className: 'primary', onClick: function () { var c = svgRef.current.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('[data-i]'), function (el) { el.setAttribute('fill', '#fff'); }); if (byNum) { Object.keys(labels).forEach(function (i) { var l = labels[i], t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.setAttribute('x', l[0]); t.setAttribute('y', l[1] + l[2] * 0.35); t.setAttribute('font-size', l[2]); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-family', 'Arial'); t.setAttribute('font-weight', '700'); t.textContent = page.s[i][2]; c.appendChild(t); }); } printSvg(c, page.name, byNum ? 'Colour key: ' + used.map(function (n) { return n + ' ' + KEY[n][1]; }).join(' · ') : 'Colouring page'); } }, '🖨️ Print blank page')),
          h('p', { className: 'small-note' }, byNum ? 'Pick a numbered colour, then tap every shape with that number.' : 'Pick a colour, then tap a shape to fill it. Your colouring is saved on this device.'))));
  }

  // ---- dot-to-dot ----
  function DotToDot() {
    var dd = useState(DOTS[0].id), did = dd[0], setDid = dd[1];
    var nx = useState(0), next = nx[0], setNext = nx[1];
    var svgRef = useRef(null);
    var d = DOTS.find(function (x) { return x.id === did; }), pts = d.p, done = next >= pts.length + 1;
    useEffect(function () { setNext(0); }, [did]);
    function tap(i) { if (i === next || (next === pts.length && i === 0)) setNext(next + 1); }
    var drawn = pts.slice(0, Math.min(next, pts.length)).concat(next > pts.length ? [pts[0]] : []);
    return h('div', { className: 'jx-cb' },
      h('div', { className: 'jx-cb-pages' }, DOTS.map(function (x) { return h('button', { key: x.id, type: 'button', className: 'jx-cb-page jx-cb-dotcard' + (x.id === did ? ' is-on' : ''), onClick: function () { setDid(x.id); } }, h('b', { 'aria-hidden': true }, '•••'), h('span', null, x.p.length + ' dots')); })),
      h('div', { className: 'jx-cb-work' },
        h('div', { className: 'jx-cb-paper jx-keep-colour' },
          h('svg', { ref: svgRef, viewBox: '0 0 400 400', role: 'img', 'aria-label': 'Dot-to-dot puzzle with ' + pts.length + ' dots' },
            h('rect', { x: 0, y: 0, width: 400, height: 400, fill: '#fff' }),
            done && h('polygon', { points: pts.map(function (p) { return p.join(','); }).join(' '), fill: d.fill, stroke: 'none' }),
            drawn.length > 1 && h('polyline', { points: drawn.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: '#1d63d8', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' }),
            pts.map(function (p, i) { var isNext = i === next || (next === pts.length && i === 0); return h('g', { key: i, onClick: function () { tap(i); }, style: { cursor: 'pointer' } },
              h('circle', { cx: p[0], cy: p[1], r: 16, fill: 'transparent' }),
              h('circle', { cx: p[0], cy: p[1], r: isNext ? 7 : 5, fill: i < next ? '#1d63d8' : isNext ? '#e63946' : '#222' }),
              h('text', { x: p[0] + 9, y: p[1] - 9, fontSize: 13, fontFamily: 'Poppins, Arial, sans-serif', fontWeight: 700, fill: '#333' }, i + 1)); }))),
        h('div', { className: 'jx-cb-tools' },
          h('h3', null, done ? 'It’s ' + d.name.toLowerCase() + '! ' + d.emoji : 'Join the dots'),
          h('p', null, done ? 'Brilliant! You joined all ' + pts.length + ' dots.' : next === pts.length ? 'Last one: tap dot 1 to finish the picture.' : 'Tap dot ' + (next + 1) + ' next (it is the red dot).'),
          h('div', { className: 'jx-cb-btns' },
            h('button', { type: 'button', className: 'secondary', onClick: function () { setNext(Math.max(0, next - 1)); }, disabled: !next }, '↶ Undo'),
            h('button', { type: 'button', className: 'secondary', onClick: function () { setNext(0); } }, '🔄 Start again'),
            h('button', { type: 'button', className: 'primary', onClick: function () { var c = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); c.setAttribute('viewBox', '0 0 400 400'); c.innerHTML = pts.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#222"/><text x="' + (p[0] + 8) + '" y="' + (p[1] - 8) + '" font-size="12" font-family="Arial" font-weight="700">' + (i + 1) + '</text>'; }).join(''); printSvg(c, 'Dot-to-dot', 'Join the dots from 1 to ' + pts.length + ', then back to 1. Colour your picture!'); } }, '🖨️ Print puzzle')),
          h('p', { className: 'small-note' }, 'Count out loud as you go. Older children can print the puzzle and use a pencil and ruler.'))));
  }

  // ---- mazes ----
  function Mazes() {
    var sz = useState(0), size = sz[0], setSize = sz[1];
    var tm = useState(0), theme = tm[0], setTheme = tm[1];
    var mz = useState(function () { return makeMaze(MAZE_SIZES[0][1]); }), maze = mz[0], setMaze = mz[1];
    var ps = useState([0]), trail = ps[0], setTrail = ps[1];
    var so = useState(false), sol = so[0], setSol = so[1];
    var svgRef = useRef(null), boxRef = useRef(null);
    var n = maze.n, cell = 360 / n, at = trail[trail.length - 1], won = at === n * n - 1, T = MAZE_THEMES[theme];
    function fresh(si) { setMaze(makeMaze(MAZE_SIZES[si][1])); setTrail([0]); setSol(false); }
    function go(dir) { if (won) return; if (maze.cells[at][dir]) return; var to = at + MOVE[dir][0] + MOVE[dir][1] * n; if (trail.length > 1 && trail[trail.length - 2] === to) setTrail(trail.slice(0, -1)); else setTrail(trail.concat([to])); }
    useEffect(function () {
      var el = boxRef.current; if (!el) return;
      function onKey(e) { var m = { ArrowUp: 'n', ArrowRight: 'e', ArrowDown: 's', ArrowLeft: 'w' }[e.key]; if (m) { e.preventDefault(); go(m); } }
      el.addEventListener('keydown', onKey); return function () { el.removeEventListener('keydown', onKey); };
    });
    function cxy(c) { return [20 + (c % n + 0.5) * cell, 20 + (Math.floor(c / n) + 0.5) * cell]; }
    var walls = [];
    maze.cells.forEach(function (c, i) { var x = 20 + (i % n) * cell, y = 20 + Math.floor(i / n) * cell; if (c.n && i >= n) walls.push('M' + x + ' ' + y + 'h' + cell); if (c.w && i % n) walls.push('M' + x + ' ' + y + 'v' + cell); });
    var path = sol ? solveMaze(maze) : null, em = Math.max(12, cell * 0.7);
    // click a neighbouring open cell to move there
    function clickCell(e) {
      var svg = svgRef.current, pnt = svg.createSVGPoint(); pnt.x = e.clientX; pnt.y = e.clientY; var p = pnt.matrixTransform(svg.getScreenCTM().inverse());
      var cx = Math.floor((p.x - 20) / cell), cy = Math.floor((p.y - 20) / cell); if (cx < 0 || cy < 0 || cx >= n || cy >= n) return;
      var ax = at % n, ay = Math.floor(at / n), dx = cx - ax, dy = cy - ay;
      if (Math.abs(dx) + Math.abs(dy) !== 1) return; go(dx === 1 ? 'e' : dx === -1 ? 'w' : dy === 1 ? 's' : 'n');
    }
    return h('div', { className: 'jx-cb' },
      h(JNZX.Chips, { label: 'Size', options: MAZE_SIZES.map(function (s, i) { return { value: i, label: s[0] + ' ' + s[1] + '×' + s[1] }; }), value: size, onChange: function (v) { setSize(v); fresh(v); } }),
      h(JNZX.Chips, { label: 'Characters', options: MAZE_THEMES.map(function (t, i) { return { value: i, label: t[0] + ' → ' + t[1] }; }), value: theme, onChange: setTheme }),
      h('div', { className: 'jx-cb-work' },
        h('div', { className: 'jx-cb-paper jx-keep-colour', tabIndex: 0, ref: boxRef, 'aria-label': 'Maze. Use the arrow keys to move.' },
          h('svg', { ref: svgRef, viewBox: '0 0 400 400', role: 'img', 'aria-label': T[2], onClick: clickCell },
            h('rect', { x: 0, y: 0, width: 400, height: 400, fill: '#fff' }),
            path && h('polyline', { points: path.map(function (c) { return cxy(c).join(','); }).join(' '), fill: 'none', stroke: '#ffd166', strokeWidth: Math.max(4, cell * 0.35), strokeLinecap: 'round', strokeLinejoin: 'round' }),
            trail.length > 1 && h('polyline', { points: trail.map(function (c) { return cxy(c).join(','); }).join(' '), fill: 'none', stroke: '#3a86ff', strokeWidth: Math.max(3, cell * 0.22), strokeLinecap: 'round', strokeLinejoin: 'round', opacity: 0.8 }),
            h('rect', { x: 20, y: 20, width: 360, height: 360, fill: 'none', stroke: '#222', strokeWidth: 4 }),
            h('path', { d: walls.join(''), stroke: '#222', strokeWidth: n > 14 ? 3 : 4, strokeLinecap: 'square', fill: 'none' }),
            h('text', { x: cxy(n * n - 1)[0], y: cxy(n * n - 1)[1], fontSize: em, textAnchor: 'middle', dominantBaseline: 'central' }, T[1]),
            h('text', { x: cxy(at)[0], y: cxy(at)[1], fontSize: em, textAnchor: 'middle', dominantBaseline: 'central' }, T[0]))),
        h('div', { className: 'jx-cb-tools' },
          h('h3', null, won ? 'You made it! 🎉' : T[2]),
          h('p', null, won ? 'Well done — ' + (trail.length - 1) + ' steps.' : 'Use the arrows, your keyboard, or tap the next square.'),
          h('div', { className: 'jx-cb-pad' },
            h('span'), h('button', { type: 'button', onClick: function () { go('n'); }, 'aria-label': 'Up' }, '⬆️'), h('span'),
            h('button', { type: 'button', onClick: function () { go('w'); }, 'aria-label': 'Left' }, '⬅️'), h('button', { type: 'button', onClick: function () { go('s'); }, 'aria-label': 'Down' }, '⬇️'), h('button', { type: 'button', onClick: function () { go('e'); }, 'aria-label': 'Right' }, '➡️')),
          h('div', { className: 'jx-cb-btns' },
            h('button', { type: 'button', className: 'secondary', onClick: function () { fresh(size); } }, '🔄 New maze'),
            h('button', { type: 'button', className: 'secondary', onClick: function () { setSol(!sol); } }, sol ? '🙈 Hide the way' : '💡 Show the way'),
            h('button', { type: 'button', className: 'primary', onClick: function () { var c = svgRef.current.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('polyline'), function (p) { p.remove(); }); var txt = c.querySelectorAll('text'); if (txt[1]) { txt[1].setAttribute('x', cxy(0)[0]); txt[1].setAttribute('y', cxy(0)[1]); } printSvg(c, 'Maze: ' + T[2], 'Start at ' + T[0] + ' and find the way to ' + T[1] + '.'); } }, '🖨️ Print maze')))));
  }

  var TABS = [['colour', '🖍️ Colouring pages'], ['number', '🔢 Colour by number'], ['mandala', '🌸 Mandalas'], ['dots', '✏️ Dot-to-dot'], ['maze', '🌀 Mazes']];
  function ColourBook() {
    var tb = JNZX.useStored('jnzx-colourbook-tab', 'colour'), tab = tb[0], setTab = tb[1];
    return h('section', { className: 'jx-colourbook' },
      h('div', { className: 'jx-cat-sec-head' }, h('h2', null, '🖍️ Colouring & activity book'), h('span', { className: 'jx-muted' }, (PAGES.length) + ' colouring pages · ' + DOTS.length + ' dot-to-dots · endless mazes')),
      h('div', { className: 'jx-cs-tabs', role: 'tablist', 'aria-label': 'Activity type' }, TABS.map(function (t) { return h('button', { key: t[0], type: 'button', role: 'tab', 'aria-selected': tab === t[0], className: tab === t[0] ? 'is-on' : '', onClick: function () { setTab(t[0]); } }, t[1]); })),
      tab === 'colour' && h(Colouring, { key: 'c' }),
      tab === 'number' && h(Colouring, { key: 'n', byNumber: true }),
      tab === 'mandala' && h(Colouring, { key: 'm', mandala: true }),
      tab === 'dots' && h(DotToDot),
      tab === 'maze' && h(Mazes));
  }
  window.JNZX = window.JNZX || {};
  window.JNZX.ColourBook = ColourBook;
  window.JNZX._colourData = { PAGES: PAGES, DOTS: DOTS, KEY: KEY, makeMaze: makeMaze, solveMaze: solveMaze };
})();
