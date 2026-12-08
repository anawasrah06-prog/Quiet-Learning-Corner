/* ورشة البزل والتركيب: ٤١ وسيلة في قسم مستقل.
   بزل صور بالسحب (١٥ موضوعاً)، بازل منزلق، تبديل، تدوير، شرائح، نصفان، ظلال، القطعة الناقصة،
   تركيب أشكال (حيوانات/مركبات/ألعاب/طبيعة)، برج هانوي، ترتيب الأحجام، بكسل، تسلسل حروف وأعداد،
   كلمات، قطار الأنماط، متاهة، بزل الحروف والأرقام.
   الملف مستقل: لا يعتمد على puzzles.js. تُدار كل الوسائل باللمس فقط بلا حركة تلقائية. */
(function () {
  'use strict';
  const EN = LANG === 'en';
  const T = (a, e) => EN ? e : a;
  const Q = s => document.querySelector(s);
  const B = () => Q('#q-gen');
  const AVW = b => Math.max(220, Math.min(340, (b.clientWidth || 320) - 30));
  const RNG = n => [...Array(n).keys()];

  /* ================= تنسيقات ================= */
  const st = document.createElement('style');
  st.textContent = [
    '.zpe{position:relative;overflow:hidden;flex:none;direction:ltr}.zpe>div{position:absolute;overflow:hidden}',
    '.zit{position:absolute;line-height:1;transform:translate(-50%,-50%);white-space:nowrap}',
    '.zb{display:grid;gap:3px;justify-content:center;margin:1rem auto;direction:ltr;padding:6px;border:3px solid var(--line);border-radius:16px;background:var(--bg);width:max-content;max-width:100%;box-shadow:inset 0 5px 9px rgba(0,0,0,.14)}',
    '.zs{position:relative;border-radius:6px;background:var(--card);overflow:hidden;box-shadow:inset 0 3px 6px rgba(0,0,0,.2)}',
    '.zs .zpe{opacity:.15}.zs.ok .zpe{opacity:1}.zs.ok{box-shadow:none}',
    '.zt{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;padding:.8rem;border:3px solid var(--line);border-radius:20px;background:var(--card);box-shadow:inset 0 5px 9px rgba(0,0,0,.14);min-height:90px;margin-top:.8rem;direction:ltr}',
    '.zp,.zap{position:relative;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;flex:none}',
    '.zp{border-radius:6px;overflow:hidden;background:var(--card);box-shadow:0 4px 0 var(--edgeL),0 10px 12px var(--shd)}',
    '.zp.dg,.zap.dg{cursor:grabbing;z-index:30}.zp.dg{box-shadow:0 10px 0 var(--edgeL),0 24px 28px var(--shd)}',
    '.zem{display:flex;align-items:center;justify-content:center;line-height:1}',
    '.zrw{display:flex;direction:ltr;justify-content:center;margin:.5rem 0}',
    '.zl{border-radius:6px 0 0 6px;overflow:hidden;box-shadow:0 4px 0 var(--edgeL)}',
    '.zrw .zs{border-radius:0 6px 6px 0;border:3px dashed var(--primary);border-inline-start:0}',
    '.zsh{filter:brightness(0);opacity:.3}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .zsh{filter:brightness(0) invert(1);opacity:.35}}',
    ':root[data-theme="dark"] .zsh{filter:brightness(0) invert(1);opacity:.35}',
    '.zsq{display:inline-block;filter:brightness(0);opacity:.85}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .zsq{filter:brightness(0) invert(1)}}',
    ':root[data-theme="dark"] .zsq{filter:brightness(0) invert(1)}',
    '.zsl{display:inline-flex;align-items:center;justify-content:center;margin:6px;border:3px dashed var(--primary);border-radius:16px;background:var(--bg)}',
    '.zsl.ok{border-style:solid;border-color:var(--ok);background:var(--card)}',
    '.zsl.ok .zsh{filter:none;opacity:1}',
    '.sg2{display:grid;gap:4px;justify-content:center;margin:1rem auto;direction:ltr;padding:6px;border:3px solid var(--line);border-radius:16px;background:var(--bg);width:max-content;max-width:100%}',
    '.zst,.zr,.zw{padding:0;border:0;border-radius:8px;overflow:hidden;cursor:pointer;background:var(--card);box-shadow:0 4px 0 var(--edgeL),0 9px 10px var(--shd);transition:transform .08s;position:relative}',
    '.zst:active,.zr:active,.zw:active{transform:translateY(3px)}.zst.bl{background:transparent;box-shadow:inset 0 3px 6px rgba(0,0,0,.2);cursor:default}',
    '.zw.ok{box-shadow:0 0 0 4px var(--ok)}.zw.sel{box-shadow:0 0 0 5px var(--sun),0 8px 10px var(--shd)}',
    '.zri{display:block;width:100%;height:100%;transition:transform .25s}',
    '.zas{position:relative;margin:1rem auto;border-radius:20px;background:linear-gradient(180deg,#DDF2FF,#F4FBFF);border:3px solid var(--line);overflow:hidden;direction:ltr}',
    '.za{position:absolute;background:rgba(40,60,75,.24)}.za.ok{box-shadow:inset 0 0 0 2px rgba(0,0,0,.14)}',
    '.zap{display:flex;align-items:center;justify-content:center}.zai{flex:none}',
    '.zh{display:flex;gap:6px;justify-content:center;margin:1rem auto;direction:ltr;align-items:flex-end}',
    '.zpeg{position:relative;display:flex;flex-direction:column-reverse;align-items:center;gap:3px;padding:0 0 6px;height:200px;border:3px solid var(--line);border-radius:16px;background:var(--card);box-shadow:inset 0 -10px 0 #8D6E63,0 4px 0 var(--edgeL)}',
    '.zpeg.sel{border-color:var(--sun);box-shadow:inset 0 -10px 0 #8D6E63,0 0 0 4px var(--sun)}',
    '.zrod{position:absolute;bottom:0;left:50%;width:10px;height:92%;margin-left:-5px;background:#A1887F;border-radius:6px 6px 0 0;z-index:0}',
    '.zdk{position:relative;z-index:1;height:26px;border-radius:13px;box-shadow:inset 0 3px 0 rgba(255,255,255,.4),inset 0 -3px 0 rgba(0,0,0,.2)}',
    '.zrow{display:flex;gap:8px;justify-content:center;align-items:flex-end;flex-wrap:wrap;min-height:60px;margin:.6rem 0;padding:.5rem;border:3px dashed var(--primary);border-radius:18px}',
    '.zpx{display:grid;gap:3px;direction:ltr;justify-content:center;margin:.6rem auto;width:max-content}',
    '.zpc{border:0;padding:0;border-radius:6px;box-shadow:inset 0 2px 0 var(--hi),0 3px 0 var(--edgeL),0 6px 6px var(--shd)}',
    '.zpd .zpc{cursor:pointer;background:var(--bg)}',
    '.zq{width:68px;height:76px;border:3px dashed var(--primary);border-radius:14px;display:grid;place-items:center;font-size:2.2rem;font-weight:700;background:var(--bg)}',
    '.zq.ok{border-style:solid;border-color:var(--ok);background:var(--card)}',
    '.zqr{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin:1rem 0;direction:ltr}',
    '.zwg{position:relative;flex:none;border-radius:8px;background:var(--c);box-shadow:inset 0 3px 0 rgba(255,255,255,.35),0 3px 0 rgba(0,0,0,.25)}',
    '.zwg::before,.zwg::after{content:"";position:absolute;bottom:-9px;width:34%;aspect-ratio:1;border-radius:50%;background:#263238;border:2px solid #90A4AE}',
    '.zwg::before{left:10%}.zwg::after{right:10%}',
    '.zwg.ph{background:transparent;border:3px dashed var(--primary);box-shadow:none}.zwg.ph::before,.zwg.ph::after{display:none}',
    '.zwg.ok{border:0}',
    '.zmz{display:grid;direction:ltr;margin:1rem auto;width:max-content;background:var(--card);border-radius:12px;box-shadow:0 4px 0 var(--edgeL),0 14px 18px var(--shd)}',
    '.zmc{display:grid;place-items:center;line-height:1}.zmc.vs{background:color-mix(in srgb,var(--ok) 20%,transparent)}',
    '@keyframes zshk{0%,100%{translate:0}25%{translate:-7px}75%{translate:7px}}.zshk{animation:zshk .35s}',
    '.zb4{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center;margin:.6rem 0;direction:ltr}'
  ].join('');
  document.head.appendChild(st);

  /* ================= أدوات مشتركة ================= */
  const shake = el => { el.classList.remove('zshk'); void el.offsetWidth; el.classList.add('zshk'); };
  const win = (my, w, sel, next, delay) => {
    const m = Q(sel); if (m) m.textContent = T('أحسنت! ⭐', 'Well done! ⭐');
    chime('ok'); rec(!w); star();
    setTimeout(() => { if (window._gen === my) next(); }, S.calm ? 500 : (delay || 1700));
  };
  const sub = (a, e) => '<p class="sub">' + T(a, e) + '</p>';

  /* سحب عام: يلتقط أقرب هدف عند الإفلات */
  function dragger(el, targets, cbk) {
    let sx = 0, sy = 0;
    el.addEventListener('pointerdown', e => {
      if (el.classList.contains('dg')) return;
      e.preventDefault(); sx = e.clientX; sy = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch (x) { }
      el.style.transition = 'none'; el.classList.add('dg');
    });
    el.addEventListener('pointermove', e => {
      if (!el.classList.contains('dg')) return;
      el.style.transform = 'translate(' + (e.clientX - sx) + 'px,' + (e.clientY - sy) + 'px) scale(1.06)';
    });
    const up = () => {
      if (!el.classList.contains('dg')) return;
      el.classList.remove('dg');
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let best = null, bd = 1e9;
      targets(el).forEach(t => {
        const q = t.getBoundingClientRect(), d = Math.hypot(cx - (q.left + q.width / 2), cy - (q.top + q.height / 2));
        if (d < bd) { bd = d; best = t; }
      });
      const ok = best && bd < Math.max(r.width, r.height) * 0.8 && cbk(best, el) === true;
      if (!ok) { el.style.transition = 'transform .25s'; el.style.transform = ''; chime('no'); }
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }

  /* ================= الصور: صورة = خلفية + عناصر إيموجي بمواضع نسبية ================= */
  const PB = ['radial-gradient(circle at 50% 40%,#FFF9D6,#FFE08A)', 'radial-gradient(circle at 50% 40%,#E3F6FF,#9BD7F5)', 'radial-gradient(circle at 50% 40%,#EAFBE3,#A5DD9B)',
    'radial-gradient(circle at 50% 40%,#FFE9F1,#F7A8C4)', 'radial-gradient(circle at 50% 40%,#F1E8FF,#C9B0F0)', 'radial-gradient(circle at 50% 40%,#FFEBD6,#FFBC85)'];
  const solo = (e, i) => ({ bg: PB[(i || 0) % PB.length], it: [[e, 50, 54, 84]] });
  const solos = a => a.map((e, i) => solo(e, i));
  const sc = (bg, it) => ({ bg, it });
  function pic(sp, W, H) {
    const m = Math.min(W, H);
    let h = '<div style="position:absolute;inset:0;background:' + sp.bg + '"></div>';
    sp.it.forEach(i => {
      h += '<span class="zit" style="left:' + i[1] + '%;top:' + i[2] + '%;font-size:' + (m * i[3] / 100).toFixed(1) + 'px' + (i[4] ? ';color:' + i[4] : '') + (i[5] ? ';font-weight:700' : '') + '">' + i[0] + '</span>';
    });
    return h;
  }
  /* قطعة W×H من صورة مقسّمة إلى R×C */
  const piece = (sp, r, c, R, C, W, H) =>
    '<div class="zpe" style="width:' + W + 'px;height:' + H + 'px"><div style="left:' + (-c * W) + 'px;top:' + (-r * H) + 'px;width:' + (W * C) + 'px;height:' + (H * R) + 'px">' + pic(sp, W * C, H * R) + '</div></div>';

  /* خلفيات المشاهد */
  const SKY = 'linear-gradient(180deg,#9ADBFF 0 56%,#8ED483 56% 100%)', GRASS = 'linear-gradient(180deg,#B8E8FF 0 40%,#7CCB6B 40% 100%)',
    SEAB = 'linear-gradient(180deg,#8FDDF7 0 18%,#2AA4E8 18% 70%,#1565C0 100%)', NIGHT = 'radial-gradient(circle at 50% 35%,#4A56B5,#1A237E 65%,#0B1040)',
    SAND = 'linear-gradient(180deg,#FFE7B0 0 55%,#F2C36B 55% 100%)', SNOW = 'linear-gradient(180deg,#CFEBFF 0 55%,#F6FBFF 55% 100%)',
    ROOM = 'linear-gradient(180deg,#FFEBD0 0 66%,#C99562 66% 100%)', CITY = 'linear-gradient(180deg,#B9E6FF 0 60%,#9AA5AB 60% 100%)',
    BEACH = 'linear-gradient(180deg,#9AD8FF 0 48%,#4FC3F7 48% 68%,#FFE29A 68% 100%)', AUT = 'linear-gradient(180deg,#FFD8A8 0 55%,#C98A4B 55% 100%)',
    WARM = 'linear-gradient(180deg,#FFF1D0,#FFD98F)', PINK = 'linear-gradient(180deg,#FFE0EE,#FFC1DA)';

  /* ================= قوائم الأسماء [إيموجي، عربي، إنجليزي] ================= */
  const ANIM = [['🐶', 'كلب', 'Dog'], ['🐱', 'قطة', 'Cat'], ['🐰', 'أرنب', 'Rabbit'], ['🦁', 'أسد', 'Lion'], ['🐘', 'فيل', 'Elephant'], ['🐼', 'باندا', 'Panda'], ['🐸', 'ضفدع', 'Frog'],
    ['🦒', 'زرافة', 'Giraffe'], ['🐵', 'قرد', 'Monkey'], ['🦊', 'ثعلب', 'Fox'], ['🐯', 'نمر', 'Tiger'], ['🐷', 'خنزير', 'Pig'], ['🐮', 'بقرة', 'Cow'], ['🐴', 'حصان', 'Horse'],
    ['🦓', 'حمار وحشي', 'Zebra'], ['🐨', 'كوالا', 'Koala'], ['🐢', 'سلحفاة', 'Turtle'], ['🐙', 'أخطبوط', 'Octopus'], ['🐬', 'دلفين', 'Dolphin'], ['🦆', 'بطة', 'Duck'], ['🐑', 'خروف', 'Sheep'], ['🐫', 'جمل', 'Camel']];
  const VEHL = [['🚗', 'سيارة', 'Car'], ['🚌', 'حافلة', 'Bus'], ['✈️', 'طائرة', 'Plane'], ['🚲', 'دراجة', 'Bike'], ['🚢', 'سفينة', 'Ship'], ['🚆', 'قطار', 'Train'], ['🚑', 'إسعاف', 'Ambulance'],
    ['🚒', 'إطفاء', 'Fire truck'], ['🚜', 'جرار', 'Tractor'], ['🚀', 'صاروخ', 'Rocket'], ['🚁', 'مروحية', 'Helicopter'], ['⛵', 'قارب', 'Boat']];
  const FRUL = [['🍎', 'تفاحة', 'Apple'], ['🍌', 'موزة', 'Banana'], ['🍊', 'برتقالة', 'Orange'], ['🍇', 'عنب', 'Grapes'], ['🍉', 'بطيخ', 'Melon'], ['🍓', 'فراولة', 'Strawberry'], ['🍍', 'أناناس', 'Pineapple'],
    ['🍒', 'كرز', 'Cherry'], ['🍑', 'خوخ', 'Peach'], ['🥕', 'جزرة', 'Carrot'], ['🍅', 'بندورة', 'Tomato'], ['🥒', 'خيار', 'Cucumber'], ['🌽', 'ذرة', 'Corn'], ['🍋', 'ليمون', 'Lemon']];
  const TOYL = [['🧸', 'دبدوب', 'Teddy'], ['🎈', 'بالون', 'Balloon'], ['🎨', 'ألوان', 'Paints'], ['🧩', 'بزل', 'Puzzle'], ['🎲', 'نرد', 'Dice'], ['🎮', 'لعبة', 'Game'], ['🥁', 'طبل', 'Drum'],
    ['🎺', 'بوق', 'Trumpet'], ['🤖', 'روبوت', 'Robot'], ['🎠', 'دوّامة', 'Carousel'], ['🎁', 'هدية', 'Gift'], ['⚽', 'كرة', 'Ball'], ['🪁', 'طائرة ورقية', 'Kite']];
  const ALLN = ANIM.concat(VEHL, FRUL, TOYL);
  const EMS = a => a.map(x => x[0]);

  /* ================= مجموعات الصور للبزل ================= */
  const P_ANI = solos(EMS(ANIM));
  const P_ZOO = [
    sc(GRASS, [['☀️', 86, 14, 22], ['🌳', 14, 46, 34], ['🦒', 50, 50, 44], ['🐘', 80, 70, 38], ['🦓', 22, 78, 30], ['🌿', 52, 88, 16]]),
    sc(SAND, [['☀️', 16, 14, 24], ['🌵', 84, 40, 26], ['🐫', 48, 52, 44], ['🦁', 20, 78, 32], ['🐍', 80, 82, 20], ['🌵', 56, 88, 14]]),
    sc(GRASS, [['🌴', 14, 42, 34], ['🐵', 32, 62, 26], ['🦜', 76, 26, 22], ['🐯', 68, 68, 38], ['🍌', 46, 86, 16], ['☁️', 46, 14, 24]]),
    sc(SNOW, [['🐧', 28, 58, 32], ['🐻', 64, 56, 44], ['❄️', 16, 16, 20], ['❄️', 80, 20, 18], ['🐧', 86, 82, 20]])];
  const P_FARM = [
    sc(SKY, [['☀️', 14, 14, 22], ['🏠', 22, 42, 34], ['🐄', 58, 62, 36], ['🐑', 84, 72, 24], ['🌻', 12, 76, 20], ['🐔', 40, 82, 18], ['☁️', 70, 14, 22]]),
    sc(SKY, [['🚜', 40, 58, 44], ['🌾', 14, 78, 26], ['🌾', 84, 78, 26], ['🌳', 84, 40, 30], ['🐖', 20, 50, 26], ['☁️', 60, 14, 26]]),
    sc(SKY, [['🐴', 30, 56, 40], ['🥕', 72, 76, 22], ['🍎', 80, 32, 18], ['🌳', 78, 44, 34], ['🐓', 54, 82, 20], ['☀️', 14, 14, 22]]),
    sc(SKY, [['🏡', 50, 42, 40], ['🐕', 22, 76, 24], ['🐈', 78, 76, 22], ['🌷', 12, 52, 16], ['🌷', 90, 54, 16], ['🐦', 30, 18, 16], ['☁️', 72, 16, 24]])];
  const P_SEA = [
    sc(SEAB, [['🐠', 30, 42, 30], ['🐙', 68, 66, 36], ['🐚', 20, 86, 16], ['🌿', 86, 84, 18], ['🐟', 74, 32, 22]]),
    sc(SEAB, [['🐬', 50, 46, 44], ['☀️', 82, 10, 20], ['⛵', 22, 12, 22], ['🐠', 18, 72, 22], ['🦀', 78, 86, 22]]),
    sc(SEAB, [['🐳', 46, 46, 48], ['🐟', 16, 72, 20], ['🐡', 82, 62, 26], ['🦑', 20, 30, 22], ['⭐', 60, 86, 18]]),
    sc(SEAB, [['🐢', 48, 52, 38], ['🦈', 22, 26, 28], ['🐠', 80, 30, 20], ['🦀', 82, 84, 20], ['🐚', 18, 86, 16]])];
  const P_SPC = [
    sc(NIGHT, [['🌍', 50, 52, 40], ['🚀', 78, 22, 28], ['⭐', 16, 20, 14], ['⭐', 86, 78, 12], ['🌙', 20, 74, 24], ['✨', 60, 88, 14]]),
    sc(NIGHT, [['🪐', 50, 50, 48], ['🛸', 20, 22, 24], ['⭐', 84, 20, 14], ['☄️', 80, 78, 20], ['🌟', 18, 82, 16]]),
    sc(NIGHT, [['🌙', 30, 36, 44], ['🚀', 70, 60, 36], ['⭐', 64, 18, 14], ['⭐', 16, 84, 14], ['🛰️', 80, 20, 22]]),
    sc(NIGHT, [['☀️', 24, 30, 44], ['🌍', 70, 34, 24], ['🌕', 60, 76, 22], ['🚀', 22, 78, 26], ['⭐', 88, 14, 12]])];
  const P_TOY = solos(['🧸', '🎈', '🎨', '🧩', '🎲', '🎮', '🥁', '🎺', '🤖', '🎠', '🪁', '🎁']).concat([
    sc(ROOM, [['🧸', 24, 54, 36], ['🚂', 66, 76, 26], ['🎈', 80, 28, 26], ['🧩', 48, 32, 20], ['🎲', 22, 86, 16]]),
    sc(ROOM, [['🎠', 50, 48, 44], ['🎁', 20, 78, 24], ['🎈', 84, 26, 24], ['⭐', 20, 24, 16]])]);
  const P_VEH = solos(EMS(VEHL)).concat([
    sc(CITY, [['🏢', 16, 36, 34], ['🚌', 56, 68, 34], ['🚗', 24, 84, 22], ['🚦', 90, 46, 20], ['☁️', 66, 14, 22]]),
    sc(SKY, [['✈️', 40, 28, 34], ['🚁', 80, 18, 22], ['🚆', 50, 72, 36], ['☁️', 14, 16, 22]])]);
  const P_FRU = solos(EMS(FRUL)).concat([
    sc(WARM, [['🧺', 50, 66, 48], ['🍎', 34, 40, 24], ['🍌', 64, 36, 24], ['🍇', 50, 20, 20]]),
    sc(GRASS, [['🥕', 24, 70, 26], ['🍅', 54, 76, 22], ['🥒', 80, 68, 24], ['🌽', 40, 44, 28], ['☀️', 86, 14, 20]])]);
  const P_FOD = solos(['🍕', '🍔', '🍦', '🧁', '🍩', '🍪', '🥐', '🍞', '🧀', '🍗', '🌭', '🍰', '🥞']).concat([
    sc(WARM, [['🍽️', 50, 60, 50], ['🍕', 30, 28, 24], ['🍔', 72, 30, 24], ['🍟', 50, 86, 16]]),
    sc(PINK, [['🎂', 50, 56, 46], ['🍦', 20, 26, 22], ['🍩', 80, 28, 22], ['🍪', 22, 84, 18], ['🧁', 80, 84, 20]])]);
  const P_NAT = solos(['🌻', '🌹', '🌷', '🌺', '🍄', '🌵', '🌴', '🍀']).concat([
    sc(SKY, [['🌈', 50, 32, 56], ['🌳', 18, 66, 34], ['🌷', 60, 84, 18], ['🌸', 84, 72, 18], ['☁️', 16, 14, 22], ['🦋', 78, 40, 16]]),
    sc(SKY, [['⛰️', 32, 46, 46], ['🌲', 72, 62, 32], ['☀️', 84, 14, 22], ['🌲', 58, 72, 26], ['🦌', 20, 82, 22]]),
    sc(GRASS, [['🌻', 20, 56, 30], ['🌼', 52, 70, 22], ['🌺', 80, 56, 26], ['🐝', 36, 26, 18], ['🦋', 70, 24, 20], ['☀️', 88, 12, 18]])]);
  const P_HOM = solos(['🏠', '🛏️', '🛋️', '🚪', '🪑', '🛁', '📺', '🕰️', '🔑', '🧹']).concat([
    sc(ROOM, [['🛋️', 32, 68, 38], ['🖼️', 32, 26, 22], ['📺', 76, 58, 26], ['💡', 80, 16, 18], ['🧸', 56, 84, 16]]),
    sc(ROOM, [['🛏️', 40, 62, 44], ['🕰️', 80, 22, 22], ['🧸', 76, 72, 22], ['🌙', 18, 20, 20], ['📚', 84, 48, 16]]),
    sc(ROOM, [['🍳', 24, 36, 22], ['🥣', 50, 74, 22], ['🍞', 78, 70, 20], ['☕', 82, 34, 20], ['🍎', 24, 82, 18]])]);
  const P_JOB = solos(['👨‍⚕️', '👩‍🍳', '👨‍🚒', '👮', '👩‍🏫', '👨‍🌾', '👷', '👩‍🚀', '👩‍🔧', '👨‍🎨']);
  const P_BRD = solos(['🦋', '🐝', '🐞', '🐦', '🦆', '🦉', '🦅', '🐧', '🐓', '🦜', '🐛', '🐜', '🦢']);
  const P_SSN = [
    sc(GRASS, [['🌷', 18, 70, 22], ['🌸', 82, 40, 24], ['🦋', 50, 34, 22], ['🐦', 20, 24, 18], ['☀️', 86, 12, 20], ['🌱', 56, 82, 16]]),
    sc(BEACH, [['☀️', 80, 14, 26], ['🏖️', 44, 52, 40], ['🍉', 20, 86, 20], ['⛱️', 78, 62, 22], ['🐚', 52, 88, 14]]),
    sc(AUT, [['🍂', 20, 70, 24], ['🍁', 74, 66, 24], ['🌳', 50, 40, 40], ['🍄', 84, 86, 16], ['☁️', 20, 16, 22]]),
    sc(SNOW, [['⛄', 44, 58, 44], ['❄️', 18, 18, 22], ['❄️', 78, 28, 18], ['🌲', 84, 64, 32], ['☃️', 20, 78, 18]])];
  const P_SPT = solos(['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏓', '🥊', '⛸️', '🏆']).concat([
    sc(GRASS, [['🥅', 50, 36, 34], ['⚽', 50, 74, 26], ['☀️', 86, 12, 18], ['👟', 22, 80, 18]]),
    sc(ROOM, [['🏀', 30, 60, 30], ['🏆', 70, 56, 34], ['🥇', 52, 24, 20], ['⭐', 84, 20, 14]])]);
  const GL_COL = ['#E53935', '#1E88E5', '#43A047', '#FB8C00', '#8E24AA', '#00897B', '#D81B60'];
  const P_GLY = (EN ? 'ABCDEFGHJKMNPRSTW'.split('') : ['أ', 'ب', 'ت', 'ج', 'ح', 'د', 'س', 'ش', 'ع', 'م', 'ن', 'ه']).concat(['1', '2', '3', '4', '5', '6', '7', '8', '9'])
    .map((g, i) => ({ bg: PB[i % PB.length], it: [[g, 50, /\d/.test(g) || EN ? 54 : 50, /\d/.test(g) ? 80 : EN ? 78 : 62, GL_COL[i % GL_COL.length], 1]] }));
  const ALL_SC = [].concat(P_ZOO, P_FARM, P_SEA, P_SPC, P_NAT, P_SSN, P_HOM, P_TOY.slice(-2), P_VEH.slice(-2), P_FRU.slice(-2), P_FOD.slice(-2));

  /* ================= ١) بزل الصور بالسحب ================= */
  const STEPS = [[2, 2], [2, 3], [3, 3], [3, 4]];
  const jig = (pool, lv) => () => {
    const b = B(), my = window._gen; let rn = 0;
    const round = () => {
      let ix = Math.min(STEPS.length - 1, (lv || 0) + Math.floor(rn / 2)); if (S.lvl === 2) ix = Math.min(ix, 1); rn++;
      const R = STEPS[ix][0], C = STEPS[ix][1], sp = nx(pool), W = Math.floor((AVW(b) - 16) / C); let w = 0, left = R * C;
      let h = sub('اسحب كل قطعة إلى مكانها لتكتمل الصورة', 'Drag each piece to its place to complete the picture') + '<div class="zb" style="grid-template-columns:repeat(' + C + ',' + W + 'px)">';
      for (let k = 0; k < R * C; k++) h += '<div class="zs" data-k="' + k + '" style="width:' + W + 'px;height:' + W + 'px">' + piece(sp, Math.floor(k / C), k % C, R, C, W, W) + '</div>';
      h += '</div><div class="zt">';
      shuffle(RNG(R * C)).forEach(k => { h += '<div class="zp" data-k="' + k + '" style="width:' + W + 'px;height:' + W + 'px">' + piece(sp, Math.floor(k / C), k % C, R, C, W, W) + '</div>'; });
      b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
      const targets = () => Array.from(b.querySelectorAll('.zs:not(.ok)'));
      b.querySelectorAll('.zp').forEach(p => dragger(p, targets, (slot, el) => {
        if (slot.dataset.k !== el.dataset.k) { w = 1; return false; }
        slot.classList.add('ok'); el.remove(); chime('ok');
        if (--left === 0) win(my, w, '#zm', round);
        return true;
      }));
    };
    round();
  };

  /* ================= ٢) بازل منزلق ================= */
  const slide = pool => () => {
    const b = B(), my = window._gen; let rn = 0;
    const round = () => {
      const N = (rn < 1 || S.lvl === 2) ? 2 : 3; rn++;
      const nbs = i => { const r = Math.floor(i / N), c = i % N, a = []; if (r > 0) a.push(i - N); if (r < N - 1) a.push(i + N); if (c > 0) a.push(i - 1); if (c < N - 1) a.push(i + 1); return a; };
      const sp = nx(pool), W = Math.floor((AVW(b) - 16) / N), bl = N * N - 1, t = RNG(N * N);
      const solved = () => t.every((v, k) => v === k);
      let bi = bl, prev = -1, m = 0; const moves = N === 2 ? 14 : 44;
      while (m < moves || solved()) { const nb = nbs(bi).filter(x => x !== prev), j = nb[rnd(nb.length)]; t[bi] = t[j]; t[j] = bl; prev = bi; bi = j; m++; }
      let done = false;
      const draw = () => {
        let h = sub('اضغط القطعة المجاورة للفراغ لتحريكها حتى تكتمل الصورة', 'Tap a piece next to the gap to slide it until the picture is complete') +
          '<div class="sg2" style="grid-template-columns:repeat(' + N + ',' + W + 'px)">';
        t.forEach((v, k) => {
          const p = piece(sp, Math.floor(v / N), v % N, N, N, W, W);
          if (v === bl) h += '<div class="zst bl" style="width:' + W + 'px;height:' + W + 'px">' + (done ? p : '') + '</div>';
          else h += '<button class="zst" data-i="' + k + '" aria-label="' + (v + 1) + '" style="width:' + W + 'px;height:' + W + 'px">' + p + '</button>';
        });
        b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
        b.querySelectorAll('button.zst').forEach(x => {
          x.onclick = () => {
            if (done) return;
            const k = +x.dataset.i, e = t.indexOf(bl);
            if (nbs(e).indexOf(k) < 0) { shake(x); return; }
            t[e] = t[k]; t[k] = bl; chime('ok');
            if (solved()) { done = true; draw(); win(my, 0, '#zm', round, 2200); } else draw();
          };
        });
      };
      draw();
    };
    round();
  };

  /* ================= ٣) بدّل القطع (نقرتان لتبديل مكانين) ================= */
  const swp = (pool, sizes) => () => {
    const b = B(), my = window._gen; let rn = 0;
    const round = () => {
      let ix = Math.min(sizes.length - 1, Math.floor(rn / 2)); if (S.lvl === 2) ix = 0; rn++;
      const R = sizes[ix][0], C = sizes[ix][1], sp = nx(pool), W = Math.floor((AVW(b) - 16) / C), H = R === 1 ? Math.min(Math.round(W * C * .8), 280) : W, n = R * C;
      let t; do { t = shuffle(RNG(n)); } while (t.every((v, i) => v === i) || (n > 4 && t.filter((v, i) => v === i).length > 1));
      let sel = -1, w = 0, done = false;
      const draw = () => {
        let h = sub(R === 1 ? 'اضغط شريحتين لتبديل مكانيهما حتى تكتمل الصورة' : 'اضغط قطعتين لتبديل مكانيهما حتى تكتمل الصورة', R === 1 ? 'Tap two strips to swap them until the picture is complete' : 'Tap two pieces to swap them until the picture is complete') +
          '<div class="sg2" style="grid-template-columns:repeat(' + C + ',' + W + 'px)">';
        t.forEach((v, k) => { h += '<button class="zw' + (t[k] === k ? ' ok' : '') + (sel === k ? ' sel' : '') + '" data-i="' + k + '" aria-label="' + (k + 1) + '" style="width:' + W + 'px;height:' + H + 'px">' + piece(sp, Math.floor(v / C), v % C, R, C, W, H) + '</button>'; });
        b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
        b.querySelectorAll('.zw').forEach(x => {
          x.onclick = () => {
            if (done) return;
            const k = +x.dataset.i;
            if (sel < 0) { sel = k; draw(); return; }
            if (sel === k) { sel = -1; draw(); return; }
            const a = t[sel]; t[sel] = t[k]; t[k] = a; if (t[sel] !== sel && t[k] !== k) w = 1; sel = -1; chime('ok');
            if (t.every((v, i) => v === i)) { done = true; draw(); win(my, w, '#zm', round, 2000); } else draw();
          };
        });
      };
      draw();
    };
    round();
  };

  /* ================= ٤) دوّر القطع ================= */
  const rot = pool => () => {
    const b = B(), my = window._gen; let rn = 0;
    const round = () => {
      const N = (rn < 1 || S.lvl === 2) ? 2 : 3; rn++;
      const sp = nx(pool), W = Math.floor((AVW(b) - 16) / N), q = RNG(N * N).map(() => rnd(4));
      if (q.every(v => v === 0)) q[0] = 1;
      let w = 0, done = false;
      let h = sub('اضغط كل قطعة لتدويرها حتى تصبح الصورة معتدلة', 'Tap each piece to turn it until the picture is upright') + '<div class="sg2" style="grid-template-columns:repeat(' + N + ',' + W + 'px)">';
      for (let k = 0; k < N * N; k++) h += '<button class="zr" data-i="' + k + '" aria-label="' + (k + 1) + '" style="width:' + W + 'px;height:' + W + 'px"><span class="zri" style="transform:rotate(' + q[k] * 90 + 'deg)">' + piece(sp, Math.floor(k / N), k % N, N, N, W, W) + '</span></button>';
      b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
      b.querySelectorAll('.zr').forEach(x => {
        x.onclick = () => {
          if (done) return;
          const k = +x.dataset.i; q[k]++; x.firstChild.style.transform = 'rotate(' + q[k] * 90 + 'deg)'; chime('ok');
          if (q.every(v => v % 4 === 0)) { done = true; win(my, w, '#zm', round, 1900); }
        };
      });
    };
    round();
  };

  /* ================= ٥) نصف الصورة: اسحب النصف الثاني ================= */
  function halves() {
    const b = B(), my = window._gen; let rn = 0;
    const round = () => {
      const n = S.lvl === 2 ? 2 : (rn < 2 ? 3 : 4); rn++;
      const items = pick(P_ANI.concat(solos(EMS(VEHL))), n), W = Math.min(108, Math.floor((AVW(b) - 20) / 2));
      let w = 0, left = n;
      let h = sub('اسحب النصف الناقص ليكتمل كل رسم', 'Drag the missing half to complete each picture');
      items.forEach((sp, k) => { h += '<div class="zrw"><div class="zl">' + piece(sp, 0, 0, 1, 2, W, W) + '</div><div class="zs" data-k="' + k + '" style="width:' + W + 'px;height:' + W + 'px">' + piece(sp, 0, 1, 1, 2, W, W) + '</div></div>'; });
      h += '<div class="zt">';
      shuffle(RNG(n)).forEach(k => { h += '<div class="zp" data-k="' + k + '" style="width:' + W + 'px;height:' + W + 'px">' + piece(items[k], 0, 1, 1, 2, W, W) + '</div>'; });
      b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
      b.querySelectorAll('.zp').forEach(p => dragger(p, () => Array.from(b.querySelectorAll('.zs:not(.ok)')), (slot, el) => {
        if (slot.dataset.k !== el.dataset.k) { w = 1; return false; }
        slot.classList.add('ok'); slot.style.borderStyle = 'solid'; slot.style.borderColor = 'var(--ok)'; el.remove(); chime('ok');
        if (--left === 0) win(my, w, '#zm', round);
        return true;
      }));
    };
    round();
  }

  /* ================= ٦) طابق الظل بالسحب ================= */
  const shadow = pool => () => {
    const b = B(), my = window._gen; let rn = 0;
    const round = () => {
      const n = S.lvl === 2 ? 3 : (rn < 2 ? 3 : 4); rn++;
      const items = pick(pool, n), W = Math.min(92, Math.floor((AVW(b) - 20) / Math.min(n, 3)) - 16), fs = Math.round(W * .68);
      let w = 0, left = n;
      let h = sub('اسحب كل صورة إلى ظلّها', 'Drag each picture onto its shadow') + '<div class="zb4">';
      shuffle(items.map((x, i) => i)).forEach(i => { h += '<div class="zsl" data-k="' + i + '" style="width:' + W + 'px;height:' + W + 'px"><span class="zsh" style="font-size:' + fs + 'px;line-height:1">' + items[i][0] + '</span></div>'; });
      h += '</div><div class="zt">';
      shuffle(items.map((x, i) => i)).forEach(i => { h += '<div class="zp zem" data-k="' + i + '" style="width:' + W + 'px;height:' + W + 'px;font-size:' + fs + 'px">' + items[i][0] + '</div>'; });
      b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
      b.querySelectorAll('.zp').forEach(p => dragger(p, () => Array.from(b.querySelectorAll('.zsl:not(.ok)')), (slot, el) => {
        if (slot.dataset.k !== el.dataset.k) { w = 1; return false; }
        slot.classList.add('ok'); el.remove(); chime('ok');
        if (--left === 0) win(my, w, '#zm', round);
        return true;
      }));
    };
    round();
  };

  /* ================= ٧) أسئلة اختيار (ظل، قطعة ناقصة، نصف سفلي) ================= */
  const shadowQ = pool => quiz('#q-gen', () => {
    const x = nx(pool), c = shuffle([x].concat(pick(pool.filter(y => y !== x), 2)));
    return { big: '<span class="zsq">' + x[0] + '</span>', prompt: T('ما صاحب هذا الظلّ؟', 'Whose shadow is this?'), ans: c.indexOf(x),
      opts: c.map(y => ({ html: '<span class="ic">' + y[0] + '</span>', say: EN ? y[2] : y[1] })) };
  });
  const missing = quiz('#q-gen', () => {
    const sp = nx(ALL_SC), m = rnd(4), W = 82, others = pick(ALL_SC.filter(e => e !== sp), 2);
    let h = '<div class="zb" style="grid-template-columns:repeat(2,' + W + 'px);margin:.4rem auto">';
    for (let k = 0; k < 4; k++) {
      if (k === m) h += '<div class="zs" style="width:' + W + 'px;height:' + W + 'px;border:3px dashed var(--primary);display:grid;place-items:center;font-size:2rem;font-weight:700">?</div>';
      else h += '<div class="zs ok" style="width:' + W + 'px;height:' + W + 'px">' + piece(sp, k >> 1, k & 1, 2, 2, W, W) + '</div>';
    }
    h += '</div>';
    const c = shuffle([sp].concat(others));
    return { big: h, prompt: T('أيّ قطعة تُكمل الصورة؟', 'Which piece completes the picture?'), ans: c.indexOf(sp),
      opts: c.map((e, i) => ({ html: piece(e, m >> 1, m & 1, 2, 2, W, W), say: T('الخيار ', 'Option ') + (i + 1) })) };
  });
  const POOL_TB = ANIM.concat(VEHL).filter(x => x[0].length < 4);
  const topBottom = quiz('#q-gen', () => {
    const x = nx(POOL_TB), c = shuffle([x].concat(pick(POOL_TB.filter(y => y !== x), 2))), W = 108, sp = e => solo(e[0], POOL_TB.indexOf(e));
    const h = '<div style="display:inline-block;direction:ltr"><div style="border-radius:8px 8px 0 0;overflow:hidden">' + piece(sp(x), 0, 0, 2, 1, W, W / 2) +
      '</div><div class="zs" style="width:' + W + 'px;height:' + (W / 2) + 'px;border:3px dashed var(--primary);border-radius:0 0 8px 8px;display:grid;place-items:center;font-size:1.8rem;font-weight:700">?</div></div>';
    return { big: h, prompt: T('أيّ نصف سفلي يناسب الجزء العلوي؟', 'Which bottom half fits the top?'), ans: c.indexOf(x),
      opts: c.map((y, i) => ({ html: piece(sp(y), 1, 0, 2, 1, 100, 50), say: T('الخيار ', 'Option ') + (i + 1) })) };
  });

  /* ================= ٨) تركيب الأشكال من قطع (بنّاء) ================= */
  const SHP = {
    tri: 'clip-path:polygon(50% 0,0 100%,100% 100%);', flip: 'clip-path:polygon(0 0,100% 0,50% 100%);', pl: 'clip-path:polygon(0 50%,100% 0,100% 100%);', pr: 'clip-path:polygon(0 0,100% 50%,0 100%);',
    ci: 'border-radius:50%;', up: 'border-radius:50% 50% 0 0/100% 100% 0 0;', half: 'border-radius:0 0 50% 50%/0 0 100% 100%;', dia: 'clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);',
    tz: 'clip-path:polygon(18% 0,82% 0,100% 100%,0 100%);', rt: 'clip-path:polygon(0 0,100% 100%,0 100%);', lt: 'clip-path:polygon(100% 0,100% 100%,0 100%);', pill: 'border-radius:999px;', rr: 'border-radius:12px;'
  };
  const shp = s => SHP[s] || 'border-radius:3px;';
  const EYE = 'radial-gradient(circle,#222 0 38%,#fff 40%)';
  const P = (t, x, y, w, h, c, s, o) => ({ t, x, y, w, h, c, s, bg: o && o.bg, base: o && o.base });
  const DES_ANI = [
    [P('wt', 0, 190, 240, 50, '#4FC3F7', 0, { base: 1 }), P('tl', 140, 92, 62, 70, '#E65100', 'pl'), P('bd', 30, 85, 124, 80, '#FB8C00', 'ci', { base: 1 }), P('fn', 70, 58, 46, 38, '#E65100', 'tri'),
      P('ey', 48, 108, 20, 20, '#fff', 'ci', { bg: EYE }), P('bb', 18, 48, 18, 18, '#81D4FA', 'ci'), P('bb', 38, 24, 12, 12, '#81D4FA', 'ci')],
    [P('wt', 0, 190, 240, 50, '#4FC3F7', 0, { base: 1 }), P('bd', 50, 110, 130, 90, '#FFD54F', 'ci', { base: 1 }), P('tl', 168, 106, 36, 36, '#FFD54F', 'tri'), P('hd', 40, 52, 78, 78, '#FFD54F', 'ci'),
      P('bk', 14, 88, 32, 22, '#FB8C00', 'pl'), P('ey', 62, 74, 16, 16, '#222', 'ci'), P('wg', 92, 126, 66, 42, '#FBC02D', 'half')],
    [P('ea', 46, 26, 54, 58, '#FFB74D', 'tri'), P('ea', 140, 26, 54, 58, '#FFB74D', 'tri'), P('hd', 36, 60, 168, 150, '#FFB74D', 'ci', { base: 1 }),
      P('ey', 74, 104, 32, 32, '#fff', 'ci', { bg: EYE }), P('ey', 134, 104, 32, 32, '#fff', 'ci', { bg: EYE }), P('ns', 110, 140, 20, 16, '#EC407A', 'flip'),
      P('wk', 28, 154, 58, 5, '#5D4037'), P('wk', 154, 154, 58, 5, '#5D4037')],
    [P('sh', 40, 92, 160, 92, '#43A047', 'up'), P('hd', 188, 118, 42, 38, '#8BC34A', 'ci'), P('lg', 62, 176, 32, 30, '#8BC34A', 'rr'), P('lg', 148, 176, 32, 30, '#8BC34A', 'rr'),
      P('sp', 86, 108, 26, 22, '#2E7D32', 'ci'), P('sp', 128, 108, 26, 22, '#2E7D32', 'ci'), P('ey', 210, 126, 10, 10, '#222', 'ci')],
    [P('br', 14, 206, 212, 12, '#795548', 0, { base: 1 }), P('tl', 20, 96, 56, 38, '#1E88E5', 'pr'), P('bd', 58, 90, 112, 92, '#42A5F5', 'ci', { base: 1 }), P('hd', 142, 54, 62, 62, '#42A5F5', 'ci'),
      P('bk', 198, 76, 32, 24, '#FB8C00', 'pr'), P('ey', 168, 70, 13, 13, '#222', 'ci'), P('wg', 84, 112, 56, 36, '#1E88E5', 'ci'), P('lg', 98, 178, 6, 30, '#FB8C00'), P('lg', 124, 178, 6, 30, '#FB8C00')]
  ];
  const DES_VEH = [
    [P('rd', 0, 196, 240, 18, '#757575', 0, { base: 1 }), P('cb', 66, 64, 108, 50, '#EF5350', 'tz'), P('bd', 28, 108, 184, 58, '#E53935', 'rr'), P('wn', 84, 74, 34, 30, '#BBDEFB'), P('wn', 124, 74, 34, 30, '#BBDEFB'),
      P('wh', 46, 148, 46, 46, '#212121', 'ci'), P('wh', 148, 148, 46, 46, '#212121', 'ci'), P('lt', 198, 120, 16, 16, '#FFEB3B', 'ci')],
    [P('sea', 0, 184, 240, 56, '#29B6F6', 0, { base: 1 }), P('ms', 116, 36, 8, 108, '#5D4037'), P('s1', 124, 42, 62, 92, '#FFCDD2', 'rt'), P('s2', 52, 70, 60, 64, '#BBDEFB', 'lt'),
      P('fg', 124, 24, 28, 18, '#E53935', 'pr'), P('hl', 36, 138, 168, 58, '#6D4C41', 'half')],
    [P('rl', 10, 200, 220, 8, '#5D4037', 0, { base: 1 }), P('wg', 126, 112, 100, 64, '#FB8C00', 'rr'), P('en', 14, 116, 94, 60, '#1E88E5', 'rr'), P('cb', 70, 82, 40, 36, '#0D47A1'),
      P('ch', 26, 80, 24, 38, '#455A64'), P('sm', 20, 44, 30, 30, '#CFD8DC', 'ci'), P('wh', 26, 166, 34, 34, '#212121', 'ci'), P('wh', 68, 166, 34, 34, '#212121', 'ci'),
      P('wh', 138, 166, 34, 34, '#212121', 'ci'), P('wh', 180, 166, 34, 34, '#212121', 'ci')],
    [P('tl', 22, 50, 50, 50, '#E53935', 'tri'), P('bd', 20, 96, 176, 50, '#ECEFF1', 'pill', { base: 1 }), P('ns', 192, 96, 44, 50, '#E53935', 'pr'), P('wg', 88, 116, 96, 72, '#90A4AE', 'tz'),
      P('wn', 64, 110, 22, 22, '#64B5F6', 'ci'), P('wn', 98, 110, 22, 22, '#64B5F6', 'ci'), P('wn', 132, 110, 22, 22, '#64B5F6', 'ci')],
    [P('rd', 0, 196, 240, 18, '#757575', 0, { base: 1 }), P('bd', 18, 68, 204, 102, '#FDD835', 'rr', { base: 1 }), P('wn', 32, 84, 42, 36, '#BBDEFB'), P('wn', 82, 84, 42, 36, '#BBDEFB'),
      P('wn', 132, 84, 42, 36, '#BBDEFB'), P('dr', 182, 84, 30, 86, '#F9A825'), P('wh', 42, 150, 44, 44, '#212121', 'ci'), P('wh', 150, 150, 44, 44, '#212121', 'ci')]
  ];
  const DES_TOY = [
    [P('vs', 118, 24, 4, 142, '#6D4C41'), P('hs', 66, 84, 108, 4, '#6D4C41'), P('kt', 60, 16, 120, 150, '#EC407A', 'dia'), P('sr', 118, 166, 4, 56, '#9E9E9E'),
      P('b1', 104, 180, 32, 12, '#FFEB3B', 'rr'), P('b2', 104, 198, 32, 12, '#42A5F5', 'rr'), P('b3', 104, 216, 32, 12, '#66BB6A', 'rr')],
    [P('cn', 76, 118, 88, 112, '#D7A86E', 'flip'), P('s1', 64, 76, 112, 74, '#F48FB1', 'ci'), P('s2', 80, 42, 80, 64, '#FFF59D', 'ci'), P('ch', 108, 14, 26, 26, '#E53935', 'ci')],
    [P('bd', 56, 112, 128, 118, '#A1887F', 'ci'), P('ea', 58, 26, 42, 42, '#8D6E63', 'ci'), P('ea', 140, 26, 42, 42, '#8D6E63', 'ci'), P('hd', 70, 40, 100, 92, '#A1887F', 'ci'),
      P('sn', 94, 86, 52, 40, '#D7CCC8', 'ci'), P('ns', 110, 90, 20, 14, '#3E2723', 'ci'), P('ey', 88, 64, 15, 15, '#222', 'ci'), P('ey', 137, 64, 15, 15, '#222', 'ci')],
    [P('st', 62, 104, 3, 112, '#9E9E9E'), P('st', 124, 90, 3, 126, '#9E9E9E'), P('st', 178, 108, 3, 108, '#9E9E9E'), P('gf', 84, 196, 72, 40, '#8E24AA', 'rr', { base: 1 }),
      P('b1', 30, 22, 66, 82, '#E53935', 'ci'), P('b2', 92, 8, 66, 82, '#FDD835', 'ci'), P('b3', 146, 26, 66, 82, '#1E88E5', 'ci')],
    [P('wl', 40, 110, 160, 100, '#BCAAA4'), P('tw', 24, 70, 46, 140, '#A1887F'), P('tw', 170, 70, 46, 140, '#A1887F'), P('rf', 18, 28, 58, 52, '#E53935', 'tri'), P('rf', 164, 28, 58, 52, '#E53935', 'tri'),
      P('dr', 104, 148, 32, 62, '#5D4037', 'up'), P('wn', 38, 100, 18, 28, '#FFEB3B', 'up'), P('wn', 184, 100, 18, 28, '#FFEB3B', 'up')]
  ];
  const DES_NAT = [
    [P('sm', 114, 110, 12, 112, '#388E3C'), P('lf', 124, 166, 50, 22, '#66BB6A', 'ci'), P('lf', 66, 176, 50, 22, '#66BB6A', 'ci'), P('pt', 100, 26, 40, 52, '#EC407A', 'ci'), P('pt', 100, 84, 40, 52, '#EC407A', 'ci'),
      P('pt', 60, 60, 52, 40, '#EC407A', 'ci'), P('pt', 128, 60, 52, 40, '#EC407A', 'ci'), P('ct', 102, 62, 36, 36, '#FFEB3B', 'ci')],
    [P('r1', 14, 50, 212, 106, '#E53935', 'up'), P('r2', 30, 66, 180, 90, '#FB8C00', 'up'), P('r3', 46, 82, 148, 74, '#FDD835', 'up'), P('r4', 62, 98, 116, 58, '#43A047', 'up'),
      P('r5', 78, 114, 84, 42, '#1E88E5', 'up'), P('cl', 0, 136, 78, 50, '#fff', 'ci'), P('cl', 162, 136, 78, 50, '#fff', 'ci')],
    [P('wu', 34, 38, 86, 88, '#AB47BC', 'ci'), P('wu', 120, 38, 86, 88, '#AB47BC', 'ci'), P('wl', 48, 108, 72, 72, '#CE93D8', 'ci'), P('wl', 120, 108, 72, 72, '#CE93D8', 'ci'),
      P('bd', 112, 52, 16, 140, '#4E342E', 'pill'), P('hd', 106, 34, 28, 28, '#4E342E', 'ci'), P('an', 107, 8, 3, 28, '#4E342E'), P('an', 130, 8, 3, 28, '#4E342E')],
    [P('gr', 0, 222, 240, 18, '#7CB342', 0, { base: 1 }), P('tk', 104, 140, 32, 86, '#6D4C41'), P('c1', 44, 72, 152, 104, '#43A047', 'ci'), P('c2', 70, 22, 100, 94, '#66BB6A', 'ci'),
      P('ap', 80, 88, 22, 22, '#E53935', 'ci'), P('ap', 122, 66, 22, 22, '#E53935', 'ci'), P('ap', 142, 112, 22, 22, '#E53935', 'ci')]
  ];
  const build = designs => () => {
    const b = B(), my = window._gen;
    const round = () => {
      const D = nx(designs), k = Math.min(1.1, AVW(b) / 240); let w = 0, left = 0;
      let h = sub('اسحب كل قطعة إلى ظلّها لتركيب الصورة', 'Drag each piece onto its shadow to build the picture') + '<div class="zas" style="width:' + (240 * k) + 'px;height:' + (240 * k) + 'px">';
      D.forEach(p => {
        const pos = 'left:' + (p.x * k) + 'px;top:' + (p.y * k) + 'px;width:' + (p.w * k) + 'px;height:' + (p.h * k) + 'px;' + shp(p.s);
        if (p.base) h += '<div class="za ok" style="' + pos + 'background:' + (p.bg || p.c) + '"></div>';
        else { left++; h += '<div class="za" data-t="' + p.t + '" style="' + pos + '"></div>'; }
      });
      h += '</div><div class="zt">';
      shuffle(D.filter(p => !p.base)).forEach(p => {
        h += '<div class="zap" data-t="' + p.t + '" data-bg="' + (p.bg || p.c) + '" style="width:' + Math.max(32, p.w * k) + 'px;height:' + Math.max(32, p.h * k) + 'px"><div class="zai" style="width:' + (p.w * k) + 'px;height:' + (p.h * k) + 'px;' + shp(p.s) + 'background:' + (p.bg || p.c) + '"></div></div>';
      });
      b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
      b.querySelectorAll('.zap').forEach(a => dragger(a, el => Array.from(b.querySelectorAll('.za:not(.ok)[data-t="' + el.dataset.t + '"]')), (slot, el) => {
        slot.classList.add('ok'); slot.style.background = el.dataset.bg; el.remove(); chime('ok');
        if (--left === 0) win(my, w, '#zm', round, 2000);
        return true;
      }));
    };
    round();
  };

  /* ================= ٩) برج هانوي ================= */
  function hanoi() {
    const b = B(), my = window._gen; let rn = 0;
    const COL = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5'];
    const round = () => {
      let n = Math.min(5, 3 + Math.floor(rn / 2)); if (S.lvl === 2) n = Math.min(n, 3); rn++;
      const pg = [RNG(n).map(i => n - i), [], []], pw = Math.floor(AVW(b) / 3) - 4, mx = pw - 14, mn = 30, step = n > 1 ? (mx - mn) / (n - 1) : 0;
      let sel = -1, mv = 0, done = false, w = 0;
      const draw = () => {
        let h = sub('انقل كل الأقراص إلى العمود الأخير. لا تضع قرصاً كبيراً فوق قرص أصغر', 'Move every disc to the last peg. Never put a big disc on a smaller one') + '<div class="zh">';
        pg.forEach((p, i) => {
          h += '<button class="zpeg' + (sel === i ? ' sel' : '') + '" data-i="' + i + '" aria-label="' + T('عمود ', 'Peg ') + (i + 1) + '" style="width:' + pw + 'px"><i class="zrod"></i>';
          p.forEach(d => { h += '<i class="zdk" style="width:' + Math.round(mn + (d - 1) * step) + 'px;background:' + COL[(d - 1) % 5] + '"></i>'; });
          h += '</button>';
        });
        b.innerHTML = h + '</div><p class="msg" id="zm" role="status">' + T('الحركات: ', 'Moves: ') + mv + '</p>';
        b.querySelectorAll('.zpeg').forEach(x => {
          x.onclick = () => {
            if (done) return;
            const i = +x.dataset.i;
            if (sel < 0) { if (pg[i].length) { sel = i; chime('ok'); draw(); } return; }
            if (sel === i) { sel = -1; draw(); return; }
            const d = pg[sel][pg[sel].length - 1], top = pg[i][pg[i].length - 1];
            if (top && top < d) { w = 1; chime('no'); sel = -1; draw(); const m = Q('#zm'); if (m) m.textContent = T('القرص الصغير فوق الكبير فقط 🌱', 'Only a small disc on a bigger one 🌱'); return; }
            pg[sel].pop(); pg[i].push(d); mv++; sel = -1; chime('ok');
            if (pg[2].length === n) { done = true; draw(); win(my, w, '#zm', round, 2400); } else draw();
          };
        });
      };
      draw();
    };
    round();
  }

  /* ================= ١٠) رتّب حسب الحجم ================= */
  const sizer = pool => () => {
    const b = B(), my = window._gen; let rn = 0;
    const round = () => {
      const k = S.lvl === 2 ? 3 : (rn < 2 ? 4 : 5), x = nx(pool), asc = rnd(2) === 0, all = [26, 40, 56, 74, 96], sz = pick(all, k).sort((a, c) => a - c); rn++;
      let pos = 0, w = 0, h = sub(asc ? 'اضغط من الأصغر إلى الأكبر' : 'اضغط من الأكبر إلى الأصغر', asc ? 'Tap from the smallest to the biggest' : 'Tap from the biggest to the smallest') +
        '<div class="zrow" id="zr"></div><div class="zb4" id="zo">';
      shuffle(sz.map((s, i) => i)).forEach(i => { h += '<button class="opt" data-i="' + i + '" aria-label="' + (i + 1) + '" style="min-width:' + Math.max(70, sz[i] + 26) + 'px;font-size:' + sz[i] + 'px;line-height:1.15">' + x[0] + '</button>'; });
      b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
      const want = asc ? sz.map((s, i) => i) : sz.map((s, i) => k - 1 - i);
      b.querySelectorAll('#zo .opt').forEach(o => {
        o.onclick = () => {
          if (+o.dataset.i === want[pos]) {
            const s = document.createElement('span'); s.textContent = x[0]; s.style.cssText = 'font-size:' + sz[+o.dataset.i] + 'px;line-height:1'; Q('#zr').appendChild(s);
            o.style.visibility = 'hidden'; o.disabled = true; pos++; chime('ok');
            if (pos === k) win(my, w, '#zm', round);
          } else { w = 1; shake(o); chime('no'); }
        };
      });
    };
    round();
  };

  /* ================= ١١) انسخ صورة البكسل ================= */
  const PXC = { o: '#FB8C00', k: '#212121', p: '#EC407A', y: '#FDD835', g: '#43A047', b: '#1E88E5', r: '#E53935', n: '#8D6E63', e: '#B0BEC5' };
  const PX_ANI = [
    ['o.....o', 'oo...oo', 'ooooooo', 'okoooko', 'ooopooo', '.ooooo.', '..ooo..'],
    ['.......', '..ooo.o', '.oooooo', 'okooooo', '.oooooo', '..ooo.o', '.......'],
    ['.......', 'pp...pp', 'pppkppp', 'pppkppp', '.ppkpp.', 'pp.k.pp', '.......'],
    ['...g...', '..ggg..', '.ggggg.', 'ggggggg', '.ggggg.', '...n...', '...n...'],
    ['..ppp..', '.ppypp.', '.pyyyp.', '.ppypp.', '..ppp..', '..gg...', '...g...']];
  const PX_THG = [
    ['.rr.rr.', 'rrrrrrr', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'],
    ['...r...', '..rrr..', '.rrrrr.', 'rrrrrrr', '.yyyyy.', '.yybyy.', '.yybyy.'],
    ['.......', '..bbb..', '.bbbbb.', 'bbbbbbb', 'bbbbbbb', '.kk.kk.', '.......'],
    ['...y...', '...y...', 'yyyyyyy', '.yyyyy.', '..yyy..', '.yy.yy.', '.y...y.'],
    ['...r...', '..rrr..', '..eee..', '..ebe..', '..eee..', '.reeer.', '..o.o..'],
    ['..ppp..', '.ppppp.', '.ppppp.', '..ooo..', '..ooo..', '...o...', '...o...']];
  const pixel = designs => () => {
    const b = B(), my = window._gen;
    const round = () => {
      const D = nx(designs), N = 7, flat = D.join('').split(''), cs = Math.floor(Math.min(AVW(b), 300) / N);
      const cur = flat.map(() => '.'), pal = Array.from(new Set(flat.filter(c => c !== '.'))); let sel = pal[0], w = 0, done = false;
      const grid = (id, cell, arr, cls) => {
        let g = '<div class="zpx ' + cls + '" id="' + id + '" style="grid-template-columns:repeat(' + N + ',' + cell + 'px)">';
        arr.forEach((c, j) => { g += '<' + (cls === 'zpd' ? 'button' : 'div') + ' class="zpc" data-i="' + j + '" style="width:' + cell + 'px;height:' + cell + 'px;' + (c === '.' ? '' : 'background:' + PXC[c]) + '"' + (cls === 'zpd' ? ' aria-label="' + T('خانة ', 'cell ') + (j + 1) + '"' : '') + '></' + (cls === 'zpd' ? 'button' : 'div') + '>'; });
        return g + '</div>';
      };
      b.innerHTML = sub('انسخ الصورة: اختر لوناً ثم اضغط الخانات', 'Copy the picture: pick a colour, then tap the squares') + grid('zt', 22, flat, 'zt') +
        '<p class="sub" style="margin:.4rem 0">' + T('ارسم هنا', 'Draw here') + '</p>' + grid('zd', cs, cur, 'zpd') +
        '<div class="row" style="margin-top:.8rem">' + pal.map((c, j) => '<button class="sw' + (j === 0 ? ' on' : '') + '" data-c="' + c + '" style="background:' + PXC[c] + '" aria-label="' + c + '"></button>').join('') +
        '<button class="btn alt" id="zx" aria-label="' + T('ممحاة', 'Eraser') + '">🧽</button></div><p class="msg" id="zm" role="status"></p>';
      b.querySelectorAll('.sw').forEach(x => { x.onclick = () => { sel = x.dataset.c; b.querySelectorAll('.sw').forEach(y => y.classList.toggle('on', y === x)); }; });
      Q('#zx').onclick = () => { sel = '.'; b.querySelectorAll('.sw').forEach(y => y.classList.remove('on')); };
      b.querySelectorAll('#zd .zpc').forEach(x => {
        x.onclick = () => {
          if (done) return;
          const k = +x.dataset.i; cur[k] = sel; x.style.background = sel === '.' ? '' : PXC[sel];
          if (cur.every((v, j) => v === flat[j])) { done = true; win(my, w, '#zm', round, 1900); }
        };
      });
    };
    round();
  };

  /* ================= ١٢) أكمل التسلسل (حروف أو أعداد) ================= */
  const seqGame = kind => () => {
    const b = B(), my = window._gen; let rn = 0;
    const AB = EN ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('') : ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'];
    const round = () => {
      const len = rn < 2 ? 5 : 6, hide = S.lvl === 2 ? 1 : (rn < 2 ? 1 : 2); let arr, pool;
      if (kind === 'abc') { const s = rnd(AB.length - len + 1); arr = AB.slice(s, s + len); pool = AB; }
      else {
        const stp = [1, 1, 2, 5, 10][Math.min(4, Math.floor(rn / 2))], s0 = stp === 1 ? 1 + rnd(8) : stp * (1 + rnd(3));
        arr = RNG(len).map(i => s0 + i * stp); if (stp === 1 && rnd(3) === 0) arr.reverse();
        pool = RNG(25).map(i => (stp === 1 ? 0 : stp) * (i + 1) || i + 1).concat(arr);
      }
      rn++;
      const hid = pick(RNG(len - 2).map(i => i + 1), hide), vals = hid.map(i => arr[i]);
      const dis = pick(Array.from(new Set(pool)).filter(v => arr.indexOf(v) < 0), 2), opts = shuffle(vals.concat(dis));
      let w = 0, left = hide;
      b.innerHTML = sub('أكمل الخانات الناقصة بالترتيب الصحيح', 'Fill the missing boxes in the right order') +
        '<div class="zqr" style="direction:' + (kind === 'abc' && !EN ? 'rtl' : 'ltr') + '">' + arr.map((v, i) => hid.indexOf(i) >= 0 ? '<div class="zq" data-v="' + v + '"></div>' : '<div class="zq ok">' + v + '</div>').join('') + '</div>' +
        '<div class="zb4">' + opts.map(v => '<button class="opt" data-v="' + v + '" style="min-width:76px;font-size:2rem">' + v + '</button>').join('') + '</div><p class="msg" id="zm" role="status"></p>';
      b.querySelectorAll('.opt').forEach(o => {
        o.onclick = () => {
          const t = Array.from(b.querySelectorAll('.zq[data-v]:not(.ok)')).find(q => q.dataset.v === o.dataset.v);
          if (t) { t.textContent = o.dataset.v; t.classList.add('ok'); o.style.visibility = 'hidden'; o.disabled = true; chime('ok'); if (--left === 0) win(my, w, '#zm', round); }
          else { w = 1; shake(o); chime('no'); }
        };
      });
    };
    round();
  };

  /* ================= ١٣) ركّب الكلمة (حسب الموضوع) ================= */
  const wordGame = list => () => {
    const b = B(), my = window._gen;
    const ws = list.map(x => [x[0], EN ? x[2].toUpperCase() : x[1]]).filter(x => x[1].indexOf(' ') < 0 && Array.from(x[1]).length >= 2 && Array.from(x[1]).length <= (S.lvl === 2 ? 4 : 7));
    const round = () => {
      const x = nx(ws), L = Array.from(x[1]); let pos = 0, w = 0;
      const idx = shuffle(L.map((_, i) => i));
      b.innerHTML = sub('اضغط الحروف بالترتيب لتكتب اسم الصورة', 'Tap the letters in order to spell the picture') + '<div class="big" style="font-size:4rem" aria-hidden="true">' + x[0] + '</div>' +
        '<div class="zqr" style="direction:' + (EN ? 'ltr' : 'rtl') + '">' + L.map(() => '<div class="zq"></div>').join('') + '</div>' +
        '<div class="zqr" style="direction:' + (EN ? 'ltr' : 'rtl') + '">' + idx.map(i => '<button class="opt" data-i="' + i + '" aria-label="' + L[i] + '" style="min-width:64px;font-size:2rem">' + L[i] + '</button>').join('') + '</div><p class="msg" id="zm" role="status"></p>';
      const slots = b.querySelectorAll('.zq');
      b.querySelectorAll('.opt').forEach(t => {
        t.onclick = () => {
          if (L[+t.dataset.i] === L[pos]) { slots[pos].textContent = L[pos]; slots[pos].classList.add('ok'); t.style.visibility = 'hidden'; t.disabled = true; pos++; chime('ok'); if (pos === L.length) win(my, w, '#zm', round); }
          else { w = 1; shake(t); chime('no'); }
        };
      });
    };
    round();
  };

  /* ================= ١٤) قطار الأنماط ================= */
  const WCOL = [['#E53935', 'Red'], ['#1E88E5', 'Blue'], ['#43A047', 'Green'], ['#FDD835', 'Yellow'], ['#FB8C00', 'Orange'], ['#8E24AA', 'Purple']];
  function train() {
    const b = B(), my = window._gen; let rn = 0;
    const PAT = [[0, 1, 0, 1, 0, 1], [0, 0, 1, 0, 0, 1], [0, 1, 2, 0, 1, 2], [0, 1, 1, 0, 1, 1]];
    const round = () => {
      const cs = pick(WCOL, 3), pat = nx(PAT), seq = pat.map(i => cs[i][0]), hide = S.lvl === 2 ? 2 : (rn < 2 ? 2 : 3), ww = Math.max(30, Math.min(60, Math.floor(((b.clientWidth || 300) - 8 - 24) / 7.4))); rn++;
      const hid = pick([2, 3, 4, 5], hide); let w = 0, left = hide;
      let h = sub('أكمل القطار: اسحب العربة بنفس نمط الألوان', 'Finish the train: drag the wagon that follows the colour pattern') + '<div class="zqr" style="align-items:flex-end;gap:4px;padding-bottom:12px;flex-wrap:nowrap"><span style="font-size:' + (ww * .9) + 'px;line-height:1" aria-hidden="true">🚂</span>';
      seq.forEach((c, i) => { h += hid.indexOf(i) >= 0 ? '<div class="zwg ph" data-c="' + c + '" style="width:' + ww + 'px;height:' + Math.round(ww * .8) + 'px"></div>' : '<div class="zwg" style="--c:' + c + ';width:' + ww + 'px;height:' + Math.round(ww * .8) + 'px"></div>'; });
      h += '</div><div class="zt">';
      shuffle(hid.map(i => seq[i]).concat(pick(cs.map(c => c[0]).filter(c => seq.indexOf(c) < 0).concat(cs[0][0]), 1))).forEach(c => { h += '<div class="zap zwg" data-c="' + c + '" style="--c:' + c + ';width:' + ww + 'px;height:' + Math.round(ww * .8) + 'px;margin-bottom:10px"></div>'; });
      b.innerHTML = h + '</div><p class="msg" id="zm" role="status"></p>';
      b.querySelectorAll('.zap').forEach(a => dragger(a, () => Array.from(b.querySelectorAll('.zwg.ph:not(.ok)')), (slot, el) => {
        if (slot.dataset.c !== el.dataset.c) { w = 1; return false; }
        slot.classList.remove('ph'); slot.classList.add('ok'); slot.style.setProperty('--c', el.dataset.c); el.remove(); chime('ok');
        if (--left === 0) win(my, w, '#zm', round, 1900);
        return true;
      }));
    };
    round();
  }

  /* ================= ١٥) متاهة: ساعد الحيوان يصل لطعامه ================= */
  const MZP = [['🐱', '🐟'], ['🐰', '🥕'], ['🐵', '🍌'], ['🐝', '🌸'], ['🐶', '🦴'], ['🐭', '🧀'], ['🐻', '🍯'], ['🐼', '🎋']];
  function mazeFood() {
    const b = B(), my = window._gen; let lvl = 0;
    const gen = n => {
      const g = []; for (let i = 0; i < n * n; i++) g.push({ n: 1, e: 1, s: 1, w: 1, v: 0 });
      const stk = [[0, 0]]; g[0].v = 1;
      while (stk.length) {
        const c = stk[stk.length - 1], cx = c[0], cy = c[1], nb = [];
        if (cy > 0 && !g[(cy - 1) * n + cx].v) nb.push([cx, cy - 1, 'n', 's']);
        if (cx < n - 1 && !g[cy * n + cx + 1].v) nb.push([cx + 1, cy, 'e', 'w']);
        if (cy < n - 1 && !g[(cy + 1) * n + cx].v) nb.push([cx, cy + 1, 's', 'n']);
        if (cx > 0 && !g[cy * n + cx - 1].v) nb.push([cx - 1, cy, 'w', 'e']);
        if (!nb.length) { stk.pop(); continue; }
        const m = nb[rnd(nb.length)]; g[cy * n + cx][m[2]] = 0; g[m[1] * n + m[0]][m[3]] = 0; g[m[1] * n + m[0]].v = 1; stk.push([m[0], m[1]]);
      }
      return g;
    };
    const round = () => {
      const N = Math.min(7, (S.lvl === 2 ? 3 : 4) + Math.floor(lvl / 2)), g = gen(N), pr = nx(MZP), cs = Math.min(64, Math.floor(Math.min(AVW(b), 340) / N));
      let px = 0, py = 0, lock = false; const seen = { '0,0': 1 };
      const wl = v => v ? '4px solid var(--ink)' : '4px solid transparent';
      const draw = () => {
        let h = '';
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const c = g[y * N + x];
          h += '<div class="zmc' + (seen[x + ',' + y] ? ' vs' : '') + '" style="width:' + cs + 'px;height:' + cs + 'px;font-size:' + (cs * .55) + 'px;border-top:' + wl(c.n) + ';border-left:' + wl(c.w) + ';border-right:' + (x === N - 1 ? wl(c.e) : '4px solid transparent') + ';border-bottom:' + (y === N - 1 ? wl(c.s) : '4px solid transparent') + '">' + (x === px && y === py ? pr[0] : (x === N - 1 && y === N - 1 ? pr[1] : '')) + '</div>';
        }
        Q('#zmz').innerHTML = h;
      };
      b.innerHTML = sub('ساعد الحيوان على الوصول إلى طعامه', 'Help the animal reach its food') + '<div class="zmz" id="zmz" style="grid-template-columns:repeat(' + N + ',' + cs + 'px)"></div>' +
        '<div class="row3"><button class="btn big3" data-d="l" aria-label="' + T('يسار', 'Left') + '">◀</button><button class="btn big3" data-d="u" aria-label="' + T('أعلى', 'Up') + '">▲</button>' +
        '<button class="btn big3" data-d="d" aria-label="' + T('أسفل', 'Down') + '">▼</button><button class="btn big3" data-d="r" aria-label="' + T('يمين', 'Right') + '">▶</button></div><p class="msg" id="zm" role="status"></p>';
      draw();
      const go = d => {
        if (lock) return;
        const c = g[py * N + px];
        if (d === 'l' && !c.w) px--; else if (d === 'r' && !c.e) px++; else if (d === 'u' && !c.n) py--; else if (d === 'd' && !c.s) py++; else { chime('no'); return; }
        seen[px + ',' + py] = 1; draw();
        if (px === N - 1 && py === N - 1) { lock = true; lvl++; win(my, 0, '#zm', round, 1800); }
      };
      b.querySelectorAll('[data-d]').forEach(x => { x.onclick = () => go(x.dataset.d); });
      if (window._zmk) document.removeEventListener('keydown', window._zmk);
      window._zmk = e => {
        if (window._cur !== 'zmz' || window._gen !== my) return;
        const m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key];
        if (m) { e.preventDefault(); go(m); }
      };
      document.addEventListener('keydown', window._zmk);
    };
    round();
  }

  /* ================= التسجيل ================= */
  const LIST = [
    /* بزل صور بالسحب حسب الموضوع */
    ['zja', '🐘', T('بزل الحيوانات', 'Animal Puzzle'), T('اسحب القطع لتكتمل صورة الحيوان', 'Drag the pieces to finish the animal'), jig(P_ANI, 0)],
    ['zjz', '🦒', T('بزل حديقة الحيوان', 'Zoo Puzzle'), T('مشهد من حديقة الحيوان', 'A scene from the zoo'), jig(P_ZOO, 1)],
    ['zjf', '🐄', T('بزل المزرعة', 'Farm Puzzle'), T('بقرة وخروف وجرّار', 'Cow, sheep and tractor'), jig(P_FARM, 1)],
    ['zjs', '🐠', T('بزل البحر', 'Sea Puzzle'), T('أسماك ودلافين وأخطبوط', 'Fish, dolphins and octopus'), jig(P_SEA, 1)],
    ['zjp', '🚀', T('بزل الفضاء', 'Space Puzzle'), T('صاروخ وكواكب ونجوم', 'Rocket, planets and stars'), jig(P_SPC, 1)],
    ['zjt', '🧸', T('بزل الألعاب', 'Toy Puzzle'), T('دبدوب وبالون وألعاب', 'Teddy, balloons and toys'), jig(P_TOY, 0)],
    ['zjv', '🚗', T('بزل المركبات', 'Vehicle Puzzle'), T('سيارة وطائرة وقطار', 'Car, plane and train'), jig(P_VEH, 0)],
    ['zjr', '🍎', T('بزل الفواكه والخضار', 'Fruit & Veg Puzzle'), T('تفاحة وموزة وجزرة', 'Apple, banana and carrot'), jig(P_FRU, 0)],
    ['zjd', '🍕', T('بزل الطعام', 'Food Puzzle'), T('بيتزا وكعك وآيس كريم', 'Pizza, cakes and ice cream'), jig(P_FOD, 0)],
    ['zjn', '🌈', T('بزل الطبيعة', 'Nature Puzzle'), T('قوس قزح وزهور وجبال', 'Rainbow, flowers and mountains'), jig(P_NAT, 1)],
    ['zjh', '🛋️', T('بزل البيت', 'Home Puzzle'), T('غرف وأشياء من البيت', 'Rooms and things at home'), jig(P_HOM, 0)],
    ['zjw', '👩‍🍳', T('بزل المهن', 'Jobs Puzzle'), T('طبيب وطبّاخ ورجل إطفاء', 'Doctor, cook and firefighter'), jig(P_JOB, 0)],
    ['zjb', '🦋', T('بزل الطيور والحشرات', 'Birds & Bugs Puzzle'), T('فراشة ونحلة وطيور', 'Butterfly, bee and birds'), jig(P_BRD, 0)],
    ['zjy', '❄️', T('بزل الفصول', 'Seasons Puzzle'), T('ربيع وصيف وخريف وشتاء', 'Spring, summer, autumn, winter'), jig(P_SSN, 1)],
    ['zjg', '⚽', T('بزل الرياضة', 'Sports Puzzle'), T('كرات وكؤوس', 'Balls and trophies'), jig(P_SPT, 0)],
    /* آليات مختلفة */
    ['zsl', '🔀', T('بازل منزلق الحيوانات', 'Animal Sliding Puzzle'), T('حرّك القطع لتكتمل الصورة', 'Slide the pieces to finish it'), slide(P_ANI.concat(P_ZOO, P_FARM))],
    ['zsw', '🔁', T('بدّل القطع', 'Swap the Pieces'), T('اضغط قطعتين لتبديلهما', 'Tap two pieces to swap them'), swp(ALL_SC, [[2, 2], [2, 3], [3, 3]])],
    ['zrt', '🔄', T('دوّر القطع', 'Turn the Pieces'), T('أدِر كل قطعة حتى تعتدل', 'Turn each piece until it is upright'), rot(ALL_SC)],
    ['zst', '🎞️', T('رتّب الشرائح', 'Sort the Strips'), T('بدّل الشرائح لتكتمل الصورة', 'Swap strips to finish the picture'), swp(ALL_SC, [[1, 3], [1, 4], [1, 5]])],
    ['zhf', '🐶', T('أكمل نصف الصورة', 'Finish the Half'), T('اسحب النصف الناقص', 'Drag the missing half'), halves],
    ['zsd', '🐱', T('طابق ظلال الحيوانات', 'Animal Shadows'), T('اسحب كل حيوان إلى ظلّه', 'Drag each animal to its shadow'), shadow(ANIM)],
    ['zsv', '🚌', T('طابق ظلال الأشياء', 'Object Shadows'), T('مركبات وألعاب وفواكه', 'Vehicles, toys and fruit'), shadow(VEHL.concat(TOYL, FRUL))],
    ['zsq', '🕵️', T('ما صاحب الظل؟', 'Whose Shadow?'), T('اختر صاحب الظل', 'Pick the owner of the shadow'), shadowQ(ALLN)],
    ['zmp', '❓', T('القطعة الناقصة من المشهد', 'Missing Scene Piece'), T('أيّ قطعة تُكمل المشهد؟', 'Which piece completes the scene?'), missing],
    ['ztb', '🧩', T('الجزء السفلي يناسب العلوي', 'Top & Bottom Match'), T('أيّ نصف سفلي يناسب؟', 'Which bottom half fits?'), topBottom],
    /* تركيب أشكال من قطع */
    ['zba', '🐟', T('ركّب الحيوان', 'Build the Animal'), T('سمكة وبطة وقطة وسلحفاة وعصفور', 'Fish, duck, cat, turtle, bird'), build(DES_ANI)],
    ['zbv', '🚂', T('ركّب المركبة', 'Build the Vehicle'), T('سيارة وقارب وقطار وطائرة وحافلة', 'Car, boat, train, plane, bus'), build(DES_VEH)],
    ['zbt', '🪁', T('ركّب اللعبة', 'Build the Toy'), T('طائرة ورقية وآيس كريم ودبدوب وقلعة', 'Kite, ice cream, teddy, castle'), build(DES_TOY)],
    ['zbn', '🌸', T('ركّب الطبيعة', 'Build Nature'), T('زهرة وقوس قزح وفراشة وشجرة', 'Flower, rainbow, butterfly, tree'), build(DES_NAT)],
    /* تفكير ومنطق */
    ['zhn', '🗼', T('برج هانوي', 'Tower of Hanoi'), T('انقل الأقراص إلى العمود الأخير', 'Move the discs to the last peg'), hanoi],
    ['zsz', '📏', T('رتّب حسب الحجم', 'Order by Size'), T('من الأصغر إلى الأكبر', 'Smallest to biggest'), sizer(ANIM.concat(FRUL, TOYL))],
    ['zpx', '🟧', T('بكسل الحيوانات والنباتات', 'Pixel Pets & Plants'), T('انسخ الصورة خانة خانة', 'Copy the picture square by square'), pixel(PX_ANI)],
    ['zpy', '🟥', T('بكسل الأشياء', 'Pixel Things'), T('قلب وبيت وسيارة ونجمة وصاروخ', 'Heart, house, car, star, rocket'), pixel(PX_THG)],
    ['zab', '🔤', T('أكمل تسلسل الحروف', 'Letter Sequence'), T('ما الحرف الناقص؟', 'Which letter is missing?'), seqGame('abc')],
    ['znm', '🔢', T('أكمل تسلسل الأعداد', 'Number Sequence'), T('ما العدد الناقص؟', 'Which number is missing?'), seqGame('num')],
    ['zw1', '🐶', T('ركّب اسم الحيوان', 'Spell the Animal'), T('رتّب الحروف', 'Put the letters in order'), wordGame(ANIM)],
    ['zw2', '🍌', T('ركّب اسم الفاكهة', 'Spell the Fruit'), T('رتّب الحروف', 'Put the letters in order'), wordGame(FRUL)],
    ['zw3', '🚓', T('ركّب اسم المركبة والألعاب', 'Spell the Vehicle or Toy'), T('رتّب الحروف', 'Put the letters in order'), wordGame(VEHL.concat(TOYL))],
    ['ztr', '🚃', T('قطار الأنماط', 'Pattern Train'), T('أكمل عربات القطار بنفس النمط', 'Finish the train with the pattern'), train],
    ['zmz', '🐭', T('متاهة الطعام', 'Food Maze'), T('ساعد الحيوان على الوصول لطعامه', 'Help the animal reach its food'), mazeFood],
    ['zgl', '🔠', T('بزل الحروف والأرقام', 'Letter & Number Puzzle'), T('ركّب الحرف أو الرقم الكبير', 'Build the big letter or number'), jig(P_GLY, 0)]
  ];
  const ids = [];
  LIST.forEach(a => {
    if (acts.some(x => x.id === a[0])) throw new Error('duplicate id ' + a[0]);
    starters[a[0]] = a[4];
    acts.push({ id: a[0], e: a[1], t: a[2], d: a[3] });
    ids.push(a[0]);
  });
  CAT.splice(CAT.length - 1, 0, [T('🧸 ورشة البزل والتركيب', '🧸 Puzzle Workshop'), ids]);
  if (typeof homeCats === 'function') homeCats();
  window._zpzIds = ids;
})();
