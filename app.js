const $=s=>document.querySelector(s);
let S={stars:0,voice:true,size:1,hc:false,calm:false,dys:false};
try{Object.assign(S,JSON.parse(localStorage.getItem('rukn')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('rukn',JSON.stringify(S))}catch(e){}};
function apply(){
  const r=document.documentElement;
  r.style.setProperty('--s',S.size);
  r.classList.toggle('hc',S.hc);
  document.body.classList.toggle('calm',S.calm);
  document.body.classList.toggle('dys',S.dys);
  $('#stars').textContent=S.stars;
  $('#o-voice').checked=S.voice;$('#o-hc').checked=S.hc;$('#o-calm').checked=S.calm;$('#o-dys').checked=S.dys;
}
const av=()=>{try{return speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang))}catch(e){}};
let AC;function chime(k){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();(k==='ok'?[523,659,784]:[330]).forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+i*.13;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.18,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+.45);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+.5)})}catch(e){}}
function speak(t){
  if(!S.voice)return;const k=/^(جر|لا بأس)/.test(t)?'no':/(أحسنت|ممتاز|رائع|أنهيت|انتهى)/.test(t)?'ok':null;if(k)chime(k);return;
  try{const v=av();if(!v){chk();return}speechSynthesis.cancel();speechSynthesis.resume();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.85;setTimeout(()=>speechSynthesis.speak(u),60)}catch(e){}
}
function star(){S.stars++;try{const k=window._cur,d=new Date().toLocaleDateString('en-CA');if(k){S.sd=S.sd||{};S.sd[k]=(S.sd[k]||0)+1}S.dy=S.dy||{};S.dy[d]=(S.dy[d]||0)+1}catch(e){}save();apply()}
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const pick=(a,n)=>shuffle(a).slice(0,n);

/* التنقل */
const acts=[
 {id:'emo',e:'😊',t:'المشاعر',d:'تعرّف على الوجوه والمشاعر'},
 {id:'let',e:'🅰️',t:'الحروف',d:'أي صورة تبدأ بهذا الحرف؟'},
 {id:'num',e:'🔢',t:'الأعداد',d:'عدّ الأشياء واختر الرقم'},
 {id:'sch',e:'📅',t:'جدولي اليومي',d:'خطوات اليوم بالصور'},
 {id:'tim',e:'⏱️',t:'مؤقّت التركيز',d:'مهمة قصيرة ومكافأة'},
 {id:'ani',e:'🐶',t:'الحيوانات',d:'تعرّف على الحيوانات وأسمائها'},
 {id:'fru',e:'🍎',t:'الفواكه والخضار',d:'صور وأسماء وأصوات'},
 {id:'col',e:'🎨',t:'الألوان',d:'ما اسم هذا اللون؟'},
 {id:'shp',e:'🔺',t:'الأشكال',d:'دائرة ومربع ومثلث'},
 {id:'veh',e:'🚗',t:'المركبات',d:'سيارة وطائرة وقطار'},
 {id:'job',e:'👨‍⚕️',t:'المهن',d:'من يعمل ماذا؟'},
 {id:'bod',e:'🖐️',t:'أجزاء الجسم',d:'العين والأذن واليد'},
 {id:'add',e:'➕',t:'الجمع',d:'اجمع الأشياء معاً'},
 {id:'saf',e:'🧼',t:'ماذا نفعل؟',d:'مهارات الحياة والسلامة'},
 {id:'mem',e:'🃏',t:'لعبة الذاكرة',d:'جد الصور المتشابهة'},
 {id:'wea',e:'🌦️',t:'الطقس',d:'مشمس وماطر وغائم'},
 {id:'hom',e:'🏠',t:'أشياء البيت',d:'كرسي وسرير وباب'},
 {id:'fod',e:'🍞',t:'الطعام والشراب',d:'خبز وحليب وماء'},
 {id:'clo',e:'👕',t:'الملابس',d:'ماذا نلبس؟'},
 {id:'nat',e:'🌳',t:'الطبيعة',d:'شجرة وجبل وبحر'},
 {id:'edu',e:'✏️',t:'أدوات المدرسة',d:'قلم وكتاب ومقص'},
 {id:'bir',e:'🦋',t:'طيور وحشرات',d:'نسر وفراشة ونحلة'},
 {id:'clk',e:'🕐',t:'الساعة',d:'كم الساعة؟'},
 {id:'opp',e:'↔️',t:'الأضداد',d:'كبير وصغير'},
 {id:'day',e:'📆',t:'أيام الأسبوع',d:'ما اليوم التالي؟'},
 {id:'seq',e:'🔢',t:'الرقم التالي',d:'أكمل التسلسل'},
 {id:'mor',e:'⚖️',t:'أكثر أم أقل؟',d:'قارن بين المجموعتين'},
 {id:'odd',e:'🤔',t:'من لا ينتمي؟',d:'جد الصورة المختلفة'},
 {id:'fee',e:'💬',t:'كيف أشعر؟',d:'مواقف ومشاعر'},
 {id:'sto',e:'📖',t:'قصص اجتماعية',d:'قصص قصيرة مصوّرة'},
 {id:'pnt',e:'🖌️',t:'لوحة الرسم',d:'ارسم وتلوّن بحرية'},
 {id:'brt',e:'🫧',t:'تنفّس معي',d:'تمرين تهدئة'}
];
$('#tiles').innerHTML=acts.map(a=>`<button class="tile" data-go="${a.id}"><span class="e" aria-hidden="true">${a.e}</span><b>${a.t}</b><span>${a.d}</span></button>`).join('');
function show(id){
  document.querySelectorAll('main > section').forEach(s=>s.hidden=true);
  const gen=starters[id]&&!$('#v-'+id);if(gen)$('#gt').textContent=acts.find(a=>a.id===id).t;$(id==='home'?'#home':gen?'#v-gen':'#v-'+id).hidden=false;
  if(id!=='tim')stopTimer();clearInterval(window._bi);window._gen=(window._gen||0)+1;window._cur=id;
  if(id==='home')try{speechSynthesis.cancel()}catch(e){}
  window.scrollTo(0,0);
  if(starters[id])starters[id]();
}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g)show(g.dataset.go);
  if(e.target.closest('.back'))show('home');
});

/* محرك الأسئلة */
function quiz(sel,gen){
  const el=$(sel);
  function next(){
    const q=gen(),my=window._gen;window._pq=q;if(S.lvl===2&&q.opts.length>2){const co=q.opts[q.ans];q.opts=shuffle([co,pick(q.opts.filter(o=>o!==co),1)[0]]);q.ans=q.opts.indexOf(co)}
    el.innerHTML=`<div class="big" aria-hidden="true">${q.big}</div><p><b>${q.prompt}</b></p><button class="read">🔊 اسمع السؤال</button><div class="opts"></div><p class="msg" role="status"></p>`;
    const box=el.querySelector('.opts'),msg=el.querySelector('.msg');
    el.querySelector('.read').onclick=()=>speak(q.say||q.prompt);
    if(q.big==='🔊'){const bg=el.querySelector('.big');bg.style.cursor='pointer';bg.onclick=()=>speak(q.say)}
    q.opts.forEach((o,i)=>{
      const b=document.createElement('button');b.className='opt';b.innerHTML=o.html;b.setAttribute('aria-label',o.say);
      b.onclick=()=>{
        if(i===q.ans){q._d=1;rec(!q._w);b.classList.add('good');box.querySelectorAll('.opt').forEach(x=>x.disabled=true);msg.textContent='أحسنت! ⭐';speak('أحسنت. '+o.say);star();setTimeout(()=>{if(window._gen===my)next()},1600)}
        else{q._w=1;b.disabled=true;msg.textContent='جرّب مرة أخرى 🌱';speak('جرّب مرة أخرى');if(S.hint)box.children[q.ans].classList.add('hint')}
      };
      box.appendChild(b);
    });
    speak(q.say||q.prompt);
  }
  return next;
}
const EMO=[['😊','سعيد'],['😢','حزين'],['😠','غضبان'],['😨','خائف'],['😴','نعسان'],['😲','متفاجئ']];
const LET=[['أ','أرنب','🐰'],['ب','بطة','🦆'],['ج','جمل','🐫'],['ح','حصان','🐴'],['س','سمكة','🐟'],['ف','فيل','🐘'],['ق','قطة','🐱'],['ش','شمس','☀️']];
const starters={
 emo:quiz('#q-emo',()=>{const c=pick(EMO,3),a=Math.floor(Math.random()*3);
   return{big:c[a][0],prompt:'كيف يشعر هذا الوجه؟',ans:a,opts:c.map(x=>({html:x[1],say:x[1]}))}}),
 let:quiz('#q-let',()=>{const c=pick(LET,3),a=Math.floor(Math.random()*3),L=c[a][0];
   return{big:L,prompt:'أي صورة تبدأ بحرف '+L+'؟',ans:a,opts:c.map(x=>({html:`<span class="ic">${x[2]}</span>${x[1]}`,say:x[1]}))}}),
 num:quiz('#q-num',()=>{const n=1+Math.floor(Math.random()*9),em=pick(['🍎','⭐','🐟','🎈','🚗'],1)[0];
   const set=new Set([n]);while(set.size<3)set.add(1+Math.floor(Math.random()*9));
   const c=shuffle([...set]);
   return{big:em.repeat(n),prompt:'كم عدد الأشياء؟',ans:c.indexOf(n),opts:c.map(x=>({html:String(x),say:String(x)}))}}),
 sch:()=>buildSched(),
 tim:()=>{$('#tm').textContent='00:00';$('#pb').style.width='0';$('#tmsg').textContent=''}
};

/* الجدول اليومي */
const STEPS=[['🌅','أستيقظ'],['🪥','أغسل أسناني'],['🍳','أتناول الفطور'],['🎒','أجهّز حقيبتي'],['📚','وقت التعلّم'],['🛁','أستحم'],['😴','أنام']];
let done=new Set();
function buildSched(){
  const box=$('#steps');box.innerHTML='';
  STEPS.forEach((s,i)=>{
    const b=document.createElement('button');b.className='step';b.setAttribute('aria-pressed',done.has(i));
    b.innerHTML=`<span class="e" aria-hidden="true">${s[0]}</span><span class="t">${s[1]}</span><span class="ck" aria-hidden="true">${done.has(i)?'✅':''}</span>`;
    b.onclick=()=>{
      if(done.has(i))done.delete(i);else{done.add(i);speak(s[1]+'. أحسنت')}
      buildSched();
      $('#sch-msg').textContent=done.size===STEPS.length?'أنهيت كل خطوات اليوم! ⭐':'';
      if(done.size===STEPS.length){star();speak('أنهيت كل خطوات اليوم. ممتاز')}
    };
    box.appendChild(b);
  });
}
$('#sch-reset').onclick=()=>{done=new Set();$('#sch-msg').textContent='';buildSched()};

/* المؤقّت */
let tInt=null;
function stopTimer(){if(tInt){clearInterval(tInt);tInt=null}}
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{
  stopTimer();const total=+b.dataset.m*60;let left=total;
  $('#tm').textContent=fmt(left);$('#pb').style.width='0';$('#tmsg').textContent='ركّز على مهمة واحدة. أنت تستطيع!';speak('ابدأ. أنت تستطيع');
  tInt=setInterval(()=>{
    left--;$('#tm').textContent=fmt(left);$('#pb').style.width=((total-left)/total*100)+'%';
    if(left<=0){stopTimer();$('#tmsg').textContent='انتهى الوقت. عمل رائع! ⭐';speak('انتهى الوقت. عمل رائع');alarm('انتهى الوقت! عمل رائع');star()}
  },1000);
});
$('#tstop').onclick=()=>{stopTimer();$('#tmsg').textContent='لا بأس، نحاول لاحقاً 🌱'};

/* الإعدادات */
const panel=$('#set');
$('#setBtn').onclick=()=>{panel.hidden=!panel.hidden;$('#setBtn').setAttribute('aria-expanded',!panel.hidden)};
$('#setClose').onclick=()=>{panel.hidden=true;$('#setBtn').setAttribute('aria-expanded','false');$('#setBtn').focus()};
$('#sm').onclick=()=>{S.size=Math.max(.9,+(S.size-.15).toFixed(2));save();apply()};
$('#lg').onclick=()=>{S.size=Math.min(1.6,+(S.size+.15).toFixed(2));save();apply()};
[['voice','#o-voice'],['hc','#o-hc'],['calm','#o-calm'],['dys','#o-dys']].forEach(([k,id])=>$(id).onchange=e=>{S[k]=e.target.checked;save();apply()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)$('#setClose').click()});

/* ألعاب إضافية */
const ANI=[['🐶','كلب'],['🐱','قطة'],['🐄','بقرة'],['🐑','خروف'],['🐔','دجاجة'],['🐴','حصان'],['🐘','فيل'],['🦁','أسد'],['🐒','قرد'],['🐟','سمكة'],['🐰','أرنب'],['🐫','جمل']];
const FRU=[['🍎','تفاحة'],['🍌','موزة'],['🍊','برتقالة'],['🍇','عنب'],['🍉','بطيخ'],['🍓','فراولة'],['🥕','جزرة'],['🍅','بندورة'],['🥒','خيار'],['🥔','بطاطا']];
const COL=[['#E53935','أحمر'],['#1E88E5','أزرق'],['#43A047','أخضر'],['#FDD835','أصفر'],['#FB8C00','برتقالي'],['#8E24AA','بنفسجي'],['#212121','أسود'],['#FFFFFF','أبيض']];
const SHP=[['🔵','دائرة'],['🟥','مربع'],['🔺','مثلث'],['⭐','نجمة'],['❤️','قلب'],['🟩','مستطيل']];
const VEH=[['🚗','سيارة'],['🚌','حافلة'],['✈️','طائرة'],['🚲','دراجة'],['🚢','سفينة'],['🚆','قطار'],['🚑','إسعاف'],['🚒','سيارة إطفاء']];
const JOB=[['👨‍⚕️','طبيب'],['👮','شرطي'],['👨‍🏫','معلم'],['👨‍🍳','طباخ'],['👨‍🚒','إطفائي'],['👨‍🌾','مزارع']];
const BOD=[['👁️','عين'],['👂','أذن'],['👃','أنف'],['👄','فم'],['🖐️','يد'],['🦶','قدم']];
const dot=c=>`<span style="display:inline-block;width:1.1em;height:1.1em;border-radius:50%;background:${c};border:3px solid var(--line);vertical-align:middle"></span>`;
/* ثلاثة أنماط: صورة→اسم، اسم→صورة، استماع→صورة */
const nq=(D,p,R=e=>e)=>()=>{const x=nx(D),c=shuffle([x,...pick(D.filter(y=>y!==x),2)]),a=c.indexOf(x),r=Math.random();
  const pic=y=>({html:`<span class="ic">${R(y[0])}</span>`,say:y[1]});
  if(r<.5)return{big:R(x[0]),prompt:p,ans:a,opts:c.map(y=>({html:y[1],say:y[1]}))};
  return{big:x[1],prompt:'أي صورة هي '+x[1]+'؟',ans:a,opts:c.map(pic)};
  return{big:'🔊',prompt:'اضغط على الصورة التي سمعتها',say:x[1],ans:a,opts:c.map(pic)}};
const SAF=[['🚦','الإشارة حمراء','نقف'],['🫧','يداي متسختان','أغسلهما'],['🍽️','قبل الأكل','أغسل يدي'],['🌙','حان وقت النوم','أنام'],['🔥','النار ساخنة','أبتعد'],['👋','قابلت صديقاً','أقول مرحباً'],['🎁','أعطاني أحدهم هدية','أقول شكراً'],['🪥','بعد الأكل','أنظف أسناني']];
Object.assign(starters,{
 ani:quiz('#q-gen',nq(ANI,'ما اسم هذا الحيوان؟')),
 fru:quiz('#q-gen',nq(FRU,'ما اسم هذا؟')),
 col:quiz('#q-gen',nq(COL,'ما اسم هذا اللون؟',dot)),
 shp:quiz('#q-gen',nq(SHP,'ما اسم هذا الشكل؟')),
 veh:quiz('#q-gen',nq(VEH,'ما اسم هذه المركبة؟')),
 job:quiz('#q-gen',nq(JOB,'ما اسم هذه المهنة؟')),
 bod:quiz('#q-gen',nq(BOD,'ما اسم هذا العضو؟')),
 add:quiz('#q-gen',()=>{const a=1+Math.floor(Math.random()*5),b=1+Math.floor(Math.random()*4),n=a+b,e=pick(['🍎','⭐','🐟','🎈'],1)[0];
   const set=new Set([n]);while(set.size<3)set.add(1+Math.floor(Math.random()*9));const c=shuffle([...set]);
   return{big:e.repeat(a)+' ➕ '+e.repeat(b),prompt:'كم المجموع؟',say:a+' زائد '+b+'. كم المجموع؟',ans:c.indexOf(n),opts:c.map(x=>({html:String(x),say:String(x)}))}}),
 saf:quiz('#q-gen',()=>{const x=pick(SAF,1)[0];const w=pick(SAF.filter(y=>y!==x),2).map(y=>y[2]);const c=shuffle([x[2],...w]);
   return{big:x[0],prompt:x[1]+'. ماذا نفعل؟',ans:c.indexOf(x[2]),opts:c.map(t=>({html:t,say:t}))}}),
 mem:()=>memGame()
});
function memGame(){
  const box=$('#mem');box.className='cards';box.innerHTML='';$('#mmsg').textContent='';
  const c=pick(ANI.concat(FRU),6),deck=shuffle(c.concat(c));let open=[],found=0,lock=false;
  deck.forEach(p=>{
    const b=document.createElement('button');b.className='card';b.textContent='❓';b.setAttribute('aria-label','بطاقة مغلقة');
    b.onclick=()=>{
      if(lock||b.dataset.o||b.dataset.m)return;
      b.dataset.o=1;b.textContent=p[0];b.setAttribute('aria-label',p[1]);speak(p[1]);open.push([b,p]);
      if(open.length<2)return;
      lock=true;const[[b1,p1],[b2,p2]]=open;open=[];
      setTimeout(()=>{
        if(p1===p2){[b1,b2].forEach(x=>{x.classList.add('ok');x.dataset.m=1});found++;
          if(found===6){$('#mmsg').textContent='أحسنت! وجدت كل الصور ⭐';speak('أحسنت. وجدت كل الصور');star()}}
        else[b1,b2].forEach(x=>{delete x.dataset.o;x.textContent='❓';x.setAttribute('aria-label','بطاقة مغلقة')});
        lock=false;
      },1100);
    };
    box.appendChild(b);
  });
}
$('#mnew').onclick=memGame;

/* مواد إضافية */
LET.push(['د','دب','🐻'],['ز','زرافة','🦒'],['ع','عنب','🍇'],['ك','كلب','🐶'],['ل','ليمون','🍋'],['م','موزة','🍌'],['ن','نحلة','🐝'],['و','وردة','🌹'],['ت','تفاحة','🍎'],['ط','طائرة','✈️']);
const WEA=[['☀️','مشمس'],['🌧️','ماطر'],['❄️','مثلج'],['💨','عاصف'],['☁️','غائم'],['🌈','قوس قزح']];
const HOM=[['🪑','كرسي'],['🛏️','سرير'],['🚪','باب'],['🪟','نافذة'],['🛋️','أريكة'],['🚿','دش']];
const FOD=[['🍞','خبز'],['🥛','حليب'],['🍚','أرز'],['🥚','بيضة'],['🧀','جبنة'],['💧','ماء']];
const CLO=[['👕','قميص'],['👖','بنطال'],['👟','حذاء'],['🧢','قبعة'],['🧦','جوارب'],['🧥','معطف']];
const NAT=[['🌳','شجرة'],['🌸','زهرة'],['⛰️','جبل'],['🌊','بحر'],['🌙','قمر'],['☀️','شمس']];
const EDU=[['✏️','قلم'],['📖','كتاب'],['🎒','حقيبة'],['✂️','مقص'],['📏','مسطرة'],['🖍️','ألوان']];
const BIR=[['🦅','نسر'],['🦆','بطة'],['🐝','نحلة'],['🦋','فراشة'],['🐢','سلحفاة'],['🐍','أفعى']];
const CLN=['الواحدة','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة','الحادية عشرة','الثانية عشرة'];
const CLK=Array.from('🕐🕑🕒🕓🕔🕕🕖🕗🕘🕙🕚🕛').map((e,i)=>[e,'الساعة '+CLN[i]]);
const OPP=[['كبير','صغير'],['طويل','قصير'],['ساخن','بارد'],['فوق','تحت'],['ثقيل','خفيف'],['سريع','بطيء'],['مفتوح','مغلق'],['نهار','ليل'],['ممتلئ','فارغ'],['قريب','بعيد']];
const DAY=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const FEE=[['🎂','حصلت على هدية','سعيد'],['🧸','ضاعت لعبتي','حزين'],['🐕','ظهر كلب كبير فجأة','خائف'],['🥇','فزت بالسباق','سعيد'],['💔','انكسرت لعبتي','حزين'],['😡','أخذ أحدهم لعبتي','غضبان'],['🎆','سمعت صوتاً عالياً','متفاجئ']];
const rnd=n=>Math.floor(Math.random()*n);
const words=(c,a)=>c.map(t=>({html:t,say:String(t)}));
const ic=e=>({html:`<span class='ic'>${e[0]}</span>`,say:e[1]});
Object.assign(starters,{
 wea:quiz('#q-gen',nq(WEA,'كيف الطقس؟')),
 hom:quiz('#q-gen',nq(HOM,'ما اسم هذا؟')),
 fod:quiz('#q-gen',nq(FOD,'ما اسم هذا؟')),
 clo:quiz('#q-gen',nq(CLO,'ما اسم هذا؟')),
 nat:quiz('#q-gen',nq(NAT,'ما اسم هذا؟')),
 edu:quiz('#q-gen',nq(EDU,'ما اسم هذه الأداة؟')),
 bir:quiz('#q-gen',nq(BIR,'ما اسم هذا؟')),
 clk:quiz('#q-gen',nq(CLK,'كم الساعة؟')),
 opp:quiz('#q-gen',()=>{const x=OPP[rnd(OPP.length)],f=rnd(2),a=x[1-f];
   const c=shuffle([a,...pick(OPP.filter(y=>y!==x),2).map(y=>y[rnd(2)])]);
   return{big:x[f],prompt:'ما عكس هذه الكلمة؟',ans:c.indexOf(a),opts:words(c)}}),
 day:quiz('#q-gen',()=>{const i=rnd(7),n=DAY[(i+1)%7];
   const c=shuffle([n,...pick(DAY.filter(d=>d!==n&&d!==DAY[i]),2)]);
   return{big:DAY[i],prompt:'ما اليوم الذي بعد '+DAY[i]+'؟',ans:c.indexOf(n),opts:words(c)}}),
 seq:quiz('#q-gen',()=>{const s=1+rnd(6),n=s+3,set=new Set([n]);while(set.size<3)set.add(Math.max(1,n-2+rnd(5)));const c=shuffle([...set]);
   return{big:s+' ، '+(s+1)+' ، '+(s+2)+' ، ❓',prompt:'ما الرقم التالي؟',ans:c.indexOf(n),opts:words(c)}}),
 mor:quiz('#q-gen',()=>{const a=1+rnd(8);let b=a;while(b===a)b=1+rnd(8);const e=pick(['🍎','⭐','🐟','🎈'],1)[0],m=rnd(2)===0;
   return{big:'⚖️',prompt:'أي مجموعة فيها '+(m?'أكثر':'أقل')+'؟',ans:m?(a>b?0:1):(a<b?0:1),opts:[a,b].map(n=>({html:`<span class='ic' style='font-size:1.6rem'>${e.repeat(n)}</span>`,say:String(n)}))}}),
 odd:quiz('#q-gen',()=>{const[g1,g2]=pick([ANI,FRU,VEH,BOD,JOB],2),it=shuffle([...pick(g1,3).map(y=>[y,0]),[pick(g2,1)[0],1]]);
   return{big:'🤔',prompt:'أي صورة لا تنتمي للمجموعة؟',ans:it.findIndex(z=>z[1]),opts:it.map(z=>ic(z[0]))}}),
 fee:quiz('#q-gen',()=>{const x=pick(FEE,1)[0],w=pick([...new Set(FEE.map(y=>y[2]))].filter(t=>t!==x[2]),2),c=shuffle([x[2],...w]);
   return{big:x[0],prompt:x[1]+'. كيف أشعر؟',ans:c.indexOf(x[2]),opts:words(c)}}),
 sto:()=>story(),pnt:()=>paint(),brt:()=>breathe()
});

const STO=[['🧼 غسل اليدين',[['🧼','أضع الصابون على يدي'],['🫧','أفركهما جيداً'],['🚿','أشطفهما بالماء'],['🧻','أجفّفهما. يداي نظيفتان!']]],['🏫 الذهاب إلى المدرسة',[['⏰','أستيقظ في الصباح'],['🎒','أحمل حقيبتي'],['🚌','أركب الحافلة'],['🏫','أصل وأقول صباح الخير']]],['🏥 عند الطبيب',[['🏥','أذهب إلى العيادة مع أمي'],['👨‍⚕️','الطبيب لطيف ويساعدني'],['🩺','يفحصني بهدوء'],['⭐','أنا شجاع. أحسنت!']]]];
function story(){const b=$('#q-gen');b.innerHTML='<div class="opts">'+STO.map((s,i)=>`<button class='opt' data-i='${i}'>${s[0]}</button>`).join('')+'</div>';b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>pg(+x.dataset.i,0))}
function pg(i,p){const s=STO[i][1],b=$('#q-gen'),last=p===s.length-1;
  b.innerHTML=`<div class='big'>${s[p][0]}</div><p style='font-size:1.4rem'><b>${s[p][1]}</b></p><div class='row'><button class='btn alt' id='pp' ${p?'':'disabled'}>السابق</button><button class='btn' id='pn'>${last?'انتهت القصة ⭐':'التالي'}</button></div>`;
  $('#pp').onclick=()=>pg(i,p-1);$('#pn').onclick=()=>{if(!last)pg(i,p+1);else{star();chime('ok');story()}}}
function paint(){const b=$('#q-gen'),cols=['#E53935','#1E88E5','#43A047','#FDD835','#FB8C00','#8E24AA','#212121'];
  b.innerHTML=`<div class='row' id='pal'>${cols.map(x=>`<button class='icon' style='background:${x};border-color:var(--ink)' data-c='${x}' aria-label='لون'></button>`).join('')}</div><canvas id='cv' width='640' height='480' style='width:100%;max-width:640px;touch-action:none;background:#fff;border:3px solid var(--line);border-radius:18px;margin-top:.8rem'></canvas><div class='row' style='margin-top:.8rem'><button class='btn alt' id='clr'>مسح</button></div>`;
  const cv=$('#cv'),g=cv.getContext('2d');let c=cols[0],d=false;g.lineWidth=18;g.lineCap='round';g.lineJoin='round';
  const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  $('#pal').onclick=e=>{const k=e.target.closest('[data-c]');if(k)c=k.dataset.c};
  cv.onpointerdown=e=>{d=true;const[x,y]=xy(e);g.strokeStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(x+.1,y);g.stroke();cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!d)return;const[x,y]=xy(e);g.lineTo(x,y);g.stroke()};
  cv.onpointerup=()=>d=false;
  $('#clr').onclick=()=>g.clearRect(0,0,cv.width,cv.height)}
