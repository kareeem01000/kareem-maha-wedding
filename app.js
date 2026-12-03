'use strict';
/* Kareem & Maha wedding invitation. Static site, no build step, no backend (phase 1). */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('km_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('km_'+k,JSON.stringify(v))}catch(e){}}};
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function toast(t){$$('.toast').forEach(x=>x.remove());const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2500)}

/* ---------- config (editable from admin; saved on this device; export/import JSON) ---------- */
const DEFAULTS={
 groom:'كريم',bride:'مها',date:'2027-03-13',time:'',timeNote:'الميعاد بالظبط هيتأكد قريب',
 venueName:'قاعة اللؤلؤة',venueCity:'الوادي الجديد',address:'',lat:'',lng:'',
 rsvpPhone:'',animations:true,hidden:[],guests:[],
 texts:{
  letterK:'[رسالة كريم لمها: تتكتب من لوحة الإدارة]',
  letterM:'[رسالة مها: هي اللي تكتبها من لوحة الإدارة]',
  future:'[خطاب كريم بعد عشر سنين: يتكتب من لوحة الإدارة]',
  novel:'كان يا مكان، في شتا حلو، قلبين اتقابلوا واتفقوا يكملوا الحكاية مع بعض.\n[كمّل الحكاية من لوحة الإدارة]\nوفي ١٣ مارس ٢٠٢٧ بدأت الحكاية الرسمية.',
  winter:'مها بتحب الشتا، فالحكاية كلها لابسة شتا.\n[أضف تفاصيل قصتكم الشتوية من لوحة الإدارة]',
  secret:'[الرسالة السرية: تتكتب من لوحة الإدارة]',
  dict:'شتا = موسم مها المفضل\nفرح = ١٣ مارس ٢٠٢٧\n[أضف كلماتكم الخاصة، سطر لكل كلمة: كلمة = معناها]',
  metro:'اللقاء\nأول مرة\nالخطوبة\nالفرح'},
 secretPass:'maha'
};
let CFG=Object.assign({},DEFAULTS,LS.get('cfg',{}));CFG.texts=Object.assign({},DEFAULTS.texts,CFG.texts||{});
const saveCfg=()=>LS.set('cfg',CFG);
const params=new URLSearchParams(location.search);
const GUEST={name:(params.get('g')||'').slice(0,60),msg:(params.get('m')||'').slice(0,300),code:(params.get('c')||'').slice(0,20)};
const WEDDING=()=>new Date(CFG.date+'T'+(CFG.time||'18:00')+':00');
const dateAr='السبت ١٣ مارس ٢٠٢٧';
const timeLine=()=>CFG.time?('الساعة '+AR(CFG.time)):CFG.timeNote;
const venueLine=()=>CFG.venueName+(CFG.venueCity?'، '+CFG.venueCity:'');
const hide=id=>CFG.hidden.includes(id);
let ZW='';
const setZW=()=>{ZW=esc(CFG.groom)+' &amp; '+esc(CFG.bride)};setZW();

/* ---------- time of day atmosphere (#81, #63) ---------- */
function tod(){const h=new Date().getHours();return h>=5&&h<8?'dawn':h>=8&&h<17?'day':h>=17&&h<20?'dusk':'night'}
const TODAR={dawn:'فجر',day:'نهار',dusk:'غروب',night:'ليل'};
function applyTod(){document.body.dataset.tod=tod()}
applyTod();setInterval(applyTod,600000);

/* ---------- snow (#3) ---------- */
(function snow(){const c=$('#snow'),x=c.getContext('2d');let W,H,fl=[];
 const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight;fl=Array.from({length:Math.min(110,Math.floor(W/9))},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.4+.6,v:Math.random()*.8+.3,d:Math.random()*6}))};
 addEventListener('resize',rs);rs();let t=0;
 (function loop(){requestAnimationFrame(loop);if(!CFG.animations||document.body.classList.contains('noanim')){x.clearRect(0,0,W,H);return}
  t+=.01;x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.85)';
  fl.forEach(f=>{f.y+=f.v;f.x+=Math.sin(t+f.d)*.4;if(f.y>H){f.y=-5;f.x=Math.random()*W}x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()})})();
})();
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.body.classList.add('noanim');

