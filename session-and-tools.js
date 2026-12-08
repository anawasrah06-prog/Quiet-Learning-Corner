/* ===== نظام النهاية الواضحة للجلسات + 8 وسائل تعليمية وعلاجية موزّعة على الأقسام ===== */
(function () {
  'use strict';
  if (typeof starters === 'undefined' || typeof acts === 'undefined' || typeof CAT === 'undefined') return;

  const EN = typeof LANG !== 'undefined' && LANG === 'en';
  const T = (a, e) => (EN ? e : a);
  const $ = s => document.querySelector(s);

  /* 1. إعداد عدد الأسئلة/الجولات في الجلسة (افتراضي: 5) */
  if (typeof S !== 'undefined') {
    S.qLimit = [3, 5, 8, 10].includes(+S.qLimit) ? +S.qLimit : 5;
  }
  const getLimit = () => (typeof S !== 'undefined' && S.qLimit) ? S.qLimit : 5;

  /* إضافة خيار عدد الأسئلة داخل نافذة الإعدادات */
  const setDlg = $('#set');
  if (setDlg && !$('#q-lim-row')) {
    const row = document.createElement('div');
    row.className = 'opt-row';
    row.id = 'q-lim-row';
    row.innerHTML = `
      <span>${T('عدد أسئلة الجلسة', 'Questions per session')}</span>
      <span class="row" id="qlim-btns">
        ${[3, 5, 8, 10].map(n => `<button class="btn ${getLimit() === n ? '' : 'alt'}" data-ql="${n}" style="min-width:44px;padding:.35rem .6rem">${n}</button>`).join('')}
      </span>`;
    const closeRow = setDlg.querySelector('.row:last-child');
    if (closeRow) setDlg.insertBefore(row, closeRow);
    else setDlg.appendChild(row);

    row.onclick = e => {
      const b = e.target.closest('[data-ql]');
      if (!b) return;
      S.qLimit = +b.dataset.ql;
      if (typeof save === 'function') save();
      row.querySelectorAll('[data-ql]').forEach(x => x.classList.toggle('alt', +x.dataset.ql !== S.qLimit));
    };
  }

  /* 2. تنسيقات شريط التقدّم وشاشة الختام */
  const st = document.createElement('style');
  st.textContent = `
    .sess-bar{display:flex;align-items:center;justify-content:space-between;gap:.6rem;background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:.5rem .9rem;margin-bottom:.9rem;font-weight:700}
    .sess-stars{letter-spacing:2px;font-size:1.15rem}
    .sess-done{text-align:center;padding:1.6rem 1rem;border:3px solid var(--primary);border-radius:22px;background:var(--card);margin-top:.6rem}
    .sess-done .big-ic{font-size:3.6rem;display:block;margin-bottom:.5rem}
    .yn-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:1rem 0}
    .yn-btn{border:none;border-radius:24px;padding:2rem 1rem;font-size:2rem;font-weight:700;cursor:pointer;color:#fff;box-shadow:0 8px 18px var(--shd);transition:transform .15s}
    .yn-btn:active{transform:scale(.96)}
    .seq-slot{min-height:64px;border:3px dashed var(--line);border-radius:16px;display:flex;align-items:center;justify-content:center;gap:.6rem;padding:.6rem;margin:.8rem 0;background:var(--bg);font-size:1.4rem;font-weight:700}
  `;
  document.head.appendChild(st);

  /* 3. شاشة الختام الواضحة والنهائية عند إنهاء أي نشاط */
  function renderComplete(container, actId) {
    if (!container) return;
    const title = (acts.find(a => a.id === actId) || {}).t || '';
    if (typeof chime === 'function') chime('ok');
    if (typeof speak === 'function') speak(T('أحسنت! أنهيت النشاط بنجاح', 'Great job! Activity complete'));
    container.innerHTML = `
      <div class="sess-done" role="status" data-finished="true">
        <span class="big-ic" aria-hidden="true">🏆⭐</span>
        <h3 style="margin:.2rem 0;font-size:1.5rem">${T('أنهيت النشاط بنجاح!', 'Activity Complete!')}</h3>
        <p class="sub">${title} — ${T('انتهى النشاط وأتممت جميع الجولات', 'Activity finished and all rounds completed')}</p>
        <div class="row" style="margin-top:1.2rem;justify-content:center">
          <button class="btn" id="sess-re">🔄 ${T('بدء من جديد', 'Start Again')}</button>
          <button class="btn alt" id="sess-hm">🏠 ${T('العودة للأقسام', 'Back to Sections')}</button>
        </div>
      </div>`;
    container.querySelector('#sess-re').onclick = () => {
      if (typeof starters[actId] === 'function') starters[actId]();
    };
    container.querySelector('#sess-hm').onclick = () => {
      const backBtn = container.closest('section')?.querySelector('.back');
      if (backBtn) backBtn.click();
    };
  }

  /* 4. تغليف جميع الأنشطة لفرض حدّ واضح ونهاية حاسمة */
  const EXEMPT = new Set(['sch', 'tim', 'brt', 'pnt', 'stk', 'hlp', 'cnt', 'whl', 'mem', 'pia', 'cae', 'pre', 'nam', 'trc', 'dot', 'bub', 'sns', 'vtm', 'tok', 'ftn', 'pec', 'chc', 'cop', 'soc', 'sto', 'brk', 'brd', 'zon', 'rul']);
  let sessionCount = 0;
  let sessionGen = -1;

  function attachProgress(container, actId) {
    if (!container || EXEMPT.has(actId)) return;
    const limit = getLimit();
    if (window._gen !== sessionGen) {
      sessionGen = window._gen;
      sessionCount = 0;
    }
    if (sessionCount >= limit) {
      renderComplete(container, actId);
      return true;
    }
    const oldBar = container.querySelector('.sess-bar');
    if (oldBar) oldBar.remove();

    const bar = document.createElement('div');
    bar.className = 'sess-bar';
    const filled = '⭐'.repeat(sessionCount);
    const empty = '☆'.repeat(Math.max(0, limit - sessionCount));
    bar.innerHTML = `
      <span>${T('السؤال', 'Step')} ${sessionCount + 1} ${T('من', 'of')} ${limit}</span>
      <span class="sess-stars" aria-hidden="true">${filled}${empty}</span>`;
    container.prepend(bar);
    return false;
  }

  /* مراقبة التقدّم داخل حاويات الأسئلة (#q-emo, #q-let, #q-num, #q-gen) */
  ['#q-emo', '#q-let', '#q-num', '#q-gen'].forEach(sel => {
    const el = $(sel);
    if (!el) return;
    let lastSig = '';
    const obs = new MutationObserver(() => {
      const curId = window._cur;
      if (!curId || EXEMPT.has(curId)) return;
      if (el.querySelector('.sess-done')) return;

      /* رصد إتمام سؤال أو جولة (ظهور زر .good أو رسالة نجاح) */
      const goodBtn = el.querySelector('.opt.good');
      const msgEl = el.querySelector('.msg');
      const msgTxt = msgEl ? msgEl.textContent : '';
      const solved = !!goodBtn || /(أحسنت|ممتاز|رائع|اكتمل|Great|Well done|Complete)/i.test(msgTxt);

      if (solved) {
        const sig = window._gen + ':' + sessionCount + ':solved';
        if (lastSig !== sig) {
          lastSig = sig;
          sessionCount++;
          if (sessionCount >= getLimit()) {
            setTimeout(() => {
              if (window._cur === curId && !el.querySelector('.sess-done')) {
                renderComplete(el, curId);
              }
            }, 1100);
          }
        }
      } else if (el.children.length > 0 && !el.querySelector('.sess-bar')) {
        attachProgress(el, curId);
      }
    });
    obs.observe(el, { childList: true, subtree: true, characterData: true });
  });

  /* إعادة ضبط العدّاد عند بدء أي نشاط */
  Object.keys(starters).forEach(id => {
    const orig = starters[id];
    if (typeof orig !== 'function') return;
    starters[id] = function () {
      sessionGen = window._gen;
      sessionCount = 0;
      return orig.apply(this, arguments);
    };
  });

  /* ===================================================================
     5. إضافة 8 وسائل تعليمية وعلاجية جديدة وتوزيعها على الأقسام
     (كل وسيلة لها نهاية واضحة تغلق النشاط بعد إتمامه)
     =================================================================== */

  /* أ) بطاقات نعم / لا للتواصل السريع (قسم التواصل والمشاعر) */
  starters.yn2 = function () {
    const b = $('#q-gen');
    const limit = getLimit();
    let step = 0;
    let done = false;

    const render = () => {
      if (step >= limit) {
        done = true;
        renderComplete(b, 'yn2');
        return;
      }
      b.innerHTML = `
        <div class="sess-bar"><span>${T('المحاولة', 'Turn')} ${step + 1} ${T('من', 'of')} ${limit}</span><span>${'⭐'.repeat(step)}${'☆'.repeat(limit - step)}</span></div>
        <p class="sub">${T('اضغط للتعبير بوضوح وصوت مسموع ثم ينتهي النشاط بعد إتمام الجولات', 'Tap to express Yes or No clearly')}</p>
        <div class="yn-grid">
          <button class="yn-btn" id="yn-y" style="background:#2E7D32" ${done ? 'disabled' : ''}>✅ ${T('نعم', 'Yes')}</button>
          <button class="yn-btn" id="yn-n" style="background:#C62828" ${done ? 'disabled' : ''}>❌ ${T('لا', 'No')}</button>
        </div>
        <p class="msg" id="yn-m" role="status" style="font-size:1.5rem"></p>`;

      const choose = (isYes) => {
        if (done) return;
        done = true;
        $('#yn-y').disabled = true;
        $('#yn-n').disabled = true;
        $('#yn-m').textContent = isYes
          ? '✅ ' + T('نعم، أريد', 'Yes')
          : '❌ ' + T('لا، شكراً', 'No');
        if (typeof chime === 'function') chime(isYes ? 'ok' : 'no');
        if (typeof speak === 'function') speak(isYes ? T('نعم', 'Yes') : T('لا', 'No'));
        if (typeof star === 'function') star();
        step++;
        setTimeout(() => {
          done = false;
          render();
        }, 900);
      };

      $('#yn-y').onclick = () => choose(true);
      $('#yn-n').onclick = () => choose(false);
    };

    render();
  };

  /* ب) جدول الآن / التالي القابل للتخصيص (قسم التواصل والمشاعر) */
  starters.ft2 = function () {
    const b = $('#q-gen');
    const tasks = [
      ['📚', T('وقت التعلّم', 'Study')],
      ['🔤', T('نشاط الحروف', 'Letters')],
      ['🔢', T('نشاط الأعداد', 'Numbers')],
      ['🧩', T('لعبة البزل', 'Puzzle')],
      ['🧼', T('غسل اليدين', 'Wash hands')]
    ];
    const rewards = [
      ['🫧', T('لعب بالفقاقيع', 'Bubbles')],
      ['🎨', T('تلوين ورسم', 'Coloring')],
      ['🎡', T('عجلة المكافآت', 'Reward Wheel')],
      ['🍎', T('وجبة خفيفة', 'Snack')],
      ['🧘', T('وقت استراحة', 'Break')]
    ];
    let nowI = 0, nextI = 0, doneNow = false;
    const render = () => {
      b.innerHTML = `
        <p class="sub">${T('اختر نشاط «الآن» ومكافأة «التالي» وعند الإتمام ينتهي النشاط', 'Pick First task and Then reward to finish transition')}</p>
        <div class="yn-grid">
          <div class="panel" style="border:3px solid var(--primary);text-align:center">
            <div style="font-size:.95rem;color:var(--primary);font-weight:700">${T('1️⃣ الآن (First)', '1️⃣ First')}</div>
            <div style="font-size:3.2rem;margin:.4rem 0">${tasks[nowI][0]}</div>
            <b>${tasks[nowI][1]}</b>
            <div style="margin-top:.6rem"><button class="btn ${doneNow ? '' : 'alt'}" id="ft-dn" ${doneNow ? 'disabled' : ''}>${doneNow ? '✅ ' + T('تم الإنهاء!', 'Completed!') : T('إتمام المهمة', 'Mark Done')}</button></div>
          </div>
          <div class="panel" style="border:3px solid ${doneNow ? '#F9A825' : 'var(--line)'};opacity:${doneNow ? 1 : .75};text-align:center">
            <div style="font-size:.95rem;font-weight:700">${T('2️⃣ التالي (Then)', '2️⃣ Then')}</div>
            <div style="font-size:3.2rem;margin:.4rem 0">${rewards[nextI][0]}</div>
            <b>${rewards[nextI][1]}</b>
            <div style="margin-top:.6rem"><span class="sub">${doneNow ? '⭐ ' + T('حان وقت المكافأة!', 'Reward unlocked!') : '🔒 ' + T('بعد الإنهاء', 'After First')}</span></div>
          </div>
        </div>
        <div class="row" style="margin-top:.6rem">
          <button class="btn alt" id="ft-t" ${doneNow ? 'disabled' : ''}>🔄 ${T('تغيير نشاط الآن', 'Change First')}</button>
          <button class="btn alt" id="ft-r" ${doneNow ? 'disabled' : ''}>🎁 ${T('تغيير مكافأة التالي', 'Change Then')}</button>
        </div>`;
      $('#ft-dn').onclick = () => {
        if (doneNow) return;
        doneNow = true;
        if (typeof star === 'function') star();
        if (typeof chime === 'function') chime('ok');
        if (typeof speak === 'function') speak(T('أحسنت! الآن وقت ' + rewards[nextI][1], 'Great! Time for ' + rewards[nextI][1]));
        render();
        setTimeout(() => renderComplete(b, 'ft2'), 1200);
      };
      $('#ft-t').onclick = () => { if (!doneNow) { nowI = (nowI + 1) % tasks.length; render(); } };
      $('#ft-r').onclick = () => { if (!doneNow) { nextI = (nextI + 1) % rewards.length; render(); } };
    };
    render();
  };

  /* ج) قراءة الكلمات البصرية Sight Words (قسم اللغة والمفردات) */
  const SIGHT = [
    ['🍎', T('تفاحة', 'Apple')], ['🐱', T('قطة', 'Cat')], ['🚗', T('سيارة', 'Car')],
    ['🏠', T('بيت', 'House')], ['📖', T('كتاب', 'Book')], ['☀️', T('شمس', 'Sun')],
    ['💧', T('ماء', 'Water')], ['🐟', T('سمكة', 'Fish')], ['🌳', T('شجرة', 'Tree')]
  ];
  starters.swd = function () {
    const b = $('#q-gen');
    let step = 0;
    const next = () => {
      if (step >= getLimit()) return renderComplete(b, 'swd');
      const item = SIGHT[Math.floor(Math.random() * SIGHT.length)];
      const others = SIGHT.filter(x => x !== item).sort(() => Math.random() - .5).slice(0, 2);
      const opts = [item, ...others].sort(() => Math.random() - .5);
      b.innerHTML = `
        <div class="sess-bar"><span>${T('الكلمة', 'Word')} ${step + 1} ${T('من', 'of')} ${getLimit()}</span><span>${'⭐'.repeat(step)}${'☆'.repeat(getLimit() - step)}</span></div>
        <div class="big" style="font-size:2.6rem">${item[1]}</div>
        <p><b>${T('اقرأ الكلمة واختر صورتها المناسبة', 'Read the word and pick its picture')}</b></p>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="ic">${o[0]}</span></button>`).join('')}</div>
        <p class="msg" role="status"></p>`;
      b.querySelectorAll('.opt').forEach(btn => {
        btn.onclick = () => {
          const idx = +btn.dataset.i;
          if (opts[idx] === item) {
            btn.classList.add('good');
            b.querySelectorAll('.opt').forEach(x => x.disabled = true);
            b.querySelector('.msg').textContent = 'أحسنت! ⭐';
            if (typeof chime === 'function') chime('ok');
            if (typeof speak === 'function') speak(item[1]);
            if (typeof star === 'function') star();
            step++;
            setTimeout(next, 1200);
          } else {
            btn.disabled = true;
            b.querySelector('.msg').textContent = T('جرّب مرة أخرى 🌱', 'Try again 🌱');
            if (typeof chime === 'function') chime('no');
          }
        };
      });
    };
    next();
  };

  /* د) التمييز السمعي (قسم اللغة والمفردات) */
  starters.aud = function () {
    const b = $('#q-gen');
    let step = 0;
    const next = () => {
      if (step >= getLimit()) return renderComplete(b, 'aud');
      const item = SIGHT[Math.floor(Math.random() * SIGHT.length)];
      const others = SIGHT.filter(x => x !== item).sort(() => Math.random() - .5).slice(0, 2);
      const opts = [item, ...others].sort(() => Math.random() - .5);
      b.innerHTML = `
        <div class="sess-bar"><span>${T('الجولة', 'Round')} ${step + 1} ${T('من', 'of')} ${getLimit()}</span><span>${'⭐'.repeat(step)}${'☆'.repeat(getLimit() - step)}</span></div>
        <button class="btn" id="aud-play" style="font-size:1.5rem;padding:1rem 1.6rem">🔊 ${T('اسمع الكلمة', 'Listen')}</button>
        <p><b>${T('اضغط على الصورة التي سمعت اسمها', 'Tap the picture you heard')}</b></p>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="ic">${o[0]}</span>${o[1]}</button>`).join('')}</div>
        <p class="msg" role="status"></p>`;
      const sayWord = () => { if (typeof speak === 'function') speak(item[1]); };
      $('#aud-play').onclick = sayWord;
      sayWord();
      b.querySelectorAll('.opt').forEach(btn => {
        btn.onclick = () => {
          const idx = +btn.dataset.i;
          if (opts[idx] === item) {
            btn.classList.add('good');
            b.querySelectorAll('.opt').forEach(x => x.disabled = true);
            b.querySelector('.msg').textContent = 'أحسنت! ⭐';
            if (typeof chime === 'function') chime('ok');
            if (typeof star === 'function') star();
            step++;
            setTimeout(next, 1200);
          } else {
            btn.disabled = true;
            b.querySelector('.msg').textContent = T('اسمع مرة أخرى وجرّب 🌱', 'Listen again 🌱');
            if (typeof chime === 'function') chime('no');
          }
        };
      });
    };
    next();
  };

  /* هـ) أكمل النمط البصري Patterns (قسم الأعداد والتفكير) */
  const PATS = [
    [['🔴', '🔵', '🔴', '🔵'], '🔴', ['🔴', '🟢', '🟡']],
    [['⭐', '🌙', '⭐', '🌙'], '⭐', ['⭐', '☀️', '☁️']],
    [['🍎', '🍌', '🍎', '🍌'], '🍎', ['🍎', '🍇', '🍉']],
    [['🔺', '🟥', '🔺', '🟥'], '🔺', ['🔺', '🔵', '⭐']],
    [['🐶', '🐱', '🐶', '🐱'], '🐶', ['🐶', '🐰', '🐸']]
  ];
  starters.ptn = function () {
    const b = $('#q-gen');
    let step = 0;
    const next = () => {
      if (step >= getLimit()) return renderComplete(b, 'ptn');
      const p = PATS[step % PATS.length];
      const opts = [...p[2]].sort(() => Math.random() - .5);
      b.innerHTML = `
        <div class="sess-bar"><span>${T('النمط', 'Pattern')} ${step + 1} ${T('من', 'of')} ${getLimit()}</span><span>${'⭐'.repeat(step)}${'☆'.repeat(getLimit() - step)}</span></div>
        <div class="big" style="letter-spacing:6px">${p[0].join(' ')} ❓</div>
        <p><b>${T('ما الشكل الذي يكمل النمط؟', 'What comes next in the pattern?')}</b></p>
        <div class="opts">${opts.map(ic => `<button class="opt" data-v="${ic}"><span class="ic">${ic}</span></button>`).join('')}</div>
        <p class="msg" role="status"></p>`;
      b.querySelectorAll('.opt').forEach(btn => {
        btn.onclick = () => {
          if (btn.dataset.v === p[1]) {
            btn.classList.add('good');
            b.querySelectorAll('.opt').forEach(x => x.disabled = true);
            b.querySelector('.msg').textContent = 'أحسنت! ⭐';
            if (typeof chime === 'function') chime('ok');
            if (typeof star === 'function') star();
            step++;
            setTimeout(next, 1200);
          } else {
            btn.disabled = true;
            b.querySelector('.msg').textContent = T('انظر للترتيب وجرّب 🌱', 'Look at the pattern and try again 🌱');
            if (typeof chime === 'function') chime('no');
          }
        };
      });
    };
    next();
  };

  /* و) فرز وتصنيف المجموعات (قسم الأعداد والتفكير) */
  const CAT_GRPS = [
    { name: T('الحيوانات', 'Animals'), items: ['🐶', '🐱', '🦁', '🐰'], wrong: ['🍎', '🚗'] },
    { name: T('الفواكه', 'Fruits'), items: ['🍎', '🍌', '🍇', '🍉'], wrong: ['🐶', '👕'] },
    { name: T('الملابس', 'Clothes'), items: ['👕', '👖', '🧢', '👟'], wrong: ['🍌', '🚌'] },
    { name: T('المركبات', 'Vehicles'), items: ['🚗', '🚌', '✈️', '🚆'], wrong: ['🐱', '🍎'] }
  ];
  starters.cls = function () {
    const b = $('#q-gen');
    let step = 0;
    const next = () => {
      if (step >= getLimit()) return renderComplete(b, 'cls');
      const g = CAT_GRPS[step % CAT_GRPS.length];
      const pool = [...g.items.slice(0, 3), ...g.wrong].sort(() => Math.random() - .5);
      let found = 0;
      b.innerHTML = `
        <div class="sess-bar"><span>${T('التصنيف', 'Group')} ${step + 1} ${T('من', 'of')} ${getLimit()}</span><span>${'⭐'.repeat(step)}${'☆'.repeat(getLimit() - step)}</span></div>
        <p style="font-size:1.3rem"><b>${T('اختر كل الصور التي تنتمي إلى:', 'Pick all items that belong to:')} <span style="color:var(--primary)">${g.name}</span></b></p>
        <div class="opts">${pool.map(ic => `<button class="opt" data-v="${ic}"><span class="ic">${ic}</span></button>`).join('')}</div>
        <p class="msg" role="status"></p>`;
      b.querySelectorAll('.opt').forEach(btn => {
        btn.onclick = () => {
          if (g.items.includes(btn.dataset.v)) {
            btn.classList.add('good');
            btn.disabled = true;
            found++;
            if (typeof chime === 'function') chime('ok');
            if (found === 3) {
              b.querySelectorAll('.opt').forEach(x => x.disabled = true);
              b.querySelector('.msg').textContent = 'أحسنت! صنّفت المجموعة كاملة ⭐';
              if (typeof star === 'function') star();
              step++;
              setTimeout(next, 1200);
            }
          } else {
            btn.disabled = true;
            b.querySelector('.msg').textContent = T('هذا لا ينتمي للمجموعة 🌱', 'Not in this group 🌱');
            if (typeof chime === 'function') chime('no');
          }
        };
      });
    };
    next();
  };

  /* ز) رتّب خطوات المهارة بالترتيب الصحيح (قسم مهارات الحياة والتهدئة) */
  const LIFE_SEQ = [
    { title: T('غسل اليدين', 'Washing Hands'), steps: [['🚰', T('1. أفتح الماء', '1. Turn on water')], ['🧼', T('2. أفرك بالصابون', '2. Rub with soap')], ['🧻', T('3. أجفف بالمنشفة', '3. Dry with towel')]] },
    { title: T('تنظيف الأسنان', 'Brushing Teeth'), steps: [['🪥', T('1. أضع المعجون', '1. Put toothpaste')], ['😁', T('2. أنظف أسناني', '2. Brush teeth')], ['💧', T('3. أمضمض بالماء', '3. Rinse with water')]] },
    { title: T('الاستعداد للمدرسة', 'Going to School'), steps: [['👕', T('1. ألبس ملابسي', '1. Get dressed')], ['🍳', T('2. أتناول فطوري', '2. Eat breakfast')], ['🎒', T('3. أحمل حقيبتي', '3. Take backpack')]] }
  ];
  starters.lsq = function () {
    const b = $('#q-gen');
    let step = 0;
    const next = () => {
      if (step >= getLimit()) return renderComplete(b, 'lsq');
      const task = LIFE_SEQ[step % LIFE_SEQ.length];
      const shuffled = [...task.steps].sort(() => Math.random() - .5);
      let idx = 0;
      const draw = () => {
        b.innerHTML = `
          <div class="sess-bar"><span>${T('المهارة', 'Skill')} ${step + 1} ${T('من', 'of')} ${getLimit()}</span><span>${'⭐'.repeat(step)}${'☆'.repeat(getLimit() - step)}</span></div>
          <p style="font-size:1.3rem"><b>${T('رتّب خطوات:', 'Order steps for:')} ${task.title}</b></p>
          <div class="seq-slot">${task.steps.slice(0, idx).map(s => `<span>${s[0]} ${s[1]}</span>`).join(' ⬅️ ') || T('اضغط على الخطوة الأولى بالأسفل', 'Tap step 1 below')}</div>
          <div class="opts">${shuffled.map((s, i) => `<button class="opt" data-i="${i}" ${task.steps.indexOf(s) < idx ? 'disabled class="opt good"' : ''}><span class="ic">${s[0]}</span>${s[1]}</button>`).join('')}</div>
          <p class="msg" role="status"></p>`;
        b.querySelectorAll('.opt').forEach(btn => {
          btn.onclick = () => {
            const chosen = shuffled[+btn.dataset.i];
            if (chosen === task.steps[idx]) {
              idx++;
              if (typeof chime === 'function') chime('ok');
              if (idx === task.steps.length) {
                if (typeof star === 'function') star();
                step++;
                setTimeout(next, 1100);
              } else draw();
            } else {
              b.querySelector('.msg').textContent = T('اختر الخطوة التي تأتي أولاً 🌱', 'Pick the step that comes first 🌱');
              if (typeof chime === 'function') chime('no');
            }
          };
        });
      };
      draw();
    };
    next();
  };

  /* ح) لوحة النجوم التحفيزية للمعلم والطفل (قسم مهارات الحياة والتهدئة) */
  starters.tk5 = function () {
    const b = $('#q-gen');
    let count = 0;
    const draw = () => {
      b.innerHTML = `
        <p class="sub">${T('اضغط لإضافة نجمة عند كل سلوك إيجابي، وعند 5 نجوم يكتمل النشاط وتُمنح المكافأة!', 'Tap to award a star; 5 stars completes the board!')}</p>
        <div style="font-size:3rem;letter-spacing:8px;margin:1.2rem 0;text-align:center">${'⭐'.repeat(count)}${'☆'.repeat(5 - count)}</div>
        <div class="row" style="justify-content:center">
          <button class="btn" id="tk-add" ${count >= 5 ? 'disabled' : ''}>⭐ ${T('أضف نجمة', 'Add Star')}</button>
          <button class="btn alt" id="tk-rst">🔄 ${T('تصفير اللوحة', 'Reset')}</button>
        </div>
        <p class="msg" role="status" style="font-size:1.4rem;margin-top:.8rem">${count >= 5 ? '🎉 ' + T('اكتملت النجوم الخمس! ينتهي النشاط الآن!', '5 Stars Complete! Finishing activity!') : ''}</p>`;
      $('#tk-add').onclick = () => {
        if (count < 5) {
          count++;
          if (typeof chime === 'function') chime('ok');
          if (count === 5 && typeof star === 'function') star();
          draw();
          if (count >= 5) {
            setTimeout(() => renderComplete(b, 'tk5'), 1200);
          }
        }
      };
      $('#tk-rst').onclick = () => { count = 0; draw(); };
    };
    draw();
  };

  /* 6. تسجيل الوسائل الجديدة وتوزيعها على الأقسام المناسبة */
  const NEW_TOOLS = [
    { id: 'yn2', cat: 0, e: '✅', t: T('نعم أم لا', 'Yes or No'), d: T('بطاقات تواصل سريعة ناطقة', 'Quick Yes/No AAC cards') },
    { id: 'ft2', cat: 0, e: '⏭️', t: T('الآن / التالي (مخصّص)', 'First / Then Board'), d: T('تنظيم الانتقال بين المهام', 'Visual transition board') },
    { id: 'swd', cat: 2, e: '👁️', t: T('الكلمات البصرية', 'Sight Words'), d: T('اربط الكلمة المكتوبة بصورتها', 'Match written word to picture') },
    { id: 'aud', cat: 2, e: '👂', t: T('التمييز السمعي', 'Auditory Match'), d: T('اسمع الكلمة واختر صورتها', 'Listen and pick the picture') },
    { id: 'ptn', cat: 3, e: '🔴', t: T('أكمل النمط', 'Complete Pattern'), d: T('اكتشف الشكل التالي في التسلسل', 'Find what comes next') },
    { id: 'cls', cat: 3, e: '🧺', t: T('تصنيف المجموعات', 'Category Sorting'), d: T('اجمع الصور المتشابهة في الفئة', 'Sort items by category') },
    { id: 'lsq', cat: 1, e: '🪜', t: T('رتّب خطوات المهارة', 'Sequence Steps'), d: T('رتّب خطوات الحياة اليومية', 'Order daily skill steps') },
    { id: 'tk5', cat: 1, e: '🌟', t: T('لوحة الـ 5 نجوم', '5-Star Token Board'), d: T('تعزيز السلوك الإيجابي بالنجوم', 'Positive behavior token board') }
  ];

  NEW_TOOLS.forEach(item => {
    if (!acts.some(a => a.id === item.id)) {
      acts.push({ id: item.id, e: item.e, t: item.t, d: item.d });
    }
    const targetCat = CAT.find((_, idx) => idx === item.cat) || CAT[0];
    if (targetCat && Array.isArray(targetCat[1]) && !targetCat[1].includes(item.id)) {
      targetCat[1].push(item.id);
    }
  });

  if (typeof window.homeCats === 'function') window.homeCats();
})();