function breathe(){const b=$('#q-gen');
  b.innerHTML=`<div id='ci' style='width:140px;height:140px;border-radius:50%;background:var(--primary);margin:2.5rem auto;transition:transform 4s ease-in-out'></div><p class='big' style='font-size:2rem' id='bt'>استعد</p><button class='btn alt' id='bs'>إيقاف</button>`;
  let up=false,n=0;const ci=$('#ci'),bt=$('#bt'),stop=()=>clearInterval(window._bi);stop();
  const tick=()=>{up=!up;ci.style.transform=up?'scale(1.8)':'scale(1)';bt.textContent=up?'شهيق... ببطء':'زفير... ببطء';if(++n>=10){stop();bt.textContent='أحسنت! ⭐';star();chime('ok')}};
  setTimeout(tick,100);window._bi=setInterval(tick,4000);$('#bs').onclick=()=>{stop();bt.textContent='لا بأس 🌱'}}
/* ── تحسينات: بدون تكرار، قصص أطول، تلوين، وسائل تربية خاصة ── */
const BG=new Map();
function nx(D){let b=BG.get(D);const last=b&&b.l;if(!b||!b.q.length){let q=shuffle(D.slice());if(q.length>1&&q[q.length-1]===last)q.reverse();b={q};BG.set(D,b)}b.l=b.q.pop();return b.l}
const sq=(D,s)=>()=>{const x=nx(D),w=pick([...new Set(D.map(y=>y[2]))].filter(t=>t!==x[2]),2),c=shuffle([x[2],...w]);return{big:x[0],prompt:x[1]+s,ans:c.indexOf(x[2]),opts:words(c)}};
const GR=[['حيوان',ANI],['فاكهة أو خضار',FRU],['مركبة',VEH],['من أجزاء الجسم',BOD],['ملابس',CLO],['من أدوات المدرسة',EDU]];
const SOC=[['🎁','أعطاني صديقي هدية','شكراً'],['🙏','أريد كوب ماء','من فضلك'],['😔','دفعت صديقي بالخطأ','آسف'],['🏫','وصلت إلى المدرسة','صباح الخير'],['🚪','سأغادر البيت','مع السلامة'],['🤝','قابلت شخصاً جديداً','أهلاً وسهلاً']];
const PEC=[['💧','ماء'],['🍽️','أكل'],['🧸','لعب'],['🚽','حمام'],['😴','نوم'],['🙋','أحتاج مساعدة'],['🤗','حضن'],['📺','تلفاز'],['🚪','خروج'],['🥤','عصير'],['🛑','توقف'],['👍','نعم'],['👎','لا'],['📚','قصة'],['🎵','موسيقى'],['🍎','فاكهة']];
acts.push({id:'srt',e:'🧺',t:'صنّف الأشياء',d:'إلى أي مجموعة ينتمي؟'},{id:'pat',e:'🔴',t:'أكمل النمط',d:'ما الشكل التالي؟'},{id:'soc',e:'🙏',t:'ماذا أقول؟',d:'شكراً ومن فضلك وآسف'},{id:'pec',e:'🗣️',t:'لوحة التواصل',d:'أطلب بالصور (PECS)'},{id:'tok',e:'⭐',t:'لوحة النجوم',d:'نجمة لكل إنجاز ومكافأة'},{id:'ftn',e:'➡️',t:'أولاً ثم',d:'عمل ثم مكافأة'});
acts.push({id:'bub',e:'🫧',t:'فقاقيع',d:'المس الفقاقيع لتنفجر'},{id:'tct',e:'👆',t:'عدّ باللمس',d:'المس كل صورة وعدّها'},{id:'dot',e:'⭐',t:'صِل النقاط',d:'صل الأرقام بالترتيب'},{id:'trc',e:'✍️',t:'تتبّع الحروف والأرقام',d:'اكتب بإصبعك'},{id:'cop',e:'😌',t:'كيف أهدّئ نفسي',d:'اختر شعورك وتعلّم ماذا تفعل'},{id:'chc',e:'👌',t:'لوحة الاختيار',d:'ماذا تفضّل؟'},{id:'cs',e:'🗓️',t:'جدولي بنفسي',d:'كوّن جدولك اليومي'});
acts.push(...[['ma','🐶','الحيوانات'],['mf','🍎','الفواكه والخضار'],['mv','🚗','المركبات'],['mh','🏠','أشياء البيت'],['mc','👕','الملابس'],['mb','🖐️','أجزاء الجسم'],['mj','👨‍⚕️','المهن'],['mi','🦋','الطيور والحشرات'],['me','✏️','أدوات المدرسة'],['mn','🌳','الطبيعة'],['md','🍞','الطعام']].map(([id,e,n])=>({id,e,t:'مطابقة '+n,d:'اسحب الصورة إلى خانتها'})),{id:'mtc',e:'🧩',t:'طابق الصور',d:'حرّك الصورة إلى مكانها'});
Object.assign(acts.find(a=>a.id==='pnt'),{t:'التلوين والرسم',d:'لوّن رسمات جاهزة أو ارسم'});
const CAT=[['🗣️ التواصل والمشاعر',['pec','chc','emo','cop','fee','soc','sto','ftn']],['🏡 مهارات الحياة والتهدئة',['sch','cs','saf','tok','tim','brt']],['🔤 اللغة والمفردات',['let','ani','bir','fru','fod','clo','hom','edu','nat','wea','veh','job','bod','col','shp']],['🧮 الأعداد والتفكير',['num','tct','add','seq','mor','clk','day','opp','odd','srt','pat','mem']],['🎨 الإبداع',['pnt','trc','dot','bub']],['🧩 المطابقة بالسحب',['ma','mf','mv','mh','mc','mb','mj','mi','me','mn','md']]];
$('#tiles').className='';
$('#tiles').innerHTML=CAT.map(([h,ids])=>`<h2 class='ch'>${h}</h2><div class='grid'>${ids.map(id=>{const a=acts.find(x=>x.id===id);return `<button class='tile' data-go='${id}'><span class='e' aria-hidden='true'>${a.e}</span><b>${a.t}</b><span>${a.d}</span></button>`}).join('')}</div>`).join('');

STO.length=0;
STO.push(['🧼 غسل اليدين',[['🧼','أريد أن أغسل يدي'],['🚰','أفتح الماء بهدوء'],['💦','أبلّل يدي'],['🧼','أضع الصابون'],['🫧','أفرك يدي معاً حتى تصبح فقاقيع'],['🚿','أشطف يدي بالماء'],['🧻','أجفف يدي بالمنشفة'],['😊','يداي نظيفتان وأنا سعيد!']]],['🏫 يوم المدرسة',[['⏰','أستيقظ في الصباح'],['🪥','أغسل أسناني'],['👕','ألبس ملابسي'],['🍳','أتناول فطوري'],['🎒','أحمل حقيبتي'],['🚌','أركب الحافلة'],['🏫','أصل إلى المدرسة'],['👋','أقول صباح الخير للمعلمة'],['📚','أجلس وأستمع وأتعلّم']]],['🏥 عند الطبيب',[['🏥','سأذهب إلى الطبيب مع أمي'],['🪑','نجلس في غرفة الانتظار'],['📣','أنتظر حتى يُنادى اسمي'],['👨‍⚕️','الطبيب يرحّب بي'],['🩺','يضع السماعة على صدري'],['🌡️','يقيس حرارتي'],['🧘','أتنفّس بهدوء'],['⭐','أنا شجاع. أحسنت!']]],['🧸 اللعب مع الأصدقاء',[['🧸','عندي لعبة جميلة'],['👦','صديقي يريد أن يلعب معي'],['🤝','أقول له: تعال نلعب'],['🔄','نلعب بالدور: مرة أنا ومرة هو'],['⏳','أنتظر دوري بصبر'],['🎁','أشارك لعبتي مع صديقي'],['😄','نضحك ونلعب معاً'],['🧹','نرتب الألعاب معاً']]],['😠 عندما أغضب',[['😠','أحياناً أشعر بالغضب'],['🛑','أتوقف وأفكر'],['🫁','آخذ نفساً عميقاً'],['🔢','أعدّ حتى خمسة'],['🗣️','أقول: أنا غاضب'],['🤗','أطلب حضناً أو مساعدة'],['😌','أشعر بالهدوء وأنا فخور بنفسي']]]);

const SV=[['🏠','بيت',`<rect class='r' x=40 y=90 width=120 height=90 /><polygon class='r' points='30,90 100,35 170,90' /><rect class='r' x=88 y=125 width=28 height=55 /><rect class='r' x=55 y=105 width=24 height=24 /><rect class='r' x=125 y=105 width=24 height=24 /><circle class='r' cx=170 cy=35 r=16 />`],['🌼','زهرة',`<rect class='r' x=94 y=110 width=12 height=80 /><ellipse class='r' cx=70 cy=155 rx=22 ry=10 /><ellipse class='r' cx=130 cy=140 rx=22 ry=10 /><circle class='r' cx=100 cy=50 r=24 /><circle class='r' cx=138 cy=78 r=24 /><circle class='r' cx=124 cy=122 r=24 /><circle class='r' cx=76 cy=122 r=24 /><circle class='r' cx=62 cy=78 r=24 /><circle class='r' cx=100 cy=92 r=20 />`],['🐟','سمكة',`<polygon class='r' points='145,100 190,65 190,135' /><ellipse class='r' cx=90 cy=100 rx=60 ry=38 /><path class='r' d='M80,65 Q100,35 120,68 Z' /><circle class='r' cx=65 cy=90 r=8 />`],['🚗','سيارة',`<rect class='r' x=20 y=105 width=160 height=45 rx=10 /><path class='r' d='M50,105 L70,70 H130 L155,105 Z' /><rect class='r' x=75 y=78 width=22 height=22 /><rect class='r' x=105 y=78 width=22 height=22 /><circle class='r' cx=55 cy=155 r=18 /><circle class='r' cx=145 cy=155 r=18 />`],['🌳','شجرة',`<rect class='r' x=88 y=120 width=24 height=70 /><circle class='r' cx=100 cy=80 r=40 /><circle class='r' cx=65 cy=105 r=30 /><circle class='r' cx=135 cy=105 r=30 /><circle class='r' cx=90 cy=70 r=8 /><circle class='r' cx=120 cy=95 r=8 />`],['🦋','فراشة',`<ellipse class='r' cx=65 cy=75 rx=40 ry=30 /><ellipse class='r' cx=135 cy=75 rx=40 ry=30 /><ellipse class='r' cx=70 cy=130 rx=30 ry=24 /><ellipse class='r' cx=130 cy=130 rx=30 ry=24 /><rect class='r' x=94 y=50 width=12 height=100 rx=6 />`]];
function gal(){const b=$('#q-gen');b.innerHTML=`<p class='sub'>اختر رسمة لتلوّنها</p><div class='opts'>${SV.map((s,i)=>`<button class='opt' data-i='${i}'><span class='ic'>${s[0]}</span>${s[1]}</button>`).join('')}<button class='opt' data-i='f'><span class='ic'>✏️</span>رسم حر</button></div>`;b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>x.dataset.i==='f'?paint():colr(+x.dataset.i))}
function colr(i){const b=$('#q-gen'),cols=['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA','#EC407A','#8D6E63','#212121','#FFFFFF'];let c=cols[0];
  b.innerHTML=`<div class='row' id='pal'>${cols.map((x,j)=>`<button class='sw${j?'':' on'}' style='background:${x}' data-c='${x}' aria-label='لون'></button>`).join('')}</div><svg class='sv' viewBox='0 0 200 200' style='margin:1rem auto;display:block'>${SV[i][2]}</svg><div class='row'><button class='btn alt' id='bk'>رسمة أخرى</button><button class='btn' id='dn'>انتهيت ⭐</button></div>`;
  $('#pal').onclick=e=>{const k=e.target.closest('[data-c]');if(k){c=k.dataset.c;b.querySelectorAll('.sw').forEach(s=>s.classList.toggle('on',s===k))}};
  b.querySelector('svg').onclick=e=>{if(e.target.classList.contains('r'))e.target.style.fill=c};
  $('#bk').onclick=gal;$('#dn').onclick=()=>{star();chime('ok');gal()}}
function pecs(){const b=$('#q-gen'),sel=[];
  b.innerHTML=`<p class='sub'>اضغط على الصور لتكوّن طلبك</p><div class='strip' id='st'></div><div class='row'><button class='btn alt' id='sc'>مسح</button></div><div class='opts'>${PEC.map((p,i)=>`<button class='opt' data-i='${i}'><span class='ic'>${p[0]}</span>${p[1]}</button>`).join('')}</div>`;
  const draw=()=>{$('#st').innerHTML=`<span style='font-size:1.1rem'>أريد:</span>`+sel.map(i=>`<span title='${PEC[i][1]}'>${PEC[i][0]}</span>`).join('')};draw();
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(sel.length<5){sel.push(+x.dataset.i);draw();chime('ok')}});$('#sc').onclick=()=>{sel.length=0;draw()}}
function tokb(){const b=$('#q-gen');let n=0;const r=()=>{
  b.innerHTML=`<p class='sub'>اضغط نجمة عند كل إنجاز</p><div class='row'>${[0,1,2,3,4].map(i=>`<button class='icon' style='font-size:2.6rem;min-width:76px;min-height:76px' data-i='${i}'>${i<n?'⭐':'☆'}</button>`).join('')}</div><p class='big'>${n>=5?'🎁':''}</p><p class='msg'>${n>=5?'المكافأة! عمل رائع':''}</p><button class='btn alt' id='rs'>ابدأ من جديد</button>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(n<5){n++;chime('ok');if(n===5)star();r()}});$('#rs').onclick=()=>{n=0;r()}};r()}
function ft(){const b=$('#q-gen'),A=[['📚','عمل'],['✏️','كتابة'],['🧩','تركيب'],['🍽️','أكل'],['🧹','ترتيب']],B=[['🎮','لعب'],['📺','تلفاز'],['🛝','حديقة'],['🍦','حلوى'],['🎵','موسيقى']];let a=0,c=0;const r=()=>{
  b.innerHTML=`<div class='row' style='align-items:center;gap:1.2rem'><div class='panel' style='min-width:140px'><b>أولاً</b><div class='big'>${A[a][0]}</div>${A[a][1]}</div><div class='big'>${LANG==='en'?'➡️':'⬅️'}</div><div class='panel' style='min-width:140px'><b>ثم</b><div class='big'>${B[c][0]}</div>${B[c][1]}</div></div><div class='row' style='margin-top:1rem'><button class='btn alt' id='fa'>غيّر أولاً</button><button class='btn alt' id='fb'>غيّر ثم</button><button class='btn' id='fd'>أنجزت ⭐</button></div>`;
  $('#fa').onclick=()=>{a=(a+1)%A.length;r()};$('#fb').onclick=()=>{c=(c+1)%B.length;r()};$('#fd').onclick=()=>{star();chime('ok')}};r()}
Object.assign(starters,{
 pnt:gal,pec:pecs,tok:tokb,ftn:ft,
 emo:quiz('#q-emo',nq(EMO,'كيف يشعر هذا الوجه؟')),
 let:quiz('#q-let',()=>{const x=nx(LET),c=shuffle([x,...pick(LET.filter(y=>y!==x),2)]);return{big:x[0],prompt:'أي صورة تبدأ بحرف '+x[0]+'؟',ans:c.indexOf(x),opts:c.map(y=>({html:`<span class='ic'>${y[2]}</span>${y[1]}`,say:y[1]}))}}),
 fee:quiz('#q-gen',sq(FEE,'. كيف أشعر؟')),saf:quiz('#q-gen',sq(SAF,'. ماذا نفعل؟')),soc:quiz('#q-gen',sq(SOC,'. ماذا أقول؟')),
 opp:quiz('#q-gen',()=>{const x=nx(OPP),f=rnd(2),a=x[1-f],c=shuffle([a,...pick(OPP.filter(y=>y!==x),2).map(y=>y[rnd(2)])]);return{big:x[f],prompt:'ما عكس هذه الكلمة؟',ans:c.indexOf(a),opts:words(c)}}),
 srt:quiz('#q-gen',()=>{const g=nx(GR),x=nx(g[1]),c=shuffle([g[0],...pick(GR.filter(y=>y!==g).map(y=>y[0]),2)]);return{big:x[0],prompt:'إلى أي مجموعة ينتمي هذا؟',ans:c.indexOf(g[0]),opts:words(c)}}),
 pat:quiz('#q-gen',()=>{const[a,b,d]=pick(['🔴','🔵','🟢','🟡','🟣','🟠'],3),P=[[[a,b,a,b,a],b],[[a,a,b,a,a],b],[[a,b,b,a,b],b],[[a,b,d,a,b],d]],p=P[rnd(P.length)],c=shuffle([a,b,d]);return{big:p[0].join(' ')+' ❓',prompt:'ما الشكل التالي؟',ans:c.indexOf(p[1]),opts:c.map(e=>({html:`<span class='ic'>${e}</span>`,say:e}))}})
});

function colr(i){const b=$('#q-gen'),cols=['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA','#EC407A','#8D6E63','#212121','#FFFFFF'],sz=[10,22,40];let c=cols[0],w=22,d=false;
  b.innerHTML=`<div class='row' id='pal'>${cols.map((x,j)=>`<button class='sw${j?'':' on'}' style='background:${x}' data-c='${x}' aria-label='لون'></button>`).join('')}</div><div class='row' id='szs' style='margin-top:.6rem'>${sz.map(s=>`<button class='icon' data-w='${s}' aria-label='حجم الفرشاة' style='${s===22?'border-color:var(--primary)':''}'><span style='display:inline-block;width:${s/2+6}px;height:${s/2+6}px;border-radius:50%;background:var(--ink)'></span></button>`).join('')}</div><div class='cvw'><canvas id='cv' width='600' height='600'></canvas><svg class='sv ol' viewBox='0 0 200 200'>${SV[i][2]}</svg></div><div class='row'><button class='btn alt' id='cl'>مسح</button><button class='btn alt' id='bk'>رسمة أخرى</button><button class='btn' id='dn'>انتهيت ⭐</button></div>`;
  const cv=$('#cv'),g=cv.getContext('2d');g.lineCap='round';g.lineJoin='round';
  const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  $('#pal').onclick=e=>{const k=e.target.closest('[data-c]');if(k){c=k.dataset.c;b.querySelectorAll('.sw').forEach(s=>s.classList.toggle('on',s===k))}};
  $('#szs').onclick=e=>{const k=e.target.closest('[data-w]');if(k){w=+k.dataset.w;b.querySelectorAll('[data-w]').forEach(s=>s.style.borderColor=s===k?'var(--primary)':'')}};
  cv.onpointerdown=e=>{d=true;const[x,y]=xy(e);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x+.1,y);g.stroke();cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!d)return;const[x,y]=xy(e);g.lineTo(x,y);g.stroke()};
  cv.onpointerup=cv.onpointercancel=()=>d=false;
  $('#cl').onclick=()=>g.clearRect(0,0,cv.width,cv.height);
  $('#bk').onclick=gal;$('#dn').onclick=()=>{star();chime('ok');gal()}}

function mtc(){const b=$('#q-gen'),my=window._gen,POOL=[...ANI,...FRU,...VEH,...HOM,...CLO];
  const round=()=>{
    const it=[];while(it.length<4){const x=nx(POOL);if(!it.includes(x))it.push(x)}
    const sh=Math.random()<.5;let left=4;
    b.innerHTML=`<p class='sub'>${sh?'ضع كل صورة على ظلّها':'ضع كل صورة على مثيلتها'}</p><div class='mt'>${it.map((x,i)=>`<div class='slot' data-k='${i}'><span class='${sh?'sh':'gh'}'>${x[0]}</span></div>`).join('')}</div><div class='mt tray'>${shuffle([0,1,2,3]).map(i=>`<div class='pc' data-k='${i}' aria-label='${it[i][1]}'>${it[i][0]}</div>`).join('')}</div><p class='msg' id='mm'></p>`;
    b.querySelectorAll('.pc').forEach(p=>{let sx=0,sy=0;
      p.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;p.setPointerCapture(e.pointerId);p.style.transition='none';p.style.zIndex=9;p.classList.add('dg')};
      p.onpointermove=e=>{if(p.classList.contains('dg'))p.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) scale(1.15)`};
      p.onpointerup=p.onpointercancel=e=>{if(!p.classList.contains('dg'))return;p.classList.remove('dg');
        p.style.visibility='hidden';const t=document.elementFromPoint(e.clientX,e.clientY),s=t&&t.closest('.slot');p.style.visibility='';
        if(s&&s.dataset.k===p.dataset.k&&!s.classList.contains('ok')){
          s.classList.add('ok');s.innerHTML=`<span>${p.textContent}</span>`;p.remove();chime('ok');
          if(--left===0){$('#mm').textContent='أحسنت! ⭐';star();setTimeout(()=>{if(window._gen===my)round()},1600)}
        }else{p.style.transition='transform .25s';p.style.transform='';p.style.zIndex='';chime('no')}}});
  };round()}
starters.mtc=mtc;