/* ---------- layout ---------- */
const visits=LS.get('visits',0)+1;LS.set('visits',visits);
const returning=visits>1;
function who(){return GUEST.name?esc(GUEST.name):''}
function render(){
 $('#app').innerHTML=`
 <div id="envelope">
  <div class="en">KAREEM &amp; MAHA</div>
  <div class="env" id="env"><div class="card-in">${ZW}</div><div class="flap"></div><div class="seal" id="seal" role="button" tabindex="0" aria-label="اكسر الختم">ك&amp;م</div></div>
  <div class="lead" id="envHint" style="text-align:center">${GUEST.name?'دعوة خاصة لـ '+who()+'<br>':''}اضغط على الختم علشان تفتح الدعوة</div>
 </div>
 <div id="nav"><button class="btn sm ghost" id="menu" aria-label="القائمة">☰ القائمة</button><div class="logo">ك &amp; م</div></div>
 <div id="drawer"><a href="#top">الافتتاحية</a><a href="#cd">العد التنازلي</a><a href="#story">الحكاية</a><a href="#details">تفاصيل الفرح</a><a href="#rsvp">تأكيد الحضور</a><a href="#exp">كل التجارب</a><a href="#wishes">دفتر التهاني</a><a href="#ending">النهاية</a><a href="#" id="adminLink">لوحة الإدارة</a></div>
 <main id="top">
 <section class="hero"><div class="en">THE WEDDING OF</div>
  <h1 class="names">${ZW}</h1>
  <div class="date">${dateAr} · MARCH 13, 2027</div>
  <div id="welcome" class="lead"></div>
  <div class="en" style="margin-top:20px">One story. One night. A lifetime together.</div></section>
 <section id="cd" class="reveal"><h2 class="sec-title">العد التنازلي</h2><div class="cd glass" id="cdbox"></div></section>
 <section id="story" class="reveal"><h2 class="sec-title">الحكاية</h2><p class="sec-sub">انزل واحدة واحدة</p><div id="chapters"></div></section>
 <section id="details" class="reveal"><h2 class="sec-title">تفاصيل الفرح</h2><div class="glass lead" id="detbox"></div></section>
 <section id="rsvp" class="reveal"><h2 class="sec-title">تأكيد الحضور</h2><div class="glass" id="rsvpbox"></div></section>
 <section id="exp" class="reveal"><h2 class="sec-title">عالم التجارب</h2><p class="sec-sub">١٠٠ فكرة في سبع مناطق. كل بطاقة عليها حالتها بصراحة.</p><div class="zones" id="zones"></div><div class="grid" id="grid"></div><p class="note" id="stat"></p></section>
 <section id="wishes" class="reveal"><h2 class="sec-title">دفتر التهاني</h2><div class="glass" id="wishbox"></div></section>
 <section id="ending" class="reveal" style="text-align:center"><h2 class="sec-title">أنا شاهد على البداية</h2><p class="lead">كل واحد حضر هو جزء من الحكاية.</p><button class="btn" data-open="100">كن شاهد</button></section>
 </main>
 <footer><div class="en">KAREEM &amp; MAHA · 13.03.2027</div><p>${esc(venueLine())}</p></footer>
 <div class="modal" id="modal"><button class="btn sm close" id="mclose">إغلاق ✕</button><div class="box" id="mbox"></div></div>`;
 wire();
}
function wire(){
 const open=()=>{const e=$('#env');if(e.classList.contains('opened'))return;$('#seal').classList.add('broken');setTimeout(()=>e.classList.add('opened'),400);setTimeout(()=>$('#envelope').classList.add('open'),1700);setTimeout(()=>{$('#envelope').style.display='none'},3000);LS.set('opened',1)};
 window.__openEnv=open;['click','touchend'].forEach(ev=>{$('#env').addEventListener(ev,function(e){if(ev==='touchend')e.preventDefault();open()})});setTimeout(()=>{if($('#envelope').style.display!=='none'){try{open()}catch(x){$('#envelope').style.display='none'}}},12000);$('#seal').onclick=null;$('#seal').onkeydown=e=>{if(e.key==='Enter'||e.key===' ')open()};
 $('#menu').onclick=()=>$('#drawer').classList.toggle('show');
 $$('#drawer a').forEach(a=>a.onclick=e=>{$('#drawer').classList.remove('show');if(a.id==='adminLink'){e.preventDefault();adminGate()}});
 $('#mclose').onclick=closeModal;
 document.addEventListener('click',e=>{const t=e.target.closest('[data-open]');if(t)openExp(+t.dataset.open)});
 [welcome,countdownLoop,chapters,details,rsvp,gallery,wishes].forEach(f=>{try{f()}catch(x){window.onerror&&window.onerror(f.name+': '+x.message)}});
 try{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in')}),{threshold:.01});$$('.reveal').forEach(e=>io.observe(e))}catch(x){$$('.reveal').forEach(e=>e.classList.add('in'))}setTimeout(()=>$$('.reveal').forEach(e=>e.classList.add('in')),4000);
}
function welcome(){
 let h='';
 if(GUEST.name)h+=`أهلاً يا <b>${who()}</b>! ${returning?'نورتنا تاني (زيارة رقم '+AR(visits)+').':'نورت دعوتنا.'}`;
 else h+=returning?'أهلاً بعودتك.':'';
 if(GUEST.msg)h+=`<div class="glass" style="margin-top:12px">${esc(GUEST.msg)}</div>`;
 if(GUEST.name&&GUEST.code)h+=`<div style="margin-top:12px"><button class="btn sm" data-open="90">كود دخولك (QR)</button></div>`;
 $('#welcome').innerHTML=h;
}
function countdownLoop(){
 const b=$('#cdbox');const draw=()=>{let d=WEDDING()-new Date();if(d<0)d=0;const s=Math.floor(d/1000);
  const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60],l=['يوم','ساعة','دقيقة','ثانية'];
  b.innerHTML=v.map((n,i)=>`<div><b>${AR(n)}</b><span>${l[i]}</span></div>`).join('')};
 draw();setInterval(draw,1000)
}
function chapters(){
 const ch=[['١','كان يا مكان',CFG.texts.novel.split('\n')[0]],['٢','شتا مها',CFG.texts.winter.split('\n')[0]],['٣','١٣ مارس ٢٠٢٧','وبدأت الحكاية الرسمية. تعالوا نفرح سوا.']];
 $('#chapters').innerHTML=ch.map(c=>`<div class="glass reveal" style="margin-bottom:18px"><div class="en">CHAPTER ${c[0]}</div><h3 style="font-size:28px;color:var(--gold2)">${c[1]}</h3><p class="lead">${esc(c[2])}</p></div>`).join('');
 $$('#chapters .reveal').forEach(e=>new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){e.classList.add('in');o.disconnect()}}),{threshold:.2}).observe(e))
}
function details(){
 $('#detbox').innerHTML=`<p>📅 ${dateAr}</p><p>🕰 ${esc(timeLine())}</p><p>📍 ${esc(venueLine())}${CFG.address?'<br>'+esc(CFG.address):''}</p>
 <p><button class="btn sm" id="cal">أضف للتقويم</button> <button class="btn sm ghost" id="nav2">الاتجاهات</button></p>`;
 $('#cal').onclick=addCal;$('#nav2').onclick=openMap;
}
function openMap(){const q=CFG.lat&&CFG.lng?CFG.lat+','+CFG.lng:encodeURIComponent(CFG.venueName+' '+CFG.venueCity);window.open('https://www.google.com/maps/search/?api=1&query='+q,'_blank','noopener')}
function addCal(){ // #94
 const d=CFG.date.replace(/-/g,'');const t=(CFG.time||'18:00').replace(':','')+'00';
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//km//wedding//AR','BEGIN:VEVENT','UID:km-wedding-20270313@invite','DTSTAMP:20261203T000000Z','DTSTART;TZID=Africa/Cairo:'+d+'T'+t,'SUMMARY:فرح كريم ومها','LOCATION:'+(CFG.venueName+' '+CFG.venueCity+' '+CFG.address).trim(),'DESCRIPTION:'+(CFG.time?'':'الميعاد لسه هيتأكد'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='kareem-maha-wedding.ics';a.click();
}
/* ---------- RSVP (#14): saved on this device and sent by WhatsApp. No server in phase 1. ---------- */
function rsvp(){
 const prev=LS.get('myrsvp',null);
 $('#rsvpbox').innerHTML=`<label>الاسم</label><input id="rn" value="${esc(GUEST.name||(prev&&prev.name)||'')}"><label>عدد الحضور</label><input id="rc" type="number" min="1" max="10" value="${prev?prev.n:1}">
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="yes">هحضر إن شاء الله</button><button class="btn ghost" id="no">للأسف مش هقدر</button></div>
 <p class="note" id="rnote">${prev?'ردك المسجل: '+(prev.yes?'هحضر':'مش هقدر'):''}${CFG.rsvpPhone?'':'<br>رقم استقبال الردود لسه متحددش، فالرد بيتحفظ على جهازك وبيتنسخ تبعته بنفسك.'}</p>`;
 const send=yes=>{const name=$('#rn').value.trim(),n=+$('#rc').value||1;if(!name)return toast('اكتب اسمك');
  const r={name,n,yes,code:GUEST.code,at:Date.now()};LS.set('myrsvp',r);const all=LS.get('rsvps',[]);all.push(r);LS.set('rsvps',all);
  const text=`${yes?'هحضر':'مش هقدر أحضر'} فرح كريم ومها. الاسم: ${name}${yes?'، العدد: '+n:''}`;
  if(CFG.rsvpPhone)window.open('https://wa.me/'+CFG.rsvpPhone.replace(/\D/g,'')+'?text='+encodeURIComponent(text),'_blank','noopener');
  else{try{navigator.clipboard.writeText(text)}catch(e){}toast('اتسجل على جهازك واتنسخ الرد')}
  $('#rnote').textContent='ردك المسجل: '+(yes?'هحضر':'مش هقدر');if(yes)toast('نورتنا!')};
 $('#yes').onclick=()=>send(true);$('#no').onclick=()=>send(false);
}
function wishes(){ // #87 #88 local only
 $('#wishbox').innerHTML=`<label>اكتب تهنئة</label><input id="wn" placeholder="اسمك" value="${esc(GUEST.name)}"><textarea id="wt" rows="3" placeholder="تهنئتك"></textarea><button class="btn" id="wadd">أضف</button>
 <div id="wl" style="margin-top:14px"></div><p class="note">التهاني بتتحفظ على جهازك بس لحد ما يتربط سيرفر مشترك.</p>`;
 const draw=()=>{$('#wl').innerHTML=LS.get('wishes',[]).slice(-20).reverse().map(w=>`<div class="glass" style="margin-bottom:8px"><b>${esc(w.n)}</b><br>${esc(w.t)}</div>`).join('')};draw();
 $('#wadd').onclick=()=>{const n=$('#wn').value.trim(),t=$('#wt').value.trim();if(!t)return;const a=LS.get('wishes',[]);a.push({n:n||'ضيف',t,at:Date.now()});LS.set('wishes',a);$('#wt').value='';draw();toast('شكراً!')}
}
/* ---------- gallery ---------- */
let curZone='ALL';
function gallery(){
 const z=['ALL',...Object.keys(ZONES)];
 $('#zones').innerHTML=z.map(k=>`<button class="${k===curZone?'on':''}" data-z="${k}">${k==='ALL'?'الكل':ZONES[k]}</button>`).join('');
 $$('#zones button').forEach(b=>b.onclick=()=>{curZone=b.dataset.z;gallery()});
 const items=FEATURES.filter(f=>!hide(f.id)&&(curZone==='ALL'||f.z===curZone));
 const BL={done:'شغال',partial:'شغال بحدود',todo:'لسه'};
 $('#grid').innerHTML=items.map(f=>{const ok=f.s!=='todo'&&REN[f.id];return `<button class="fcard ${ok?'':'todo'}" ${ok?`data-open="${f.id}"`:'disabled'}><i>${AR(f.id)}</i><span>${f.t}</span><span class="badge b-${f.s}">${BL[f.s]}</span>${f.n?`<small style="color:var(--silver)">${f.n}</small>`:''}</button>`}).join('');
 const c={done:0,partial:0,todo:0};FEATURES.forEach(f=>c[f.s]++);
 $('#stat').textContent=`الحالة الحالية: ${AR(c.done)} شغالة، ${AR(c.partial)} شغالة بحدود، ${AR(c.todo)} لسه ما اتبنتش من ١٠٠.`;
}
function closeModal(){$('#modal').classList.remove('show');$('#mbox').innerHTML='';if(window.__stop){window.__stop();window.__stop=null}}
function openExp(id){const f=FEATURES.find(x=>x.id===id);if(!f||!REN[id])return;if(window.__stop){window.__stop();window.__stop=null}
 const b=$('#mbox');b.innerHTML=`<h2 class="sec-title">${f.t}</h2><div id="mb"></div>${f.n?`<p class="note">${esc(f.n)}</p>`:''}`;
 $('#modal').classList.add('show');$('#modal').scrollTop=0;REN[id]($('#mb'),f)}
