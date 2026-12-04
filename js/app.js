const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],C=CONFIG,K='nimo_';
/* ---------- storage that can never crash the app (some in-app / webview browsers block it) ---------- */
const MEM={};
const safe=store=>({getItem:k=>{try{return store.getItem(k)}catch(e){return MEM[k]??null}},setItem:(k,v)=>{try{store.setItem(k,v)}catch(e){MEM[k]=v}}});
const LS=safe((()=>{try{return localStorage}catch(e){return{getItem:()=>null,setItem:()=>{}}}})());
const SS=safe((()=>{try{return sessionStorage}catch(e){return{getItem:()=>null,setItem:()=>{}}}})());
const S={get:k=>SS.getItem(k),set:(k,v)=>SS.setItem(k,v)};
const ORDER=C.pages.map(p=>p[0]),seen=()=>{try{return JSON.parse(LS.getItem(K+'seen')||'[]')}catch(e){return[]}};
const ready=()=>!C.lockSurprise||ORDER.slice(0,-1).every(p=>seen().includes(p));
/* ---------- music (one audio object, survives page changes) ---------- */
let mu,on=S.get(K+'on')==='1',duck=false;
try{mu=new Audio(C.music);mu.loop=true;mu.volume=.55;mu.currentTime=+S.get(K+'t')||0;mu.addEventListener('timeupdate',()=>S.set(K+'t',mu.currentTime))}catch(e){mu={play:()=>Promise.reject(),pause:()=>{},paused:true}}
const setM=()=>{const b=$('#mt');if(b)b.classList.toggle('off',mu.paused)};
const play=()=>{try{return mu.play().then(setM).catch(()=>{})}catch(e){return Promise.resolve()}};
function start(){on=true;S.set(K+'on','1');play()}
document.addEventListener('pointerdown',()=>{if(on&&mu.paused&&!duck)play()},{once:false});
if(on)play();
document.addEventListener('click',e=>{if(e.target.closest('#mt')){if(mu.paused){on=true;S.set(K+'on','1');play()}else{on=false;S.set(K+'on','0');mu.pause();setM()}}});
/* ---------- particles (wrapped: a canvas failure must never stop the rest of the site) ---------- */
let cv=$('#cv'),x=cv&&cv.getContext&&cv.getContext('2d'),dpr=devicePixelRatio||1,P=[],H=[];
function burst(){};
if(x){
 const rs=()=>{cv.width=innerWidth*dpr;cv.height=innerHeight*dpr};rs();addEventListener('resize',rs);
 for(let i=0;i<26;i++)H.push({x:Math.random(),y:Math.random(),s:8+Math.random()*16,v:.0003+Math.random()*.0006,r:Math.random()});
 const heart=(px,py,s)=>{x.beginPath();x.moveTo(px,py+s*.3);x.bezierCurveTo(px,py-s*.2,px-s,py-s*.2,px-s,py+s*.35);x.bezierCurveTo(px-s,py+s*.8,px,py+s*1.1,px,py+s*1.3);x.bezierCurveTo(px,py+s*1.1,px+s,py+s*.8,px+s,py+s*.35);x.bezierCurveTo(px+s,py-s*.2,px,py-s*.2,px,py+s*.3);x.fill()};
 const COL=['#ff4fa3','#ff8fc7','#ffd6ea','#fff','#ffb3d9'];
 burst=(px,py,n=70,cols=COL)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=1+Math.random()*5;P.push({x:px*dpr,y:py*dpr,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:cols[i%cols.length]})}};
 (function loop(){try{x.clearRect(0,0,cv.width,cv.height);H.forEach(h=>{h.y-=h.v;if(h.y<-.05){h.y=1.05;h.x=Math.random()}x.globalAlpha=.18+.25*h.r;x.fillStyle=h.r>.5?'#ff4fa3':'#ff8fc7';heart(h.x*cv.width+Math.sin(h.y*9+h.r*6)*12,h.y*cv.height,h.s*dpr*.5)});
 P=P.filter(p=>p.l>0);P.forEach(p=>{p.x+=p.vx*dpr;p.y+=p.vy*dpr;p.vy+=.06;p.l-=.014;x.globalAlpha=Math.max(p.l,0);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2.4*dpr,0,6.28);x.fill()})}catch(e){}requestAnimationFrame(loop)})();
}
let ac;function chime(){try{ac=ac||new AudioContext();[784,988,1319].forEach((f,i)=>{const t=ac.currentTime+i*.12,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.15,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.9);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1)})}catch(e){}}
const toast=m=>{const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2400)};
/* ---------- helpers ---------- */
const img=(src,cls='photo',cap='')=>`<div class="${cls}" data-z="${src}"><img src="${src}" alt="" loading="lazy" onerror="this.parentNode.removeAttribute('data-z');this.outerHTML='<div class=empty>♡<span>Add '+'${src}'.split('/').pop()+'</span></div>'">${cap?`<span class="cap">${cap}</span>`:''}</div>`;
const rail=a=>`<div class="rail">${a.map(c=>`<div class="card script">${c}</div>`).join('')}</div>`;
const next=n=>{const i=ORDER.indexOf(n),t=C.pages[i+1];return t?`<a class="btn rv" href="${t[0]}.html" data-go>${t[1]} →</a>`:''};
const ymd=d=>{const a=new Date(d),b=new Date();let y=b.getFullYear()-a.getFullYear(),m=b.getMonth()-a.getMonth(),dd=b.getDate()-a.getDate();if(dd<0){m--;dd+=new Date(b.getFullYear(),b.getMonth(),0).getDate()}if(m<0){y--;m+=12}return `${y} years, ${m} months, ${dd} days`};
const nums=(el,d)=>{const t=Math.max(0,Math.floor((Date.now()-new Date(d))/1e3));el.innerHTML=[['Days',t/86400|0],['Hours',t/3600%24|0],['Minutes',t/60%60|0],['Seconds',t%60]].map(a=>`<div><b>${a[1]}</b>${a[0]}</div>`).join('')};
const isBirthdayToday=()=>{if(!C.birthday)return false;const n=new Date(),[m,d]=C.birthday.split('-').map(Number);return n.getMonth()+1===m&&n.getDate()===d};
const ordinal=n=>{const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
const ageLine=()=>{if(!C.birthYear||!C.birthday)return'';const n=new Date(),[m,d]=C.birthday.split('-').map(Number);let age=n.getFullYear()-C.birthYear;if(n.getMonth()+1<m||(n.getMonth()+1===m&&n.getDate()<d))age--;return ordinal(age)};
/* ---------- pages ---------- */
const R={
lock:()=>`<div class="box"><div class="heartic">♥</div><h2>Access Our World</h2><p class="sub small">A special place, just for you ♡</p><input id="nm" type="text" placeholder="Your nickname" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" readonly="false" disabled="false" tabindex="0"><input id="pw" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="Password (numbers only)" autocomplete="off" autocorrect="off" spellcheck="false" readonly="false" disabled="false" tabindex="0"><button id="go" class="btn" type="button">Unlock Surprise</button><div class="err" id="er"></div><p class="sub small">${C.hint}</p><p class="sub small">Made with love by ${C.him}</p></div>`,

home:()=>`<section class="hero herobg" style="--hb:url('hero.jpeg')">${isBirthdayToday()?`<div class="todaybadge">✦ Today is the day ✦</div>`:''}<p class="tag">A surprise for you</p><h1>Happy ${ageLine()?ageLine()+' ':''}Birthday<br>${C.her}</h1><p class="sub">${isBirthdayToday()?C.birthdayMsg:C.hero}</p><p class="sub small">${C.heroSub}</p><a class="btn" href="story.html" data-go>Begin our story ♡</a></section>

<section class="rv"><h2>Make a wish, ${C.nick}</h2><p class="sub">Tap each candle to blow it out.</p><div class="cds">${'<button class="cd" aria-label="Candle"></button>'.repeat(5)}</div><p class="script" id="wsh"></p></section>

<section class="rv pinkcard"><h2>Your cake is waiting</h2>${img('assets/images/cake.jpg','photo cakephoto','Happy Birthday, my love')}<p class="sub">I picked this one knowing it is exactly the kind of pretty, soft, pink thing you would stop and smile at. Blow the candles above, and imagine I am right there lighting them with you.</p></section>

<section class="rv"><h2>My favourite view</h2>${img('birthdayimage.jpeg')}<p class="sub">Every time I look at this picture, the world goes quiet and only you remain. That smile is the whole reason I keep counting days until I see it again in person.</p></section>

<section class="rv"><h2>Your smile, in your own words</h2>${rail(C.quotes)}</section>${next('home')}`,

story:()=>`<section><p class="tag">Chapter by chapter</p><h2>Our Story</h2><p class="sub">From one quiet glance at the academy to a love that now crosses countries. Every line below actually happened — I did not write a single word of it to sound nice, it already was.</p></section>

<section class="rv"><div class="card lkc" id="fm"><b>♥ Tap to open the day it all began</b></div></section>

<section class="rv"><div class="tl">${C.timeline.map((t,i)=>t[2]?'':`<div class="card rv tl${i%2}"><b>${t[0]}</b><br>${t[1]}</div>`).join('')}</div></section>

<section class="rv"><h2>Our favourite places</h2><p class="sub">Not just places on a map — these are where our story actually lives.</p><div class="chips">${C.places.map(p=>`<span>${p[0]}</span>`).join('')}</div><p class="sub small">Tap "Memories" below for the full story behind each one.</p></section>${next('story')}`,

memories:()=>`<section><p class="tag">One by one</p><h2>Every Little Memory</h2><p class="sub">Some of the photos and moments I never want to forget — a few of them are below, each with the story behind it.</p></section>
${[
 ['assets/images/gallery/image01.jpeg','Hunza Den, Hunza Dining','This is one of my favourite photos of us — you were laughing at something I said right under that sign. Love, peace, food, and you on my arm. That day felt like a postcard.'],
 ['assets/images/gallery/image02.jpeg','Your ring','This little close-up still gets me. I remember exactly how nervous I was giving it to you, and exactly how calm you made me feel right after.'],
 ['assets/images/gallery/image03.jpeg','A quiet evening out','Dressed up, standing against that old brick wall, pretending we were not freezing. You still looked unfairly beautiful in the cold.'],
 ['assets/images/gallery/image04.jpeg','Mirror selfie, café afternoon','The kind of ordinary afternoon that I would replay a hundred times if I could. Nothing special happened — except you were there, which made it special anyway.'],
 ['assets/images/gallery/image05.jpeg','Just us, in a hallway mirror','No plan, no reason, just the two of us killing time and somehow making a memory out of nothing.']
].map((m,i)=>`<section class="rv memcard mem${i%2}">${img(m[0],'photo memphoto',m[1])}<div class="memtext"><h3>${m[1]}</h3><p class="sub">${m[2]}</p></div></section>`).join('')}

<section class="rv"><h2>Our favourite places, in full</h2>${C.places.map(p=>`<div class="card placecard"><b>${p[0]}</b><p class="sub">${p[1]}</p></div>`).join('')}</section>${next('memories')}`,

gallery:()=>`<section><h2>Our Precious Memories</h2><p class="sub">Moments that mean everything.</p><div class="tabs"><button class="on" data-t="m">Photos</button><button data-t="c">Our chats</button><button data-t="v">Videos</button></div></section>
<section id="tm" class="tp"><div class="grid">${[
  ['image01.jpeg','Hunza Dining'],['image02.jpeg','The Ring'],['image03.jpeg','Our Evening Out'],
  ['image04.jpeg','Café Mirror'],['image05.jpeg','Just Us']
].map(c=>img('assets/images/gallery/'+c[0],'photo',c[1])).join('')}</div></section>
<section id="tc" class="tp" hidden><p class="sub small">The little conversations that made the biggest days.</p><div class="phones">${[1,2].map(i=>img('assets/chats/chat0'+i+'.jpeg','phone')).join('')}</div></section>
<section id="tv" class="tp" hidden><div class="reels">${C.videos.map(v=>`<div class="reel"><video controls playsinline preload="metadata" src="${v.src}"></video><b>${v.title}</b><p class="sub small">${v.cap}</p></div>`).join('')}</div></section>${next('gallery')}`,

poetry:()=>`<section><h2>Shayari for you</h2><p class="sub">Words that say what my heart sometimes cannot. Swipe and tap to zoom.</p><div class="rail">${[1,2,3,4,5].map(i=>img('assets/poetry/poetry0'+i+'.jpg','pz')).join('')}</div></section>
<section class="rv"><h2>Written for you</h2>${C.poems.map(p=>`<div class="card"><div class="ur">${p[0]}</div><p class="sub">${p[1]}</p></div>`).join('')}</section>${next('poetry')}`,

distance:()=>`<section><p class="tag">Two countries, one heart</p><h2>Miles Apart</h2><p class="sub">${C.distance.text}</p></section>
<section class="rv distwrap"><svg viewBox="0 0 320 140" class="distmap" aria-hidden="true">
 <path id="flightpath" d="M30,100 Q160,-10 290,60" fill="none" stroke="#ff8fc799" stroke-width="2" stroke-dasharray="6 7"/>
 <circle cx="30" cy="100" r="6" fill="#ff4fa3"/><circle cx="290" cy="60" r="6" fill="#ff4fa3"/>
 <text x="30" y="122" text-anchor="middle" class="dlabel">${C.distance.from}</text>
 <text x="290" y="42" text-anchor="middle" class="dlabel">${C.distance.to}</text>
 <text x="160" y="118" text-anchor="middle" class="dkm">${C.distance.km} km</text>
 <g class="plane"><animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path="M30,100 Q160,-10 290,60"/><text font-size="16">✈</text></g>
</svg></section>
<section class="rv"><p class="sub">${C.distance.text2}</p></section>
<section class="rv"><p class="sub">Since we last stood in the same room</p><div class="nums" id="nd"></div></section>
<section class="rv"><h2>A promise across the distance</h2>${rail(C.promises)}</section>
<section class="rv"><h2>Someday, together</h2><p class="sub">Small, ordinary things that still feel impossibly far right now — but not forever.</p><div class="tl">${C.someday.map((s,i)=>`<div class="card rv tl${i%2}">${s}</div>`).join('')}</div></section>${next('distance')}`,

time:()=>`<section><h2>Our Time</h2><p class="sub">Counting every second since we met.</p><div class="ymd" id="y1"></div><div class="nums" id="n1"></div></section>
<section class="rv"><p class="sub">Since I told you "I love you"</p><div class="ymd" id="y2"></div><div class="nums" id="n2"></div></section>
<section class="rv"><p class="sub">Since we last met</p><div class="nums" id="n3"></div></section>
${C.birthday?`<section class="rv"><h2>${isBirthdayToday()?'Today is your birthday!':'Until your birthday'}</h2>${isBirthdayToday()?`<p class="script">${C.birthdayMsg}</p>`:`<div class="nums" id="n4"></div>`}</section>`:''}
<section class="rv"><h2>Miles apart, never away</h2><p class="sub">Long distance cannot hold a love like ours. I miss you more than any message could say.</p><button class="btn" id="hg">Send me a hug</button><p class="script" id="hm"></p></section>${next('time')}`,

love:()=>`<section><h2>A letter from my heart</h2><button class="env" id="ev"><big>✉</big>Tap the envelope</button><div class="card letter" id="lt"></div></section>
<section class="rv"><h2>Why I love you</h2>${rail(C.reasons)}</section>
<section class="rv"><h2>The wish jar</h2><button class="env" id="jr"><big>♥</big>Pull a wish</button><p class="script" id="jw"></p></section>
<section class="rv"><h2>Gift boxes</h2><p class="sub">Tap each box to open a little something.</p><div class="boxes">${C.gifts.map((g,i)=>`<button class="gbox" data-g="${i}"><span class="lid">🎁</span></button>`).join('')}</div><p class="script" id="gw"></p></section>
<section class="rv"><h2>Your favourites</h2><div class="fav">${C.favs.map(f=>`<div class="card"><b>${f[0]}</b>${f[1]}</div>`).join('')}</div></section>
<section class="rv"><h2>My promises</h2>${rail(C.promises)}</section>${next('love')}`,

surprise:()=>`<section class="hero" id="sg"><div class="heartic">★</div><h2>The best surprise</h2><p class="sub">One last gift is waiting for you, ${C.nick}.</p><button class="btn" id="og">Open the secret gift</button></section>
<section id="fn" hidden>${img('hero.jpeg','photo surprisephoto')}<h1>Happy Birthday<br>${C.her}</h1><p class="sub">Two voice messages from ${C.him}, only for you. Press play and close your eyes.</p>
${C.voices.map((v,i)=>`<div class="voicecard"><button class="vbtn sm" data-vo="${i}" aria-label="Play">▶</button><div><b>${v.label}</b><p class="sub small">${v.cap}</p></div><audio id="vo${i}" preload="auto" src="${v.src}" hidden></audio></div>`).join('')}
<p class="script">${C.final}</p><p class="script">I love you endlessly, ${C.him}</p></section>`};

const I={
lock(){const nm=$('#nm'),pw=$('#pw'),goBtn=$('#go');
 if(!nm||!pw||!goBtn)return;
 [nm,pw].forEach(el=>{el.disabled=false;el.readOnly=false;el.tabIndex=0;el.style.pointerEvents='auto';});
 const go=()=>{const u=nm.value.trim().toLowerCase(),p=pw.value.replace(/\D/g,'');
  pw.value=p;
  if(u===C.user&&C.passwords.includes(p)){S.set(K+'ok','1');start();chime();burst(innerWidth/2,innerHeight/3,140);setTimeout(()=>nav('home.html'),700)}
  else{const er=$('#er');if(er)er.textContent=!u?'Please type your nickname first.':'That is not it yet, jaan. Think of the day we met — numbers only.';const b=$('.box');if(b){b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400)}}
 };
 pw.addEventListener('input',()=>{const pos=pw.selectionStart;const clean=pw.value.replace(/\D/g,'');if(pw.value!==clean){pw.value=clean;try{pw.setSelectionRange(Math.min(pos,clean.length),Math.min(pos,clean.length))}catch(e){}}});
 goBtn.addEventListener('click',go);
 pw.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
 nm.addEventListener('keydown',e=>{if(e.key==='Enter')pw.focus()});
},
home(){let b=0;$$('.cd').forEach(c=>c.onclick=()=>{if(c.classList.contains('out'))return;c.classList.add('out');const r=c.getBoundingClientRect();burst(r.x+20,r.y,25);if(++b==5){burst(innerWidth/2,innerHeight/2,160);chime();$('#wsh').textContent=C.wish}})},
story(){$('#fm').onclick=e=>{const t=C.timeline[1];e.currentTarget.innerHTML=`<b>${t[0]}</b><br>${t[1]}`;e.currentTarget.style.textAlign='left';burst(innerWidth/2,e.clientY,90);chime()}},
memories(){},
gallery(){$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(z=>z.classList.toggle('on',z==b));$$('.tp').forEach(s=>s.hidden=s.id!=='t'+b.dataset.t)})},
poetry(){},
distance(){const t=()=>nums($('#nd'),C.lastMeet);t();tick=setInterval(t,1000)},
time(){const t=()=>{[['#n1',C.met],['#n2',C.loveDay],['#n3',C.lastMeet]].forEach(a=>nums($(a[0]),a[1]));$('#y1').textContent=ymd(C.met);$('#y2').textContent=ymd(C.loveDay);
 if(C.birthday&&$('#n4')){const n=new Date(),[m,d]=C.birthday.split('-'),T=new Date(n.getFullYear(),m-1,d);if(T<n)T.setFullYear(n.getFullYear()+1);const s=Math.floor((T-n)/1e3);$('#n4').innerHTML=[['Days',s/86400|0],['Hours',s/3600%24|0],['Minutes',s/60%60|0],['Seconds',s%60]].map(a=>`<div><b>${a[1]}</b>${a[0]}</div>`).join('')}};
 t();tick=setInterval(t,1000);$('#hg').onclick=()=>{$('#hm').textContent=C.hug;burst(innerWidth/2,innerHeight/2,90)}},