function mt1(D){return()=>{const b=$('#q-gen'),my=window._gen;
  const round=()=>{
    const x=nx(D),sh=false,ps=shuffle([x,...pick(D.filter(y=>y!==x),2)]);
    b.innerHTML=`<p class='sub'>${sh?'ضع الصورة على ظلّها':'ضع الصورة على مثيلتها'}</p><div class='mt'><div class='slot big1'><span class='${sh?'sh':'gh'}'>${x[0]}</span></div></div><div class='mt tray'>${ps.map(y=>`<div class='pc' data-k='${y===x?1:0}' aria-label='${y[1]}'>${y[0]}</div>`).join('')}</div><p class='msg' id='mm'></p>`;
    const s=b.querySelector('.slot');
    b.querySelectorAll('.pc').forEach(p=>{let sx=0,sy=0;
      p.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;p.setPointerCapture(e.pointerId);p.style.transition='none';p.style.zIndex=9;p.classList.add('dg')};
      p.onpointermove=e=>{if(p.classList.contains('dg'))p.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) scale(1.15)`};
      p.onpointerup=p.onpointercancel=e=>{if(!p.classList.contains('dg'))return;p.classList.remove('dg');
        p.style.visibility='hidden';const t=document.elementFromPoint(e.clientX,e.clientY);p.style.visibility='';
        if(t&&t.closest('.slot')===s&&p.dataset.k==='1'){
          s.classList.add('ok');s.innerHTML=`<span>${p.textContent}</span>`;b.querySelectorAll('.pc').forEach(q=>q.remove());chime('ok');$('#mm').textContent='أحسنت! ⭐';star();
          setTimeout(()=>{if(window._gen===my)round()},1400);
        }else{p.style.transition='transform .25s';p.style.transform='';p.style.zIndex='';chime('no')}}});
  };round()}}
[['ma',ANI],['mf',FRU],['mv',VEH],['mh',HOM],['mc',CLO],['mb',BOD],['mj',JOB],['mi',BIR],['me',EDU],['mn',NAT],['md',FOD]].forEach(([id,D])=>starters[id]=mt1(D));

function chime2(f){if(!S.voice)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.2,s);g.gain.exponentialRampToValueAtTime(.001,s+.3);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+.35)}catch(e){}}
function bubbles(){const b=$('#q-gen');b.innerHTML=`<p class='sub'>المس الفقاقيع لتنفجر</p><div class='bw' id='bw'></div>`;
  const w=$('#bw'),E=['🔵','🟣','🟢','🟡','🔴','🟠','🫧'];
  const mk=()=>{const d=document.createElement('button');d.className='bb';d.textContent=E[rnd(E.length)];d.style.left=rnd(80)+'%';d.style.animationDuration=(6+rnd(5))+'s';d.setAttribute('aria-label','فقاعة');
    d.onclick=()=>{chime2(300+rnd(500));d.textContent='✨';d.style.pointerEvents='none';setTimeout(()=>d.remove(),400)};d.onanimationend=()=>d.remove();w.appendChild(d)};
  for(let i=0;i<6;i++)setTimeout(()=>{if(w.isConnected)mk()},i*500);
  const t=setInterval(()=>{if(!w.isConnected)clearInterval(t);else if(w.children.length<9)mk()},900)}
const EM=['🍎','⭐','🐟','🎈','🚗','🌸'];
function tct(){const b=$('#q-gen'),my=window._gen;const round=()=>{const n=2+rnd(8),e=EM[rnd(EM.length)];let k=0;
  b.innerHTML=`<p class='sub'>المس كل صورة مرة واحدة وعدّها</p><div class='big' id='cn'>0</div><div class='mt'>${Array.from({length:n},()=>`<button class='pc' style='cursor:pointer'>${e}</button>`).join('')}</div><p class='msg' id='mm'></p>`;
  b.querySelectorAll('.pc').forEach(p=>p.onclick=()=>{if(p.dataset.d)return;p.dataset.d=1;p.style.opacity='.4';p.textContent='✅';k++;$('#cn').textContent=k;chime('ok');
    if(k===n){$('#mm').textContent='العدد '+n+'! أحسنت ⭐';star();setTimeout(()=>{if(window._gen===my)round()},1800)}})};round()}
const DOT=[['⭐',[[100,15],[122,75],[185,75],[135,112],[155,175],[100,138],[45,175],[65,112],[15,75],[78,75]]],['🏠',[[30,95],[100,35],[170,95],[150,95],[150,170],[50,170],[50,95]]],['💎',[[100,20],[135,50],[165,80],[132,130],[100,180],[68,130],[35,80],[65,50]]]];
function dots(){const b=$('#q-gen');b.innerHTML=`<p class='sub'>اختر شكلاً ثم صِل النقاط بالترتيب</p><div class='opts'>${DOT.map((d,i)=>`<button class='opt' data-i='${i}'><span class='ic'>${d[0]}</span></button>`).join('')}</div>`;b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>dsh(+x.dataset.i))}
function dsh(i){const b=$('#q-gen'),P=DOT[i][1],pts=[];let k=0;
  b.innerHTML=`<p class='sub'>المس الرقم <b id='nx'>1</b></p><div class='cvw'><svg class='sv' viewBox='0 0 200 200' style='pointer-events:auto'><polyline id='pl' fill='none' style='stroke:var(--primary)' stroke-width='4' stroke-linecap='round' stroke-linejoin='round' points=''/>${P.map((p,j)=>`<g data-j='${j}' style='cursor:pointer'><circle cx='${p[0]}' cy='${p[1]}' r='11' style='fill:var(--sun)' stroke='#333' stroke-width='2'/><text x='${p[0]}' y='${p[1]+4}' text-anchor='middle' font-size='11' font-weight='700' fill='#222'>${j+1}</text></g>`).join('')}</svg></div><div class='row'><button class='btn alt' id='bk'>شكل آخر</button></div>`;
  $('#bk').onclick=dots;
  b.querySelectorAll('[data-j]').forEach(g=>g.onclick=()=>{if(+g.dataset.j!==k)return;pts.push(P[k].join(','));k++;chime('ok');if(k===P.length){pts.push(P[0].join(','));star()}
    $('#pl').setAttribute('points',pts.join(' '));$('#nx').textContent=k<P.length?k+1:'⭐ أحسنت!'})}
function ink(cv,col,w){const g=cv.getContext('2d');g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=col;let d=false;
  const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{d=true;const[x,y]=xy(e);g.beginPath();g.moveTo(x,y);g.lineTo(x+.1,y);g.stroke();cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!d)return;const[x,y]=xy(e);g.lineTo(x,y);g.stroke()};cv.onpointerup=cv.onpointercancel=()=>d=false;
  return()=>g.clearRect(0,0,cv.width,cv.height)}
function trc(){const b=$('#q-gen'),L=[...LET.map(x=>x[0]),...'123456789'.split('')];
  b.innerHTML=`<p class='sub'>اختر حرفاً أو رقماً ثم تتبّعه بإصبعك</p><div class='opts' style='grid-template-columns:repeat(auto-fill,minmax(64px,1fr))'>${L.map((c,i)=>`<button class='opt' data-i='${i}' style='min-height:64px;font-size:1.6rem;padding:.2rem'>${c}</button>`).join('')}</div>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>trs(L[+x.dataset.i]))}
function trs(ch){const b=$('#q-gen');
  b.innerHTML=`<div class='cvw'><div class='gl'>${ch}</div><canvas id='cv' width='600' height='600'></canvas></div><div class='row'><button class='btn alt' id='cl'>امسح</button><button class='btn alt' id='bk'>حرف آخر</button><button class='btn' id='dn'>انتهيت ⭐</button></div>`;
  const clr=ink($('#cv'),'#E53935',28);$('#cl').onclick=clr;$('#bk').onclick=trc;$('#dn').onclick=()=>{star();chime('ok');trc()}}
function cop(){const b=$('#q-gen'),F=[['😌','هادئ','أنا بخير. أستمر في اللعب!'],['😟','قلق','آخذ نفساً عميقاً وأعدّ حتى ٥'],['😠','غاضب','أبتعد قليلاً وأضغط يدي معاً ثم أعدّ حتى ٥'],['😢','حزين','أطلب حضناً وأتحدث مع شخص أحبه'],['😫','متعب','أرتاح قليلاً وأشرب ماءً']];
  b.innerHTML=`<p class='sub'>كيف تشعر الآن؟ اختر وجهاً</p><div class='opts'>${F.map((f,i)=>`<button class='opt' data-i='${i}'><span class='ic'>${f[0]}</span>${f[1]}</button>`).join('')}</div><div class='panel' id='ad' style='margin-top:1rem'>اختر وجهاً لتعرف ماذا تفعل</div>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const f=F[+x.dataset.i];$('#ad').innerHTML=`<div class='big'>${f[0]}</div><b>${f[2]}</b>`;chime('ok')})}
function chc(){const b=$('#q-gen'),P=[...FRU,...FOD,...ANI,...VEH];const r=()=>{const[x,y]=pick(P,2);
  b.innerHTML=`<p class='sub'>ماذا تفضّل؟ المس الصورة</p><div class='mt'>${[x,y].map((z,i)=>`<button class='opt' data-i='${i}' style='min-width:150px;min-height:150px'><span class='ic' style='font-size:4rem'>${z[0]}</span>${z[1]}</button>`).join('')}</div><div id='ch'></div>`;
  b.querySelectorAll('[data-i]').forEach(k=>k.onclick=()=>{const z=[x,y][+k.dataset.i];$('#ch').innerHTML=`<div class='big'>${z[0]}</div><p class='msg'>اخترت: ${z[1]} ⭐</p><button class='btn' id='nx2'>اختيار جديد</button>`;chime('ok');star();$('#nx2').onclick=r})};r()}
const BNK=[['⏰','أستيقظ'],['🪥','أغسل أسناني'],['🍳','أفطر'],['👕','ألبس'],['🎒','المدرسة'],['📚','أدرس'],['🍽️','أتغدّى'],['🛝','ألعب'],['🛁','أستحم'],['😴','أنام'],['🚽','الحمام'],['🧹','أرتب']];
function cs(){const b=$('#q-gen');let L=[],dn=new Set();const r=()=>{
  b.innerHTML=`<p class='sub'>اختر الأنشطة لتكوّن جدولك بالترتيب</p><div class='opts'>${BNK.map((x,i)=>`<button class='opt' data-a='${i}'><span class='ic'>${x[0]}</span>${x[1]}</button>`).join('')}</div><p class='sub' style='margin-top:1rem'>جدولي (المس الخطوة بعد إنجازها)</p><div class='steps'>${L.map((i,j)=>`<button class='step' data-s='${j}' aria-pressed='${dn.has(j)}'><span class='e'>${BNK[i][0]}</span><span class='t'>${BNK[i][1]}</span><span class='ck'>${dn.has(j)?'✅':''}</span></button>`).join('')}</div><div class='row' style='margin-top:1rem'><button class='btn alt' id='ud'>تراجع</button><button class='btn alt' id='cl2'>جدول جديد</button></div>`;
  b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{L.push(+x.dataset.a);r()});
  b.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{const j=+x.dataset.s;dn.has(j)?dn.delete(j):dn.add(j);chime('ok');if(L.length&&dn.size===L.length)star();r()});
  $('#ud').onclick=()=>{L.pop();dn.delete(L.length);r()};$('#cl2').onclick=()=>{L=[];dn=new Set();r()}};r()}
Object.assign(starters,{bub:bubbles,tct,dot:dots,trc,cop,chc,cs});

/* ===== نظام صوت موثوق (يعمل على الجوال والآيفون) ===== */
function actx(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();return AC}catch(e){return null}}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
let SIL=null;
function keepAlive(){try{if(!SIL){SIL=new Audio('audio/silence.wav');SIL.loop=true;SIL.setAttribute('playsinline','')}if(S.voice){const p=SIL.play();if(p&&p.catch)p.catch(()=>{})}else SIL.pause()}catch(e){}}
function unlockAudio(){keepAlive();const a=actx();if(!a)return;try{const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(e){}}
['pointerdown','touchstart','touchend','mousedown','keydown','click'].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true,capture:true}));
function beep(f,t0,d,type,pk){const a=actx();if(!a)return;try{const o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t0;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(Math.max(.001,pk),s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d+.05)}catch(e){}}
const volume=()=>(S.vol||1);
const SN={
 a:{ok:{f:[523,659,784],g:.13,t:'triangle',d:.5,v:1},no:{f:[330,262],g:.18,t:'triangle',d:.35,v:.8}},
 b:{ok:{f:[784,988,1175],g:.2,t:'sine',d:1,v:1},no:{f:[392,330],g:.25,t:'sine',d:.6,v:.8}},
 c:{ok:{f:[392,523,659,784],g:.08,t:'square',d:.18,v:.45},no:{f:[196,147],g:.12,t:'square',d:.22,v:.4}},
 d:{ok:{f:[523,587,659,784],g:.1,t:'sine',d:.22,v:1},no:{f:[220,196],g:.14,t:'sine',d:.25,v:.9}}
};
const SNN=[['b','أجراس ناعمة'],['a','نغمات هادئة'],['c','ألعاب'],['d','ماريمبا خفيفة']];
function chime(k){if(!S.voice)return;const c=SN[S.snd||'b']||SN.b,m=k==='ok'?c.ok:c.no;m.f.forEach((f,i)=>beep(f,i*m.g,m.d,m.t,volume()*.6*m.v))}
function tone(f,d){const t=d||.45;beep(f,0,t,'triangle',volume()*.6)}
function flash(msg){const d=document.createElement('div');d.setAttribute('role','alert');d.style.cssText='position:fixed;inset:0;z-index:50;background:var(--sun);color:#3a2a00;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.4rem;font-weight:700;text-align:center;padding:1rem;cursor:pointer';d.innerHTML='<div style="font-size:6rem">⏰</div>'+msg+'<div style="font-size:1.1rem;margin-top:1rem;font-weight:400">المس الشاشة للإغلاق</div>';d.onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>d.remove(),8000)}
function alarm(msg){if(S.voice){for(let r=0;r<4;r++)[880,988,880].forEach((f,i)=>beep(f,r*1.2+i*.25,.22,'square',volume()*.35))}try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}flash(msg||'انتهى الوقت!')}
(function(){const st=document.createElement('style');st.textContent='#set{max-height:88vh;overflow:auto}';document.head.appendChild(st)})();
$('#vw').insertAdjacentHTML('beforebegin',`<label class='opt-row'><span>مستوى الصوت</span><input type='range' id='o-vol' min='.3' max='1' step='.1' style='width:140px'></label><div class='row' style='margin:.6rem 0'><button class='btn alt' id='o-test'>🔊 جرّب الصوت</button><button class='btn alt' id='o-alarm'>⏰ جرّب التنبيه</button></div><p id='snd-msg' role='status' style='font-size:.85rem;margin:.2rem 0 .6rem'></p>`);
$('#o-vol').value=S.vol||1;
$('#o-vol').oninput=e=>{S.vol=+e.target.value;save();const v=S.voice;S.voice=true;chime('ok');S.voice=v};
function sndTest(fn){unlockAudio();const v=S.voice;S.voice=true;fn();S.voice=v;setTimeout(()=>{$('#snd-msg').textContent=!v?'«نغمات التشجيع» متوقفة في الإعدادات، فعّلها لتسمع الأصوات أثناء اللعب.':(AC&&AC.state==='running'?'إذا لم تسمع شيئاً: ارفع صوت الجهاز، وفي الآيفون أوقف زر الصمت (الرنين).':'المتصفح يمنع الصوت. المس الشاشة ثم جرّب مرة أخرى.')},400)}
$('#o-test').onclick=()=>sndTest(()=>chime('ok'));
$('#o-alarm').onclick=()=>sndTest(()=>alarm('هذا تنبيه تجريبي'));

$('#vw').insertAdjacentHTML('beforebegin',`<label class='opt-row'><span>نمط الأصوات</span><select id='o-snd' style='font:inherit;padding:.4rem;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink)'>${SNN.map(x=>`<option value='${x[0]}'>${x[1]}</option>`).join('')}</select></label>`);
$('#o-snd').value=S.snd||'b';
$('#o-snd').onchange=e=>{S.snd=e.target.value;save();unlockAudio();const v=S.voice;S.voice=true;chime('ok');S.voice=v};

/* زر كتم / تشغيل الصوت في الشريط العلوي */
$('#setBtn').insertAdjacentHTML('beforebegin',`<button class='icon' id='muteBtn' aria-pressed='false'>🔊</button>`);
function muteUI(){const m=!S.voice,b=$('#muteBtn');b.textContent=m?'🔇':'🔊';b.setAttribute('aria-pressed',m);b.setAttribute('aria-label',m?'تشغيل الصوت':'كتم الصوت');b.title=b.getAttribute('aria-label');keepAlive();const c=$('#o-voice');if(c)c.checked=S.voice}
$('#muteBtn').onclick=()=>{S.voice=!S.voice;save();muteUI();if(S.voice){unlockAudio();chime('ok')}};
$('#o-voice').addEventListener('change',muteUI);
muteUI();

/* ===== توسعة شاملة للتربية الخاصة ===== */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rec(ok){const k=window._cur;if(!k)return;S.stats=S.stats||{};const o=S.stats[k]=S.stats[k]||{a:0,c:0};o.a++;if(ok)o.c++;save()}
(function(){const st=document.createElement('style');st.textContent=`.hint{box-shadow:0 0 0 6px var(--sun)!important;border-color:var(--sun)!important}
.tb{width:100%;border-collapse:collapse;font-size:.85rem}.tb th,.tb td{border:2px solid var(--line);padding:.4rem .5rem;text-align:start}
.fld{width:100%;font:inherit;padding:.6rem .8rem;border:3px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);margin:.2rem 0 .8rem}
.lab{display:block;text-align:start;font-weight:600;margin-top:.4rem}
.zn{min-height:90px;font-weight:700;font-size:1.2rem}
@media print{header,footer,.back,#set,.noprint{display:none!important}body{background:#fff}}`;document.head.appendChild(st)})();

/* إعدادات إضافية: مستوى الصعوبة والتلميح */
$('#vw').insertAdjacentHTML('beforebegin',`<label class='opt-row'><span>خيارات أقل (اثنان فقط)</span><input type='checkbox' id='o-lvl'></label><label class='opt-row'><span>تلميح بعد الخطأ</span><input type='checkbox' id='o-hint'></label>`);
$('#o-lvl').checked=S.lvl===2;$('#o-hint').checked=!!S.hint;
$('#o-lvl').onchange=e=>{S.lvl=e.target.checked?2:3;save()};
$('#o-hint').onchange=e=>{S.hint=e.target.checked;save()};

/* ===== بيانات ===== */
const PRT=[['⏰','نستيقظ','الصباح'],['🍳','نتناول الفطور','الصباح'],['🍽️','نتغدّى','الظهر'],['☀️','الشمس في وسط السماء','الظهر'],['🌇','الشمس تغرب','المساء'],['🍲','نتعشّى','المساء'],['😴','ننام','الليل'],['🌙','نرى القمر والنجوم','الليل']];
const PRV=[['🍬','شخص غريب يريدني أن أذهب معه','أقول لا وأبتعد'],['🤗','شخص لمسني بطريقة لا تعجبني','أخبر شخصاً أثق به'],['🛒','ضعت في السوق','أطلب مساعدة من موظف أو شرطي'],['🤐','شخص يقول لي: هذا سرّنا ولا تخبر أحداً','أخبر شخصاً أثق به'],['🔥','رأيت ناراً في البيت','أبتعد وأنادي شخصاً كبيراً'],['💊','وجدت دواءً على الطاولة','لا آخذه وأخبر شخصاً كبيراً']];
const CMT=[['🤒','أنا مريض','المستشفى'],['📚','أريد استعارة كتاب','المكتبة'],['🍞','أريد شراء خبز','المخبز'],['💊','أحتاج دواءً','الصيدلية'],['✂️','أريد قص شعري','الحلاق'],['🏫','أريد أن أتعلّم','المدرسة'],['🕌','أريد الصلاة','المسجد'],['🛒','أريد شراء طعام للبيت','السوبرماركت'],['🏦','أريد سحب مال','البنك']];
const SIM=['بتثن','جحخ','دذ','رز','سش','صض','طظ','عغ','فق'];
const SGL=[['📖','كتاب','كتب'],['✏️','قلم','أقلام'],['🌳','شجرة','أشجار'],['⭐','نجمة','نجوم'],['🚪','باب','أبواب'],['🪑','كرسي','كراسي'],['👦','ولد','أولاد'],['👧','بنت','بنات'],['🐱','قطة','قطط']];
const SYL=[['🐶','كلب',1],['🐘','فيل',1],['🐱','قطة',2],['🐴','حصان',2],['🦁','أسد',2],['🐰','أرنب',2],['🐫','جمل',2],['🍌','موزة',2],['🐄','بقرة',3],['🦋','فراشة',3],['🐟','سمكة',3],['🍎','تفاحة',3],['🚗','سيارة',3],['✈️','طائرة',3],['🚌','حافلة',3]];
const PLN=[['🐱','القطة'],['🐶','الكلب'],['🐰','الأرنب'],['🧸','الدبدوب'],['⚽','الكرة']];
const BXS=`<span style='display:inline-block;width:1.1em;height:1.1em;background:#FFE0B2;border:.15em solid #8D6E63;border-radius:.2em;vertical-align:middle'></span>`;
const SNT=['أنا أحب أمي','القطة تشرب الحليب','الولد يلعب بالكرة','البنت تقرأ كتاباً','أنا أغسل يدي','الشمس مشرقة اليوم','نحن نأكل الخبز'];
const WP=[...ANI,...FRU,...VEH,...HOM,...CLO,...BOD,...NAT,...BIR,...FOD];
const RUL=[['🤫','أتكلم بهدوء'],['🙋','أرفع يدي'],['👂','أستمع'],['🧍','أنتظر دوري'],['🤝','أساعد صديقي'],['🧹','أرتب مكاني']];
const ZON=[['#1E88E5','#fff','🔵','متعب أو حزين',[['🥤','أشرب ماء'],['🚶','أتحرّك قليلاً'],['🎵','أستمع لموسيقى هادئة']]],['#2E7D32','#fff','🟢','مستعد وهادئ',[['📚','أتعلّم وألعب'],['😊','أستمتع بوقتي']]],['#FDD835','#3a2a00','🟡','متحمّس أو قلق',[['🫁','أتنفس بعمق'],['🤲','أضغط يدي معاً'],['🗣️','أخبر شخصاً بما أشعر']]],['#C62828','#fff','🔴','غاضب جداً أو خائف',[['🛑','أتوقف'],['🚪','أذهب إلى مكان هادئ'],['🙋','أطلب مساعدة شخص كبير']]]];
const BRK=[['☕','أحتاج استراحة'],['🙋','أحتاج مساعدة'],['❓','لا أفهم'],['🚽','أريد الحمام'],['💧','أريد ماء'],['✅','انتهيت'],['🔇','المكان مزعج'],['🤗','أريد حضناً'],['😣','أشعر بألم'],['🙏','من فضلك']];
const PRE=[['خط أفقي','M20,100 H180',20,100],['خط عمودي','M100,20 V180',100,20],['خط مائل','M30,30 L170,170',30,30],['خط متعرّج','M15,140 L45,60 L75,140 L105,60 L135,140 L165,60',15,140],['خط موجي','M10,100 Q30,40 50,100 T90,100 T130,100 T170,100',10,100],['دائرة','M100,30 A70,70 0 1,1 99.9,30',100,30],['صليب','M100,25 V175 M25,100 H175',100,25],['مربع','M40,40 H160 V160 H40 Z',40,40],['مثلث','M100,30 L170,160 H30 Z',100,30]];
const DOM=['تواصل','لغة','أكاديمي','حسابي','اجتماعي','سلوكي','مهارات حياتية','حركي دقيق','حسّي'];
const STS=['لم يبدأ','قيد التدريب','أُتقن'];
const PF=[['name','الاسم'],['age','العمر'],['likes','ما يحبه (مكافآت)'],['dislikes','ما يزعجه (محفّزات التوتر)'],['calm','ما يهدّئه'],['comm','طريقة التواصل (كلام، صور، إشارات…)'],['med','حساسية أو أدوية أو ملاحظات صحية'],['ec','جهة اتصال للطوارئ']];

/* لعبة تركيب (حروف كلمة أو كلمات جملة) */
function tileGame(get){return()=>{const b=$('#q-gen'),my=window._gen;const round=()=>{const x=get(),T=x.t;let k=0,w=0;const idx=shuffle(T.map((_,i)=>i)),used=new Set();
  const draw=()=>{b.innerHTML=`<div class='big'>${x.p}</div>${S.hint?`<p class='sub'>${esc(x.s)}</p>`:''}<div class='strip' style='font-size:2rem'>${k?esc(T.slice(0,k).join(x.j)):'؟'}</div><div class='mt'>${idx.map((o,p)=>used.has(p)?'':`<button class='opt' data-p='${p}' style='min-width:70px;font-size:1.6rem'>${esc(T[o])}</button>`).join('')}</div><p class='msg' id='mm'></p>`;
    b.querySelectorAll('[data-p]').forEach(t=>t.onclick=()=>{const p=+t.dataset.p;
      if(T[idx[p]]===T[k]){used.add(p);k++;chime('ok');draw();if(k===T.length){$('#mm').textContent='أحسنت! ⭐';star();rec(!w);setTimeout(()=>{if(window._gen===my)round()},1800)}}
      else{w=1;chime('no');$('#mm').textContent='جرّب مرة أخرى 🌱'}})};
  draw()};round()}}

Object.assign(starters,{
 prt:quiz('#q-gen',sq(PRT,'. متى يحدث هذا؟')),
 prv:quiz('#q-gen',sq(PRV,'. ماذا أفعل؟')),
 cmt:quiz('#q-gen',sq(CMT,'. أين نذهب؟')),
 sub:quiz('#q-gen',()=>{const a=2+rnd(7),b=1+rnd(a-1),n=a-b,e=pick(['🍎','⭐','🐟','🎈'],1)[0],set=new Set([n]);while(set.size<3)set.add(rnd(9));const c=shuffle([...set]);return{big:e.repeat(a)+' ➖ '+e.repeat(b),prompt:'كم يبقى؟',say:a+' ناقص '+b+'. كم يبقى؟',ans:c.indexOf(n),opts:words(c)}}),
 cmp:quiz('#q-gen',()=>{const a=1+rnd(20);let b=a;while(b===a)b=1+rnd(20);const m=rnd(2)===0;return{big:'⚖️',prompt:'أيّ عدد '+(m?'أكبر':'أصغر')+'؟',ans:m?(a>b?0:1):(a<b?0:1),opts:words([a,b])}}),
 nln:quiz('#q-gen',()=>{const n=2+rnd(18),set=new Set([n]);while(set.size<3)set.add(Math.max(1,n-2+rnd(5)));const c=shuffle([...set]);return{big:(n-1)+' ، ❓ ، '+(n+1),prompt:'ما العدد الذي بين الرقمين؟',ans:c.indexOf(n),opts:words(c)}}),
 mny:quiz('#q-gen',()=>{const a=1+rnd(5),b=1+rnd(5),n=a+b,[e1,e2]=pick(['🍎','🍞','🥛','🍌','⚽','✏️'],2),set=new Set([n]);while(set.size<3)set.add(Math.max(2,n-2+rnd(5)));const c=shuffle([...set]);return{big:e1+a+'🪙 + '+e2+b+'🪙',prompt:'كم عملة ندفع للشيئين معاً؟',ans:c.indexOf(n),opts:words(c)}}),
 sim:quiz('#q-gen',()=>{const g=Array.from(SIM[rnd(SIM.length)]),x=g[rnd(g.length)],ot=shuffle(g.filter(y=>y!==x)).slice(0,2),all=Array.from(SIM.join(''));while(ot.length<2){const z=all[rnd(all.length)];if(z!==x&&!ot.includes(z))ot.push(z)}const c=shuffle([x,...ot]);return{big:x,prompt:'جد نفس الحرف',ans:c.indexOf(x),opts:c.map(t=>({html:`<span class='ic'>${t}</span>`,say:t}))}}),
 hrk:quiz('#q-gen',()=>{const M=[['\u064E','فتحة'],['\u064F','ضمة'],['\u0650','كسرة']],L=Array.from('بتسمنلكرحدعفق'),ch=L[rnd(L.length)],m=M[rnd(3)],c=shuffle(M.map(x=>x[1]));return{big:ch+m[0],prompt:'ما اسم هذه الحركة؟',ans:c.indexOf(m[1]),opts:words(c)}}),
 sgl:quiz('#q-gen',()=>{const x=nx(SGL),w=pick(SGL.filter(y=>y!==x),2).map(y=>y[2]),c=shuffle([x[2],...w]);return{big:x[0].repeat(3),prompt:'ما جمع كلمة «'+x[1]+'»؟',ans:c.indexOf(x[2]),opts:words(c)}}),
 syl:quiz('#q-gen',()=>{const x=nx(SYL),set=new Set([x[2]]);while(set.size<3)set.add(1+rnd(4));const c=shuffle([...set]);return{big:x[0]+'<br><span style="font-size:2rem">'+x[1]+'</span>',prompt:'كم تصفيقة (مقطعاً) في هذه الكلمة؟',ans:c.indexOf(x[2]),opts:words(c)}}),
 plc:quiz('#q-gen',()=>{const o=PLN[rnd(PLN.length)],P=['فوق','تحت','داخل','بجانب'],p=P[rnd(4)];
   const h={'فوق':`<div>${o[0]}</div><div>${BXS}</div>`,'تحت':`<div>${BXS}</div><div>${o[0]}</div>`,'داخل':`<span style='display:inline-block;padding:0 .3em;background:#FFE0B2;border:.12em solid #8D6E63;border-radius:.2em'>${o[0]}</span>`,'بجانب':`${o[0]} ${BXS}`};
   const c=shuffle([p,...pick(P.filter(t=>t!==p),2)]);return{big:h[p],prompt:'أين '+o[1]+' بالنسبة إلى الصندوق؟',ans:c.indexOf(p),opts:words(c)}}),
 wrd:tileGame(()=>{let x,n=0;do{x=nx(WP);n++}while((x[1].includes(' ')||Array.from(x[1]).length>(S.lvl===2?4:6)||Array.from(x[1]).length<2)&&n<60);return{p:x[0],t:Array.from(x[1]),j:'',s:x[1]}}),
 snt:tileGame(()=>{const s=nx(SNT);return{p:'',t:s.split(' '),j:' ',s}})
});

/* قواعد الصف */
function rul(){const b=$('#q-gen');let d=new Set();const r=()=>{b.innerHTML=`<p class='sub'>المس القاعدة عندما تلتزم بها</p><div class='steps'>${RUL.map((x,i)=>`<button class='step' data-i='${i}' aria-pressed='${d.has(i)}'><span class='e'>${x[0]}</span><span class='t'>${x[1]}</span><span class='ck'>${d.has(i)?'✅':''}</span></button>`).join('')}</div><p class='msg'>${d.size===RUL.length?'التزمت بكل القواعد! ⭐':''}</p><button class='btn alt' id='rr'>يوم جديد</button>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(d.has(i))d.delete(i);else{d.add(i);chime('ok');if(d.size===RUL.length)star()}r()});$('#rr').onclick=()=>{d=new Set();r()}};r()}

/* ألوان مشاعري */
function zon(){const b=$('#q-gen');b.innerHTML=`<p class='sub'>أي لون يشبه شعورك الآن؟</p><div class='opts'>${ZON.map((z,i)=>`<button class='opt zn' style='background:${z[0]};color:${z[1]}' data-i='${i}'>${z[2]}<br>${z[3]}</button>`).join('')}</div><div class='panel' id='zd' style='margin-top:1rem'>اختر لوناً لتعرف ماذا تفعل</div>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const z=ZON[+x.dataset.i];$('#zd').innerHTML=`<b>${z[3]}</b><div class='steps'>${z[4].map(s=>`<div class='step'><span class='e'>${s[0]}</span><span class='t'>${s[1]}</span></div>`).join('')}</div>`;chime('ok')})}

/* بطاقات الطلب السريع */
function brk(){const b=$('#q-gen');b.innerHTML=`<p class='sub'>المس البطاقة لتُظهرها للشخص الآخر</p><div class='opts'>${BRK.map((x,i)=>`<button class='opt' data-i='${i}' style='min-height:130px'><span class='ic' style='font-size:3.2rem'>${x[0]}</span>${x[1]}</button>`).join('')}</div>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const k=BRK[+x.dataset.i];b.innerHTML=`<div class='big' style='font-size:8rem'>${k[0]}</div><p style='font-size:2.2rem;font-weight:700'>${k[1]}</p><button class='btn' id='bb'>رجوع</button>`;chime('ok');$('#bb').onclick=brk})}

/* لوح الكتابة والعرض (ضعاف السمع) */
function brd(){const b=$('#q-gen'),P=['مرحباً','شكراً','نعم','لا','لا أسمع جيداً','تكلّم ببطء من فضلك','اكتب لي من فضلك','أحتاج مساعدة','أين الحمام؟','أنا بخير'];
  b.innerHTML=`<p class='sub'>اكتب أو اختر عبارة ثم أرِ الشاشة للشخص الآخر</p><textarea id='bt2' rows='2' class='fld' style='font-size:1.3rem' placeholder='اكتب هنا...'></textarea><div class='row' style='margin:.8rem 0'>${P.map((p,i)=>`<button class='btn alt' data-p='${i}'>${p}</button>`).join('')}</div><div id='bd' style='min-height:180px;display:flex;align-items:center;justify-content:center;font-size:clamp(2rem,9vw,4.5rem);font-weight:700;background:#000;color:#fff;border-radius:24px;padding:1rem;word-break:break-word'>...</div>`;
  const t=$('#bt2'),d=$('#bd'),up=()=>{d.textContent=t.value||'...'};t.oninput=up;
  b.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{t.value=P[+x.dataset.p];up()})}

/* رتّب الخطوات */
function seqs(){const b=$('#q-gen'),my=window._gen;const round=()=>{const s=STO[rnd(STO.length)],st=s[1].slice(0,S.lvl===2?3:5);let k=0,w=0;const ord=shuffle(st.map((_,i)=>i));
  const draw=()=>{b.innerHTML=`<p class='sub'>${esc(s[0])}<br>المس الخطوات بالترتيب الصحيح</p><div class='steps'>${st.slice(0,k).map(x=>`<div class='step' style='background:var(--ok);border-color:var(--ok);color:var(--on)'><span class='e'>${x[0]}</span><span class='t'>${esc(x[1])}</span><span class='ck'>✅</span></div>`).join('')}</div><div class='opts'>${ord.filter(i=>i>=k).map(i=>`<button class='opt' data-i='${i}'><span class='ic'>${st[i][0]}</span>${esc(st[i][1])}</button>`).join('')}</div><p class='msg' id='mm'></p>`;
    b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(+x.dataset.i===k){k++;chime('ok');draw();if(k===st.length){$('#mm').textContent='أحسنت! ⭐';star();rec(!w);setTimeout(()=>{if(window._gen===my)round()},2000)}}
      else{w=1;chime('no');$('#mm').textContent='جرّب مرة أخرى 🌱';if(S.hint){const c=b.querySelector('[data-i="'+k+'"]');if(c)c.classList.add('hint')}}})};draw()};round()}

/* قف وتحرّك: ضبط الاندفاع */
function gng(){const b=$('#q-gen'),my=window._gen;let n=0,ok=0,tp=false,cur='g',live=false;
  b.innerHTML=`<p class='sub'>اضغط الزر عند الضوء الأخضر فقط. عند الأحمر انتظر!</p><div class='big' id='lt'>⚪</div><button class='btn' id='gb' style='min-height:90px;font-size:1.6rem;min-width:200px'>تحرّك!</button><p class='msg' id='mm'></p>`;
  const lt=$('#lt'),mm=$('#mm');
  const trial=()=>{if(window._gen!==my)return;
    if(n>=10){mm.textContent='أنجزت '+ok+' من 10 ⭐';lt.textContent='🏁';rec(ok>=8);if(ok>=8){star();chime('ok')}return}
    cur=Math.random()<.65?'g':'r';tp=false;live=true;lt.textContent=cur==='g'?'🟢':'🔴';mm.textContent='';
    setTimeout(()=>{if(window._gen!==my)return;live=false;
      if(cur==='g'?tp:!tp)ok++;else mm.textContent=cur==='g'?'كان عليك الضغط':'قف عند الأحمر';
      n++;lt.textContent='⚪';setTimeout(trial,900)},2200)};
  $('#gb').onclick=()=>{if(live&&!tp){tp=true;chime(cur==='g'?'ok':'no')}};
  setTimeout(trial,800)}

/* ركن حسّي هادئ */
function sns(){const b=$('#q-gen'),my=window._gen;
  b.innerHTML=`<p class='sub'>المس الشاشة وحرّك إصبعك ببطء</p><div class='cvw'><canvas id='cv' width='600' height='600' style='background:#10203A'></canvas></div>`;
  const cv=$('#cv'),g=cv.getContext('2d'),hs=[190,210,280,320,45,160];let d=false;g.fillStyle='#10203A';g.fillRect(0,0,600,600);
  const orb=(x,y,r)=>{const h=hs[rnd(hs.length)],gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`hsla(${h},80%,70%,.55)`);gr.addColorStop(1,`hsla(${h},80%,70%,0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{d=true;const[x,y]=xy(e);orb(x,y,70);cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!d)return;const[x,y]=xy(e);orb(x,y,50)};
  cv.onpointerup=cv.onpointercancel=()=>d=false;
  const loop=()=>{if(window._gen!==my||!cv.isConnected)return;g.fillStyle='rgba(16,32,58,.04)';g.fillRect(0,0,600,600);requestAnimationFrame(loop)};loop();
  const t=setInterval(()=>{if(window._gen!==my||!cv.isConnected){clearInterval(t);return}if(!S.calm)orb(rnd(600),rnd(600),60+rnd(60))},900)}

/* سبب ونتيجة (مفتاح واحد) */
function cae(){const b=$('#q-gen'),E=['🎉','🌈','🦋','🎈','⭐','🌸','🐠','🚀'];let n=0;
  b.innerHTML=`<p class='sub'>اضغط الزر الكبير وشاهد ماذا يحدث</p><div class='big' id='ce' style='min-height:5.5rem'>✨</div><button id='cb' class='btn' style='width:min(80vw,300px);height:min(80vw,300px);border-radius:50%;font-size:3rem'>اضغط</button><p class='msg' id='mm'></p>`;
  $('#cb').onclick=()=>{n++;$('#ce').textContent=E[rnd(E.length)].repeat(1+rnd(3));tone(300+rnd(400));if(n%5===0){star();$('#mm').textContent='أحسنت ⭐'}}}

/* بيانو */
function pia(){const b=$('#q-gen'),N=[['دو',262],['ري',294],['مي',330],['فا',349],['صول',392],[(LANG==='en'?'La':'لا'),440],['سي',494],['دو',523]],C=['#E53935','#FB8C00','#FDD835','#43A047','#26A69A','#1E88E5','#8E24AA','#EC407A'];
  b.innerHTML=`<p class='sub'>اضغط المفاتيح لتعزف لحناً</p><div class='row' style='flex-wrap:nowrap;direction:ltr'>${N.map((n,i)=>`<button class='opt' data-i='${i}' style='background:${C[i]};min-height:180px;min-width:0;flex:1;color:${i===2||i===1?'#111':'#fff'};font-size:1rem;padding:.2rem'>${n[0]}</button>`).join('')}</div>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>tone(N[+x.dataset.i][1],.6))}

/* لعبة التذكّر (ألوان وأصوات) */
function smn(){const b=$('#q-gen'),my=window._gen,C=['#E53935','#1E88E5','#43A047','#FDD835'],F=[262,330,392,523];let seq=[],pos=0,busy=true,len=2;
  b.innerHTML=`<p class='sub' id='sm'>شاهد ثم كرّر</p><div class='opts' style='grid-template-columns:repeat(2,1fr);max-width:320px;margin:1rem auto'>${C.map((c,i)=>`<button class='opt' data-i='${i}' style='background:${c};min-height:120px;opacity:.55'></button>`).join('')}</div><p class='msg' id='mm'></p><button class='btn alt' id='rs'>ابدأ من جديد</button>`;
  const pads=[...b.querySelectorAll('[data-i]')],mm=$('#mm');
  const lit=(i,ms)=>{pads[i].style.opacity=1;tone(F[i],.4);setTimeout(()=>{pads[i].style.opacity=.55},ms)};
  const play=()=>{busy=true;pos=0;while(seq.length<len)seq.push(rnd(4));$('#sm').textContent='شاهد...';
    seq.forEach((v,j)=>setTimeout(()=>{if(window._gen===my)lit(v,500)},700+j*900));
    setTimeout(()=>{if(window._gen!==my)return;busy=false;$('#sm').textContent='دورك!'},700+seq.length*900)};
  pads.forEach(p=>p.onclick=()=>{if(busy)return;const i=+p.dataset.i;lit(i,300);
    if(i===seq[pos]){pos++;if(pos===seq.length){busy=true;if(len>=5){mm.textContent='أحسنت! ⭐';star();rec(true);chime('ok')}else{len++;mm.textContent='';setTimeout(()=>{if(window._gen===my)play()},1200)}}}
    else{mm.textContent='جرّب مرة أخرى 🌱';busy=true;setTimeout(()=>{if(window._gen===my){mm.textContent='';play()}},1300)}});
  $('#rs').onclick=()=>{seq=[];len=2;mm.textContent='';play()};
  setTimeout(()=>{if(window._gen===my)play()},400)}

/* جد المختلف */
function dif(){const b=$('#q-gen'),my=window._gen,PR=[['🍎','🍅'],['🐶','🐺'],['🔴','🟠'],['😀','😃'],['⭐','🌟'],['🟦','🔷'],['🐱','🐯'],['🌸','🌼'],['🍊','🍑']];
  const round=()=>{const p=nx(PR),sw=rnd(2),a=p[sw],o=p[1-sw],n=S.lvl===2?4:9,t=rnd(n);let w=0,dn=0;
    b.innerHTML=`<p class='sub'>المس الصورة المختلفة</p><div class='cards' style='grid-template-columns:repeat(${n===4?2:3},1fr);max-width:${n===4?240:340}px;margin:1rem auto'>${Array.from({length:n},(_,i)=>`<button class='card' data-i='${i}'>${i===t?o:a}</button>`).join('')}</div><p class='msg' id='mm'></p>`;
    b.querySelectorAll('.card').forEach(x=>x.onclick=()=>{if(dn)return;
      if(+x.dataset.i===t){dn=1;x.classList.add('ok');chime('ok');$('#mm').textContent='أحسنت! ⭐';star();rec(!w);setTimeout(()=>{if(window._gen===my)round()},1500)}
      else{w=1;x.disabled=true;chime('no');$('#mm').textContent='جرّب مرة أخرى 🌱';if(S.hint)b.querySelector('[data-i="'+t+'"]').classList.add('hint')}})};round()}

/* خطوط ما قبل الكتابة */
function pre(){const b=$('#q-gen');b.innerHTML=`<p class='sub'>اختر خطاً ثم تتبّعه بإصبعك من النقطة الخضراء</p><div class='opts'>${PRE.map((p,i)=>`<button class='opt' data-i='${i}' style='min-height:64px;font-size:1.1rem'>${p[0]}</button>`).join('')}</div>`;b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>prs(+x.dataset.i))}
function prs(i){const b=$('#q-gen'),p=PRE[i];
  b.innerHTML=`<div class='cvw'><svg class='sv' viewBox='0 0 200 200'><path d='${p[1]}' fill='none' stroke='#9E9E9E' stroke-width='4' stroke-dasharray='7 9' stroke-linecap='round'/><circle cx='${p[2]}' cy='${p[3]}' r='8' fill='#43A047'/></svg><canvas id='cv' width='600' height='600'></canvas></div><div class='row'><button class='btn alt' id='cl'>امسح</button><button class='btn alt' id='bk'>خط آخر</button><button class='btn' id='dn'>انتهيت ⭐</button></div>`;
  const clr=ink($('#cv'),'#1E88E5',16);$('#cl').onclick=clr;$('#bk').onclick=pre;$('#dn').onclick=()=>{star();chime('ok');pre()}}

/* تتبّع اسمي */
function nam(){const b=$('#q-gen'),n0=(S.pf&&S.pf.name)||'';
  b.innerHTML=`<p class='sub'>اكتب اسمك ثم تتبّعه</p><input class='fld' id='nn' value='${esc(n0)}' maxlength='14' placeholder='اسمي'><div class='row'><button class='btn' id='ng'>ابدأ</button></div>`;
  $('#ng').onclick=()=>{const v=$('#nn').value.trim();if(!v)return;
    b.innerHTML=`<div class='cvw' style='container-type:inline-size'><div class='gl' style='font-size:${Math.min(60,100/Math.max(1.5,v.length*.6))}cqw'>${esc(v)}</div><canvas id='cv' width='600' height='600'></canvas></div><div class='row'><button class='btn alt' id='cl'>امسح</button><button class='btn alt' id='bk'>اسم آخر</button><button class='btn' id='dn'>انتهيت ⭐</button></div>`;
    const clr=ink($('#cv'),'#E53935',20);$('#cl').onclick=clr;$('#bk').onclick=nam;$('#dn').onclick=()=>{star();chime('ok');nam()}}}

/* ===== أحتاج مساعدة (وجه مبتسم) ===== */
function hlp(){const b=$('#q-gen');
  b.innerHTML=`<p class='sub'>إذا احتجت مساعدة، ارفع يدك والمس الصورة.</p><button class='opt' id='hb' style='min-height:260px;width:min(100%,380px);margin:0 auto;display:block'><span style='font-size:7.5rem;display:block;line-height:1.1'>🙋</span><span style='font-size:1.8rem;font-weight:700'>أحتاج مساعدة</span></button>`;
  $('#hb').onclick=()=>{b.innerHTML=`<div class='big' style='font-size:9rem'>🙋</div><p style='font-size:2.4rem;font-weight:700'>أحتاج مساعدة 🙂</p><p class='sub'>أرِ هذه الشاشة لشخص كبير تثق به.</p><button class='btn' id='hbk'>رجوع</button>`;chime('ok');$('#hbk').onclick=hlp}}

Object.assign(starters,{rul,zon,brk,brd,seqs,gng,sns,cae,pia,smn,dif,pre,nam,hlp});

/* تسجيل الأنشطة في القوائم */
acts.push(...[
 ['brk','🙋','بطاقات الطلب السريع','استراحة ومساعدة وغيرها'],
 ['brd','💬','لوح الكتابة والعرض','للتواصل مع ضعاف السمع'],
 ['zon','🚦','ألوان مشاعري','ماذا أفعل حسب شعوري؟'],
 ['rul','📏','قواعد الصف','التزم واجمع النجوم'],
 ['seqs','🔀','رتّب الخطوات','خطوات الروتين بالترتيب'],
 ['mny','🪙','النقود','قطع بقيم مختلفة: ١ و٢ و٥ و١٠'],
 ['prt','🌅','أجزاء اليوم','صباح وظهر ومساء وليل'],
 ['cmt','🏪','أين نذهب؟','أماكن في المجتمع'],
 ['prv','🛡️','سلامتي','ماذا أفعل في المواقف الصعبة؟'],
 ['gng','🚥','قف وتحرّك','تدرّب على ضبط الاندفاع'],
 ['sns','🌌','ركن حسّي هادئ','ألوان ناعمة تتحرك بلمستك'],
 ['wrd','🔠','ركّب الكلمة','رتّب الحروف'],
 ['snt','🧱','رتّب الجملة','رتّب الكلمات'],
 ['syl','👏','المقاطع الصوتية','صفّق وعدّ مقاطع الكلمة'],
 ['sim','🔍','حروف متشابهة','ب ت ث ن'],
 ['hrk','🔤','الحركات','فتحة وضمة وكسرة'],
 ['plc','📦','أين؟','فوق وتحت وداخل وبجانب'],
 ['sgl','👥','المفرد والجمع','ما جمع الكلمة؟'],
 ['sub','➖','الطرح','كم يبقى؟'],
 ['cmp','⚖️','أكبر أم أصغر؟','قارن بين عددين'],
 ['nln','↔️','بين رقمين','أيّ عدد في الوسط؟'],
 ['dif','👀','جد المختلف','تمييز بصري'],
 ['smn','🧠','لعبة التذكّر','ألوان وأصوات'],
 ['pia','🎹','بيانو','اعزف لحناً'],
 ['cae','🔘','سبب ونتيجة','اضغط وشاهد ماذا يحدث'],
 ['pre','➰','خطوط ما قبل الكتابة','تتبّع الخطوط والأشكال'],
 ['nam','🖊️','تتبّع اسمي','اكتب اسمك'],
].map(([id,e,t,d])=>({id,e,t,d})));
CAT[0][1].push('brk','brd','zon','rul');
CAT[1][1].push('seqs','mny','prt','cmt','prv','gng','sns');
CAT[2][1].push('wrd','snt','syl','sim','hrk','plc','sgl');
CAT[3][1].push('sub','cmp','nln','dif','smn');
CAT[4][1].push('pia','cae','pre','nam');
acts.push({id:'hlp',e:'🙋',t:'أحتاج مساعدة',d:'ارفع يدك لتطلب مساعدة'});
CAT.push(['🧰 وسائل أخرى',['hlp','mtc']]);
$('#tiles').innerHTML=CAT.map(([h,ids])=>`<h2 class='ch'>${h}</h2><div class='grid'>${ids.map(id=>{const a=acts.find(x=>x.id===id);return `<button class='tile' data-go='${id}'><span class='e' aria-hidden='true'>${a.e}</span><b>${a.t}</b><span>${a.d}</span></button>`}).join('')}</div>`).join('');


/* ===== النقود: عدّ قطع متشابهة (كل قطعة = 1) ===== */
const CV={1:['#FFE082','#F9A825','#B8860B'],2:['#ECEFF1','#B0BEC5','#607D8B'],5:['#FFCCBC','#FF7043','#BF360C'],10:['#C8E6C9','#43A047','#1B5E20']};
const coin=(v,z)=>{const w=z*(v>=10?1.3:v>=5?1.15:1);return `<span style='display:inline-flex;align-items:center;justify-content:center;width:${w}rem;height:${w}rem;border-radius:50%;background:radial-gradient(circle at 30% 30%,${CV[v][0]},${CV[v][1]});border:3px solid ${CV[v][2]};color:#2b2b2b;font-weight:700;font-size:${w*.5}rem;margin:2px'>${v}</span>`};
const coins=(a,z)=>`<span style='direction:ltr;display:inline-flex;flex-wrap:wrap;justify-content:center;align-items:center;max-width:100%'>${a.map(v=>coin(v,z)).join('')}</span>`;
const split=n=>{const r=[];let m=n;while(m>0){const c=[10,5,2,1].filter(d=>d<=m);r.push(c[rnd(Math.min(2,c.length))]);m-=r[r.length-1]}return shuffle(r)};
const MI=['🍎','🍞','🥛','🍌','⚽','✏️','🍦','🧸'].map(e=>[e]);
let mflip=0;
const nr=n=>{const set=new Set([n]);while(set.size<3){set.add(Math.max(1,Math.min(20,n+rnd(7)-3)))}return shuffle([...set])};
starters.mny=quiz('#q-gen',()=>{
  mflip^=1;
  if(mflip){const n=3+rnd(15),c=nr(n);
    return{big:coins(split(n),2),prompt:'اجمع قيمة النقود. كم المجموع؟',say:'اجمع قيمة النقود. كم المجموع؟',ans:c.indexOf(n),opts:words(c)}}
  const p=2+rnd(14),it=nx(MI)[0],c=nr(p);
  return{big:`<div>${it}</div><div style='font-size:1.5rem;display:inline-block;margin-top:.3rem;background:var(--sun);color:#3a2a00;border-radius:12px;padding:.1rem .9rem'>الثمن: ${p}</div>`,prompt:'أي مجموعة قيمتها تساوي الثمن؟',ans:c.indexOf(p),opts:c.map(k=>({html:coins(split(k),1.3),say:String(k)}))}});

/* ===== الشعار والتوقيع ===== */
(function(){
const st=document.createElement('style');
st.textContent=`.logo{width:46px;height:46px;border-radius:50%;object-fit:cover;border:3px solid var(--primary);flex:none;background:#fff}
.cr{display:flex;align-items:center;gap:1rem;justify-content:center;flex-wrap:wrap;max-width:560px;margin:1rem auto 0;padding:1rem;border:3px solid var(--line);border-radius:22px;background:var(--card);color:var(--ink);text-align:start}
.cr img{width:140px;height:auto;border-radius:16px;border:2px solid var(--line);background:#fff}
.cr b{font-size:1.15rem;display:block}
.cr a{color:var(--primary);font-weight:700;direction:ltr;unicode-bidi:embed;word-break:break-all}`;
document.head.appendChild(st);
const hs=document.createElement('style');
hs.textContent=`header{gap:.5rem}header h1{white-space:nowrap}
@media(max-width:480px){header{padding:.6rem .6rem;gap:.4rem}header h1{font-size:.95rem}.logo{width:38px;height:38px}.pill{padding:.15rem .6rem;font-size:.9rem}.icon{min-width:42px;min-height:42px;font-size:1.1rem}}`;
document.head.appendChild(hs);
document.querySelector('header h1').textContent='ركن التعلّم الهادئ';

document.querySelector('header').insertAdjacentHTML('afterbegin','<img class="logo" alt="الأخصائي أحمد النواصرة" src="img/logo.jpg">');
const f=document.querySelector('footer');
f.insertAdjacentHTML('beforeend','<div class="cr"><img alt="الأخصائي أحمد النواصرة" src="img/portrait.jpg"><div><span style="color:var(--soft)">إعداد</span><b>الأخصائي أحمد النواصرة</b><span style="color:var(--soft)">للتواصل:</span><br><a href="mailto:ahmadnawassrah@gmail.com">ahmadnawassrah@gmail.com</a></div></div>');
})();


/* ===== النسخة ٣: أنشطة جديدة وتنقّل وألوان ===== */
const FAM=[['👨','أب'],['👩','أم'],['👦','أخ'],['👧','أخت'],['👴','جد'],['👵','جدة'],['👶','طفل صغير']];
const SSN=[['🌸','الربيع'],['☀️','الصيف'],['🍂','الخريف'],['❄️','الشتاء']];
const HYG=[['🪥','أسناني متسخة','أنظفها بالفرشاة'],['🛁','جسمي متسخ','أستحم'],['🤧','أعطس','أغطي أنفي بمرفقي'],['✂️','أظافري طويلة','أقصّها'],['🧴','يداي متسختان','أغسلهما بالصابون'],['🧻','أنفي يسيل','أستخدم منديلاً'],['💇','شعري منكوش','أمشّطه']];
const TRF=[['🚦','الإشارة حمراء','أقف'],['🚦','الإشارة خضراء','أعبر بحذر'],['🛑','علامة قف','أتوقف'],['🚸','مكان عبور المشاة','أنظر يميناً ويساراً'],['🚗','سيارة قادمة','أنتظر على الرصيف'],['🚌','في الحافلة','أبقى جالساً']];
const FIV=[['👁️','بماذا أرى؟','عيني'],['👂','بماذا أسمع؟','أذني'],['👃','بماذا أشمّ؟','أنفي'],['👅','بماذا أتذوّق؟','لساني'],['🖐️','بماذا ألمس؟','يدي']];
const TOU=[['🧊','ما ملمس هذا؟','بارد'],['🔥','ما ملمس هذا؟','ساخن'],['🧸','ما ملمس هذا؟','ناعم'],['🌵','ما ملمس هذا؟','شائك'],['🪨','ما ملمس هذا؟','قاسٍ'],['💧','ما ملمس هذا؟','مبلل']];
Object.assign(starters,{
 fam:quiz('#q-gen',nq(FAM,'من هذا؟')),ssn:quiz('#q-gen',nq(SSN,'ما اسم هذا الفصل؟')),
 hyg:quiz('#q-gen',sq(HYG,'. ماذا أفعل؟')),trf:quiz('#q-gen',sq(TRF,'. ماذا أفعل؟')),
 fiv:quiz('#q-gen',sq(FIV,'')),tou:quiz('#q-gen',sq(TOU,'')),
 evn:quiz('#q-gen',()=>{const n=1+rnd(20),a=n%2?'فردي':'زوجي',c=shuffle(['زوجي','فردي']);return{big:n,prompt:'هل هذا العدد زوجي أم فردي؟',ans:c.indexOf(a),opts:words(c)}}),
 ord:tileGame(()=>({p:'🔢<br><small>من الأصغر إلى الأكبر</small>',t:pick(Array.from({length:20},(_,i)=>i+1),4).sort((x,y)=>x-y).map(String),j:' ، ',s:'ابدأ بالأصغر'})),
 pit:pit,vtm:vtm,cnt:cnt,trn:trn});
function pit(){const b=$('#q-gen'),my=window._gen;const round=()=>{const hi=rnd(2),f=hi?880:262;let w=0,dn=0;
  b.innerHTML=`<p class='sub'>اضغط واستمع، ثم اختر الصوت الذي سمعته</p><button class='btn' id='pl' style='min-height:90px;min-width:200px;font-size:1.6rem'>🔊 استمع</button><div class='opts'><button class='opt' data-i='1'><span class='ic'>🐦</span>صوت عالٍ</button><button class='opt' data-i='0'><span class='ic'>🐘</span>صوت منخفض</button></div><p class='msg' id='mm'></p>`;
  $('#pl').onclick=()=>tone(f,.8);setTimeout(()=>{if(window._gen===my)tone(f,.8)},400);
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(dn)return;if(+x.dataset.i===hi){dn=1;chime('ok');$('#mm').textContent='أحسنت! ⭐';star();rec(!w);setTimeout(()=>{if(window._gen===my)round()},1500)}else{w=1;chime('no');$('#mm').textContent='استمع مرة أخرى 🌱'}})};round()}
function vtm(){const b=$('#q-gen'),my=window._gen;let t=null;
  b.innerHTML=`<p class='sub'>اختر المدة ثم شاهد الدائرة تصغر</p><div class='row'>${[1,2,5,10].map(m=>`<button class='btn alt' data-m='${m}'>${m} د</button>`).join('')}</div><div id='vc' style='width:min(70vw,320px);aspect-ratio:1;border-radius:50%;margin:1.2rem auto;background:conic-gradient(var(--primary) 0deg,var(--line) 0deg)'></div><p class='big' id='vt' style='font-size:2.5rem'>⏳</p>`;
  b.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{clearInterval(t);const tot=+x.dataset.m*60,s0=Date.now();t=setInterval(()=>{const c=$('#vc');if(window._gen!==my||!c){clearInterval(t);return}const l=Math.max(0,tot-(Date.now()-s0)/1000);c.style.background=`conic-gradient(var(--primary) ${l/tot*360}deg,var(--line) 0deg)`;$('#vt').textContent=fmt(Math.ceil(l));if(l<=0){clearInterval(t);$('#vt').textContent='انتهى ⭐';star();alarm('انتهى الوقت! عمل رائع')}},250)})}