const paper=(t,h)=>`<div class="paper"><h3>${t}</h3>${h}</div>`;
const NM=()=>esc(GUEST.name||'ضيفنا الغالي');
function canvasStage(el,draw,h){const c=document.createElement('canvas');c.className='stage';el.appendChild(c);const dpr=Math.min(2,devicePixelRatio||1);const w=c.clientWidth||320,hh=h||300;c.width=w*dpr;c.height=hh*dpr;c.style.height=hh+'px';const x=c.getContext('2d');x.scale(dpr,dpr);let go=true,t=0;
 (function l(){if(!go)return;t++;draw(x,w,hh,t,c);requestAnimationFrame(l)})();window.__stop=()=>{go=false};return c}
const heartPath=(x,cx,cy,s)=>{x.beginPath();x.moveTo(cx,cy+s*.35);x.bezierCurveTo(cx-s,cy-s*.3,cx-s*.5,cy-s,cx,cy-s*.4);x.bezierCurveTo(cx+s*.5,cy-s,cx+s,cy-s*.3,cx,cy+s*.35);x.closePath()};

/* ---------- experiences ---------- */
const REN={};
const info=(h)=>el=>{el.innerHTML=`<div class="glass lead">${h}</div>`};
REN[2]=el=>{el.innerHTML=`<div class="paper" style="border:2px dashed #b8943c"><h3>🎬 تذكرة VIP</h3><p style="text-align:center;font-size:22px"><b>${NM()}</b></p><p>العرض: ${ZW}<br>التاريخ: ${dateAr}<br>الوقت: ${esc(timeLine())}<br>المكان: ${esc(venueLine())}<br>المقعد: جنب الأحباب</p><p style="text-align:center">🍿 الدخول لصاحب الدعوة فقط</p></div>`};
REN[3]=el=>{el.innerHTML='<div class="glass lead">الثلج اللي نازل ورا الصفحة كله حقيقي (Canvas). بيقف تلقائي لو جهازك مفعّل تقليل الحركة.<br><br><button class="btn sm" id="tg">شغّل / وقّف الثلج</button></div>';$('#tg').onclick=()=>{CFG.animations=!CFG.animations;saveCfg();toast(CFG.animations?'الثلج شغال':'الثلج واقف')}};
REN[4]=el=>{el.innerHTML=`<div class="glass" style="text-align:center;padding:50px 10px;background:linear-gradient(#300,#100)"><div class="en">A WEDDING PREMIERE</div><h1 class="names" style="font-size:64px">${ZW}</h1><div class="en">${dateAr}</div><p class="lead">العرض الأول: ${esc(venueLine())}</p></div>`};
REN[6]=el=>{const L=['في شتا...','حكاية بدأت من غير ميعاد...','قلبين...','وقرار واحد...','١٣ مارس ٢٠٢٧','كريم & مها','الفرح'];el.innerHTML=`<div class="glass" id="tr" style="min-height:200px;display:flex;align-items:center;justify-content:center;font:700 32px 'Aref Ruqaa';text-align:center"></div><p style="text-align:center"><button class="btn sm" id="trp">شغّل التريلر</button></p>`;
 $('#trp').onclick=()=>{let i=0;const t=$('#tr'),n=()=>{if(i>=L.length)return;t.style.opacity=0;setTimeout(()=>{t.textContent=L[i++];t.style.transition='opacity 1s';t.style.opacity=1;setTimeout(n,1400)},400)};n()}};
REN[7]=el=>{const P=CFG.texts.novel.split('\n');let i=0;el.innerHTML=`<div class="paper" id="np" style="min-height:160px;font-size:20px"></div><p style="text-align:center"><button class="btn sm" id="nn">الصفحة اللي بعدها</button></p>`;const s=()=>{$('#np').textContent=P[i];$('#nn').textContent=i>=P.length-1?'من الأول':'الصفحة اللي بعدها'};s();$('#nn').onclick=()=>{i=(i+1)%P.length;s()}};
REN[8]=el=>{el.innerHTML=paper('🕵️ ملف سري: مهمة عاجلة',`<p>العميل <b>${NM()}</b>، مهمتك:</p><ol><li>تحجز ${dateAr} في ورقتك</li><li>تأكد حضورك</li><li>تلبس شيك وتيجي ${esc(venueLine())}</li></ol><p style="text-align:center"><button class="btn sm" id="acc">أقبل المهمة</button></p>`);$('#acc').onclick=()=>{closeModal();location.hash='#rsvp';toast('تم قبول المهمة')}};
REN[9]=el=>{canvasStage(el,(x,w,h,t)=>{x.clearRect(0,0,w,h);x.fillStyle='#050b1d';x.fillRect(0,0,w,h);
 const sc=Math.min(w/2.6,h/1.4),cx=w/2,cy=h/2;
 const K=[[-1.1,-.5],[-1.1,0],[-1.1,.5],[-.6,.5],[-1.1,0],[-.6,-.5]];const M=[[.2,.5],[.2,-.5],[.65,0],[1.1,-.5],[1.1,.5]];
 const stars=[...K,...M];const n=Math.floor(Math.min(1,t/220)*stars.length);
 const P=p=>[cx+p[0]*sc*.8,cy+p[1]*sc*.8];
 x.strokeStyle='rgba(241,219,165,.7)';x.lineWidth=1.5;
 [K,M].forEach((seg,si)=>{const off=si?K.length:0;x.beginPath();let started=false;seg.forEach((p,i)=>{if(off+i<n){const q=P(p);started?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]);started=true}});x.stroke()});
 stars.forEach((p,i)=>{if(i<n){const q=P(p);x.fillStyle='#fff';x.beginPath();x.arc(q[0],q[1],3+Math.sin(t/10+i),0,7);x.fill()}});
 for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,.4)';x.fillRect((i*97)%w,(i*53)%h,1.2,1.2)}})};
