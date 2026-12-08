/* وسائل ثلاثية الأبعاد (مجسّمات حقيقية بـ CSS 3D). تُدار باللمس فقط، بلا حركة تلقائية. */
(function () {
  'use strict';
  var EN = LANG === 'en';
  var T = function (a, e) { return EN ? e : a; };
  var Q = function (s) { return document.querySelector(s); };

  /* ---------- أدوات بناء المكعّب ---------- */
  function cube(faces, size, cls, attrs, fstyle, xs) {
    var h = '<div class="cb ' + (cls || '') + '" style="--s:' + size + (xs ? ';' + xs : '') + '" ' + (attrs || '') + '>';
    for (var i = 0; i < 6; i++) h += '<div class="fc f' + (i + 1) + '"' + (fstyle && fstyle[i] ? ' style="' + fstyle[i] + '"' : '') + '>' + (faces ? faces[i] : '') + '</div>';
    return h + '</div>';
  }
  var colorCube = function (c, size, tilt) {
    return cube(null, size + 'px', 'cl', '', null, '--c:' + c + (tilt ? ';transform:' + tilt : ''));
  };
  var PAL = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA', '#EC407A', '#26A69A', '#8D6E63'];

  /* ---------- 1) ارمِ النرد ---------- */
  var PIP = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  var pips = function (v) {
    var h = '<div class="pg">';
    for (var i = 1; i <= 9; i++) h += '<i' + (PIP[v].indexOf(i) >= 0 ? ' class="on"' : '') + '></i>';
    return h + '</div>';
  };
  var DIEF = [1, 3, 6, 4, 2, 5];                      // الوجوه f1..f6 (كل وجهين متقابلين مجموعهما ٧)
  var FROT = { 1: [0, 0], 3: [0, -90], 6: [0, 180], 4: [0, 90], 2: [-90, 0], 5: [90, 0] };

  function dice() {
    var b = Q('#q-gen'), my = window._gen, n = 0, cur = 1, busy = false, w = 0;
    b.innerHTML = '<p class="sub">' + T('اضغط «ارمِ النرد» ثم عدّ النقاط التي ظهرت', 'Press “Roll the die”, then count the dots') + '</p>' +
      '<div class="stage3">' + cube(DIEF.map(pips), 'clamp(110px,34vw,150px)', 'die', 'id="die"') + '</div>' +
      '<div class="row"><button class="btn" id="rl">🎲 ' + T('ارمِ النرد', 'Roll the die') + '</button></div>' +
      '<p class="sub" id="dq" style="margin-top:1rem"></p><div class="opts" id="dop"></div><p class="msg" id="dm" role="status"></p>';
    var die = Q('#die'), dop = Q('#dop'), dm = Q('#dm'), dq = Q('#dq');
    var put = function (v) {
      var r = FROT[v];
      die.style.transform = 'rotateX(-16deg) rotateY(-22deg) rotateX(' + (r[0] + 360 * n) + 'deg) rotateY(' + (r[1] + 360 * n) + 'deg)';
    };
    put(1);
    var ask = function (v) {
      w = 0;
      dq.textContent = T('كم نقطة على الوجه الأمامي؟', 'How many dots on the front face?');
      var set = new Set([v]); while (set.size < 3) set.add(1 + rnd(6));
      var c = shuffle([].concat(Array.from(set)));
      dop.innerHTML = '';
      c.forEach(function (x) {
        var o = document.createElement('button');
        o.className = 'opt'; o.textContent = x; o.setAttribute('aria-label', String(x));
        o.onclick = function () {
          if (x === v) {
            o.classList.add('good'); dop.querySelectorAll('.opt').forEach(function (k) { k.disabled = true; });
            dm.textContent = T('أحسنت! ⭐', 'Well done! ⭐'); chime('ok'); rec(!w); star();
          } else {
            w = 1; o.disabled = true; dm.textContent = T('جرّب مرة أخرى 🌱', 'Try again 🌱'); chime('no');
            if (S.hint) dop.children[c.indexOf(v)].classList.add('hint');
          }
        };
        dop.appendChild(o);
      });
    };
    Q('#rl').onclick = function () {
      if (busy) return; busy = true;
      var v; do { v = 1 + rnd(6); } while (v === cur);
      cur = v; n += 2; put(v); dop.innerHTML = ''; dq.textContent = ''; dm.textContent = '';
      setTimeout(function () { if (window._gen !== my) return; busy = false; ask(v); }, S.calm ? 150 : 1100);
    };
  }

  /* ---------- 2) المكعّب الدوّار (حروف، أعداد، حيوانات، فواكه، ألوان) ---------- */
  var lum = function (h) { var n = parseInt(h.slice(1), 16); return ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114); };
  var SETS = function () {
    return {
      let: { e: '🔤', n: T('حروف', 'Letters'), get: function () { return pick(LET, 6).map(function (x) { return { h: '<span class="fb">' + x[0] + '</span><span class="fp">' + x[2] + '</span><span class="fs">' + x[1] + '</span>', say: x[1] }; }); } },
      num: { e: '🔢', n: T('أعداد', 'Numbers'), get: function () { return shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6).sort(function (a, b) { return a - b; }).map(function (k) { return { h: '<span class="fb">' + k + '</span><span class="fd">' + '⭐'.repeat(k) + '</span>', say: String(k) }; }); } },
      ani: { e: '🐶', n: T('حيوانات', 'Animals'), get: function () { return pick(ANI, 6).map(function (x) { return { h: '<span class="fb">' + x[0] + '</span><span class="fs">' + x[1] + '</span>', say: x[1] }; }); } },
      fru: { e: '🍎', n: T('فواكه', 'Fruits'), get: function () { return pick(FRU, 6).map(function (x) { return { h: '<span class="fb">' + x[0] + '</span><span class="fs">' + x[1] + '</span>', say: x[1] }; }); } },
      emo: { e: '😊', n: T('مشاعر', 'Feelings'), get: function () { return pick(EMO, 6).map(function (x) { return { h: '<span class="fb">' + x[0] + '</span><span class="fs">' + x[1] + '</span>', say: x[1] }; }); } },
      veh: { e: '🚗', n: T('مركبات', 'Vehicles'), get: function () { return pick(VEH, 6).map(function (x) { return { h: '<span class="fb">' + x[0] + '</span><span class="fs">' + x[1] + '</span>', say: x[1] }; }); } },
      col: { e: '🎨', n: T('ألوان', 'Colors'), get: function () { return pick(COL, 6).map(function (x) { return { h: '<span class="fn">' + x[1] + '</span>', bg: x[0], say: x[1] }; }); } }
    };
  };

  function cubeTurn() {
    var b = Q('#q-gen'), SET = SETS(), key = 'let', F = [], rx = 0, ry = 0;
    var draw = function () {
      F = SET[key].get(); rx = 0; ry = 0;
      b.innerHTML = '<div class="row" id="cks">' + Object.keys(SET).map(function (k) {
          return '<button class="btn' + (k === key ? '' : ' alt') + '" data-k="' + k + '">' + SET[k].e + ' ' + SET[k].n + '</button>';
        }).join('') + '</div>' +
        '<p class="sub" style="margin-top:.8rem">' + T('المس المكعّب أو الأسهم لتديره', 'Tap the cube or the arrows to turn it') + '</p>' +
        '<div class="stage3">' + cube(F.map(function (f) { return f.h; }), 'clamp(150px,46vw,210px)', '', 'id="ck" tabindex="0" role="img" aria-label="' + T('مكعّب', 'cube') + '"',
          F.map(function (f) { return f.bg ? 'background:' + f.bg + ';color:' + (lum(f.bg) > 150 ? '#111' : '#fff') : ''; })) + '</div>' +
        '<div class="row3"><button class="btn big3" data-d="l" aria-label="' + T('أدِر لليسار', 'Turn left') + '">◀</button>' +
        '<button class="btn big3" data-d="u" aria-label="' + T('الوجه العلوي', 'Top face') + '">▲</button>' +
        '<button class="btn big3" data-d="d" aria-label="' + T('الوجه السفلي', 'Bottom face') + '">▼</button>' +
        '<button class="btn big3" data-d="r" aria-label="' + T('أدِر لليمين', 'Turn right') + '">▶</button></div>' +
        '<p class="msg" id="ckl" role="status"></p>';
      apply3(true);
      b.querySelectorAll('[data-k]').forEach(function (x) { x.onclick = function () { key = x.dataset.k; draw(); }; });
      b.querySelectorAll('[data-d]').forEach(function (x) { x.onclick = function () { go(x.dataset.d); }; });
      Q('#ck').onclick = function () { go('l'); };
      Q('#ck').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go('l'); } };
    };
    var apply3 = function (quiet) {
      Q('#ck').style.transform = 'rotateX(-14deg) rotateY(-18deg) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
      var i = rx === -90 ? 4 : rx === 90 ? 5 : ((Math.round(-ry / 90) % 4) + 4) % 4;
      Q('#ckl').textContent = F[i].say;
      if (!quiet) chime('ok');
    };
    var go = function (d) {
      if (d === 'l') { rx = 0; ry -= 90; }
      else if (d === 'r') { rx = 0; ry += 90; }
      else { ry = Math.round(ry / 360) * 360; rx = d === 'u' ? -90 : 90; }
      apply3();
    };
    draw();
  }

  /* ---------- 3) المجسّمات ---------- */
  var SVG = function (defs, body) { return '<svg class="sh3" viewBox="0 0 140 150" width="150" height="160" aria-hidden="true"><defs>' + defs + '</defs><ellipse cx="70" cy="140" rx="46" ry="7" fill="#000" opacity=".18"/>' + body + '</svg>'; };
  var shCube = function () { return '<div class="stage3">' + colorCube('#42A5F5', 110, 'rotateX(-22deg) rotateY(-30deg)') + '</div>'; };
  var shPyr = function () {
    var cs = ['#FFAB91', '#FF8A65', '#E64A19', '#F4511E'], h = '<div class="stage3" style="padding-top:2.4rem"><div class="py">';
    for (var k = 0; k < 4; k++) h += '<i class="pf" style="background:' + cs[k] + ';transform:rotateY(' + k * 90 + 'deg) translateZ(55px) rotateX(26.57deg)"></i>';
    return h + '<i class="pb"></i></div></div>';
  };
  var shSph = function () { return '<div class="stage3">' + SVG('<radialGradient id="g3s" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="#FFB74D"/><stop offset="1" stop-color="#E65100"/></radialGradient>', '<circle cx="70" cy="72" r="60" fill="url(#g3s)"/>') + '</div>'; };
  var shCyl = function () { return '<div class="stage3">' + SVG('<linearGradient id="g3c"><stop offset="0" stop-color="#1565C0"/><stop offset=".35" stop-color="#90CAF9"/><stop offset="1" stop-color="#0D47A1"/></linearGradient>', '<path d="M18,34 V112 A52,17 0 0 0 122,112 V34 Z" fill="url(#g3c)"/><ellipse cx="70" cy="34" rx="52" ry="17" fill="#BBDEFB"/>') + '</div>'; };
  var shCon = function () { return '<div class="stage3">' + SVG('<linearGradient id="g3k"><stop offset="0" stop-color="#2E7D32"/><stop offset=".4" stop-color="#A5D6A7"/><stop offset="1" stop-color="#1B5E20"/></linearGradient>', '<path d="M70,8 L124,112 A54,18 0 0 1 16,112 Z" fill="url(#g3k)"/>') + '</div>'; };
  var SHP3 = [[0, T('مكعب', 'Cube'), shCube], [1, T('كرة', 'Sphere'), shSph], [2, T('أسطوانة', 'Cylinder'), shCyl], [3, T('مخروط', 'Cone'), shCon], [4, T('هرم', 'Pyramid'), shPyr]];

  /* ---------- 4) عدّ المكعبات ---------- */
  function cubesGrid(n) {
    var c = PAL[rnd(PAL.length)], h = '<div class="stage3"><div class="cl3">';
    for (var i = 0; i < n; i++) h += colorCube(c, 40);
    return h + '</div></div>';
  }

  /* ---------- 5) ابنِ برجاً ---------- */
  function tower() {
    var b = Q('#q-gen'), my = window._gen, tgt = 2 + rnd(7), n = 0, lock = false;
    var draw = function (focus) {
      var s = n > 6 ? 34 : 46, h = '';
      for (var i = 0; i < n; i++) h += colorCube(PAL[i % PAL.length], s);
      b.innerHTML = '<p class="sub">' + T('ابنِ برجاً من', 'Build a tower of') + ' <b>' + tgt + '</b> ' + T('مكعبات', 'cubes') + '</p>' +
        '<div class="stage3 tall"><div class="tw">' + h + '</div></div>' +
        '<div class="cnt3" aria-live="polite">' + n + '</div>' +
        '<div class="row3"><button class="btn big3" id="tm" aria-label="' + T('أنقص مكعباً', 'Remove a cube') + '">➖</button>' +
        '<button class="btn big3" id="tp" aria-label="' + T('أضف مكعباً', 'Add a cube') + '">➕</button></div>' +
        '<p class="msg" id="tmsg3" role="status"></p>';
      Q('#tm').onclick = function () { if (n > 0 && !lock) { n--; draw('tm'); } };
      Q('#tp').onclick = function () { if (n < 10 && !lock) { n++; draw('tp'); } };
      if (focus) Q('#' + focus).focus({ preventScroll: true });
      if (n === tgt && !lock) {
        lock = true; Q('#tmsg3').textContent = T('أحسنت! ⭐', 'Well done! ⭐'); chime('ok'); rec(true); star();
        setTimeout(function () { if (window._gen !== my) return; var t; do { t = 2 + rnd(7); } while (t === tgt); tgt = t; n = 0; lock = false; draw(); }, 1900);
      }
    };
    draw();
  }

  /* ---------- 6) اعثر على اللون: أدِر المكعب حتى يظهر اللون المطلوب أمامك ---------- */
  var NM6 = { '#E53935': T('الأحمر', 'red'), '#1E88E5': T('الأزرق', 'blue'), '#43A047': T('الأخضر', 'green'), '#FDD835': T('الأصفر', 'yellow'), '#FB8C00': T('البرتقالي', 'orange'), '#8E24AA': T('البنفسجي', 'purple') };
  function findFace() {
    var b = Q('#q-gen'), my = window._gen, rx = 0, ry = 0, w = 0, lock = false, tgt = 0;
    var F = shuffle(['#E53935', '#1E88E5', '#43A047', '#FDD835', '#FB8C00', '#8E24AA']);
    var front = function () { return rx === -90 ? 4 : rx === 90 ? 5 : ((Math.round(-ry / 90) % 4) + 4) % 4; };
    var newTarget = function () { var t; do { t = rnd(6); } while (t === front()); tgt = t; };
    var ask = function () {
      Q('#fq3').innerHTML = T('أدِر المكعب حتى يظهر اللون ', 'Turn the cube until the ') + '<b>' + NM6[F[tgt]] + '</b> ' + dot(F[tgt]) + T(' في الأمام', ' side faces you');
    };
    var apply3 = function () { Q('#fk').style.transform = 'rotateX(-14deg) rotateY(-18deg) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; };
    var go = function (d) {
      if (lock) return;
      if (d === 'l') { rx = 0; ry -= 90; }
      else if (d === 'r') { rx = 0; ry += 90; }
      else { ry = Math.round(ry / 360) * 360; rx = d === 'u' ? -90 : 90; }
      apply3(); Q('#fmsg').textContent = '';
    };
    b.innerHTML = '<p class="sub" id="fq3"></p>' +
      '<div class="stage3">' + cube(null, 'clamp(150px,46vw,210px)', '', 'id="fk" role="img" aria-label="' + T('مكعّب ملوّن', 'colored cube') + '"',
        F.map(function (c) { return 'background:' + c + ';border-color:rgba(0,0,0,.35)'; })) + '</div>' +
      '<div class="row3"><button class="btn big3" data-d="l" aria-label="' + T('أدِر لليسار', 'Turn left') + '">◀</button>' +
      '<button class="btn big3" data-d="u" aria-label="' + T('الوجه العلوي', 'Top face') + '">▲</button>' +
      '<button class="btn big3" data-d="d" aria-label="' + T('الوجه السفلي', 'Bottom face') + '">▼</button>' +
      '<button class="btn big3" data-d="r" aria-label="' + T('أدِر لليمين', 'Turn right') + '">▶</button></div>' +
      '<div class="row" style="margin-top:1rem"><button class="btn" id="fok">✔ ' + T('هذا هو', 'This is it') + '</button></div>' +
      '<p class="msg" id="fmsg" role="status"></p>';
    newTarget(); ask(); apply3();
    b.querySelectorAll('[data-d]').forEach(function (x) { x.onclick = function () { go(x.dataset.d); }; });
    Q('#fok').onclick = function () {
      if (lock) return;
      if (front() === tgt) {
        lock = true; Q('#fmsg').textContent = T('أحسنت! ⭐', 'Well done! ⭐'); chime('ok'); rec(!w); star();
        setTimeout(function () { if (window._gen !== my) return; lock = false; w = 0; newTarget(); ask(); Q('#fmsg').textContent = ''; }, S.calm ? 400 : 1500);
      } else { w = 1; Q('#fmsg').textContent = T('جرّب مرة أخرى 🌱', 'Try again 🌱'); chime('no'); }
    };
  }

  /* ---------- 7) مجسّمات حولنا ---------- */
  var AROUND = [
    ['⚽', 0], ['🏀', 0], ['🌍', 0], ['🎾', 0],
    ['🎲', 1], ['🎁', 1], ['🧊', 1],
    ['🥫', 2], ['🛢️', 2], ['🔋', 2],
    ['🍦', 3], ['🎉', 3]
  ];
  var SHN = [T('كرة', 'Sphere'), T('مكعب', 'Cube'), T('أسطوانة', 'Cylinder'), T('مخروط', 'Cone')];

  /* ---------- 8) أكمل نمط المكعبات ---------- */
  var PCOL = [['#E53935', T('أحمر', 'Red')], ['#1E88E5', T('أزرق', 'Blue')], ['#43A047', T('أخضر', 'Green')], ['#FDD835', T('أصفر', 'Yellow')], ['#FB8C00', T('برتقالي', 'Orange')], ['#8E24AA', T('بنفسجي', 'Purple')]];
  var PATS = [[0, 1, 0, 1, 0, 1], [0, 0, 1, 0, 0, 1], [0, 1, 1, 0, 1, 1]];
  var TILT = 'rotateX(-22deg) rotateY(-30deg)';
  var optCube = function (c) { return '<span class="ic" style="display:inline-block;padding:.5rem .3rem">' + colorCube(c, 36, TILT) + '</span>'; };

  /* ---------- 9) أيّ برج أطول؟ ---------- */
  function towerOf(n, c) {
    var h = '<div class="tw">';
    for (var i = 0; i < n; i++) h += colorCube(c, 30);
    return h + '</div>';
  }

  /* ---------- 10) اجمع المكعبات ---------- */
  function group(n, c) {
    var h = '<div style="display:grid;grid-template-columns:repeat(3,auto);gap:14px;transform-style:preserve-3d;transform:rotateX(-24deg) rotateY(-24deg)">';
    for (var i = 0; i < n; i++) h += colorCube(c, 34);
    return h + '</div>';
  }

  /* ---------- التسجيل ---------- */
  Object.assign(starters, {
    dce: dice,
    cbk: cubeTurn,
    s3d: quiz('#q-gen', function () {
      var x = nx(SHP3), c = shuffle([x].concat(pick(SHP3.filter(function (y) { return y !== x; }), 2)));
      return { big: x[2](), prompt: T('ما اسم هذا المجسّم؟', 'What is the name of this solid shape?'), ans: c.indexOf(x), opts: c.map(function (y) { return { html: y[1], say: y[1] }; }) };
    }),
    c3d: quiz('#q-gen', function () {
      var n = 1 + rnd(9), set = new Set([n]);
      while (set.size < 3) set.add(Math.max(1, Math.min(10, n - 2 + rnd(5))));
      var c = shuffle(Array.from(set));
      return { big: cubesGrid(n), prompt: T('كم مكعباً ترى؟', 'How many cubes do you see?'), ans: c.indexOf(n), opts: c.map(function (x) { return { html: String(x), say: String(x) }; }) };
    }),
    tow: tower,
    fnd: findFace,
    ard: quiz('#q-gen', function () {
      var x = nx(AROUND), c = [x[1]];
      while (c.length < 3) { var k = rnd(4); if (c.indexOf(k) < 0) c.push(k); }
      c = shuffle(c);
      return { big: x[0], prompt: T('أيّ مجسّم يشبه هذا الشيء؟', 'Which solid shape looks like this?'), ans: c.indexOf(x[1]), opts: c.map(function (k) { return { html: SHN[k], say: SHN[k] }; }) };
    }),
    pt3: quiz('#q-gen', function () {
      var cs = pick(PCOL, 3), A = cs[0], B = cs[1], pat = nx(PATS), seq = pat.map(function (i) { return i ? B : A; });
      var ans = seq[5], h = '<div class="stage3"><div style="display:flex;gap:12px;justify-content:center;align-items:center;transform-style:preserve-3d">';
      for (var i = 0; i < 5; i++) h += colorCube(seq[i][0], 34, TILT);
      h += '<div style="width:34px;height:34px;border:3px dashed var(--primary);border-radius:8px;display:grid;place-items:center;font-size:1.3rem;font-weight:700">?</div></div></div>';
      var c = shuffle([A, B, cs[2]]);
      return { big: h, prompt: T('أيّ لون يأتي بعد ذلك؟', 'Which color comes next?'), ans: c.indexOf(ans), opts: c.map(function (x) { return { html: optCube(x[0]), say: x[1] }; }) };
    }),
    tl3: quiz('#q-gen', function () {
      var cs = pick(PCOL, 2), a = 1 + rnd(8), b; do { b = 1 + rnd(8); } while (b === a);
      var tall = rnd(2) === 0, win = tall ? (a > b ? 0 : 1) : (a < b ? 0 : 1);
      var h = '<div class="stage3 tall"><div style="display:flex;gap:2.8rem;align-items:flex-end;justify-content:center">' + towerOf(a, cs[0][0]) + towerOf(b, cs[1][0]) + '</div></div>';
      var c = shuffle([0, 1]);
      return { big: h, prompt: tall ? T('أيّ برج أطول؟', 'Which tower is taller?') : T('أيّ برج أقصر؟', 'Which tower is shorter?'), ans: c.indexOf(win),
        opts: c.map(function (k) { return { html: dot(cs[k][0]) + ' ' + cs[k][1], say: cs[k][1] }; }) };
    }),
    ad3: quiz('#q-gen', function () {
      var a = 1 + rnd(6), b = 1 + rnd(Math.min(6, 10 - a)), cs = pick(PCOL, 2), t = a + b, set = new Set([t]);
      while (set.size < 3) set.add(Math.max(2, Math.min(12, t - 2 + rnd(5))));
      var c = shuffle(Array.from(set));
      var h = '<div class="stage3"><div style="display:flex;gap:1.6rem;align-items:center;justify-content:center;flex-wrap:wrap">' + group(a, cs[0][0]) + '<span style="font-size:2rem;font-weight:700">➕</span>' + group(b, cs[1][0]) + '</div></div>';
      return { big: h, prompt: T('كم مكعباً في المجموع؟', 'How many cubes in total?'), ans: c.indexOf(t), opts: c.map(function (x) { return { html: String(x), say: String(x) }; }) };
    })
  });

  var ACT = [
    ['dce', '🎲', T('ارمِ النرد', 'Roll the Die'), T('ارمِ النرد وعدّ النقاط', 'Roll the die and count the dots')],
    ['cbk', '🧊', T('المكعّب الدوّار', 'Turn the Cube'), T('أدِر المكعب لترى حروفاً وصوراً', 'Turn it to see letters and pictures')],
    ['s3d', '🔷', T('المجسّمات', '3D Shapes'), T('مكعب وكرة وأسطوانة وهرم', 'Cube, sphere, cylinder, pyramid')],
    ['c3d', '🧱', T('عدّ المكعبات', 'Count the Cubes'), T('كم مكعباً ترى؟', 'How many cubes do you see?')],
    ['tow', '🏗️', T('ابنِ برجاً', 'Build a Tower'), T('ابنِ برجاً بعدد المكعبات المطلوب', 'Build it with the right number of cubes')],
    ['fnd', '🎯', T('اعثر على اللون', 'Find the Color'), T('أدِر المكعب حتى يظهر اللون المطلوب', 'Turn the cube to show the color')],
    ['ard', '⚽', T('مجسّمات حولنا', 'Shapes Around Us'), T('أيّ مجسّم يشبه هذا الشيء؟', 'Which solid shape does it look like?')],
    ['pt3', '🧩', T('أكمل نمط المكعبات', 'Cube Patterns'), T('أيّ لون يأتي بعد ذلك؟', 'Which color comes next?')],
    ['tl3', '📏', T('أيّ برج أطول؟', 'Which Tower Is Taller?'), T('قارن بين برجين من المكعبات', 'Compare two towers of cubes')],
    ['ad3', '➕', T('اجمع المكعبات', 'Add the Cubes'), T('اجمع مجموعتين من المكعبات', 'Add two groups of cubes')]
  ];
  acts.push.apply(acts, ACT.map(function (a) { return { id: a[0], e: a[1], t: a[2], d: a[3] }; }));
  CAT.splice(CAT.length - 1, 0, [T('🧊 وسائل ثلاثية الأبعاد', '🧊 3D Learning Tools'), ACT.map(function (a) { return a[0]; })]);

  /* ---------- أقسام تُفتح بالضغط (قسم واحد مفتوح في كل مرة) ---------- */
  var openIdx = -1;
  var tile = function (a) { return '<button class="tile" data-go="' + a.id + '"><span class="e" aria-hidden="true">' + a.e + '</span><b>' + a.t + '</b><span>' + a.d + '</span></button>'; };
  homeCats = function () {
    var q = $('#fq').value.trim().toLowerCase();
    var html = CAT.map(function (c, ci) {
      var h = c[0], list = c[1].map(function (id) { return acts.find(function (x) { return x.id === id; }); }).filter(function (a) {
        return a && (!q || (a.t + ' ' + a.d + (LANG === 'en' ? ' ' + trEn(a.t) + ' ' + trEn(a.d) : '')).toLowerCase().indexOf(q) >= 0);
      });
      if (!list.length) return '';
      var open = q ? true : openIdx === ci, sp = h.indexOf(' ');
      return '<section class="cat" id="cat' + ci + '" data-c="' + (ci % 7) + '"><button class="cath" aria-expanded="' + open + '" aria-controls="cb' + ci + '" data-ci="' + ci + '">' +
        '<span class="ce" aria-hidden="true">' + h.slice(0, sp) + '</span><span class="ct">' + h.slice(sp + 1) + '</span><span class="cn">' + list.length + '</span><span class="cx" aria-hidden="true">▾</span></button>' +
        '<div class="catb" id="cb' + ci + '"' + (open ? '' : ' hidden') + '><div class="grid">' + list.map(tile).join('') + '</div></div></section>';
    }).join('');
    $('#cats').innerHTML = html || '<p class="sub">لا توجد نتائج. جرّب كلمة أخرى.</p>';
  };
  var chips = document.querySelector('.chips'); if (chips) chips.remove();
  $('#fq').oninput = function () { homeCats(); };
  $('#cats').onclick = function (e) {
    var c = e.target.closest('.cath'); if (!c || $('#fq').value.trim()) return;
    var i = +c.dataset.ci; openIdx = openIdx === i ? -1 : i;
    $('#cats').querySelectorAll('.cath').forEach(function (h) {
      var on = +h.dataset.ci === openIdx;
      h.setAttribute('aria-expanded', on);
      document.getElementById('cb' + h.dataset.ci).hidden = !on;
    });
    if (openIdx === i) c.closest('.cat').scrollIntoView({ behavior: S.calm ? 'auto' : 'smooth', block: 'start' });
  };
  homeCats();
})();