function cnt(){const b=$('#q-gen'),L=['استجابة صحيحة','طلب مساعدة','سلوك مستهدف','طلب بالبطاقة'];S.cnt=S.cnt||{};const r=()=>{
  b.innerHTML=`<p class='sub'>عدّاد تكرار لجمع البيانات أثناء الحصة. يُحفظ على هذا الجهاز.</p><div class='steps'>${L.map((l,i)=>`<div class='step'><span class='t' style='flex:1'>${l}</span><button class='icon' data-m='${i}' aria-label='ناقص'>➖</button><b style='min-width:2.5rem;text-align:center;font-size:1.6rem'>${S.cnt[i]||0}</b><button class='icon' data-p='${i}' aria-label='زائد'>➕</button></div>`).join('')}</div><button class='btn alt noprint' id='cz' style='margin-top:1rem'>تصفير</button>`;
  b.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{S.cnt[x.dataset.p]=(S.cnt[x.dataset.p]||0)+1;save();r()});
  b.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{S.cnt[x.dataset.m]=Math.max(0,(S.cnt[x.dataset.m]||0)-1);save();r()});
  $('#cz').onclick=()=>{S.cnt={};save();r()}};r()}
function trn(){const b=$('#q-gen');let L=[],i=-1;
  b.innerHTML=`<p class='sub'>اكتب الأسماء مفصولة بفاصلة ثم اضغط ابدأ</p><input class='fld' id='tn' value='${esc(S.tn||'')}' placeholder='سارة، أحمد، ليلى'><button class='btn' id='tg'>ابدأ</button><div class='big' id='td' style='min-height:1.4em'></div><button class='btn alt' id='tx' hidden>التالي ➡️</button>`;
  $('#tg').onclick=()=>{S.tn=$('#tn').value;save();L=S.tn.split(/[,،]/).map(s=>s.trim()).filter(Boolean);if(!L.length)return;i=-1;$('#tx').hidden=false;$('#tx').click()};
  $('#tx').onclick=()=>{i=(i+1)%L.length;$('#td').textContent='🎯 '+L[i];chime('ok')}}