REN[10]=el=>{el.innerHTML=paper('👑 بيان ملكي',`<p>بأمر الحب، وبحضور الأهل والأحباب، يُعلن عن تتويج <b>${esc(CFG.groom)}</b> و<b>${esc(CFG.bride)}</b> ملكًا وملكة على قلب بعض، يوم ${dateAr}.</p><p>على جميع الرعايا، ومنهم <b>${NM()}</b>، الحضور بالبهجة والأناقة.</p>`)};
REN[11]=el=>{el.innerHTML=`<div class="glass lead"><p>الدعوة بتعرف اسمك من الرابط الشخصي. جرّب:</p><input id="gn" placeholder="اكتب اسم" value="${esc(GUEST.name)}"><p id="gw" style="font-size:20px"></p></div>`;const u=()=>{$('#gw').innerHTML=$('#gn').value?`أهلاً يا ${esc($('#gn').value)}، نورت!`:''};$('#gn').oninput=u;u()};
REN[12]=info('الظرف اللي فتحته في الأول: الختم بيتكسر والظرف بيتفتح. شوفه تاني لما تفتح الصفحة من جديد.');
REN[13]=el=>{el.innerHTML=`<div class="cd glass" id="cd2"></div>`;const d=()=>{const s=Math.max(0,Math.floor((WEDDING()-new Date())/1000));const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];$('#cd2').innerHTML=v.map((n,i)=>`<div><b>${AR(n)}</b><span>${['يوم','ساعة','دقيقة','ثانية'][i]}</span></div>`).join('')};d();const t=setInterval(d,1000);window.__stop=()=>clearInterval(t)};
REN[14]=el=>{el.innerHTML='<div class="glass lead">أزرار تأكيد الحضور في قسم "تأكيد الحضور". بتتسجل على جهازك وبتتبعت واتساب لو رقم الاستقبال اتحدد. مفيش سيرفر مشترك لحد دلوقتي.<br><br><button class="btn sm" id="g">روح للقسم</button></div>';$('#g').onclick=()=>{closeModal();location.hash='#rsvp'}};
REN[15]=el=>{
 let a=[1,2,3,4,5,6,7,8,0];
 const mv=(i,j)=>{const t=a[i];a[i]=a[j];a[j]=t};
 for(let k=0;k<80;k++){const z=a.indexOf(0),r=Math.floor(z/3),c=z%3,n=[];if(r>0)n.push(z-3);if(r<2)n.push(z+3);if(c>0)n.push(z-1);if(c<2)n.push(z+1);mv(z,n[Math.floor(Math.random()*n.length)])}
 const L=['١٣','مارس','٢٠٢٧','السبت','الفرح','كريم','مها','&'];
 el.innerHTML='<p class="lead" style="text-align:center">رتّب الأرقام والكلمات بالترتيب</p><div class="puz" id="pz"></div><p id="pr" class="lead" style="text-align:center"></p>';
 const draw=()=>{$('#pz').innerHTML=a.map((v,i)=>`<button class="${v?'':'empty'}" data-i="${i}">${v?L[v-1]:''}</button>`).join('');
  $$('#pz button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,z=a.indexOf(0),ok=Math.abs(i-z)===3||(Math.floor(i/3)===Math.floor(z/3)&&Math.abs(i-z)===1);if(ok){mv(i,z);draw()}});
  if(a.every((v,i)=>v===(i+1)%9)){$('#pr').innerHTML=`🎉 اتحلّت! ${dateAr}<br>${esc(timeLine())}<br>${esc(venueLine())}`}};draw()};
REN[16]=el=>{el.innerHTML=`<div style="position:relative;max-width:320px;margin:auto"><div class="paper" style="height:150px;display:flex;align-items:center;justify-content:center;text-align:center"><b>${dateAr}<br>${esc(venueLine())}</b></div><canvas id="sc" style="position:absolute;inset:0;width:100%;height:100%;border-radius:10px;touch-action:none"></canvas></div><p class="lead" style="text-align:center">اخدش بإصبعك</p>`;
 const c=$('#sc');c.width=320;c.height=150;const x=c.getContext('2d');x.fillStyle='#c9a85c';x.fillRect(0,0,320,150);x.fillStyle='#8a6520';x.font='20px Cairo';x.fillText('اخدش هنا ✨',110,80);x.globalCompositeOperation='destination-out';let dn=false;
 const p=e=>{const r=c.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*320/r.width,(t.clientY-r.top)*150/r.height]};
 const dr=e=>{if(!dn)return;e.preventDefault();const q=p(e);x.beginPath();x.arc(q[0],q[1],16,0,7);x.fill()};
 c.onmousedown=c.ontouchstart=e=>{dn=true;dr(e)};c.onmousemove=c.ontouchmove=dr;addEventListener('mouseup',()=>dn=false);c.ontouchend=()=>dn=false};
REN[17]=el=>{const P=['مبروك! أنت أحلى ضيف','كل الحب 💛','دعوة لأحلى رقصة','حتة تورتة ليك 🍰','ابتسامة من كريم','وردة من مها 🌹','هدية: ضحكة','سلام وتحية للعيلة'];
 el.innerHTML=`<div style="text-align:center"><canvas id="wh" width="300" height="300" style="max-width:100%"></canvas><p id="wr" class="lead" style="font-size:20px">&nbsp;</p><button class="btn" id="spin">لف العجلة</button></div>`;
 const c=$('#wh'),x=c.getContext('2d');let ang=0;
 const dr=()=>{x.clearRect(0,0,300,300);P.forEach((p,i)=>{const a=ang+i*Math.PI/4;x.beginPath();x.moveTo(150,150);x.arc(150,150,140,a,a+Math.PI/4);x.fillStyle=i%2?'#13224a':'#a67c2b';x.fill();x.save();x.translate(150,150);x.rotate(a+Math.PI/8);x.fillStyle='#fff';x.font='11px Cairo';x.textAlign='right';x.fillText(p.slice(0,14),130,4);x.restore()});x.fillStyle='#f1dba5';x.beginPath();x.moveTo(135,0);x.lineTo(165,0);x.lineTo(150,24);x.fill()};dr();
 $('#spin').onclick=()=>{const target=Math.random()*Math.PI*2+Math.PI*8,start=ang,t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/3500),e=1-Math.pow(1-k,3);ang=start+target*e;dr();if(k<1)requestAnimationFrame(st);else{const rel=((1.5*Math.PI-ang)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);const idx=Math.floor(rel/(Math.PI/4))%8;$('#wr').textContent='🎁 '+P[idx]}};requestAnimationFrame(st)}};
