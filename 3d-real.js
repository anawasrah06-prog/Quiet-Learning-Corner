/* طبقة 3D ثابتة: خلفية وشعار واقفان بدون أي حركة، وعمق للأحرف والأرقام الكبيرة. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };

  function cube(size, color) {
    var c = document.createElement('div');
    c.className = 'cube3';
    c.style.setProperty('--s', size + 'px');
    if (color) c.style.setProperty('--fc', color);
    for (var i = 0; i < 6; i++) c.appendChild(document.createElement('i'));
    return c;
  }

  /* ----- خلفية ثابتة: مكعّبات شفافة بمواضع وزوايا ثابتة ----- */
  var sc = $('#scene');
  if (sc) {
    var world = document.createElement('div');
    world.className = 'world';
    sc.appendChild(world);
    var cols = ['rgba(15,107,106,.18)', 'rgba(255,209,102,.30)', 'rgba(120,170,230,.22)', 'rgba(150,210,140,.24)', 'rgba(230,140,170,.20)'];
    // [يسار %, أعلى %, الحجم, زاوية X, زاوية Y]
    [[5, 12, 64, 25, 35], [86, 9, 48, 40, 60], [10, 62, 52, -10, 120], [90, 52, 68, 30, 80],
     [48, 88, 54, 15, 150], [72, 78, 42, 50, 20], [30, 34, 38, 25, 100]].forEach(function (p, i) {
      var f = document.createElement('div');
      f.className = 'fc';
      f.style.left = p[0] + '%';
      f.style.top = p[1] + '%';
      f.style.setProperty('--a', p[3] + 'deg');
      f.style.setProperty('--b', p[4] + 'deg');
      f.appendChild(cube(p[2], cols[i % cols.length]));
      world.appendChild(f);
    });
  }

  /* ----- عمق للأحرف/الأرقام الكبيرة (.big و .time) ----- */
  function sync(el) {
    var t = el.textContent || '';
    if (el.children.length === 0 && t.trim() && t.length <= 14 && t.indexOf('\n') < 0) el.setAttribute('data-t', t);
    else el.removeAttribute('data-t');
  }
  function scan() {
    var list = document.querySelectorAll('.big:not([data-t]),.time:not([data-t])');
    for (var i = 0; i < list.length; i++) sync(list[i]);
  }
  var pending = false, flips = [];
  var mo = new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var el = muts[i].target.nodeType === 1 ? muts[i].target : muts[i].target.parentElement;
      if (!el || !el.closest) continue;
      var b = el.closest('.big[data-t],.time[data-t]');
      if (b) sync(b);
      var c = el.closest('.card');
      if (c && flips.indexOf(c) < 0) flips.push(c);
    }
    if (!pending) {
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        scan();
        flips.forEach(function (c) { c.classList.remove('flp'); void c.offsetWidth; c.classList.add('flp'); });
        flips = [];
      });
    }
  });
  mo.observe(document.querySelector('main') || document.body, { childList: true, subtree: true, characterData: true });
  scan();
})();