acts.push(...[['fam','👨‍👩‍👧','العائلة','أب وأم وأخ وأخت'],['ssn','🍂','الفصول الأربعة','ربيع وصيف وخريف وشتاء'],['hyg','🪥','النظافة الشخصية','ماذا أفعل لأبقى نظيفاً؟'],['trf','🚸','سلامة الطريق','الإشارات والعبور'],['fiv','👁️','الحواس الخمس','بماذا أرى وأسمع؟'],['tou','🧊','الملمس','بارد وساخن وناعم'],['evn','2️⃣','زوجي أم فردي؟','تصنيف الأعداد'],['ord','🔢','رتّب الأعداد','من الأصغر إلى الأكبر'],['pit','🔊','عالٍ أم منخفض؟','تمييز الأصوات'],['vtm','⏳','المؤقّت البصري','دائرة تصغر مع الوقت'],['trn','🎯','دور مَن؟','تنظيم الأدوار']].map(([id,e,t,d])=>({id,e,t,d})));
CAT[1][1].push('hyg','trf','vtm');CAT[2][1].push('fam','ssn','fiv','tou');CAT[3][1].push('evn','ord','pit');CAT[CAT.length-1][1].push('trn');
(function(){const st=document.createElement('style');st.textContent=[0,1,2,3,4,5,6].map(i=>`[data-c="${i}"]{--ac:var(--a${i})}`).join('');document.head.appendChild(st)})();
$('#tiles').innerHTML=`<div class='find'><input class='fld' id='fq' type='search' placeholder='🔍 ابحث عن نشاط' aria-label='بحث'></div><nav class='chips' aria-label='الأقسام'>${CAT.map(([h],i)=>`<button class='chip' data-c='${i%7}' data-j='${i}'>${h}</button>`).join('')}</nav><div id='cats'></div>`;
function homeCats(){const q=$('#fq').value.trim();$('#cats').innerHTML=CAT.map(([h,ids],ci)=>{const t=ids.map(id=>acts.find(x=>x.id===id)).filter(a=>a&&(!q||(a.t+' '+a.d+(LANG==='en'?' '+trEn(a.t)+' '+trEn(a.d):'')).toLowerCase().includes(q.toLowerCase())));return t.length?`<section id='cat${ci}' data-c='${ci%7}'><h2 class='ch'>${h}</h2><div class='grid'>${t.map(a=>`<button class='tile' data-go='${a.id}'><span class='e' aria-hidden='true'>${a.e}</span><b>${a.t}</b><span>${a.d}</span></button>`).join('')}</div></section>`:''}).join('')||`<p class='sub'>لا توجد نتائج. جرّب كلمة أخرى.</p>`}
$('#fq').oninput=homeCats;homeCats();
$('.chips').onclick=e=>{const c=e.target.closest('[data-j]');if(!c)return;$('#fq').value='';homeCats();const s=$('#cat'+c.dataset.j);if(s)s.scrollIntoView({behavior:S.calm?'auto':'smooth',block:'start'})};
const hh=()=>document.documentElement.style.setProperty('--hh',document.querySelector('header').offsetHeight+'px');hh();addEventListener('resize',hh);setTimeout(hh,800);
/* قفل ركن المعلم */
const TCH=[];let tAt=0;
const tOn=()=>Date.now()-tAt<3e5;
const hp=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return String(h)};
function lockUI(){const k=$('#lk');if(k)k.hidden=!(tOn()&&TCH.includes(window._cur))}
function gate(f){const b=$('#q-gen'),nw=!S.pin;
 b.innerHTML=`<p class='sub'>${nw?'اختر رمزاً سرياً من 4 أرقام لحماية هذا الركن':'أدخل الرمز السري للدخول'}</p><input class='fld' id='pn' type='password' inputmode='numeric' pattern='[0-9]*' maxlength='4' autocomplete='off' style='max-width:220px;text-align:center;font-size:2rem;letter-spacing:.4em' aria-label='الرمز'><div class='row'><button class='btn' id='pg'>${nw?'حفظ الرمز':'دخول'}</button></div><p class='msg' id='pm' role='status'></p>${nw?'':`<button class='btn alt' id='pf2' style='margin-top:.6rem'>نسيت الرمز</button>`}`;
 const go=()=>{const v=$('#pn').value.trim();if(!/^\d{4}$/.test(v)){$('#pm').textContent='الرمز 4 أرقام فقط';return}
  if(nw){S.pin=hp(v);save()}else if(hp(v)!==S.pin){$('#pm').textContent='الرمز غير صحيح';$('#pn').value='';return}
  tAt=Date.now();f();lockUI()};
 $('#pg').onclick=go;$('#pn').onkeydown=e=>{if(e.key==='Enter')go()};
 const fg=$('#pf2');if(fg){let c=0;fg.onclick=()=>{if(!c){c=1;fg.textContent='سيُمسح كل ما في ركن المعلم (الأهداف والسجلات والتقرير). اضغط مرة أخرى للتأكيد';return}['iep','abc','pf','stats','sd','dy','cnt','tn'].forEach(k=>delete S[k]);delete S.pin;S.stars=0;save();apply();gate(f)}}}
TCH.forEach(id=>{const f=starters[id];starters[id]=()=>{if(tOn()){tAt=Date.now();f();lockUI()}else gate(f)}});
$('#q-gen').insertAdjacentHTML('afterend',"<div id='lk' class='row noprint' style='margin-top:1rem' hidden><button class='btn alt' id='lo'>🔒 تسجيل خروج</button></div>");
$('#lo').onclick=()=>{tAt=0;show('home')};
document.addEventListener('visibilitychange',()=>{if(document.hidden)tAt=0});
const _s0=show;
const _sh=function(id){if(window._pq&&!window._pq._d&&window._pq._w)rec(false);window._pq=null;const k=$('#lk');if(k)k.hidden=true;_s0(id)};
show=function(id){if(id==='home'&&history.state&&history.state.i){history.back();return}_sh(id);try{if(id==='home')history.replaceState(null,'',location.pathname+location.search);else if(location.hash.slice(1)!==id)history.pushState({i:1},'','#'+id)}catch(e){}};
addEventListener('popstate',()=>{const id=location.hash.slice(1);_sh(id&&starters[id]?id:'home')});