REN[18]=el=>{const M=[['🌹','الورد الأحمر: حب بلا حدود'],['🌷','التوليب: بداية جديدة'],['🌸','الكرز: الحياة حلوة وقصيرة فاضحك'],['💐','البوكيه: ربنا يجمعنا على كل خير'],['🌼','الأقحوان: بساطة بتفرّح']];el.innerHTML=`<div class="flowers">${M.map((m,i)=>`<span data-i="${i}">${m[0]}</span>`).join('')}</div><p id="fm" class="lead" style="text-align:center;font-size:20px;min-height:40px"></p>`;$$('.flowers span').forEach(s=>s.onclick=()=>$('#fm').textContent=M[s.dataset.i][1])};
REN[54]=el=>{REN[18](el);el.insertAdjacentHTML('afterbegin','<p class="lead" style="text-align:center">حديقة الشتا: المس كل وردة</p>')};
REN[21]=el=>{el.innerHTML=paper('وثيقة زواج (نسخة ظريفة)',`<p>الطرف الأول: <b>${esc(CFG.groom)}</b><br>الطرف الثاني: <b>${esc(CFG.bride)}</b><br>التاريخ: ${dateAr}<br>الشاهد: <b>${NM()}</b><br>الصداق: قلب واحد غير قابل للاسترداد<br>الحالة: <span class="stamp">معتمدة بالحب</span></p><p style="color:#555;font-size:12px">وثيقة هزار، مش وثيقة رسمية.</p>`)};
REN[22]=el=>{el.innerHTML=paper('مطلوب للقلب',`<p style="text-align:center;font-size:24px"><b>${ZW}</b></p><p>التهمة: خطف قلوب بدون ترخيص وإحداث فرحة في الدايرة.<br>المكافأة: حضورك ${dateAr}.<br>ملاحظة: خطيرين جدًا على الهدوء العام.</p>`)};
REN[23]=el=>{let n=LS.get('likes',0);el.innerHTML=`<div class="glass"><b>${esc(CFG.groom)}</b> غيّر حالته الاجتماعية<br><br>من <s>مرتبط</s> إلى <b>متجوز يوم ١٣ مارس</b> 💍<p><button class="btn sm" id="lk">👍 إعجاب <span id="ln">${AR(n)}</span></button></p></div>`;$('#lk').onclick=()=>{n++;LS.set('likes',n);$('#ln').textContent=AR(n)}};
REN[24]=el=>{el.innerHTML=paper('🚨 تنبيه طوارئ',`<p>تم رصد فرح قادم يوم ${dateAr}.<br>التعليمات: التزم الهدوء، جهّز أحلى لبس، وتعالى بدري.<br>أي تأخير هيتحاسب عليه بالرقص.</p>`)};
REN[25]=el=>{el.innerHTML=paper('فاتورة حب',`<table class="table" style="color:#2a2008"><tr><td>قلب كامل</td><td>×١</td><td>مجاني</td></tr><tr><td>ضحك يومي</td><td>×٣٦٥</td><td>مجاني</td></tr><tr><td>صبر على الغلطات</td><td>×∞</td><td>مجاني</td></tr><tr><th>الإجمالي</th><th></th><th>مدى الحياة</th></tr></table><p>المطلوب منك: حضورك وتهنئتك. الدفع: بالدعوات.</p>`)};
REN[26]=el=>{const C=['نتشارك الضحك والأكل','الكلمة الأخيرة لمها (غالبًا)','نفرح بالبسيطة','لا نبات زعلانين'];el.innerHTML=paper('عقد شراكة مدى الحياة',`<ol>${C.map(c=>`<li><label style="color:#2a2008"><input type="checkbox" style="width:auto"> ${c}</label></li>`).join('')}</ol><p>التوقيع: ${ZW}</p>`)};
REN[27]=el=>{el.innerHTML=`<div class="glass" style="background:#400;border-color:#a33"><div style="background:#a00;display:inline-block;padding:2px 12px;border-radius:4px;font-weight:800">عاجل</div><h3 style="margin-top:10px;color:#fff">${ZW}: أخيرًا الفرح يوم ${dateAr}</h3><p style="color:#fcc">مصادر مطلعة: الحضور مطلوب · الأكل حلو · الرقص إجباري · المكان: ${esc(venueLine())}</p></div>`};
REN[28]=el=>{el.innerHTML=paper('مطلوب: شاهد عقد',`<p>الشروط: ابتسامة، حضور بدري، صورة حلوة في الألبوم.<br>المهام: الشهادة على أحلى بداية.<br>الراتب: أحلى أكلة في الفرح.<br>المتقدم: ${NM()} (تم القبول مسبقًا)</p>`)};
REN[29]=el=>{const Q=[['عايز أعرف الميعاد',`الميعاد: ${dateAr}، ${timeLine()}`],['فين المكان؟',venueLine()],['أجيب إيه معايا؟','دعواتك وابتسامتك'],['هل الفرح ممتع؟','مضمون 100% أو يرجع لك التعب']];el.innerHTML=`<div class="chat" id="ch"><div class="msg">أهلاً بحضرتك في خدمة عملاء الحب. أقدر أساعدك إزاي؟</div></div><div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap">${Q.map((q,i)=>`<button class="btn sm ghost" data-q="${i}">${q[0]}</button>`).join('')}</div>`;$$('[data-q]',el).forEach(b=>b.onclick=()=>{const q=Q[b.dataset.q];$('#ch').insertAdjacentHTML('beforeend',`<div class="msg me">${q[0]}</div><div class="msg">${esc(q[1])}</div>`)})};
REN[30]=el=>{el.innerHTML=paper('البنك المركزي للحب',`<p>إشعار: تمت إضافة رصيد حب جديد لحساب <b>${ZW}</b>.<br>الرصيد الحالي: <b>غير محدود</b><br>سعر الفائدة: ابتسامة كل يوم<br>الحالة: <span class="stamp">مستقر جدًا</span></p>`)};
REN[31]=el=>{const R=[['الحب',100],['الصبر',87],['الضحك',99],['حب الأكل',100]];el.innerHTML=paper('تقرير صيانة القلب',R.map(r=>`<p>${r[0]}<div style="background:#ddd;border-radius:9px"><div style="width:${r[1]}%;background:#b8943c;border-radius:9px;color:#fff;padding:0 8px">${AR(r[1])}٪</div></div></p>`).join('')+'<p>التوصية: فرح فوري.</p>')};
REN[32]=el=>{el.innerHTML=paper('⚠️ إنذار أخير',`<p>إلى السيد/السيدة <b>${NM()}</b>:<br>نحيطكم علمًا أن غيابكم عن ${dateAr} غير مقبول.<br>العقوبة: عتاب لطيف وحرمان من التورتة.<br><span class="stamp">يرجى تأكيد الحضور</span></p>`)};
REN[33]=el=>{const days=Math.ceil((WEDDING()-new Date())/864e5);const st=['تم تجهيز الفرح','قيد التحضير','في الطريق إليك','وصل 🎉'];const on=days<=0?3:days<=7?2:days<=60?1:0;el.innerHTML=`<div class="glass"><b>شحنة الفرح #13032027</b><div class="track">${st.map((s,i)=>`<div class="${i<=on?'on':''}">${s}</div>`).join('')}</div><p class="lead">المتبقي: ${AR(Math.max(0,days))} يوم. الوجهة: ${esc(venueLine())}</p></div>`};
REN[34]=el=>{const S=[['المرحلة ١: وصلت الدعوة','روح لتأكيد الحضور'],['المرحلة ٢: التجهيز','جهّز لبسك'],['المرحلة ٣: الوصول','وصّل لـ '+venueLine()]];let i=0;el.innerHTML=`<div class="glass" style="font-family:monospace"><h3>MISSION</h3><p id="ms"></p><button class="btn sm" id="mn">أكمل المهمة</button></div>`;const s=()=>$('#ms').innerHTML=`<b>${S[i][0]}</b><br>${esc(S[i][1])}`;s();$('#mn').onclick=()=>{i++;if(i>=S.length){$('#ms').innerHTML='<b>MISSION PASSED</b><br>احترام+';$('#mn').remove()}else s()}};
REN[35]=el=>{const Q=[['هتيجي الفرح؟',['طبعًا','أكيد','١٠٠٪']],['هتجيب هدية؟',['هتفاجأ','الحضور هدية','دعوة حلوة']],['هترقص؟',['إلى الصبح','لو الدي جي حلو','برضه']]];let i=0;el.innerHTML=`<div class="glass" id="iq"></div>`;const s=()=>{if(i>=Q.length){$('#iq').innerHTML='<h3>الحكم: ضيف موثوق، مسموح بدخول الفرح <span class="stamp">مقبول</span></h3>';return}$('#iq').innerHTML=`<p>${Q[i][0]}</p>${Q[i][1].map(a=>`<button class="btn sm ghost" style="margin:3px">${a}</button>`).join('')}`;$$('#iq button').forEach(b=>b.onclick=()=>{i++;s()})};s()};
REN[37]=el=>{el.innerHTML=`<div class="paper" style="font-family:'Aref Ruqaa';font-size:22px;white-space:pre-wrap">${esc(CFG.texts.letterK)}</div>`};
REN[38]=el=>{el.innerHTML=`<div class="glass lead" style="white-space:pre-wrap">${esc(CFG.texts.winter)}</div>`};
REN[41]=el=>{el.innerHTML=`<div class="paper" style="white-space:pre-wrap">${esc(CFG.texts.future)}</div>`};
REN[42]=el=>{el.innerHTML=`<div class="paper" style="white-space:pre-wrap">${esc(CFG.texts.letterM)}</div>`};
REN[44]=el=>{el.innerHTML=paper('قاموس '+esc(CFG.groom)+' و'+esc(CFG.bride),CFG.texts.dict.split('\n').filter(Boolean).map(l=>`<p>${esc(l)}</p>`).join(''))};
REN[46]=el=>{el.innerHTML=GUEST.msg?`<div class="paper">${esc(GUEST.msg)}</div>`:`<div class="glass lead">كل ضيف ممكن يوصله رابط فيه رسالة شخصية من كريم ومها. الرسائل بتتكتب وبتتحوّل لرابط من لوحة الإدارة. افتح الدعوة من رابط شخصي علشان تشوفها هنا.</div>`};
REN[47]=el=>{canvasStage(el,(x,w,h,t)=>{x.clearRect(0,0,w,h);x.fillStyle='#050b1d';x.fillRect(0,0,w,h);const k=Math.min(1,(t%400)/200),d=(1-k)*w*.22;const cx=w/2,cy=h/2;
 x.fillStyle='rgba(217,184,119,.85)';heartPath(x,cx-d,cy,60);x.fill();x.fillStyle='rgba(241,219,165,.85)';heartPath(x,cx+d,cy,60);x.fill();
 if(k>=1){x.fillStyle='#fff';x.font='700 38px Aref Ruqaa';x.textAlign='center';x.fillText('K & M',cx,cy+10)}})};