love(){$('#ev').onclick=e=>{e.currentTarget.style.display='none';const l=$('#lt');l.classList.add('show');chime();let i=0;const w=C.letter;(function ty(){l.textContent=w.slice(0,i+=2);if(i<w.length)setTimeout(ty,28)})()};let j=0;$('#jr').onclick=()=>{$('#jw').textContent=C.wishes[j++%C.wishes.length];burst(innerWidth/2,innerHeight/2,50)};
 $$('.gbox').forEach(b=>b.onclick=()=>{if(b.classList.contains('open'))return;b.classList.add('open');const r=b.getBoundingClientRect();burst(r.x+20,r.y,40);chime();$('#gw').textContent=C.gifts[b.dataset.g]})},
surprise(){$('#og').onclick=()=>{$('#sg').hidden=true;$('#fn').hidden=false;chime();burst(innerWidth/2,innerHeight/2,200);fw=setInterval(()=>burst(Math.random()*innerWidth,Math.random()*innerHeight*.6,80),700)};
 const pause=()=>{duck=true;mu.pause();setM()},back=()=>{duck=false;if(on)play()};
 $$('.vbtn[data-vo]').forEach(btn=>{const vo=$('#vo'+btn.dataset.vo);
  vo.onplay=()=>{pause();btn.textContent='❚❚'};vo.onpause=()=>{back();btn.textContent='▶'};vo.onended=()=>{back();btn.textContent='↻'};
  vo.onerror=()=>toast('Add your voice file for this message.');
  btn.onclick=()=>{$$('audio').forEach(a=>{if(a!==vo)a.pause()});if(vo.paused){vo.play().catch(()=>toast('Add your voice file for this message.'))}else vo.pause()}})}};