function chk(){try{const h=!!av();$('#vw').hidden=h;$('#hw').hidden=h}catch(e){}}
try{speechSynthesis.onvoiceschanged=chk}catch(e){}
chk();setTimeout(chk,1500);setTimeout(chk,4000);
/* ===== Bilingual layer: Arabic <-> English ===== */
(function(){
const PAIRS=[["ركن التعلّم الهادئ", "Calm Learning Corner"], ["الإعدادات", "Settings"], ["أهلاً بك! اختر نشاطاً", "Welcome! Pick an activity"], ["كل نشاط قصير وبدون وقت محدّد. لا يوجد خطأ، فقط جرّب من جديد.", "Each activity is short and untimed. There are no mistakes, just try again."], ["رجوع", "Back"], ["بطاقات المشاعر", "Emotion Cards"], ["أصوات الحروف", "Letter Sounds"], ["نعدّ معاً", "Let's Count Together"], ["جدول يومي مصوّر", "Picture Daily Schedule"], ["اضغط على كل خطوة بعد أن تنتهي منها.", "Tap each step when you finish it."], ["ابدأ يوماً جديداً", "Start a new day"], ["لعبة الذاكرة", "Memory Game"], ["اقلب بطاقتين وجد الصورتين المتشابهتين.", "Flip two cards and find the two matching pictures."], ["العب من جديد", "Play again"], ["مؤقّت التركيز", "Focus Timer"], ["اختر مدة قصيرة وأنجز مهمة واحدة فقط.", "Pick a short time and finish just one task."], ["دقيقة", "1 minute"], ["دقائق", "minutes"], ["إيقاف", "Stop"], ["إعدادات الوصول", "Accessibility settings"], ["حجم الخط", "Font size"], ["تصغير الخط", "Smaller text"], ["تكبير الخط", "Larger text"], ["أ", "A"], ["نغمات التشجيع", "Encouragement sounds"], ["تباين عالٍ", "High contrast"], ["بدون حركة", "No motion"], ["تباعد مريح للقراءة", "Comfortable reading spacing"], ["تم", "Done"], ["التقدّم يُحفظ على هذا الجهاز فقط.", "Progress is saved on this device only."], ["المشاعر", "Emotions"], ["تعرّف على الوجوه والمشاعر", "Recognize faces and feelings"], ["الحروف", "Letters"], ["أي صورة تبدأ بهذا الحرف؟", "Which picture starts with this letter?"], ["الأعداد", "Numbers"], ["عدّ الأشياء واختر الرقم", "Count the things and choose the number"], ["جدولي اليومي", "My Daily Schedule"], ["خطوات اليوم بالصور", "The day's steps in pictures"], ["مهمة قصيرة ومكافأة", "A short task and a reward"], ["الحيوانات", "Animals"], ["تعرّف على الحيوانات وأسمائها", "Learn animals and their names"], ["الفواكه والخضار", "Fruits & Vegetables"], ["صور وأسماء وأصوات", "Pictures, names and sounds"], ["الألوان", "Colors"], ["ما اسم هذا اللون؟", "What is the name of this color?"], ["الأشكال", "Shapes"], ["دائرة ومربع ومثلث", "Circle, square and triangle"], ["المركبات", "Vehicles"], ["سيارة وطائرة وقطار", "Car, airplane and train"], ["المهن", "Jobs"], ["من يعمل ماذا؟", "Who does what?"], ["أجزاء الجسم", "Body Parts"], ["العين والأذن واليد", "Eye, ear and hand"], ["الجمع", "Addition"], ["اجمع الأشياء معاً", "Add things together"], ["ماذا نفعل؟", "What do we do?"], ["مهارات الحياة والسلامة", "Life skills and safety"], ["جد الصور المتشابهة", "Find the matching pictures"], ["الطقس", "Weather"], ["مشمس وماطر وغائم", "Sunny, rainy and cloudy"], ["أشياء البيت", "Things at Home"], ["كرسي وسرير وباب", "Chair, bed and door"], ["الطعام والشراب", "Food & Drink"], ["خبز وحليب وماء", "Bread, milk and water"], ["الملابس", "Clothes"], ["ماذا نلبس؟", "What do we wear?"], ["الطبيعة", "Nature"], ["شجرة وجبل وبحر", "Tree, mountain and sea"], ["أدوات المدرسة", "School Supplies"], ["قلم وكتاب ومقص", "Pen, book and scissors"], ["طيور وحشرات", "Birds & Insects"], ["نسر وفراشة ونحلة", "Eagle, butterfly and bee"], ["الساعة", "The Clock"], ["كم الساعة؟", "What time is it?"], ["الأضداد", "Opposites"], ["كبير وصغير", "Big and small"], ["أيام الأسبوع", "Days of the Week"], ["ما اليوم التالي؟", "What is the next day?"], ["الرقم التالي", "Next Number"], ["أكمل التسلسل", "Complete the sequence"], ["أكثر أم أقل؟", "More or Less?"], ["قارن بين المجموعتين", "Compare the two groups"], ["من لا ينتمي؟", "Which One Doesn't Belong?"], ["جد الصورة المختلفة", "Find the different picture"], ["كيف أشعر؟", "How do I feel?"], ["مواقف ومشاعر", "Situations and feelings"], ["قصص اجتماعية", "Social Stories"], ["قصص قصيرة مصوّرة", "Short illustrated stories"], ["لوحة الرسم", "Drawing Board"], ["ارسم وتلوّن بحرية", "Draw and color freely"], ["تنفّس معي", "Breathe With Me"], ["تمرين تهدئة", "A calming exercise"], ["اسمع السؤال", "Hear the question"], ["أحسنت!", "Well done!"], ["أحسنت.", "Well done."], ["جرّب مرة أخرى", "Try again"], ["سعيد", "Happy"], ["حزين", "Sad"], ["غضبان", "Angry"], ["خائف", "Scared"], ["نعسان", "Sleepy"], ["متفاجئ", "Surprised"], ["أرنب", "Rabbit"], ["بطة", "Duck"], ["جمل", "Camel"], ["حصان", "Horse"], ["سمكة", "Fish"], ["فيل", "Elephant"], ["قطة", "Cat"], ["شمس", "Sun"], ["كيف يشعر هذا الوجه؟", "How does this face feel?"], ["كم عدد الأشياء؟", "How many things are there?"], ["أستيقظ", "I wake up"], ["أغسل أسناني", "I brush my teeth"], ["أتناول الفطور", "I eat breakfast"], ["أجهّز حقيبتي", "I pack my bag"], ["وقت التعلّم", "Learning time"], ["أستحم", "I take a bath"], ["أنام", "I go to sleep"], ["أنهيت كل خطوات اليوم!", "You finished all of today's steps!"], ["أنهيت كل خطوات اليوم. ممتاز", "You finished all of today's steps. Great"], ["ركّز على مهمة واحدة. أنت تستطيع!", "Focus on one task. You can do it!"], ["ابدأ. أنت تستطيع", "Start. You can do it"], ["انتهى الوقت. عمل رائع!", "Time's up. Great work!"], ["انتهى الوقت. عمل رائع", "Time's up. Great work"], ["انتهى الوقت! عمل رائع", "Time's up! Great work"], ["لا بأس، نحاول لاحقاً", "That's okay, we'll try later"], ["كلب", "Dog"], ["بقرة", "Cow"], ["خروف", "Sheep"], ["دجاجة", "Chicken"], ["أسد", "Lion"], ["قرد", "Monkey"], ["تفاحة", "Apple"], ["موزة", "Banana"], ["برتقالة", "Orange"], ["عنب", "Grapes"], ["بطيخ", "Watermelon"], ["فراولة", "Strawberry"], ["جزرة", "Carrot"], ["بندورة", "Tomato"], ["خيار", "Cucumber"], ["بطاطا", "Potato"], ["أحمر", "Red"], ["أزرق", "Blue"], ["أخضر", "Green"], ["أصفر", "Yellow"], ["برتقالي", "Orange"], ["بنفسجي", "Purple"], ["أسود", "Black"], ["أبيض", "White"], ["دائرة", "Circle"], ["مربع", "Square"], ["مثلث", "Triangle"], ["نجمة", "Star"], ["قلب", "Heart"], ["مستطيل", "Rectangle"], ["سيارة", "Car"], ["حافلة", "Bus"], ["طائرة", "Airplane"], ["دراجة", "Bicycle"], ["سفينة", "Ship"], ["قطار", "Train"], ["إسعاف", "Ambulance"], ["سيارة إطفاء", "Fire truck"], ["طبيب", "Doctor"], ["شرطي", "Police officer"], ["معلم", "Teacher"], ["طباخ", "Cook"], ["إطفائي", "Firefighter"], ["مزارع", "Farmer"], ["عين", "Eye"], ["أذن", "Ear"], ["أنف", "Nose"], ["فم", "Mouth"], ["يد", "Hand"], ["قدم", "Foot"], ["اضغط على الصورة التي سمعتها", "Tap the picture you heard"], ["الإشارة حمراء", "The light is red"], ["نقف", "We stop"], ["يداي متسختان", "My hands are dirty"], ["أغسلهما", "I wash them"], ["قبل الأكل", "Before eating"], ["أغسل يدي", "I wash my hands"], ["حان وقت النوم", "It's bedtime"], ["النار ساخنة", "The fire is hot"], ["أبتعد", "I stay away"], ["قابلت صديقاً", "I met a friend"], ["أقول مرحباً", "I say hello"], ["أعطاني أحدهم هدية", "Someone gave me a gift"], ["أقول شكراً", "I say thank you"], ["بعد الأكل", "After eating"], ["أنظف أسناني", "I brush my teeth"], ["ما اسم هذا الحيوان؟", "What is the name of this animal?"], ["ما اسم هذا؟", "What is this called?"], ["ما اسم هذا الشكل؟", "What is the name of this shape?"], ["ما اسم هذه المركبة؟", "What is the name of this vehicle?"], ["ما اسم هذه المهنة؟", "What is the name of this job?"], ["ما اسم هذا العضو؟", "What is the name of this body part?"], ["كم المجموع؟", "What is the total?"], ["زائد", "plus"], ["بطاقة مغلقة", "Closed card"], ["أحسنت! وجدت كل الصور", "Well done! You found all the pictures"], ["أحسنت. وجدت كل الصور", "Well done. You found all the pictures"], ["دب", "Bear"], ["زرافة", "Giraffe"], ["ليمون", "Lemon"], ["نحلة", "Bee"], ["وردة", "Rose"], ["مشمس", "Sunny"], ["ماطر", "Rainy"], ["مثلج", "Snowy"], ["عاصف", "Windy"], ["غائم", "Cloudy"], ["قوس قزح", "Rainbow"], ["كرسي", "Chair"], ["سرير", "Bed"], ["باب", "Door"], ["نافذة", "Window"], ["أريكة", "Sofa"], ["دش", "Shower"], ["خبز", "Bread"], ["حليب", "Milk"], ["أرز", "Rice"], ["بيضة", "Egg"], ["جبنة", "Cheese"], ["ماء", "Water"], ["قميص", "Shirt"], ["بنطال", "Pants"], ["حذاء", "Shoes"], ["قبعة", "Hat"], ["جوارب", "Socks"], ["معطف", "Coat"], ["شجرة", "Tree"], ["زهرة", "Flower"], ["جبل", "Mountain"], ["بحر", "Sea"], ["قمر", "Moon"], ["قلم", "Pen"], ["كتاب", "Book"], ["حقيبة", "Bag"], ["مقص", "Scissors"], ["مسطرة", "Ruler"], ["ألوان", "Crayons"], ["نسر", "Eagle"], ["فراشة", "Butterfly"], ["سلحفاة", "Turtle"], ["أفعى", "Snake"], ["الواحدة", "1"], ["الثانية", "2"], ["الثالثة", "3"], ["الرابعة", "4"], ["الخامسة", "5"], ["السادسة", "6"], ["السابعة", "7"], ["الثامنة", "8"], ["التاسعة", "9"], ["العاشرة", "10"], ["الحادية عشرة", "11"], ["الثانية عشرة", "12"], ["كبير", "Big"], ["صغير", "Small"], ["طويل", "Tall"], ["قصير", "Short"], ["ساخن", "Hot"], ["بارد", "Cold"], ["فوق", "Above"], ["تحت", "Below"], ["ثقيل", "Heavy"], ["خفيف", "Light"], ["سريع", "Fast"], ["بطيء", "Slow"], ["مفتوح", "Open"], ["مغلق", "Closed"], ["نهار", "Day"], ["ليل", "Night"], ["ممتلئ", "Full"], ["فارغ", "Empty"], ["قريب", "Near"], ["بعيد", "Far"], ["السبت", "Saturday"], ["الأحد", "Sunday"], ["الاثنين", "Monday"], ["الثلاثاء", "Tuesday"], ["الأربعاء", "Wednesday"], ["الخميس", "Thursday"], ["الجمعة", "Friday"], ["حصلت على هدية", "I got a gift"], ["ضاعت لعبتي", "I lost my toy"], ["ظهر كلب كبير فجأة", "A big dog suddenly appeared"], ["فزت بالسباق", "I won the race"], ["انكسرت لعبتي", "My toy broke"], ["أخذ أحدهم لعبتي", "Someone took my toy"], ["سمعت صوتاً عالياً", "I heard a loud noise"], ["كيف الطقس؟", "How is the weather?"], ["ما اسم هذه الأداة؟", "What is the name of this tool?"], ["ما عكس هذه الكلمة؟", "What is the opposite of this word?"], ["ما الرقم التالي؟", "What is the next number?"], ["أكثر", "more"], ["أقل", "fewer"], ["أي صورة لا تنتمي للمجموعة؟", "Which picture doesn't belong to the group?"], ["غسل اليدين", "Washing hands"], ["أضع الصابون على يدي", "I put soap on my hands"], ["أفركهما جيداً", "I rub them well"], ["أشطفهما بالماء", "I rinse them with water"], ["أجفّفهما. يداي نظيفتان!", "I dry them. My hands are clean!"], ["الذهاب إلى المدرسة", "Going to school"], ["أستيقظ في الصباح", "I wake up in the morning"], ["أحمل حقيبتي", "I carry my bag"], ["أركب الحافلة", "I get on the bus"], ["أصل وأقول صباح الخير", "I arrive and say good morning"], ["عند الطبيب", "At the doctor"], ["أذهب إلى العيادة مع أمي", "I go to the clinic with my mom"], ["الطبيب لطيف ويساعدني", "The doctor is kind and helps me"], ["يفحصني بهدوء", "He examines me calmly"], ["أنا شجاع. أحسنت!", "I am brave. Well done!"], ["السابق", "Previous"], ["انتهت القصة", "End of story"], ["التالي", "Next"], ["لون", "Color"], ["مسح", "Clear"], ["استعد", "Get ready"], ["شهيق... ببطء", "Breathe in... slowly"], ["زفير... ببطء", "Breathe out... slowly"], ["لا بأس", "That's okay"], ["حيوان", "Animal"], ["فاكهة أو خضار", "Fruit or vegetable"], ["مركبة", "Vehicle"], ["من أجزاء الجسم", "A body part"], ["ملابس", "Clothing"], ["من أدوات المدرسة", "A school supply"], ["أعطاني صديقي هدية", "My friend gave me a gift"], ["شكراً", "Thank you"], ["أريد كوب ماء", "I want a glass of water"], ["من فضلك", "Please"], ["دفعت صديقي بالخطأ", "I pushed my friend by accident"], ["آسف", "Sorry"], ["وصلت إلى المدرسة", "I arrived at school"], ["صباح الخير", "Good morning"], ["سأغادر البيت", "I'm leaving the house"], ["مع السلامة", "Goodbye"], ["قابلت شخصاً جديداً", "I met a new person"], ["أهلاً وسهلاً", "Nice to meet you"], ["أكل", "Eat"], ["لعب", "Play"], ["حمام", "Bathroom"], ["نوم", "Sleep"], ["مساعدة", "Help"], ["حضن", "Hug"], ["تلفاز", "TV"], ["خروج", "Go out"], ["عصير", "Juice"], ["توقف", "Stop"], ["نعم", "Yes"], ["لا", "No"], ["قصة", "Story"], ["موسيقى", "Music"], ["فاكهة", "Fruit"], ["صنّف الأشياء", "Sort the Things"], ["إلى أي مجموعة ينتمي؟", "Which group does it belong to?"], ["أكمل النمط", "Complete the Pattern"], ["ما الشكل التالي؟", "What is the next shape?"], ["ماذا أقول؟", "What do I say?"], ["شكراً ومن فضلك وآسف", "Thank you, please and sorry"], ["لوحة التواصل", "Communication Board"], ["أطلب بالصور (", "Request with pictures ("], ["لوحة النجوم", "Stars Board"], ["نجمة لكل إنجاز ومكافأة", "A star for every achievement, plus a reward"], ["أولاً ثم", "First, Then"], ["عمل ثم مكافأة", "Work, then a reward"], ["فقاقيع", "Bubbles"], ["المس الفقاقيع لتنفجر", "Touch the bubbles to pop them"], ["عدّ باللمس", "Touch & Count"], ["المس كل صورة وعدّها", "Touch each picture and count it"], ["صِل النقاط", "Connect the Dots"], ["صل الأرقام بالترتيب", "Connect the numbers in order"], ["تتبّع الحروف والأرقام", "Trace Letters & Numbers"], ["اكتب بإصبعك", "Write with your finger"], ["كيف أهدّئ نفسي", "How I Calm Myself"], ["اختر شعورك وتعلّم ماذا تفعل", "Pick your feeling and learn what to do"], ["لوحة الاختيار", "Choice Board"], ["ماذا تفضّل؟", "What do you prefer?"], ["جدولي بنفسي", "Build My Own Schedule"], ["كوّن جدولك اليومي", "Create your daily schedule"], ["الطيور والحشرات", "Birds & Insects"], ["الطعام", "Food"], ["اسحب الصورة إلى خانتها", "Drag the picture to its slot"], ["طابق الصور", "Match the Pictures"], ["حرّك الصورة إلى مكانها", "Move the picture to its place"], ["التلوين والرسم", "Coloring & Drawing"], ["لوّن رسمات جاهزة أو ارسم", "Color ready-made drawings or draw"], ["التواصل والمشاعر", "Communication & Feelings"], ["مهارات الحياة والتهدئة", "Life Skills & Calming"], ["اللغة والمفردات", "Language & Vocabulary"], ["الأعداد والتفكير", "Numbers & Thinking"], ["الإبداع", "Creativity"], ["المطابقة بالسحب", "Drag & Match"], ["أريد أن أغسل يدي", "I want to wash my hands"], ["أفتح الماء بهدوء", "I turn on the water gently"], ["أبلّل يدي", "I wet my hands"], ["أضع الصابون", "I put on soap"], ["أفرك يدي معاً حتى تصبح فقاقيع", "I rub my hands together until they bubble"], ["أشطف يدي بالماء", "I rinse my hands with water"], ["أجفف يدي بالمنشفة", "I dry my hands with the towel"], ["يداي نظيفتان وأنا سعيد!", "My hands are clean and I'm happy!"], ["يوم المدرسة", "A School Day"], ["ألبس ملابسي", "I get dressed"], ["أتناول فطوري", "I eat my breakfast"], ["أصل إلى المدرسة", "I get to school"], ["أقول صباح الخير للمعلمة", "I say good morning to the teacher"], ["أجلس وأستمع وأتعلّم", "I sit, listen and learn"], ["سأذهب إلى الطبيب مع أمي", "I'm going to the doctor with my mom"], ["نجلس في غرفة الانتظار", "We sit in the waiting room"], ["أنتظر حتى يُنادى اسمي", "I wait until my name is called"], ["الطبيب يرحّب بي", "The doctor welcomes me"], ["يضع السماعة على صدري", "He puts the stethoscope on my chest"], ["يقيس حرارتي", "He takes my temperature"], ["أتنفّس بهدوء", "I breathe calmly"], ["اللعب مع الأصدقاء", "Playing with Friends"], ["عندي لعبة جميلة", "I have a nice toy"], ["صديقي يريد أن يلعب معي", "My friend wants to play with me"], ["أقول له: تعال نلعب", "I say: Come, let's play"], ["نلعب بالدور: مرة أنا ومرة هو", "We take turns: once me, once him"], ["أنتظر دوري بصبر", "I wait for my turn patiently"], ["أشارك لعبتي مع صديقي", "I share my toy with my friend"], ["نضحك ونلعب معاً", "We laugh and play together"], ["نرتب الألعاب معاً", "We tidy up the toys together"], ["عندما أغضب", "When I Get Angry"], ["أحياناً أشعر بالغضب", "Sometimes I feel angry"], ["أتوقف وأفكر", "I stop and think"], ["آخذ نفساً عميقاً", "I take a deep breath"], ["أعدّ حتى خمسة", "I count to five"], ["أقول: أنا غاضب", "I say: I am angry"], ["أطلب حضناً أو مساعدة", "I ask for a hug or help"], ["أشعر بالهدوء وأنا فخور بنفسي", "I feel calm and proud of myself"], ["بيت", "House"], ["اختر رسمة لتلوّنها", "Pick a drawing to color"], ["رسم حر", "Free drawing"], ["رسمة أخرى", "Another drawing"], ["انتهيت", "I'm done"], ["اضغط على الصور لتكوّن طلبك", "Tap the pictures to build your request"], ["أريد:", "I want:"], ["اضغط نجمة عند كل إنجاز", "Tap a star for each achievement"], ["المكافأة! عمل رائع", "The reward! Great work"], ["ابدأ من جديد", "Start over"], ["عمل", "Work"], ["كتابة", "Writing"], ["تركيب", "Puzzle"], ["ترتيب", "Tidying"], ["حديقة", "Playground"], ["حلوى", "Sweets"], ["أولاً", "First"], ["ثم", "Then"], ["غيّر أولاً", "Change first"], ["غيّر ثم", "Change then"], ["إلى أي مجموعة ينتمي هذا؟", "Which group does this belong to?"], ["حجم الفرشاة", "Brush size"], ["ضع كل صورة على ظلّها", "Put each picture on its shadow"], ["ضع كل صورة على مثيلتها", "Put each picture on its match"], ["ضع الصورة على ظلّها", "Put the picture on its shadow"], ["ضع الصورة على مثيلتها", "Put the picture on its match"], ["فقاعة", "Bubble"], ["المس كل صورة مرة واحدة وعدّها", "Touch each picture once and count it"], ["اختر شكلاً ثم صِل النقاط بالترتيب", "Pick a shape, then connect the dots in order"], ["المس الرقم", "Touch number"], ["شكل آخر", "Another shape"], ["اختر حرفاً أو رقماً ثم تتبّعه بإصبعك", "Pick a letter or number, then trace it with your finger"], ["امسح", "Erase"], ["حرف آخر", "Another letter"], ["هادئ", "Calm"], ["أنا بخير. أستمر في اللعب!", "I'm okay. I keep playing!"], ["قلق", "Worried"], ["آخذ نفساً عميقاً وأعدّ حتى ٥", "I take a deep breath and count to 5"], ["غاضب", "Angry"], ["أبتعد قليلاً وأضغط يدي معاً ثم أعدّ حتى ٥", "I step away a little and squeeze my hands together, then count to 5"], ["أطلب حضناً وأتحدث مع شخص أحبه", "I ask for a hug and talk to someone I love"], ["متعب", "Tired"], ["أرتاح قليلاً وأشرب ماءً", "I rest a little and drink some water"], ["كيف تشعر الآن؟ اختر وجهاً", "How do you feel now? Pick a face"], ["اختر وجهاً لتعرف ماذا تفعل", "Pick a face to learn what to do"], ["ماذا تفضّل؟ المس الصورة", "What do you prefer? Touch the picture"], ["اختيار جديد", "New choice"], ["أفطر", "I eat breakfast"], ["ألبس", "I get dressed"], ["المدرسة", "School"], ["أدرس", "I study"], ["أتغدّى", "I eat lunch"], ["ألعب", "I play"], ["الحمام", "Bathroom"], ["أرتب", "I tidy up"], ["اختر الأنشطة لتكوّن جدولك بالترتيب", "Pick activities to build your schedule in order"], ["جدولي (المس الخطوة بعد إنجازها)", "My schedule (touch a step when you finish it)"], ["تراجع", "Undo"], ["جدول جديد", "New schedule"], ["أجراس ناعمة", "Soft bells"], ["نغمات هادئة", "Calm tones"], ["ألعاب", "Games"], ["ماريمبا خفيفة", "Light marimba"], ["المس الشاشة للإغلاق", "Touch the screen to close"], ["انتهى الوقت!", "Time's up!"], ["مستوى الصوت", "Volume"], ["جرّب الصوت", "Test the sound"], ["جرّب التنبيه", "Test the alert"], ["نغمات التشجيع» متوقفة في الإعدادات، فعّلها لتسمع الأصوات أثناء اللعب.", "Encouragement sounds» is off in settings. Turn it on to hear sounds while playing."], ["إذا لم تسمع شيئاً: ارفع صوت الجهاز، وفي الآيفون أوقف زر الصمت (الرنين).", "If you hear nothing: turn up the device volume, and on iPhone turn off the silent (ring) switch."], ["المتصفح يمنع الصوت. المس الشاشة ثم جرّب مرة أخرى.", "The browser is blocking sound. Touch the screen, then try again."], ["هذا تنبيه تجريبي", "This is a test alert"], ["نمط الأصوات", "Sound style"], ["تشغيل الصوت", "Turn sound on"], ["كتم الصوت", "Mute sound"], ["خيارات أقل (اثنان فقط)", "Fewer choices (only two)"], ["تلميح بعد الخطأ", "Hint after a mistake"], ["نستيقظ", "We wake up"], ["الصباح", "Morning"], ["نتناول الفطور", "We have breakfast"], ["نتغدّى", "We have lunch"], ["الظهر", "Noon"], ["الشمس في وسط السماء", "The sun is in the middle of the sky"], ["الشمس تغرب", "The sun is setting"], ["المساء", "Evening"], ["نتعشّى", "We have dinner"], ["ننام", "We go to sleep"], ["الليل", "Night"], ["نرى القمر والنجوم", "We see the moon and stars"], ["شخص غريب يريدني أن أذهب معه", "A stranger wants me to go with them"], ["أقول لا وأبتعد", "I say no and walk away"], ["شخص لمسني بطريقة لا تعجبني", "Someone touched me in a way I don't like"], ["أخبر شخصاً أثق به", "I tell someone I trust"], ["ضعت في السوق", "I got lost in the market"], ["أطلب مساعدة من موظف أو شرطي", "I ask a staff member or police officer for help"], ["شخص يقول لي: هذا سرّنا ولا تخبر أحداً", "Someone says to me: this is our secret, don't tell anyone"], ["رأيت ناراً في البيت", "I saw a fire at home"], ["أبتعد وأنادي شخصاً كبيراً", "I move away and call a grown-up"], ["وجدت دواءً على الطاولة", "I found medicine on the table"], ["لا آخذه وأخبر شخصاً كبيراً", "I don't take it and I tell a grown-up"], ["أنا مريض", "I'm sick"], ["المستشفى", "Hospital"], ["أريد استعارة كتاب", "I want to borrow a book"], ["المكتبة", "Library"], ["أريد شراء خبز", "I want to buy bread"], ["المخبز", "Bakery"], ["أحتاج دواءً", "I need medicine"], ["الصيدلية", "Pharmacy"], ["أريد قص شعري", "I want a haircut"], ["الحلاق", "Barber"], ["أريد أن أتعلّم", "I want to learn"], ["أريد الصلاة", "I want to pray"], ["المسجد", "Mosque"], ["أريد شراء طعام للبيت", "I want to buy food for home"], ["السوبرماركت", "Supermarket"], ["أريد سحب مال", "I want to withdraw money"], ["البنك", "Bank"], ["كتب", "Books"], ["أقلام", "Pens"], ["أشجار", "Trees"], ["نجوم", "Stars"], ["أبواب", "Doors"], ["كراسي", "Chairs"], ["ولد", "Boy"], ["أولاد", "Boys"], ["بنت", "Girl"], ["بنات", "Girls"], ["قطط", "Cats"], ["القطة", "The cat"], ["الكلب", "The dog"], ["الأرنب", "The rabbit"], ["الدبدوب", "The teddy bear"], ["الكرة", "The ball"], ["أنا أحب أمي", "I love my mom"], ["القطة تشرب الحليب", "The cat drinks milk"], ["الولد يلعب بالكرة", "The boy plays with the ball"], ["البنت تقرأ كتاباً", "The girl reads a book"], ["أنا أغسل يدي", "I wash my hands"], ["الشمس مشرقة اليوم", "The sun is shining today"], ["نحن نأكل الخبز", "We eat bread"], ["أتكلم بهدوء", "I speak quietly"], ["أرفع يدي", "I raise my hand"], ["أستمع", "I listen"], ["أنتظر دوري", "I wait my turn"], ["أساعد صديقي", "I help my friend"], ["أرتب مكاني", "I tidy my spot"], ["متعب أو حزين", "Tired or sad"], ["أشرب ماء", "I drink water"], ["أتحرّك قليلاً", "I move around a little"], ["أستمع لموسيقى هادئة", "I listen to calm music"], ["مستعد وهادئ", "Ready and calm"], ["أتعلّم وألعب", "I learn and play"], ["أستمتع بوقتي", "I enjoy my time"], ["متحمّس أو قلق", "Excited or worried"], ["أتنفس بعمق", "I breathe deeply"], ["أضغط يدي معاً", "I squeeze my hands together"], ["أخبر شخصاً بما أشعر", "I tell someone how I feel"], ["غاضب جداً أو خائف", "Very angry or scared"], ["أتوقف", "I stop"], ["أذهب إلى مكان هادئ", "I go to a quiet place"], ["أطلب مساعدة شخص كبير", "I ask a grown-up for help"], ["أحتاج استراحة", "I need a break"], ["أحتاج مساعدة", "I need help"], ["لا أفهم", "I don't understand"], ["أريد الحمام", "I want the bathroom"], ["أريد ماء", "I want water"], ["المكان مزعج", "The place is too noisy"], ["أريد حضناً", "I want a hug"], ["أشعر بألم", "I'm in pain"], ["خط أفقي", "Horizontal line"], ["خط عمودي", "Vertical line"], ["خط مائل", "Diagonal line"], ["خط متعرّج", "Zigzag line"], ["خط موجي", "Wavy line"], ["صليب", "Cross"], ["تواصل", "Communication"], ["لغة", "Language"], ["أكاديمي", "Academic"], ["حسابي", "Math"], ["اجتماعي", "Social"], ["سلوكي", "Behavior"], ["مهارات حياتية", "Life skills"], ["حركي دقيق", "Fine motor"], ["حسّي", "Sensory"], ["لم يبدأ", "Not started"], ["قيد التدريب", "In training"], ["أُتقن", "Mastered"], ["الاسم", "Name"], ["العمر", "Age"], ["ما يحبه (مكافآت)", "What they like (rewards)"], ["ما يزعجه (محفّزات التوتر)", "What upsets them (stress triggers)"], ["ما يهدّئه", "What calms them"], ["طريقة التواصل (كلام، صور، إشارات", "How they communicate (speech, pictures, gestures"], ["حساسية أو أدوية أو ملاحظات صحية", "Allergies, medications or health notes"], ["جهة اتصال للطوارئ", "Emergency contact"], ["متى يحدث هذا؟", "When does this happen?"], ["ماذا أفعل؟", "What do I do?"], ["أين نذهب؟", "Where do we go?"], ["كم يبقى؟", "How many are left?"], ["ناقص", "minus"], ["أكبر", "larger"], ["أصغر", "smaller"], ["ما العدد الذي بين الرقمين؟", "What number is between the two numbers?"], ["كم عملة ندفع للشيئين معاً؟", "How many coins do we pay for both items?"], ["جد نفس الحرف", "Find the same letter"], ["فتحة", "Fatha"], ["ضمة", "Damma"], ["كسرة", "Kasra"], ["ما اسم هذه الحركة؟", "What is the name of this vowel mark?"], ["كم تصفيقة (مقطعاً) في هذه الكلمة؟", "How many claps (syllables) are in this word?"], ["داخل", "Inside"], ["بجانب", "Next to"], ["قواعد الصف", "Class Rules"], ["المس القاعدة عندما تلتزم بها", "Touch the rule when you follow it"], ["التزمت بكل القواعد!", "You followed all the rules!"], ["يوم جديد", "New day"], ["ألوان مشاعري", "My Feeling Colors"], ["أي لون يشبه شعورك الآن؟", "Which color matches how you feel now?"], ["اختر لوناً لتعرف ماذا تفعل", "Pick a color to learn what to do"], ["بطاقات الطلب السريع", "Quick Request Cards"], ["المس البطاقة لتُظهرها للشخص الآخر", "Touch a card to show it to the other person"], ["لوح الكتابة والعرض (ضعاف السمع)", "Writing & Display Board (hard of hearing)"], ["مرحباً", "Hello"], ["لا أسمع جيداً", "I can't hear well"], ["تكلّم ببطء من فضلك", "Please speak slowly"], ["اكتب لي من فضلك", "Please write it down for me"], ["أين الحمام؟", "Where is the bathroom?"], ["أنا بخير", "I'm fine"], ["اكتب أو اختر عبارة ثم أرِ الشاشة للشخص الآخر", "Type or pick a phrase, then show the screen to the other person"], ["اكتب هنا...", "Type here..."], ["رتّب الخطوات", "Order the Steps"], ["المس الخطوات بالترتيب الصحيح", "Touch the steps in the right order"], ["قف وتحرّك: ضبط الاندفاع", "Stop & Go: Impulse Control"], ["اضغط الزر عند الضوء الأخضر فقط. عند الأحمر انتظر!", "Press the button only on the green light. On red, wait!"], ["تحرّك!", "Go!"], ["كان عليك الضغط", "You needed to press"], ["قف عند الأحمر", "Stop at red"], ["ركن حسّي هادئ", "Calm Sensory Corner"], ["المس الشاشة وحرّك إصبعك ببطء", "Touch the screen and move your finger slowly"], ["سبب ونتيجة (مفتاح واحد)", "Cause & Effect (single switch)"], ["اضغط الزر الكبير وشاهد ماذا يحدث", "Press the big button and see what happens"], ["اضغط", "Press"], ["بيانو", "Piano"], ["دو", "Do"], ["ري", "Re"], ["مي", "Mi"], ["فا", "Fa"], ["صول", "Sol"], ["سي", "Ti"], ["اضغط المفاتيح لتعزف لحناً", "Press the keys to play a tune"], ["لعبة التذكّر (ألوان وأصوات)", "Recall Game (colors and sounds)"], ["شاهد ثم كرّر", "Watch, then repeat"], ["شاهد...", "Watch..."], ["دورك!", "Your turn!"], ["جد المختلف", "Spot the Difference"], ["المس الصورة المختلفة", "Touch the different picture"], ["خطوط ما قبل الكتابة", "Pre-Writing Lines"], ["اختر خطاً ثم تتبّعه بإصبعك من النقطة الخضراء", "Pick a line, then trace it with your finger from the green dot"], ["خط آخر", "Another line"], ["تتبّع اسمي", "Trace My Name"], ["اكتب اسمك ثم تتبّعه", "Type your name, then trace it"], ["اسمي", "My name"], ["وسائل أخرى", "Other tools"], ["🧰 وسائل أخرى", "🧰 Other tools"], ["ارفع يدك لتطلب مساعدة", "Raise your hand to ask for help"], ["إذا احتجت مساعدة، ارفع يدك والمس الصورة.", "If you need help, raise your hand and touch the picture."], ["أرِ هذه الشاشة لشخص كبير تثق به.", "Show this screen to a grown-up you trust."], ["اجمع قيمة النقود. كم المجموع؟", "Add up the coins. What is the total?"], ["أي مجموعة قيمتها تساوي الثمن؟", "Which group of coins equals the price?"], ["الثمن:", "Price:"], ["قطع بقيم مختلفة: ١ و٢ و٥ و١٠", "Coins of different values: 1, 2, 5 and 10"], ["ابدأ", "Start"], ["اسم آخر", "Another name"], ["ركن المعلم وولي الأمر", "Teacher & Parent Corner"], ["يحتاج دعماً", "Needs support"], ["يتقدّم", "Progressing"], ["غير مسجّل", "Not registered"], ["النشاط", "Activity"], ["أسئلة", "Questions"], ["دقة", "Accuracy"], ["الحالة", "Status"], ["لا توجد بيانات بعد. ابدأ بأي نشاط.", "No data yet. Start any activity."], ["آخر الأيام (عدد النجوم)", "Last days (star count)"], ["لا يوجد", "None"], ["نسخ التقرير", "Copy report"], ["طباعة", "Print"], ["مسح كل البيانات", "Clear all data"], ["تم النسخ", "Copied"], ["تعذّر النسخ", "Couldn't copy"], ["اضغط مرة أخرى للتأكيد", "Tap again to confirm"], ["أهداف الطالب (لا تغني عن الخطة التربوية الرسمية). تُحفظ على هذا الجهاز فقط.", "Student goals (not a substitute for the official educational plan). Saved on this device only."], ["الهدف", "Goal"], ["مثال: يطلب الاستراحة بالبطاقة في 4 من 5 محاولات", "Example: Requests a break with the card in 4 out of 5 attempts"], ["المجال", "Domain"], ["أضف الهدف", "Add goal"], ["حذف", "Delete"], ["سجّل ما قبل السلوك وما بعده لفهم سببه ووظيفته. يُحفظ على هذا الجهاز فقط.", "Record what happened before and after a behavior to understand its cause and function. Saved on this device only."], ["ماذا حدث قبل ذلك؟ (المقدّمة)", "What happened before? (antecedent)"], ["ما السلوك الذي ظهر؟", "What behavior occurred?"], ["ماذا حدث بعده؟ (النتيجة)", "What happened after? (consequence)"], ["احفظ السجل", "Save record"], ["قبل:", "Before:"], ["السلوك:", "Behavior:"], ["بعد:", "After:"], ["بطاقة تعريفية للطالب. تُحفظ على هذا الجهاز فقط ولا تُرسل لأحد.", "A student ID card. Saved on this device only and never sent to anyone."], ["استراحة ومساعدة وغيرها", "Break, help and more"], ["لوح الكتابة والعرض", "Writing & Display Board"], ["للتواصل مع ضعاف السمع", "For communicating with people who are hard of hearing"], ["ماذا أفعل حسب شعوري؟", "What do I do based on how I feel?"], ["التزم واجمع النجوم", "Follow them and collect stars"], ["خطوات الروتين بالترتيب", "Routine steps in order"], ["النقود", "Money"], ["اجمع النقود وادفع الثمن", "Add up coins and pay the price"], ["أجزاء اليوم", "Parts of the Day"], ["صباح وظهر ومساء وليل", "Morning, noon, evening and night"], ["أماكن في المجتمع", "Places in the community"], ["سلامتي", "My Safety"], ["ماذا أفعل في المواقف الصعبة؟", "What do I do in difficult situations?"], ["قف وتحرّك", "Stop & Go"], ["تدرّب على ضبط الاندفاع", "Practice impulse control"], ["ألوان ناعمة تتحرك بلمستك", "Soft colors that move with your touch"], ["ركّب الكلمة", "Build the Word"], ["رتّب الحروف", "Arrange the letters"], ["رتّب الجملة", "Arrange the Sentence"], ["رتّب الكلمات", "Arrange the words"], ["المقاطع الصوتية", "Syllables"], ["صفّق وعدّ مقاطع الكلمة", "Clap and count the syllables in the word"], ["حروف متشابهة", "Similar Letters"], ["ب ت ث ن", "b d p q"], ["الحركات", "Vowel Marks"], ["فتحة وضمة وكسرة", "Fatha, damma and kasra"], ["أين؟", "Where?"], ["فوق وتحت وداخل وبجانب", "Above, below, inside and next to"], ["المفرد والجمع", "Singular & Plural"], ["ما جمع الكلمة؟", "What is the plural of the word?"], ["الطرح", "Subtraction"], ["أكبر أم أصغر؟", "Bigger or Smaller?"], ["قارن بين عددين", "Compare two numbers"], ["بين رقمين", "Between Two Numbers"], ["أيّ عدد في الوسط؟", "Which number is in the middle?"], ["تمييز بصري", "Visual discrimination"], ["لعبة التذكّر", "Recall Game"], ["ألوان وأصوات", "Colors and sounds"], ["اعزف لحناً", "Play a tune"], ["سبب ونتيجة", "Cause & Effect"], ["اضغط وشاهد ماذا يحدث", "Press and see what happens"], ["تتبّع الخطوط والأشكال", "Trace lines and shapes"], ["اكتب اسمك", "Write your name"], ["تقرير التقدّم", "Progress Report"], ["دقة ونجوم وحالة كل نشاط", "Accuracy, stars and status of each activity"], ["الأهداف التربوية", "Educational Goals"], ["أهداف الطالب وحالتها", "Student goals and their status"], ["سجل السلوك (", "Behavior Log ("], ["قبل وسلوك وبعد", "Before, behavior and after"], ["بطاقة الطالب", "Student Card"], ["معلومات مهمة عن الطالب", "Important information about the student"], ["ركن المعلّم وولي الأمر", "Teacher & Parent Corner"], ["عدّ النقود. كم عددها؟", "Count the coins. How many are there?"], ["أي مجموعة فيها العدد الصحيح من القطع؟", "Which group has the right number of coins?"], ["الأخصائي أحمد النواصرة", "Specialist Ahmad Al-Nawasrah"], ["إعداد", "Prepared by"], ["للتواصل:", "Contact:"], ["أب", "Father"], ["أم", "Mother"], ["أخ", "Brother"], ["أخت", "Sister"], ["جد", "Grandfather"], ["جدة", "Grandmother"], ["طفل صغير", "Baby"], ["الربيع", "Spring"], ["الصيف", "Summer"], ["الخريف", "Autumn"], ["الشتاء", "Winter"], ["أسناني متسخة", "My teeth are dirty"], ["أنظفها بالفرشاة", "I brush them"], ["جسمي متسخ", "My body is dirty"], ["أعطس", "I sneeze"], ["أغطي أنفي بمرفقي", "I cover my nose with my elbow"], ["أظافري طويلة", "My nails are long"], ["أقصّها", "I trim them"], ["أغسلهما بالصابون", "I wash them with soap"], ["أنفي يسيل", "My nose is running"], ["أستخدم منديلاً", "I use a tissue"], ["شعري منكوش", "My hair is messy"], ["أمشّطه", "I comb it"], ["أقف", "I stop"], ["الإشارة خضراء", "The light is green"], ["أعبر بحذر", "I cross carefully"], ["علامة قف", "Stop sign"], ["مكان عبور المشاة", "Pedestrian crossing"], ["أنظر يميناً ويساراً", "I look right and left"], ["سيارة قادمة", "A car is coming"], ["أنتظر على الرصيف", "I wait on the sidewalk"], ["في الحافلة", "On the bus"], ["أبقى جالساً", "I stay seated"], ["بماذا أرى؟", "What do I see with?"], ["عيني", "My eyes"], ["بماذا أسمع؟", "What do I hear with?"], ["أذني", "My ears"], ["بماذا أشمّ؟", "What do I smell with?"], ["أنفي", "My nose"], ["بماذا أتذوّق؟", "What do I taste with?"], ["لساني", "My tongue"], ["بماذا ألمس؟", "What do I touch with?"], ["يدي", "My hand"], ["ما ملمس هذا؟", "What is the texture of this?"], ["ناعم", "Soft"], ["شائك", "Prickly"], ["قاسٍ", "Hard"], ["مبلل", "Wet"], ["من هذا؟", "Who is this?"], ["ما اسم هذا الفصل؟", "What is the name of this season?"], ["فردي", "Odd"], ["زوجي", "Even"], ["هل هذا العدد زوجي أم فردي؟", "Is this number even or odd?"], ["من الأصغر إلى الأكبر", "From smallest to largest"], ["ابدأ بالأصغر", "Start with the smallest"], ["اضغط واستمع، ثم اختر الصوت الذي سمعته", "Tap and listen, then choose the sound you heard"], ["استمع", "Listen"], ["صوت عالٍ", "High sound"], ["صوت منخفض", "Low sound"], ["استمع مرة أخرى", "Listen again"], ["اختر المدة ثم شاهد الدائرة تصغر", "Pick the time, then watch the circle shrink"], ["انتهى", "Finished"], ["استجابة صحيحة", "Correct response"], ["طلب مساعدة", "Help request"], ["سلوك مستهدف", "Target behavior"], ["طلب بالبطاقة", "Card request"], ["عدّاد تكرار لجمع البيانات أثناء الحصة. يُحفظ على هذا الجهاز.", "A tally counter to collect data during the lesson. Saved on this device."], ["تصفير", "Reset"], ["اكتب الأسماء مفصولة بفاصلة ثم اضغط ابدأ", "Type the names separated by commas, then press Start"], ["سارة، أحمد، ليلى", "Sara, Ahmad, Layla"], ["العائلة", "Family"], ["أب وأم وأخ وأخت", "Father, mother, brother and sister"], ["الفصول الأربعة", "The Four Seasons"], ["ربيع وصيف وخريف وشتاء", "Spring, summer, autumn and winter"], ["النظافة الشخصية", "Personal Hygiene"], ["ماذا أفعل لأبقى نظيفاً؟", "What do I do to stay clean?"], ["سلامة الطريق", "Road Safety"], ["الإشارات والعبور", "Signals and crossing"], ["الحواس الخمس", "The Five Senses"], ["بماذا أرى وأسمع؟", "What do I see and hear with?"], ["الملمس", "Texture"], ["بارد وساخن وناعم", "Cold, hot and soft"], ["زوجي أم فردي؟", "Even or Odd?"], ["تصنيف الأعداد", "Classifying numbers"], ["رتّب الأعداد", "Order the Numbers"], ["عالٍ أم منخفض؟", "High or Low?"], ["تمييز الأصوات", "Telling sounds apart"], ["المؤقّت البصري", "Visual Timer"], ["دائرة تصغر مع الوقت", "A circle that shrinks with time"], ["عدّاد التكرار", "Tally Counter"], ["جمع بيانات للمعلّم", "Collecting data for the teacher"], ["دور مَن؟", "Whose Turn?"], ["تنظيم الأدوار", "Organizing turns"], ["ابحث عن نشاط", "Search for an activity"], ["بحث", "Search"], ["الأقسام", "Sections"], ["لا توجد نتائج. جرّب كلمة أخرى.", "No results. Try another word."], ["اختر رمزاً سرياً من 4 أرقام لحماية هذا الركن", "Choose a 4-digit secret code to protect this corner"], ["أدخل الرمز السري للدخول", "Enter the secret code to continue"], ["الرمز", "Code"], ["حفظ الرمز", "Save code"], ["دخول", "Enter"], ["نسيت الرمز", "Forgot code"], ["الرمز 4 أرقام فقط", "The code must be 4 digits only"], ["الرمز غير صحيح", "Incorrect code"], ["سيُمسح كل ما في ركن المعلم (الأهداف والسجلات والتقرير). اضغط مرة أخرى للتأكيد", "This will erase everything in the Teacher Corner (goals, records and report). Tap again to confirm"], ["تسجيل خروج", "Log out"], ["د", "min"], ["أنجزت", "Done"], ["الدقة = الإجابة الصحيحة من المحاولة الأولى. معيار الإتقان الشائع: ٨٠٪ فأكثر بعد ٥ أسئلة على الأقل. البيانات على هذا الجهاز فقط.", "Accuracy = correct answer on the first try. A common mastery criterion: 80% or more after at least 5 questions. Data is kept on this device only."]];
const nrm=s=>s.replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
const sp=s=>s.replace(/[.!?؟:)(\s]+$/,'');
const DICT=new Map();
PAIRS.forEach(([a,e])=>{const k=nrm(a);DICT.set(k,e);const k2=nrm(sp(a));if(k2&&k2!==k&&!DICT.has(k2))DICT.set(k2,sp(e))});
const PM={'؟':'?','،':',','«':'“','»':'”','؛':';','٪':'%'};
const fixp=s=>s.replace(/\s*،/g,',').replace(/[؟«»؛٪]/g,c=>PM[c]).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[ً-ْ]/g,'');
const L=/[ء-ي]/;
function seg(s){
  const k=nrm(s);if(DICT.has(k))return DICT.get(k);
  const parts=s.split(/([.!؟:]+\s*)/);
  if(parts.length>1){let out='';for(let i=0;i<parts.length;i++){
    if(i%2){out+=parts[i].replace(/؟/g,'?');continue}
    const p=parts[i];if(!p.trim()){out+=p;continue}
    const r=DICT.get(nrm(p));if(r==null)return null;out+=r}
    return out}
  return null}
const P=(src,fn)=>[new RegExp(nrm(src)),fn];
const PAT=[
 P('^العدد (\\d+)! أحسنت(.*)$',m=>`The number is ${m[1]}! Well done${m[2]}`),
 P('^أنجزت (\\d+) من 10(.*)$',m=>`You got ${m[1]} out of 10${m[2]}`),
 P('^ثمنه (\\d+) قطع$',m=>`Price: ${m[1]} coins`),
 P('^الساعة (.+)$',m=>{const o=DICT.get(nrm(m[1]));return o?`${o} o'clock`:null}),
 P('^أي صورة هي (.+)؟$',m=>`Which picture is "${trEn(m[1])}"?`),
 P('^أي صورة تبدأ بحرف (.+)؟$',m=>`Which picture starts with the letter ${m[1]}?`),
 P('^ما اليوم الذي بعد (.+)؟$',m=>`What day comes after ${trEn(m[1])}?`),
 P('^ما جمع كلمة «(.+)»؟$',m=>`What is the plural of “${trEn(m[1])}”?`),
 P('^أي مجموعة فيها (.+)؟$',m=>`Which group has ${trEn(m[1])}?`),
 P('^أي عدد (.+)؟$',m=>`Which number is ${trEn(m[1])}?`),
 P('^أين (.+) بالنسبة إلى الصندوق؟$',m=>`Where is ${trEn(m[1]).toLowerCase()} in relation to the box?`),
 P('^مطابقة (.+)$',m=>`Match: ${trEn(m[1])}`),
 P('^الطالب: (.*) · (.*)$',m=>`Student: ${trEn(m[1])} · ${m[2]}`),
 P('^اخترت: (.+?)( ⭐)?$',m=>`You chose: ${trEn(m[1])}${m[2]||''}`),
 P('^قبل: (.*)$',m=>`Before: ${m[1]}`),
 P('^السلوك: (.*)$',m=>`Behavior: ${m[1]}`),
 P('^بعد: (.*)$',m=>`After: ${m[1]}`)
];
function trEn(s){
  if(!/[؀-ۿ]/.test(s))return s;
  if(!L.test(s))return fixp(s);
  const lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0],t=s.trim(),n=nrm(t);
  if(DICT.has(n))return lead+fixp(DICT.get(n))+trail;
  for(const [re,fn] of PAT){const m=n.match(re);if(m){const r=fn(m);if(r!=null)return lead+fixp(r)+trail}}
  const m=t.match(/^([^ء-ي]*)([\s\S]*[ء-ي])([^ء-ي]*)$/);
  if(m){const r=seg(m[2]);if(r!=null)return lead+fixp(m[1])+fixp(r)+fixp(m[3])+trail}
  return s}