REN[50]=el=>{const P=['أسمع قبل ما أرد','أضحك معاكي حتى في الزعل','نكمل كل خطوة سوا','البيت أمان وحب'];let n=LS.get('promises',[]);el.innerHTML=`<div class="glass">${P.map((p,i)=>`<p><label><input type="checkbox" style="width:auto" data-p="${i}" ${n.includes(i)?'checked':''}> أعد: ${p}</label></p>`).join('')}<p id="pm" class="lead"></p></div>`;const u=()=>{$('#pm').textContent=n.length===P.length?'تم ختم الوعد 💍':''};u();$$('[data-p]',el).forEach(c=>c.onchange=()=>{n=n.filter(v=>v!=c.dataset.p);if(c.checked)n.push(+c.dataset.p);LS.set('promises',n);u()})};
REN[55]=el=>{const W=LS.get('wishes',[]);canvasStage(el,(x,w,h,t)=>{x.clearRect(0,0,w,h);x.fillStyle='#050b1d';x.fillRect(0,0,w,h);W.slice(-12).forEach((m,i)=>{const px=(i*83+30)%(w-40)+20,py=(i*47)%(h-60)+30;x.fillStyle='rgba(255,255,255,'+(.6+.4*Math.sin(t/20+i))+')';x.beginPath();x.arc(px,py,3,0,7);x.fill();x.font='11px Cairo';x.textAlign='center';x.fillText((m.t||'').slice(0,18),px,py+16)});if(!W.length){x.fillStyle='#c9d2e0';x.textAlign='center';x.font='14px Cairo';x.fillText('اكتب تهنئة في دفتر التهاني وهتظهر هنا كنجمة',w/2,h/2)}})};
REN[58]=el=>{el.innerHTML=`<div class="glass" style="text-align:center;background:#000;min-height:240px;display:flex;flex-direction:column;justify-content:center"><div class="en" style="font-size:22px">KM OS 1.0</div><div id="bt" class="lead">...جاري التشغيل</div></div>`;setTimeout(()=>{const b=$('#bt');if(b)b.innerHTML=`أهلاً بك في عالم ${ZW}<br>المستخدم: ${NM()}<br>الحالة: دعوة مفعّلة ✅`},1600)};
REN[62]=el=>{let lv=0,n=0;const draw=()=>{if(lv===0){el.innerHTML=`<div class="glass"><b>المرحلة ١:</b> اضغط على ٥ قلوب<div id="hr" style="font-size:44px;margin-top:10px"></div></div>`;const h=$('#hr');const sp=()=>{h.innerHTML=`<span style="cursor:pointer;display:inline-block;margin:${Math.floor(Math.random()*40)}px ${Math.floor(Math.random()*80)}px">❤️</span>`;h.firstChild.onclick=()=>{n++;if(n>=5){lv=1;draw()}else sp()}};sp()}
 else if(lv===1){el.innerHTML=`<div class="glass"><b>المرحلة ٢:</b> فين الخاتم؟<div style="font-size:50px;margin-top:10px">${[0,1,2].map(i=>`<span data-b="${i}" style="cursor:pointer">🎁</span>`).join(' ')}</div></div>`;const r=Math.floor(Math.random()*3);$$('[data-b]',el).forEach(b=>b.onclick=()=>{if(+b.dataset.b===r){lv=2;draw()}else b.textContent='❌'})}
 else if(lv===2){el.innerHTML=`<div class="glass"><b>المرحلة ٣:</b> ١٣ + ٠٣ + ٢٠٢٧ = ؟ <input id="ans" type="number" placeholder="الإجابة"><button class="btn sm" id="chk">تأكيد</button></div>`;$('#chk').onclick=()=>{if(+$('#ans').value===2043){lv=3;draw()}else toast('حاول تاني')}}
 else el.innerHTML=`<div class="glass" style="text-align:center"><h3>🏆 خلصت المراحل!</h3><p class="lead">ليك مكان في الصف الأول.</p></div>`};draw()};
REN[63]=el=>{el.innerHTML=`<div class="glass lead">الخلفية دلوقتي: <b>${TODAR[tod()]}</b> (من ساعة جهازك). فيها ثلج متحرك. جرّب:<br><br>${Object.keys(TODAR).map(k=>`<button class="btn sm ghost" data-t="${k}">${TODAR[k]}</button>`).join(' ')}</div>`;$$('[data-t]',el).forEach(b=>b.onclick=()=>document.body.dataset.tod=b.dataset.t)};
REN[64]=el=>{const k=Math.min(1,Math.max(0,(WEDDING()-new Date())/(365*864e5)));const top=60*k,bot=60*(1-k);el.innerHTML=`<svg class="hg" viewBox="0 0 100 140"><path d="M10 5h80L55 70l35 65H10l35-65z" fill="none" stroke="#d9b877" stroke-width="3"/><rect x="${50-30*k}" y="${65-top}" width="${60*k}" height="${top}" fill="#d9b877" opacity=".9"/><rect x="${50-30*(1-k)}" y="${135-bot}" width="${60*(1-k)}" height="${bot}" fill="#d9b877" opacity=".9"/></svg><p class="lead" style="text-align:center">الرمل بينزل مع الوقت. فاضل ${AR(Math.max(0,Math.ceil((WEDDING()-new Date())/864e5)))} يوم.</p>`};
REN[66]=el=>{el.innerHTML=`<div class="glass" style="text-align:center;padding:40px"><div class="names" style="font-size:80px;font-family:'Aref Ruqaa'">${ZW}</div></div>`};
REN[74]=info('الواجهة كلها زجاجية: كروت شفافة بعمق (backdrop blur) على خلفية الثلج.');
REN[78]=info('التصميم الأساسي: عاجي وذهبي وكحلي، ومساحات واسعة، من غير زحمة.');
REN[79]=el=>{canvasStage(el,(x,w,h,t)=>{x.fillStyle='#050b1d';x.fillRect(0,0,w,h);const k=Math.min(1,(t%500)/300),r=(1-k)*70+4,a=t/30,cx=w/2,cy=h/2;
 const p=(ph,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx+Math.cos(a+ph)*r,cy+Math.sin(a+ph)*r,16,0,7);x.fill()};p(0,'#d9b877');p(Math.PI,'#c9d2e0');
 if(k>=1){x.fillStyle='#f1dba5';x.beginPath();x.arc(cx,cy,26,0,7);x.fill()}})};
REN[80]=el=>{const dots=Array.from({length:40},(_,i)=>{const th=i/40*Math.PI*2;return[16*Math.pow(Math.sin(th),3),-(13*Math.cos(th)-5*Math.cos(2*th)-2*Math.cos(3*th)-Math.cos(4*th))]});let n=0;
 const c=canvasStage(el,(x,w,h)=>{x.fillStyle='#050b1d';x.fillRect(0,0,w,h);const s=Math.min(w,h)/40,cx=w/2,cy=h/2;x.strokeStyle='#d9b877';x.beginPath();dots.slice(0,n).forEach((p,i)=>{const X=cx+p[0]*s,Y=cy+p[1]*s;if(i)x.lineTo(X,Y);else x.moveTo(X,Y)});if(n>=40)x.closePath();x.stroke();dots.forEach((p,i)=>{x.fillStyle=i<n?'#f1dba5':'#555';x.beginPath();x.arc(cx+p[0]*s,cy+p[1]*s,i===n?5:2.5,0,7);x.fill()});if(n>=40){x.fillStyle='rgba(217,184,119,.35)';x.fill()}});
 c.onclick=()=>{if(n<40)n++};el.insertAdjacentHTML('beforeend','<p class="lead" style="text-align:center">المس الشاشة لتكمل الرسم</p>')};