/* ---------- router ---------- */
let tick,fw;const nameOf=u=>(u.split('?')[0].split('#')[0].split('/').pop().replace('.html','')||'index');
function render(n){clearInterval(tick);clearInterval(fw);if(n==='index')n='lock';
 if(n!=='lock'&&C.requireLogin&&S.get(K+'ok')!=='1')return nav('index.html');
 if(n==='surprise'&&!ready()){toast('Visit every page first, my love ♡');return false}
 if(!R[n])n='home';
 const m=$('#page');m.dataset.page=n;
 try{m.innerHTML=R[n]()}catch(e){console.error('render failed for',n,e);m.innerHTML='<div class="box"><p class="sub">Something did not load right. Please refresh this page.</p></div>';return true}
 document.title=n==='lock'?'Access Our World':'For '+C.nick+' ♡';
 if(n!=='lock'){const s=seen();if(!s.includes(n)){s.push(n);LS.setItem(K+'seen',JSON.stringify(s))}shell();$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.p===n))}
 try{I[n]&&I[n]()}catch(e){console.error('interaction failed for',n,e)}
 setM();scrollTo(0,0);m.style.animation='none';m.offsetWidth;m.style.animation='';
 const io=new IntersectionObserver(e=>e.forEach(z=>z.isIntersecting&&(z.target.classList.add('in'),io.unobserve(z.target))),{threshold:.12});$$('.rv').forEach(z=>io.observe(z));return true}