window.trEn=trEn;

/* ---- English data for the Arabic-specific activities ---- */
if(LANG==='en'){
  LET.length=0;
  [['A','Apple','🍎'],['B','Ball','⚽'],['C','Cat','🐱'],['D','Dog','🐶'],['E','Elephant','🐘'],['F','Fish','🐟'],['G','Grapes','🍇'],['H','Horse','🐴'],['I','Ice cream','🍦'],['J','Juice','🧃'],['K','Kite','🪁'],['L','Lemon','🍋'],['M','Moon','🌙'],['N','Nose','👃'],['O','Orange','🍊'],['P','Pizza','🍕'],['Q','Queen','👸'],['R','Rabbit','🐰'],['S','Sun','☀️'],['T','Tree','🌳'],['U','Umbrella','☂️'],['V','Van','🚐'],['W','Watermelon','🍉'],['X','X-ray','🩻'],['Y','Yarn','🧶'],['Z','Zebra','🦓']].forEach(x=>LET.push(x));
  SIM.length=0;['bdp','pqg','mnh','ijl','uvw','ceo','ftl','hkb','aeo'].forEach(x=>SIM.push(x));
  SGL.length=0;[['📖','book','books'],['✏️','pen','pens'],['🌳','tree','trees'],['⭐','star','stars'],['🚪','door','doors'],['🪑','chair','chairs'],['👦','boy','boys'],['👧','girl','girls'],['🐱','cat','cats']].forEach(x=>SGL.push(x));
  SYL.length=0;[['🐶','dog',1],['🐘','elephant',3],['🐱','cat',1],['🐴','horse',1],['🦁','lion',2],['🐰','rabbit',2],['🐫','camel',2],['🍌','banana',3],['🐄','cow',1],['🦋','butterfly',3],['🐟','fish',1],['🍎','apple',2],['🚗','car',1],['✈️','airplane',2],['🚌','bus',1]].forEach(x=>SYL.push(x));
  DAY.length=0;['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].forEach(x=>DAY.push(x));
  SNT.length=0;['I love my mom','The cat drinks milk','The boy plays with the ball','The girl reads a book','I wash my hands','The sun is shining today','We eat bread'].forEach(x=>SNT.push(x));
  starters.wrd=tileGame(()=>{let x,w,n=0;do{x=nx(WP);w=trEn(x[1]).toUpperCase();n++}while((w.includes(' ')||w.length>(S.lvl===2?4:6)||w.length<2||/[؀-ۿ]/.test(w))&&n<80);return{p:x[0],t:Array.from(w),j:'',s:w}});
  CAT.forEach(c=>{c[1]=c[1].filter(x=>x!=='hrk')});
  homeCats();
}

/* ---- Language button ---- */
const st=document.createElement('style');
st.textContent='#langBtn{font-size:.95rem;font-weight:700;padding:0 .5rem;min-width:52px}';
document.head.appendChild(st);
$('#muteBtn').insertAdjacentHTML('beforebegin',`<button class="icon" id="langBtn" data-nt="1" aria-label="${LANG==='en'?'Switch to Arabic':'English'}" title="${LANG==='en'?'Switch to Arabic':'English'}">${LANG==='en'?'عربي':'EN'}</button>`);
$('#langBtn').onclick=()=>{S.lang=LANG==='en'?'ar':'en';save();try{history.replaceState(null,'',location.pathname+'?lang='+S.lang)}catch(e){}location.reload()};

/* ---- Translate the live DOM ---- */
if(LANG==='en'){
  const AT=['aria-label','placeholder','title','alt'];
  const fixEl=el=>{if(el.nodeType!==1||el.tagName==='SCRIPT'||el.tagName==='STYLE'||el.id==='langBtn')return;
    AT.forEach(a=>{const v=el.getAttribute(a);if(v&&/[؀-ۿ]/.test(v)){const r=trEn(v);if(r!==v)el.setAttribute(a,r)}})};
  const fix=n=>{
    if(n.nodeType===3){const p=n.parentNode;if(p&&(p.tagName==='SCRIPT'||p.tagName==='STYLE'||p.id==='langBtn'))return;
      const v=n.nodeValue;if(/[؀-ۿ]/.test(v)){const r=trEn(v);if(r!==v)n.nodeValue=r}return}
    if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE')return;
    fixEl(n);n.childNodes.forEach(fix)};
  fix(document.body);
  document.title='Calm Learning Corner';
  new MutationObserver(recs=>{recs.forEach(r=>{
    if(r.type==='childList')r.addedNodes.forEach(fix);
    else if(r.type==='characterData')fix(r.target);
    else if(r.type==='attributes')fixEl(r.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
}
})();

/* ===== Visual effects (celebration, gentle feedback, transitions) ===== */
(function(){
const en=LANG==='en';
const lvl=()=>S.calm?0:(S.fx!=null?S.fx:(matchMedia('(prefers-reduced-motion:reduce)').matches?0:2));
const FX={x:innerWidth/2,y:innerHeight/2,t:0};
addEventListener('pointerdown',e=>{FX.x=e.clientX;FX.y=e.clientY;FX.t=Date.now()},{capture:true,passive:true});

/* styles */
const st=document.createElement('style');
st.textContent=`#fxl{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden}
#fxl .f{position:fixed;line-height:1;user-select:none;will-change:transform,opacity}
@keyframes fxpop{0%{transform:scale(.92)}55%{transform:scale(1.08)}100%{transform:scale(1)}}
@keyframes fxglow{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 8px color-mix(in srgb,var(--sun) 75%,transparent)}}
html:not([data-fx="0"]) .opt.good{animation:fxpop .45s ease-out}
html:not([data-fx="0"]) .opt.fxglow{animation:fxglow 1.1s ease-in-out 1;border-color:var(--sun)}
html:not([data-fx="0"]) .opt,html:not([data-fx="0"]) .btn,html:not([data-fx="0"]) .card,html:not([data-fx="0"]) .step{transition:transform .15s ease,box-shadow .15s ease,background-color .2s ease}
html:not([data-fx="0"]) .opt:hover:not(:disabled),html:not([data-fx="0"]) .card:hover{transform:translateY(-3px)}
html:not([data-fx="0"]) .opt:active:not(:disabled),html:not([data-fx="0"]) .btn:active,html:not([data-fx="0"]) .card:active,html:not([data-fx="0"]) .step:active{transform:scale(.96)}
html[data-fx="0"] #fxl{display:none}`;
document.head.appendChild(st);
const layer=document.createElement('div');layer.id='fxl';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);

const mk=(t,x,y,size)=>{const d=document.createElement('div');d.className='f';d.textContent=t;d.style.left=x+'px';d.style.top=y+'px';d.style.fontSize=size||'1.6rem';layer.appendChild(d);return d};
const bump=el=>{if(el&&el.animate)el.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:400,easing:'ease-out'})};

/* celebration when a star is earned */
function celebrate(){
  const L=lvl();if(!L)return;
  const pill=document.querySelector('.pill');
  const fresh=Date.now()-FX.t<8000;
  const x=fresh?FX.x:innerWidth/2,y=fresh?FX.y:innerHeight/2;
  if(pill){
    const r=pill.getBoundingClientRect(),dx=r.left+r.width/2-x,dy=r.top+r.height/2-y;
    const s=mk('⭐',x,y,'2.4rem');
    const a=s.animate([
      {transform:'translate(-50%,-50%) scale(.5)',opacity:0},
      {transform:'translate(-50%,-50%) translate(0,-30px) scale(1.5)',opacity:1,offset:.3},
      {transform:`translate(-50%,-50%) translate(${dx}px,${dy}px) scale(.55)`,opacity:.95}],
      {duration:850,easing:'ease-in-out'});
    a.onfinish=()=>{s.remove();bump(pill)};
  }
  if(L>=2){
    const E=['✨','⭐','🌟','💛','🩵','🎈'];
    for(let i=0;i<14;i++){
      const c=mk(E[i%E.length],x,y,(1+Math.random()*.8)+'rem');
      const ang=Math.random()*Math.PI*2,dist=70+Math.random()*90,dx=Math.cos(ang)*dist,dy=Math.sin(ang)*dist-30;
      c.animate([
        {transform:'translate(-50%,-50%) scale(.3) rotate(0)',opacity:1},
        {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1) rotate(${(Math.random()-.5)*160}deg)`,opacity:1,offset:.55},
        {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+50}px)) scale(.8) rotate(${(Math.random()-.5)*220}deg)`,opacity:0}],
        {duration:900+Math.random()*500,easing:'ease-out'}).onfinish=()=>c.remove();
    }
  }
}
const _star=star;
star=function(){_star.apply(this,arguments);try{celebrate()}catch(e){}};

/* gentle feedback on a wrong answer */
document.addEventListener('click',e=>{
  const L=lvl();if(!L)return;
  const b=e.target.closest&&e.target.closest('.opt');
  if(!b||b.classList.contains('good')||!b.disabled)return;
  b.animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}],{duration:380,easing:'ease-in-out'});
  const q=window._pq,box=b.parentNode;
  if(q&&box&&box.children[q.ans]){const c=box.children[q.ans];c.classList.add('fxglow');setTimeout(()=>c.classList.remove('fxglow'),1300)}
});

/* smooth screen transitions */
function enter(){
  const L=lvl();if(!L)return;
  const sec=Array.from(document.querySelectorAll('main > section')).find(s=>!s.hidden);
  if(!sec||!sec.animate)return;
  sec.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'});
  if(L>=2&&sec.id==='home'){
    Array.from(sec.querySelectorAll('.tile')).slice(0,24).forEach((t,i)=>t.animate([{opacity:0,transform:'translateY(12px) scale(.96)'},{opacity:1,transform:'none'}],{duration:320,delay:i*22,easing:'ease-out',fill:'backwards'}));
  }
}
const _show=show;
show=function(id){_show.apply(this,arguments);try{enter()}catch(e){}};

/* new question: pop the picture and stagger the choices */
['#q-gen','#q-emo','#q-let','#q-num'].forEach(sel=>{
  const el=document.querySelector(sel);if(!el)return;
  new MutationObserver(recs=>{
    const L=lvl();if(!L)return;
    recs.forEach(r=>r.addedNodes.forEach(n=>{
      if(n.nodeType!==1)return;
      if(n.classList.contains('big')&&n.animate)n.animate([{transform:'scale(.55)',opacity:0},{transform:'scale(1.08)',opacity:1,offset:.7},{transform:'scale(1)'}],{duration:450,easing:'ease-out'});
      if(L>=2&&n.classList.contains('opts'))Array.from(n.children).forEach((c,i)=>c.animate&&c.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:300,delay:80+i*70,easing:'ease-out',fill:'backwards'}));
    }));
  }).observe(el,{childList:true});
});

/* settings: effects intensity */
const T=en?{l:'Visual effects',o:['Off','Light','Full']}:{l:'التأثيرات البصرية',o:['بدون','خفيفة','كاملة']};
document.getElementById('vw').insertAdjacentHTML('beforebegin',`<label class='opt-row'><span>${T.l}</span><select id='o-fx' style='font:inherit;padding:.4rem;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink)'>${T.o.map((t,i)=>`<option value='${i}'>${t}</option>`).join('')}</select></label>`);
const sel=document.getElementById('o-fx');
sel.value=String(lvl());
sel.onchange=e=>{S.fx=+e.target.value;save();apply();if(lvl()){FX.x=innerWidth/2;FX.y=innerHeight/2;FX.t=Date.now();celebrate()}};
document.getElementById('o-calm').addEventListener('change',()=>{sel.value=String(lvl())});

/* keep the data-fx flag in sync */
const _apply=apply;
apply=function(){_apply.apply(this,arguments);document.documentElement.dataset.fx=lvl()};
})();