REN[81]=el=>{el.innerHTML=`<div class="glass lead">الدعوة بتغيّر ألوانها حسب ساعة جهازك: فجر، نهار، غروب، ليل. دلوقتي: <b>${TODAR[tod()]}</b>.</div>`};
REN[82]=el=>{el.innerHTML=`<div class="glass lead">${returning?`دي زيارتك رقم <b>${AR(visits)}</b> من نفس الجهاز. أهلاً بعودتك!`:'دي أول زيارة ليك. المرة الجاية هنعرفك.'}<br><small>(الذاكرة على نفس الجهاز بس)</small></div>`};
REN[83]=el=>{el.innerHTML=`<div class="glass lead">📍 ${esc(venueLine())}${CFG.address?'<br>'+esc(CFG.address):'<br>العنوان التفصيلي لسه مش مضاف.'}<p><button class="btn" id="mp">افتح في خرائط جوجل</button></p></div>`;$('#mp').onclick=openMap};
REN[84]=el=>{const R=[[/ميعاد|وقت|امتى|الساعة/,()=>`${dateAr}. ${timeLine()}`],[/مكان|فين|عنوان|قاعة/,()=>venueLine()+(CFG.address?'، '+CFG.address:'')],[/لبس|ألبس|اتشيك|dress/i,()=>'لبس شيك ومريح.'],[/حضور|تأكيد|rsvp/i,()=>'من قسم تأكيد الحضور في الصفحة.'],[/تقويم|calendar/i,()=>'زر أضف للتقويم في تفاصيل الفرح.']];el.innerHTML=`<div class="chat" id="as"><div class="msg">اسألني عن الميعاد أو المكان أو اللبس أو الحضور.</div></div><input id="aq" placeholder="اكتب سؤالك"><button class="btn sm" id="ak">اسأل</button>`;$('#ak').onclick=()=>{const q=$('#aq').value.trim();if(!q)return;const r=R.find(r=>r[0].test(q));$('#as').insertAdjacentHTML('beforeend',`<div class="msg me">${esc(q)}</div><div class="msg">${esc(r?r[1]():'معرفش إجابة السؤال ده. اسأل كريم أو مها.')}</div>`);$('#aq').value=''}};
REN[87]=el=>{el.innerHTML='<div class="glass lead">حائط التهاني في آخر الصفحة. حاليًا بيحفظ على جهازك بس.<br><br><button class="btn sm" id="g">روح للحائط</button></div>';$('#g').onclick=()=>{closeModal();location.hash='#wishes'}};
REN[88]=REN[87];
function qrSvg(t){const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}
REN[90]=el=>{if(!GUEST.name){el.innerHTML='<div class="glass lead">كود الـ QR بيظهر للضيف لما يفتح من رابطه الشخصي. الإدارة بتولّده من لوحة الإدارة.</div>';return}
 const url=location.origin+location.pathname+'?g='+encodeURIComponent(GUEST.name)+'&c='+encodeURIComponent(GUEST.code||'');el.innerHTML=`<div class="paper" style="text-align:center"><h3>${NM()}</h3><div id="qr" style="width:220px;margin:auto"></div><p>${GUEST.code?'كود: <b>'+esc(GUEST.code)+'</b>':''}</p></div>`;$('#qr').innerHTML=qrSvg(url)};
REN[92]=el=>{el.innerHTML=`<div style="text-align:center"><div id="fl" style="font-size:90px;cursor:pointer;transition:transform 1s">🌹</div><p class="lead">المس الوردة</p><div id="fc" style="display:none"></div></div>`;$('#fl').onclick=()=>{$('#fl').style.transform='scale(.3) rotate(360deg)';setTimeout(()=>{$('#fl').style.display='none';$('#fc').style.display='block';$('#fc').innerHTML=paper('دعوة',`<p style="text-align:center">${ZW}<br>${dateAr}<br>${esc(venueLine())}</p>`)},900)}};
REN[93]=el=>{el.innerHTML=`<div style="text-align:center"><div id="gb" style="font-size:110px;cursor:pointer">🎁</div><p class="lead">اضغط على الهدية</p><div id="gi"></div></div>`;$('#gb').onclick=()=>{$('#gb').textContent='🎉';$('#gi').innerHTML=paper('جواب جوه الهدية',`<p style="text-align:center">أنت مدعو لفرح ${ZW}<br>${dateAr}<br>${esc(timeLine())}<br>${esc(venueLine())}</p>`)}};
REN[94]=el=>{el.innerHTML=`<div class="glass lead">يضيف الفرح لتقويم موبايلك بملف .ics.<p><button class="btn" id="cl">حمّل وأضف</button></p></div>`;$('#cl').onclick=addCal};
REN[95]=el=>{el.innerHTML=`<div class="glass lead"><p>رسالة مشفرة. لو عارف كلمة السر افتحها:</p><input id="sp" placeholder="كلمة السر"><button class="btn sm" id="sb">افتح</button><p id="so"></p></div>`;
 const keyFor=async pw=>{const enc=new TextEncoder();const base=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:enc.encode('km-salt'),iterations:50000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])};
 $('#sb').onclick=async()=>{try{const iv=new Uint8Array(12);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFor(CFG.secretPass),new TextEncoder().encode(CFG.texts.secret));const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},await keyFor($('#sp').value),ct);$('#so').textContent=new TextDecoder().decode(pt)}catch(e){$('#so').textContent='كلمة السر غلط'}};
 el.insertAdjacentHTML('beforeend','<p class="note">التشفير بيتعمل داخل المتصفح (AES-GCM). هو للمتعة: الكلمة والرسالة موجودين في بيانات الصفحة، فمش حماية حقيقية ضد حد فاهم.</p>')};
REN[96]=el=>{el.innerHTML=`<div class="glass lead"><label>اسمك على الشهادة</label><input id="cn" value="${esc(GUEST.name)}"><button class="btn" id="cb">حمّل الشهادة</button></div>`;$('#cb').onclick=()=>{const n=$('#cn').value.trim();if(!n)return toast('اكتب اسمك');const c=document.createElement('canvas');c.width=1200;c.height=800;const x=c.getContext('2d');x.fillStyle='#fbf6ec';x.fillRect(0,0,1200,800);x.strokeStyle='#b8943c';x.lineWidth=8;x.strokeRect(30,30,1140,740);x.lineWidth=2;x.strokeRect(50,50,1100,700);x.textAlign='center';x.fillStyle='#7a5a16';x.font='700 64px Aref Ruqaa, serif';x.fillText('شهادة حضور',600,200);x.fillStyle='#2a2008';x.font='40px Cairo, sans-serif';x.fillText('تشهد عائلتا كريم ومها بأن',600,300);x.font='700 80px Aref Ruqaa, serif';x.fillText(n,600,430);x.font='36px Cairo, sans-serif';x.fillText('كان شاهدًا على بداية حكايتنا',600,520);x.fillText('السبت ١٣ مارس ٢٠٢٧',600,590);x.fillStyle='#b8943c';x.font='700 44px Aref Ruqaa, serif';x.fillText(CFG.groom+' & '+CFG.bride,600,690);
 c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='certificate.png';a.click()})}};
REN[98]=el=>{const S=CFG.texts.metro.split('\n').filter(Boolean);const w=300,step=w/Math.max(1,S.length-1);el.innerHTML=`<div class="glass"><svg viewBox="0 0 340 120" style="width:100%"><path d="M20 60H${20+w}" stroke="#d9b877" stroke-width="6"/>${S.map((s,i)=>`<circle cx="${20+i*step}" cy="60" r="9" fill="#fbf6ec" stroke="#d9b877" stroke-width="3" data-s="${i}" style="cursor:pointer"/><text x="${20+i*step}" y="${i%2?95:35}" fill="#f1dba5" font-size="11" text-anchor="middle">${esc(s)}</text>`).join('')}</svg><p class="lead" id="sm"></p></div>`;$$('[data-s]',el).forEach(c=>c.onclick=()=>$('#sm').textContent='المحطة: '+S[c.dataset.s])};
REN[99]=el=>{const caps=LS.get('capsules',[]);el.innerHTML=`<div class="glass"><label>رسالة تتفتح في أول سنوية (١٣ مارس ٢٠٢٨)</label><textarea id="ct" rows="3"></textarea><button class="btn" id="cs">احفظها</button><p class="note">محفوظة على جهازك بس. حاليًا ${AR(caps.length)} رسالة على الجهاز ده.</p></div>`;$('#cs').onclick=()=>{const t=$('#ct').value.trim();if(!t)return;caps.push({n:GUEST.name,t,at:Date.now()});LS.set('capsules',caps);toast('اتحفظت في الكبسولة')}};
REN[100]=el=>{const w=LS.get('witness',null);el.innerHTML=`<div class="glass" style="text-align:center"><p class="lead">أنا <input id="wn2" placeholder="اسمك" value="${esc(GUEST.name||(w&&w.n)||'')}"> شاهد على البداية.</p><button class="btn" id="wb">أشهد</button><div id="wo" style="margin-top:16px;font:700 30px 'Aref Ruqaa'"></div></div>`;$('#wb').onclick=()=>{const n=$('#wn2').value.trim();if(!n)return toast('اكتب اسمك');LS.set('witness',{n});$('#wo').innerHTML=`${esc(n)}<br>شاهد على بداية ${ZW}<br>١٣ مارس ٢٠٢٧ 💍`}};
REN[51]=info('الصفحة كلها بتتحرك مع السكرول: كل قسم بيظهر تدريجيًا وأنت بتنزل.');
REN[66]=REN[66];