function shell(){if(!$('#nav')){document.body.insertAdjacentHTML('beforeend','<header id="hud"><button id="mt" class="round" aria-label="Music">♪</button><span class="brand">Nimo ♡</span></header><nav id="nav"></nav><div id="lb"><img alt=""></div>')}
 $('#nav').innerHTML=C.pages.map(p=>`<a href="${p[0]}.html" data-go data-p="${p[0]}" class="${p[0]==='surprise'&&!ready()?'lk':''}"><b>${p[2]}</b>${p[1]}</a>`).join('')}
function nav(u){const n=nameOf(u);
 if(n!=='index'&&n==='surprise'&&!ready()){toast('Visit every page first, my love ♡');return}
 try{if(render(n)!==false)history.pushState({},'',u)}catch(e){location.href=u}}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(a){e.preventDefault();nav(a.getAttribute('href'));if(a.closest('#nav'))setTimeout(()=>shell(),0)}
 const z=e.target.closest('[data-z]');if(z){$('#lb img').src=z.dataset.z;$('#lb').classList.add('on')}if(e.target.closest('#lb'))$('#lb').classList.remove('on')});
addEventListener('popstate',()=>render(nameOf(location.pathname)));
try{const first=nameOf(location.pathname)||'index';if(render(first==='index'||!R[first]?'lock':first)===false)render('home')}catch(e){console.error('boot failed',e);document.title='Access Our World';const m=$('#page');if(m)m.innerHTML=R.lock();try{I.lock()}catch(e2){}}