/* ===== Visual effects 2: ripples, combo, confetti, sounds, haptics, per-activity polish ===== */
(function(){
const en=LANG==='en',Q=s=>document.querySelector(s),R=n=>Math.random()*n;
const lvl=()=>S.calm?0:(S.fx!=null?S.fx:(matchMedia('(prefers-reduced-motion:reduce)').matches?0:2));
const layer=document.getElementById('fxl');
let streak=0,lastC=0;
const st=document.createElement('style');
st.textContent=`#fxl .rp{position:fixed;width:60px;height:60px;border-radius:50%;background:var(--sun);pointer-events:none}
#fxl .cf{position:fixed;border-radius:2px;will-change:transform,opacity}
#fxl .tt{position:fixed;left:50%;top:18%;padding:.5rem 1.4rem;border-radius:99px;background:var(--sun);color:#3a2a00;font-weight:700;font-size:1.3rem;box-shadow:0 6px 20px #0003;white-space:nowrap}
#fxl .tt.bg{font-size:2rem;padding:.8rem 2rem}
#fxbg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
#fxbg i{position:absolute;bottom:-12vh;font-style:normal;opacity:.15;animation:fxdrift linear infinite;will-change:transform}
:root.hc #fxbg{display:none}
@keyframes fxdrift{to{transform:translateY(-120vh) rotate(40deg)}}
@keyframes fxwig{0%,100%{transform:rotate(0)}30%{transform:rotate(-10deg) scale(1.12)}65%{transform:rotate(8deg) scale(1.12)}}
@keyframes fxhint{50%{transform:scale(1.05)}}
@keyframes fxbr{0%,100%{box-shadow:0 0 18px 4px color-mix(in srgb,var(--primary) 35%,transparent)}50%{box-shadow:0 0 55px 20px color-mix(in srgb,var(--primary) 45%,transparent)}}
@keyframes fxstr{to{background-position:40px 0}}
@keyframes fxfill{40%{transform:scale(1.08)}}
@keyframes fxsway{25%{translate:16px 0}75%{translate:-16px 0}}
#fxbar{position:fixed;top:0;left:0;right:0;height:4px;z-index:60;pointer-events:none;background:linear-gradient(90deg,var(--sun),var(--primary));transform:scaleX(0);transform-origin:0 50%}
html[dir=rtl] #fxbar{transform-origin:100% 50%}
header{transition:box-shadow .25s}header.fxs{box-shadow:0 4px 16px #0002}
.pc.dg{filter:drop-shadow(0 10px 12px #0004)}
.slot.fxhot{outline:4px dashed var(--sun);outline-offset:4px}
.r.fxf{transform-box:fill-box;transform-origin:center;animation:fxfill .45s ease-out}
html.fxt *{transition:background-color .4s,color .4s,border-color .4s!important}
html:not([data-fx="0"]){transition:font-size .25s}
html:not([data-fx="0"]) .tile:hover .e{animation:fxwig .7s ease-in-out}
html:not([data-fx="0"]) .hint{animation:fxhint 1.1s ease-in-out infinite}
html:not([data-fx="0"]) #ci{animation:fxbr 8s ease-in-out infinite}
html:not([data-fx="0"]) #pb.run{background-image:repeating-linear-gradient(45deg,#fff4 0 10px,transparent 10px 20px);background-size:40px 40px;animation:fxstr .8s linear infinite}
html:not([data-fx="0"]) .bb{animation:fl linear forwards,fxsway ease-in-out}
html[data-fx="0"] #fxbar,html[data-fx="0"] #fxbg{display:none}
@media print{#fxbg,#fxl,#fxbar{display:none}}`;
document.head.appendChild(st);
const bar=document.createElement('div');bar.id='fxbar';document.body.appendChild(bar);


/* helpers */
const mk=(t,x,y,size)=>{const d=document.createElement('div');d.className='f';d.textContent=t;d.style.left=x+'px';d.style.top=y+'px';d.style.fontSize=size||'1.6rem';layer.appendChild(d);return d};
const pop=(el,s)=>{if(!el||!el.animate)return;if(getComputedStyle(el).display==='inline')el.style.display='inline-block';el.animate([{transform:'scale(1)'},{transform:'scale('+(s||1.25)+')'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'})};
const ctr=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
const haptic=p=>{try{if(S.vib!==false&&lvl()&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
const sn=(f,t0,d,type,v)=>{try{if(S.voice&&lvl())beep(f,t0,d,type||'sine',volume()*(v||.3))}catch(e){}};
const cheer=big=>(big?[523,659,784,1047,1319]:[659,784,1047]).forEach((f,i)=>sn(f,i*.09,.3,'triangle',.4));
function ripple(x,y){const r=document.createElement('div');r.className='rp';r.style.left=(x-30)+'px';r.style.top=(y-30)+'px';layer.appendChild(r);r.animate([{transform:'scale(0)',opacity:.5},{transform:'scale(3.5)',opacity:0}],{duration:550,easing:'ease-out'}).onfinish=()=>r.remove()}
function burst(x,y,n,E){E=E||['✨','⭐','💛','🩵'];for(let i=0;i<n;i++){const c=mk(E[i%E.length],x,y,(.9+R(.6))+'rem'),a=R(6.28),d=40+R(50),dx=Math.cos(a)*d,dy=Math.sin(a)*d;c.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1)`,opacity:1,offset:.6},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+24}px)) scale(.6)`,opacity:0}],{duration:600+R(400),easing:'ease-out'}).onfinish=()=>c.remove()}}
function confetti(n){if(!lvl()||Date.now()-lastC<1200)return;lastC=Date.now();const C=['#FFD166','#4FC1BE','#FF8F73','#8DA2FF','#7BDDA0','#D39BFF'];
  for(let i=0;i<n;i++){const d=document.createElement('div');d.className='cf';d.style.cssText=`left:${R(innerWidth)}px;top:-20px;background:${C[i%6]};width:${6+R(6)}px;height:${8+R(8)}px`;layer.appendChild(d);const sw=(R(2)-1)*90;
    d.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${sw}px,${innerHeight*.5}px) rotate(${R(540)}deg)`,opacity:1,offset:.6},{transform:`translate(${sw*1.4}px,${innerHeight+40}px) rotate(${R(900)}deg)`,opacity:0}],{duration:1800+R(1600),delay:R(500),easing:'ease-in',fill:'backwards'}).onfinish=()=>d.remove()}}
function toast(t,big){const d=document.createElement('div');d.className='tt'+(big?' bg':'');d.textContent=t;layer.appendChild(d);d.animate([{transform:'translate(-50%,-20px) scale(.8)',opacity:0},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.15},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.8},{transform:'translate(-50%,-10px) scale(.95)',opacity:0}],{duration:1900}).onfinish=()=>d.remove()}

/* stars: +1, number roll, streak, milestones */
const _star=star;
star=function(){_star.apply(this,arguments);try{onStar()}catch(e){}};
function onStar(){const L=lvl();if(!L)return;streak++;const n=S.stars,pill=Q('.pill');
  if(pill){const r=pill.getBoundingClientRect(),p=mk('+1',r.left+r.width/2,r.bottom,'1.2rem');p.style.fontWeight='700';p.style.color='var(--primary)';
    p.animate([{transform:'translate(-50%,0)',opacity:1},{transform:'translate(-50%,28px)',opacity:0}],{duration:900,delay:700,fill:'backwards'}).onfinish=()=>p.remove();
    const s=Q('#stars');if(s){s.style.display='inline-block';s.animate([{transform:'translateY(-60%)',opacity:0},{transform:'none',opacity:1}],{duration:350,delay:800,fill:'backwards'})}}
  if(n%10===0){toast('🏆 '+(en?'Level up!':'مستوى جديد!'),1);confetti(L>=2?90:40);cheer(1);haptic([60,40,60,40,120])}
  else if(n%5===0){toast('⭐ '+n);confetti(L>=2?40:16);cheer();haptic([40,30,40])}
  else if(streak>=3&&(streak===3||streak%5===0)){toast('🔥 ×'+streak);haptic([30,30,30])}
  else haptic(25)}

/* big wins from messages */
['#sch-msg','#mmsg','#tmsg'].forEach(s=>{const el=Q(s);if(el)new MutationObserver(()=>{if(lvl()&&/⭐/.test(el.textContent))confetti(lvl()>=2?70:30)}).observe(el,{childList:true,characterData:true,subtree:true})});

/* ripple + pop sound on press, drag highlight */
document.addEventListener('pointerdown',e=>{if(!lvl())return;const b=e.target.closest&&e.target.closest('button,.tile,.chip,.card,.pc');if(!b||b.disabled)return;
  ripple(e.clientX,e.clientY);
  if(b.matches('.tile,.btn,.icon,.chip,.back')){sn(620,0,.06,'sine',.15);sn(820,.05,.06,'sine',.12)}
  if(b.classList.contains('pc'))sn(440,0,.06,'sine',.2);
  if(b.closest('.steps')){const p=b.parentNode;window._fxs=[p,[...p.children].indexOf(b)]}},{capture:true,passive:true});
document.addEventListener('pointermove',e=>{if(!lvl()||!Q('.pc.dg'))return;document.querySelectorAll('.slot').forEach(s=>{const r=s.getBoundingClientRect();s.classList.toggle('fxhot',e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)})},true);
addEventListener('pointerup',()=>document.querySelectorAll('.slot.fxhot').forEach(s=>s.classList.remove('fxhot')),true);

/* answer feedback and per-activity effects (after the page's own click handlers) */
document.addEventListener('click',e=>{const L=lvl(),t=e.target;if(!L||!t.closest)return;
  const w=t.closest('.opt');if(w&&!w.classList.contains('good')&&w.disabled){streak=0;haptic([20,30,20])}
  const g=t.closest('.opt.good');
  if(g){const root=g.closest('#q-gen,#q-emo,#q-let,#q-num'),big=root&&root.querySelector('.big'),m=root&&root.querySelector('.msg');
    if(big)big.animate([{transform:'none'},{transform:'translateY(-18px) rotate(-6deg) scale(1.1)',offset:.3},{transform:'translateY(0) rotate(5deg)',offset:.55},{transform:'translateY(-8px)',offset:.8},{transform:'none'}],{duration:700});
    if(m)m.animate([{transform:'scale(.7)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.6},{transform:'none'}],{duration:400});
    const[x,y]=ctr(g);burst(x,y,L>=2?6:3)}
  const k=window._cur;
  if(window._fxs){const[p,i]=window._fxs;window._fxs=null;const box=p.isConnected?p:Q('main > section:not([hidden]) .steps'),c=box&&box.children[i];
    if(c&&c.getAttribute('aria-pressed')==='true'){c.animate([{transform:'scale(.92)'},{transform:'scale(1.05)'},{transform:'none'}],{duration:420,easing:'ease-out'});const[x,y]=ctr(c);burst(x,y,L>=2?5:2);sn(784,0,.12,'sine',.2)}}
  if(t.classList.contains('r')){t.classList.add('fxf');setTimeout(()=>t.classList.remove('fxf'),500);burst(e.clientX,e.clientY,3);sn(600+R(300),0,.1,'sine',.2)}
  const bb=t.closest('.bb');if(bb&&!bb._fx){bb._fx=1}
  if(k==='tct'){const p=t.closest('.pc');if(p)pop(p,1.3)}
  if(k==='tok'){const bs=[...document.querySelectorAll('#q-gen .icon[data-i]')],n=bs.filter(x=>x.textContent==='⭐').length;if(n){pop(bs[n-1],1.5);const[x,y]=ctr(bs[n-1]);burst(x,y,L>=2?6:3)}}
  if(k==='pec'&&t.closest('.opt')){const s=Q('#st'),a=s&&s.querySelectorAll('span[title]');if(a&&a.length)pop(a[a.length-1],1.5)}
  if(k==='dot'){const q=t.closest('[data-j]'),pl=Q('#pl');if(q&&pl&&(pl.getAttribute('points')||'').trim().split(/\s+/).length>+q.dataset.j){q.style.transformBox='fill-box';q.style.transformOrigin='center';q.animate([{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:400});const[x,y]=ctr(q);burst(x,y,L>=2?4:2)}}
});
/* bubble pop burst: runs before the page's own handler removes the bubble */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.bb');if(b&&lvl()){const[x,y]=ctr(b);burst(x,y,6,['💦','✨','🫧'])}},true);

/* memory cards, matched slots, new picture pop */
const mn=Q('main');
new MutationObserver(recs=>{const L=lvl();if(!L)return;recs.forEach(r=>{const t=r.target;
  if(r.attributeName==='data-o'&&t.classList.contains('card')){
    if(t.dataset.o){t.animate([{transform:'rotateY(90deg) scale(.9)'},{transform:'rotateY(0)'}],{duration:260,easing:'ease-out'});sn(700,0,.07,'triangle',.2)}
    else if(r.oldValue)t.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:280})}
  else if(r.attributeName==='class'&&t.classList.contains('ok')&&!(r.oldValue||'').split(' ').includes('ok')&&t.matches('.card,.slot')){
    const[x,y]=ctr(t);t.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'});burst(x,y,L>=2?6:3);sn(784,0,.15,'sine',.25);sn(1047,.08,.2,'sine',.2);haptic(20)}})
}).observe(mn,{subtree:true,attributes:true,attributeFilter:['data-o','class'],attributeOldValue:true});
const qg=Q('#q-gen');
new MutationObserver(recs=>{if(!lvl())return;recs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('big')&&n.parentNode!==qg&&n.animate)n.animate([{transform:'scale(.5) rotate(-8deg)',opacity:0},{transform:'scale(1.12) rotate(3deg)',opacity:1,offset:.65},{transform:'none'}],{duration:480,easing:'ease-out'})}))}).observe(qg,{childList:true,subtree:true});
const cn=document.body;
new MutationObserver(recs=>{if(!lvl())return;recs.forEach(r=>r.addedNodes.forEach(n=>{
  if(n.nodeType===1&&n.getAttribute&&n.getAttribute('role')==='alert'&&n.firstElementChild){n.firstElementChild.animate([{transform:'rotate(-14deg)'},{transform:'rotate(14deg)'}],{duration:180,iterations:Infinity,direction:'alternate'});confetti(lvl()>=2?90:40)}}))}).observe(cn,{childList:true});

/* timer: striped bar, last-10-seconds pulse */
const tm=Q('#tm'),pb=Q('#pb');
new MutationObserver(()=>{if(!lvl())return;const m=tm.textContent.match(/(\d+):(\d+)/);if(!m)return;const s=+m[1]*60+ +m[2];if(s>0&&s<=10){pop(tm,1.12);sn(s<=3?988:880,0,.08,'square',.1);haptic(12)}}).observe(tm,{childList:true,characterData:true,subtree:true});
new MutationObserver(()=>{const w=parseFloat(pb.style.width)||0;pb.classList.toggle('run',w>0&&w<100)}).observe(pb,{attributes:true,attributeFilter:['style']});

/* breathing: soft tone on each breath */
new MutationObserver(()=>{if(!lvl())return;const ci=Q('#ci'),bt=Q('#bt');if(!ci||!bt||!/\S/.test(bt.textContent)||bt.textContent.includes('⭐'))return;const up=/1\.8/.test(ci.style.transform);sn(up?330:262,0,1.6,'sine',.12);haptic(up?[40]:[20])}).observe(qg,{subtree:true,characterData:true,childList:true});

/* settings panel: slide-up and dim */
const set=Q('#set'),dim=document.createElement('div');dim.style.cssText='position:fixed;inset:0;z-index:8;background:#0006;pointer-events:none;display:none';document.body.appendChild(dim);
new MutationObserver(()=>{if(set.hidden){dim.style.display='none';return}if(!lvl())return;dim.style.display='block';dim.animate([{opacity:0},{opacity:1}],{duration:250});set.animate([{transform:'translateY(40px)',opacity:0},{transform:'none',opacity:1}],{duration:280,easing:'ease-out'})}).observe(set,{attributes:true,attributeFilter:['hidden']});
const tt=()=>{if(!lvl())return;document.documentElement.classList.add('fxt');setTimeout(()=>document.documentElement.classList.remove('fxt'),500)};
['#o-hc','#o-dys'].forEach(s=>Q(s).addEventListener('change',tt));
Q('#vw').insertAdjacentHTML('beforebegin',`<label class='opt-row'><span>${en?'Touch vibration':'اهتزاز اللمس'}</span><input type='checkbox' id='o-vib'></label>`);
Q('#o-vib').checked=S.vib!==false;Q('#o-vib').onchange=e=>{S.vib=e.target.checked;save();haptic(30)};

/* reading button pulse, header shadow, logo wiggle */
const _sp=speak;speak=function(){const r=_sp.apply(this,arguments);try{if(lvl()){const b=Q('main > section:not([hidden]) .read');if(b)b.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:600,iterations:2})}}catch(e){}return r};
addEventListener('scroll',()=>{const h=Q('header');if(h)h.classList.toggle('fxs',scrollY>6&&lvl()>0)},{passive:true});

/* navigation: progress sweep and heading stagger */
const _show2=show;
show=function(id){streak=0;_show2.apply(this,arguments);try{const L=lvl();if(!L)return;bar.animate([{transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.7},{transform:'scaleX(1)',opacity:0}],{duration:550,easing:'ease-out'});
  if(L>=2&&id==='home')Array.from(document.querySelectorAll('#home .ch')).slice(0,14).forEach((h,i)=>h.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:340,delay:i*60,easing:'ease-out',fill:'backwards'}))}catch(e){}};

const _ap=apply;apply=function(){_ap.apply(this,arguments)};
})();

/* ===== تحسين الرسم والتلوين + ملصقاتي ومشاهدي ===== */
const EN_=LANG==='en';
(function(){const s=document.createElement('style');s.textContent=`.ol{stroke-linecap:round;stroke-linejoin:round}.gth{display:block;width:84px;height:84px;margin:0 auto .3rem;background:#fff;border-radius:12px}.gth .r{fill:none;stroke:#222;stroke-width:4}#scn span{transition:none}`;document.head.appendChild(s)})();
SV.length=0;
[
['🐱',['قطة','Cat'],`<path class='r' d='M50,80 L45,30 L80,55 Q100,48 120,55 L155,30 L150,80 Q158,122 100,128 Q42,122 50,80Z'/><circle class='r' cx='78' cy='82' r='8'/><circle class='r' cx='122' cy='82' r='8'/><path class='r' d='M94,98 L106,98 L100,106Z'/><path class='r' d='M100,106 Q92,116 84,110 M100,106 Q108,116 116,110'/><path class='r' d='M60,100 L25,95 M60,108 L25,115 M140,100 L175,95 M140,108 L175,115'/><path class='r' d='M62,125 Q40,175 70,185 H130 Q160,175 138,125'/><path class='r' d='M138,160 Q185,150 175,115 Q170,140 140,150'/>`],
['🦋',['فراشة','Butterfly'],`<path class='r' d='M100,95 C70,40 20,40 30,90 C35,115 70,115 100,100Z'/><path class='r' d='M100,95 C130,40 180,40 170,90 C165,115 130,115 100,100Z'/><path class='r' d='M100,105 C70,110 40,130 55,165 C75,185 95,150 100,115Z'/><path class='r' d='M100,105 C130,110 160,130 145,165 C125,185 105,150 100,115Z'/><rect class='r' x='95' y='70' width='10' height='90' rx='5'/><path class='r' d='M97,70 Q85,40 70,35 M103,70 Q115,40 130,35'/><circle class='r' cx='55' cy='72' r='12'/><circle class='r' cx='145' cy='72' r='12'/><circle class='r' cx='62' cy='150' r='8'/><circle class='r' cx='138' cy='150' r='8'/>`],
['🐟',['سمكة','Fish'],`<path class='r' d='M30,100 Q80,40 140,100 Q80,160 30,100Z'/><path class='r' d='M138,100 L180,65 Q170,100 180,135Z'/><path class='r' d='M75,62 Q95,35 115,70'/><path class='r' d='M85,138 Q95,160 112,132'/><circle class='r' cx='55' cy='95' r='7'/><path class='r' d='M80,85 Q90,100 80,115 M100,80 Q112,100 100,120'/><circle class='r' cx='35' cy='60' r='6'/><circle class='r' cx='22' cy='42' r='4'/><path class='r' d='M10,178 q12,-12 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0'/>`],
['🏠',['بيت','House'],`<rect class='r' x='45' y='95' width='100' height='80'/><path class='r' d='M35,98 L95,45 L155,98Z'/><rect class='r' x='122' y='55' width='16' height='30'/><rect class='r' x='82' y='125' width='26' height='50' rx='3'/><circle class='r' cx='102' cy='152' r='2.5'/><rect class='r' x='55' y='110' width='22' height='22'/><rect class='r' x='115' y='110' width='22' height='22'/><path class='r' d='M66,110 V132 M55,121 H77 M126,110 V132 M115,121 H137'/><circle class='r' cx='172' cy='38' r='14'/><path class='r' d='M172,12 V6 M172,64 V70 M146,38 H140 M198,38 H192 M154,20 L150,16 M190,20 L194,16'/><path class='r' d='M10,175 H190'/>`],
['🌼',['زهرة','Flower'],`<ellipse class='r' cx='100' cy='58' rx='16' ry='26'/><ellipse class='r' cx='100' cy='58' rx='16' ry='26' transform='rotate(60 100 90)'/><ellipse class='r' cx='100' cy='58' rx='16' ry='26' transform='rotate(120 100 90)'/><ellipse class='r' cx='100' cy='58' rx='16' ry='26' transform='rotate(180 100 90)'/><ellipse class='r' cx='100' cy='58' rx='16' ry='26' transform='rotate(240 100 90)'/><ellipse class='r' cx='100' cy='58' rx='16' ry='26' transform='rotate(300 100 90)'/><circle class='r' cx='100' cy='90' r='14'/><path class='r' d='M97,150 Q92,170 98,190 M103,150 Q108,170 102,190'/><path class='r' d='M99,170 Q70,170 62,148 Q90,148 99,170Z'/><path class='r' d='M101,165 Q130,165 138,143 Q110,143 101,165Z'/>`],
['🚀',['صاروخ','Rocket'],`<path class='r' d='M100,20 Q135,55 130,120 H70 Q65,55 100,20Z'/><circle class='r' cx='100' cy='70' r='14'/><path class='r' d='M70,100 L45,135 L70,130Z'/><path class='r' d='M130,100 L155,135 L130,130Z'/><path class='r' d='M80,120 H120 L112,135 H88Z'/><path class='r' d='M88,135 Q100,190 112,135'/><path class='r' d='M25,40 l3,7 7,3 -7,3 -3,7 -3,-7 -7,-3 7,-3z'/><path class='r' d='M165,60 l3,7 7,3 -7,3 -3,7 -3,-7 -7,-3 7,-3z'/><path class='r' d='M160,160 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2z'/>`],
['🚗',['سيارة','Car'],`<path class='r' d='M20,130 V112 Q20,100 35,98 L60,70 Q65,65 75,65 H130 Q140,65 148,72 L168,98 Q182,102 182,115 V130Z'/><path class='r' d='M68,98 L82,74 H102 V98Z'/><path class='r' d='M110,74 H130 L148,98 H110Z'/><circle class='r' cx='55' cy='135' r='20'/><circle class='r' cx='55' cy='135' r='8'/><circle class='r' cx='148' cy='135' r='20'/><circle class='r' cx='148' cy='135' r='8'/><circle class='r' cx='172' cy='112' r='5'/>`],
['🌈',['قوس قزح','Rainbow'],`<path class='r' d='M20,140 A80,80 0 0 1 180,140'/><path class='r' d='M36,140 A64,64 0 0 1 164,140'/><path class='r' d='M52,140 A48,48 0 0 1 148,140'/><path class='r' d='M68,140 A32,32 0 0 1 132,140'/><path class='r' d='M20,140 H68 M132,140 H180'/><path class='r' d='M8,150 Q8,130 28,132 Q34,114 56,122 Q76,118 80,140 Q92,145 86,158 H16 Q4,158 8,150Z'/><path class='r' d='M192,150 Q192,130 172,132 Q166,114 144,122 Q124,118 120,140 Q108,145 114,158 H184 Q196,158 192,150Z'/>`],
['🍦',['آيس كريم','Ice cream'],`<path class='r' d='M60,100 L100,185 L140,100Z'/><path class='r' d='M72,125 H128 M82,145 H118 M75,100 L110,170 M125,100 L90,170'/><path class='r' d='M55,100 Q55,80 75,78 H125 Q145,80 145,100 Q130,108 115,100 Q100,110 85,100 Q70,108 55,100Z'/><path class='r' d='M68,78 Q62,45 100,42 Q138,45 132,78Z'/><circle class='r' cx='100' cy='32' r='9'/><path class='r' d='M100,23 Q104,12 114,10'/>`],
['🌳',['شجرة','Tree'],`<path class='r' d='M88,185 L92,120 H108 L112,185Z'/><path class='r' d='M100,25 Q140,15 150,50 Q185,60 165,95 Q175,125 135,125 H65 Q25,125 35,95 Q15,60 50,50 Q60,15 100,25Z'/><circle class='r' cx='85' cy='60' r='10'/><circle class='r' cx='125' cy='85' r='10'/><circle class='r' cx='70' cy='100' r='10'/><path class='r' d='M10,185 H190'/>`],
['⛵',['قارب','Boat'],`<path class='r' d='M30,130 H170 L150,165 H50Z'/><path class='r' d='M100,128 V30'/><path class='r' d='M104,35 L160,115 H104Z'/><path class='r' d='M96,50 L50,115 H96Z'/><path class='r' d='M100,30 L120,38 L100,46'/><circle class='r' cx='35' cy='45' r='14'/><path class='r' d='M15,185 q12,-12 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0'/>`]
].forEach(([e,n,s])=>SV.push([e,EN_?n[1]:n[0],s]));

gal=function(){const b=$('#q-gen');
  b.innerHTML=`<p class='sub'>${EN_?'Pick a picture to color':'اختر رسمة لتلوّنها'}</p><div class='opts'>${SV.map((s,i)=>`<button class='opt' data-i='${i}' aria-label='${s[1]}'><svg class='ol gth' viewBox='0 0 200 200'>${s[2]}</svg>${s[1]}</button>`).join('')}<button class='opt' data-i='f'><span class='ic'>✏️</span>${EN_?'Free drawing':'رسم حر'}</button></div>`;
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>colr(x.dataset.i==='f'?-1:+x.dataset.i))};
starters.pnt=gal;

colr=function(i){const b=$('#q-gen'),free=i<0,cols=['#E53935','#FB8C00','#FDD835','#43A047','#26A69A','#1E88E5','#8E24AA','#EC407A','#8D6E63','#212121','#FFFFFF'],sz=[10,22,40,70],U=[];
  let c=cols[0],w=22,d=false,hue=0,lx=0,ly=0;
  const T=EN_?{u:'Undo',c:'Clear',o:'Another',s:'Save picture',d:'Done ⭐',e:'Eraser',r:'Rainbow brush',k:'Color',z:'Brush size'}:{u:'تراجع',c:'مسح',o:'رسمة أخرى',s:'حفظ الصورة',d:'انتهيت ⭐',e:'ممحاة',r:'فرشاة قوس قزح',k:'لون',z:'حجم الفرشاة'};
  b.innerHTML=`<div class='row' id='pal'>${cols.map((x,j)=>`<button class='sw${j?'':' on'}' style='background:${x}' data-c='${x}' aria-label='${T.k}'></button>`).join('')}<button class='sw' data-c='rainbow' style='background:conic-gradient(red,orange,yellow,green,blue,violet,red)' aria-label='${T.r}'></button><button class='sw' data-c='erase' style='background:#fff;font-size:1.3rem' aria-label='${T.e}'>🧽</button></div><div class='row' id='szs' style='margin-top:.6rem'>${sz.map(s=>`<button class='icon' data-w='${s}' aria-label='${T.z}' style='${s===22?'border-color:var(--primary)':''}'><span style='display:inline-block;width:${s/3+6}px;height:${s/3+6}px;border-radius:50%;background:var(--ink)'></span></button>`).join('')}</div><div class='cvw'><canvas id='cv' width='600' height='600'></canvas>${free?'':`<svg class='ol' viewBox='0 0 200 200'>${SV[i][2]}</svg>`}</div><div class='row'><button class='btn alt' id='un'>↩️ ${T.u}</button><button class='btn alt' id='cl'>${T.c}</button><button class='btn alt' id='bk'>${T.o}</button><button class='btn alt' id='sv'>💾 ${T.s}</button><button class='btn' id='dn'>${T.d}</button></div>`;
  const cv=$('#cv'),g=cv.getContext('2d');g.lineCap='round';g.lineJoin='round';
  const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  const seg=(x,y)=>{g.globalCompositeOperation=c==='erase'?'destination-out':'source-over';g.strokeStyle=c==='rainbow'?`hsl(${hue=(hue+5)%360},85%,55%)`:c;g.lineWidth=w;g.beginPath();g.moveTo(lx,ly);g.lineTo(x,y);g.stroke();lx=x;ly=y};
  const snap=()=>{if(U.length>9)U.shift();U.push(g.getImageData(0,0,600,600))};
  $('#pal').onclick=e=>{const k=e.target.closest('[data-c]');if(k){c=k.dataset.c;b.querySelectorAll('.sw').forEach(s=>s.classList.toggle('on',s===k))}};
  $('#szs').onclick=e=>{const k=e.target.closest('[data-w]');if(k){w=+k.dataset.w;b.querySelectorAll('[data-w]').forEach(s=>s.style.borderColor=s===k?'var(--primary)':'')}};
  cv.onpointerdown=e=>{d=true;snap();const p=xy(e);lx=p[0];ly=p[1];seg(lx+.1,ly);cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!d)return;const p=xy(e);seg(p[0],p[1])};
  cv.onpointerup=cv.onpointercancel=()=>d=false;
  $('#un').onclick=()=>{const s=U.pop();if(s){g.globalCompositeOperation='source-over';g.putImageData(s,0,0)}};
  $('#cl').onclick=()=>{snap();g.clearRect(0,0,600,600)};
  $('#bk').onclick=gal;
  $('#dn').onclick=()=>{star();chime('ok');gal()};
  $('#sv').onclick=()=>{const o=document.createElement('canvas');o.width=o.height=600;const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,600,600);x.drawImage(cv,0,0);
    const fin=()=>o.toBlob(bl=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='my-drawing.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});
    if(free)return fin();
    const im=new Image();im.onload=()=>{x.drawImage(im,0,0,600,600);fin()};im.onerror=fin;
    im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='600' height='600'><g fill='none' stroke='#222' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'>${SV[i][2]}</g></svg>`)}};

/* ملصقاتي ومشاهدي: ركّب مشهدك بالملصقات */
const SCN=[
['🌳',['الحديقة','Garden'],'linear-gradient(#bde6ff 0 58%,#8fd18a 58%)',[['🌳','شجرة','Tree'],['🌸','زهرة','Flower'],['🦋','فراشة','Butterfly'],['🐝','نحلة','Bee'],['🐶','كلب','Dog'],['🐱','قطة','Cat'],['☀️','شمس','Sun'],['☁️','غيمة','Cloud'],['🏠','بيت','House']]],
['🌊',['البحر','Sea'],'linear-gradient(#bfeaff 0 25%,#4fb6e8 25%)',[['🐟','سمكة','Fish'],['🐠','سمكة ملوّنة','Tropical fish'],['🐙','أخطبوط','Octopus'],['🐢','سلحفاة','Turtle'],['🦀','سرطان','Crab'],['⛵','قارب','Boat'],['🐳','حوت','Whale'],['🐚','صدفة','Shell'],['☀️','شمس','Sun']]],
['🚜',['المزرعة','Farm'],'linear-gradient(#cdeeff 0 55%,#c8e27a 55%)',[['🐄','بقرة','Cow'],['🐑','خروف','Sheep'],['🐔','دجاجة','Chicken'],['🐴','حصان','Horse'],['🐖','خنزير','Pig'],['🚜','جرّار','Tractor'],['🌻','عبّاد الشمس','Sunflower'],['🏡','بيت','House'],['☀️','شمس','Sun']]],
['🚀',['الفضاء','Space'],'linear-gradient(#0b1a3a,#2a1a5e)',[['🚀','صاروخ','Rocket'],['🌙','قمر','Moon'],['⭐','نجمة','Star'],['🪐','كوكب','Planet'],['👽','فضائي','Alien'],['🛸','طبق طائر','UFO'],['☄️','مذنّب','Comet'],['🌍','الأرض','Earth']]]
];
starters.stk=()=>{const b=$('#q-gen');let sc=0,cur=0,P=[],note='';
  const T=EN_?{u:'Undo',c:'Clear',d:'Done ⭐',h:'Pick a sticker, then tap the scene'}:{u:'تراجع',c:'مسح',d:'انتهيت ⭐',h:'اختر ملصقاً ثم المس المشهد'};
  const draw=()=>{const Z=SCN[sc];
    b.innerHTML=`<div class='row' id='scs'>${SCN.map((s,i)=>`<button class='btn${i===sc?'':' alt'}' data-s='${i}'>${s[0]} ${EN_?s[1][1]:s[1][0]}</button>`).join('')}</div><p class='sub' style='margin-top:.8rem'>${T.h}</p><div id='scn' style='position:relative;height:min(62vw,380px);margin:.6rem 0;border-radius:20px;border:3px solid var(--line);overflow:hidden;background:${Z[2]};touch-action:manipulation;cursor:copy'>${P.map(p=>`<span style='position:absolute;left:${p[0]}%;top:${p[1]}%;font-size:${p[3]}rem;line-height:1;transform:translate(-50%,-50%) rotate(${p[4]}deg);pointer-events:none'>${p[2]}</span>`).join('')}</div><div class='row' id='trs'>${Z[3].map((s,i)=>`<button class='icon' data-t='${i}' aria-label='${EN_?s[2]:s[1]}' style='font-size:2rem;min-width:64px;min-height:64px${i===cur?';border-color:var(--primary);background:var(--sun)':''}'>${s[0]}</button>`).join('')}</div><p class='msg' id='sm2'>${note}</p><div class='row'><button class='btn alt' id='su'>↩️ ${T.u}</button><button class='btn alt' id='sx'>${T.c}</button><button class='btn' id='sd'>${T.d}</button></div>`;
    b.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{sc=+x.dataset.s;cur=0;P=[];note='';draw()});
    b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{cur=+x.dataset.t;const s=Z[3][cur];note=s[0]+' '+(EN_?s[2]:s[1]);draw()});
    $('#scn').onclick=e=>{if(P.length>=40)return;const r=e.currentTarget.getBoundingClientRect(),x=+((e.clientX-r.left)/r.width*100).toFixed(1),y=+((e.clientY-r.top)/r.height*100).toFixed(1),s=Z[3][cur];
      P.push([x,y,s[0],(1.8+y/100*2.4).toFixed(2),Math.round(Math.random()*20-10)]);note=s[0]+' '+(EN_?s[2]:s[1]);chime('ok');draw();
      const l=$('#scn').lastElementChild;if(l&&l.animate&&!S.calm)l.animate([{transform:l.style.transform+' scale(.3)',opacity:0},{transform:l.style.transform+' scale(1.25)',opacity:1,offset:.6},{transform:l.style.transform}],{duration:350,easing:'ease-out'})};
    $('#su').onclick=()=>{P.pop();note='';draw()};
    $('#sx').onclick=()=>{P=[];note='';draw()};
    $('#sd').onclick=()=>{star();chime('ok');P=[];note='';draw()}};
  draw()};
acts.push({id:'stk',e:'🖼️',t:EN_?'My Scenes':'ملصقاتي ومشاهدي',d:EN_?'Build a scene with stickers':'ركّب مشهدك بالملصقات'});
CAT[4][1].push('stk');homeCats();

apply();