/* ---------- admin: local to this device. The passcode is a convenience lock, not real security. ---------- */
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function adminGate(){
 const h=LS.get('adminhash',null);const p=prompt(h?'كلمة سر الإدارة':'اعمل كلمة سر للإدارة (على الجهاز ده)');if(!p)return;
 if(!h){LS.set('adminhash',await sha(p))}else if(await sha(p)!==h)return toast('كلمة السر غلط');adminOpen()
}
function adminOpen(tab){
 tab=tab||'info';const m=$('#modal'),b=$('#mbox');m.classList.add('show');
 const T=[['info','بيانات الفرح'],['guests','الضيوف والروابط'],['rsvp','الردود'],['wishes','التهاني'],['vis','التجارب'],['texts','النصوص'],['set','الإعدادات والتصدير']];
 const tabs=`<div class="tabs">${T.map(t=>`<button class="${t[0]===tab?'on':''}" data-a="${t[0]}">${t[1]}</button>`).join('')}</div>`;
 let h='';
 const inp=(k,l,t)=>`<label>${l}</label><input data-k="${k}" type="${t||'text'}" value="${esc(CFG[k])}">`;
 if(tab==='info')h=inp('groom','العريس')+inp('bride','العروسة')+inp('date','التاريخ','date')+inp('time','الوقت (مثلاً 19:00)','time')+inp('timeNote','ملاحظة لو الوقت فاضي')+inp('venueName','اسم القاعة')+inp('venueCity','المدينة')+inp('address','العنوان التفصيلي')+inp('lat','خط العرض')+inp('lng','خط الطول')+inp('rsvpPhone','رقم واتساب لاستقبال الردود (بالكود الدولي)')+'<button class="btn" id="sv">حفظ</button>';
 if(tab==='guests'){const g=CFG.guests;h=`<label>اسم ضيف</label><input id="gname"><label>رسالة شخصية (اختياري)</label><input id="gmsg"><button class="btn sm" id="gadd">أضف</button><table class="table"><tr><th>الاسم</th><th>رابط</th><th>QR</th></tr>${g.map((x,i)=>`<tr><td>${esc(x.name)}</td><td><button class="btn sm ghost" data-cp="${i}">نسخ</button></td><td><button class="btn sm ghost" data-qr="${i}">QR</button></td></tr>`).join('')}</table><div id="qrv"></div><p class="note">الرابط بيحمل الاسم والرسالة جواه، فأي حد معاه الرابط يشوفهم. الاسم والرسالة مش سرّيين.</p>`}
 if(tab==='rsvp'){const r=LS.get('rsvps',[]);h=`<p class="lead">الردود المسجلة على <b>الجهاز ده بس</b> (${AR(r.length)}). ردود الضيوف على أجهزتهم بتوصلك واتساب فقط لو رقم الاستقبال متحدد.</p><table class="table">${r.map(x=>`<tr><td>${esc(x.name)}</td><td>${x.yes?'حضور '+AR(x.n):'اعتذار'}</td></tr>`).join('')}</table>`}
 if(tab==='wishes'){const w=LS.get('wishes',[]);h=`<table class="table">${w.map((x,i)=>`<tr><td>${esc(x.n)}</td><td>${esc(x.t)}</td><td><button class="btn sm ghost" data-wd="${i}">حذف</button></td></tr>`).join('')}</table>`}
 if(tab==='vis')h=`<p class="lead">أخفِ أي تجربة من المعرض:</p>`+FEATURES.map(f=>`<label style="display:block"><input type="checkbox" style="width:auto" data-v="${f.id}" ${hide(f.id)?'':'checked'}> ${AR(f.id)}. ${f.t} (${f.s==='done'?'شغال':f.s==='partial'?'بحدود':'لسه'})</label>`).join('');
 if(tab==='texts')h=Object.keys(DEFAULTS.texts).map(k=>`<label>${k}</label><textarea rows="3" data-t="${k}">${esc(CFG.texts[k])}</textarea>`).join('')+inp('secretPass','كلمة سر الرسالة المشفرة')+'<button class="btn" id="st">حفظ</button>';
 if(tab==='set')h=`<label><input type="checkbox" style="width:auto" id="an" ${CFG.animations?'checked':''}> الحركة والثلج</label><p><button class="btn" id="ex">تصدير الإعدادات JSON</button> <button class="btn ghost" id="im">استيراد</button> <button class="btn ghost" id="exr">تصدير الردود CSV</button></p><p class="note">كل الإعدادات محفوظة على الجهاز ده. للنشر لكل الضيوف: صدّر JSON وحطه في ملف config.json في المستودع (الموقع بيقراه عند الفتح).</p>`;
 b.innerHTML=`<h2 class="sec-title">لوحة الإدارة</h2>${tabs}${h}`;
 $$('[data-a]',b).forEach(x=>x.onclick=()=>adminOpen(x.dataset.a));
 const saveInputs=()=>{$$('[data-k]',b).forEach(i=>CFG[i.dataset.k]=i.value);$$('[data-t]',b).forEach(i=>CFG.texts[i.dataset.t]=i.value);saveCfg();setZW();toast('اتحفظ')};
 if($('#sv'))$('#sv').onclick=saveInputs;if($('#st'))$('#st').onclick=saveInputs;
 if($('#gadd'))$('#gadd').onclick=()=>{const n=$('#gname').value.trim();if(!n)return;CFG.guests.push({name:n,msg:$('#gmsg').value.trim(),code:Math.random().toString(36).slice(2,8).toUpperCase()});saveCfg();adminOpen('guests')};
 const link=x=>location.origin+location.pathname+'?g='+encodeURIComponent(x.name)+(x.msg?'&m='+encodeURIComponent(x.msg):'')+'&c='+x.code;
 $$('[data-cp]',b).forEach(x=>x.onclick=()=>{navigator.clipboard.writeText(link(CFG.guests[x.dataset.cp]));toast('اتنسخ')});
 $$('[data-qr]',b).forEach(x=>x.onclick=()=>{const g=CFG.guests[x.dataset.qr];$('#qrv').innerHTML=`<div class="paper" style="text-align:center;width:240px;margin:12px auto"><b>${esc(g.name)}</b>${qrSvg(link(g))}<small>${esc(g.code)}</small></div>`});
 $$('[data-wd]',b).forEach(x=>x.onclick=()=>{const w=LS.get('wishes',[]);w.splice(x.dataset.wd,1);LS.set('wishes',w);adminOpen('wishes')});
 $$('[data-v]',b).forEach(x=>x.onchange=()=>{const id=+x.dataset.v;CFG.hidden=CFG.hidden.filter(v=>v!==id);if(!x.checked)CFG.hidden.push(id);saveCfg();gallery()});
 if($('#an'))$('#an').onchange=e=>{CFG.animations=e.target.checked;saveCfg()};
 if($('#ex'))$('#ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(CFG,null,2)],{type:'application/json'}));a.download='config.json';a.click()};
 if($('#im'))$('#im').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=()=>i.files[0].text().then(t=>{CFG=Object.assign({},DEFAULTS,JSON.parse(t));saveCfg();toast('اتستورد');location.reload()});i.click()};
 if($('#exr'))$('#exr').onclick=()=>{const r=LS.get('rsvps',[]);const csv='name,attending,count\n'+r.map(x=>[x.name,x.yes?'yes':'no',x.n].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='rsvps.csv';a.click()};
}
/* ---------- boot: an optional config.json committed to the repo supplies defaults when this device has no local edits ---------- */
let booted=false;function boot(j){if(booted)return;booted=true;try{if(j&&!LS.get('cfg',null)){CFG=Object.assign({},DEFAULTS,j);CFG.texts=Object.assign({},DEFAULTS.texts,j.texts||{});setZW()}}catch(x){}try{render()}catch(x){window.onerror(x.message)}}
setTimeout(()=>boot(null),1500);
try{fetch('config.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null).then(boot)}catch(x){boot(null)}
REN[77]=el=>{el.innerHTML=`<div class="paper" style="background:#efe0bd;font-family:'Aref Ruqaa';font-size:22px;white-space:pre-wrap;position:relative">${esc(CFG.texts.letterK)}<div class="seal" style="position:static;margin:16px auto 0;animation:none">ك&amp;م</div></div>`};
