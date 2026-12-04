:root{--bg:#2a0514;--plum:#6e1240;--pink:#ff4fa3;--rose:#ff8fc7;--soft:#ffe3f1;--mut:#f3b8d6;color-scheme:dark}
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}html{scroll-behavior:smooth}
body{background:radial-gradient(ellipse at 50% -10%,var(--plum),var(--bg) 65%) fixed;color:var(--soft);font:400 clamp(1.05rem,3.6vw,1.25rem)/1.65 'Cormorant Garamond',Georgia,serif;overflow-x:hidden;min-height:100svh}
canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
h1,h2{font-family:'Great Vibes',cursive;font-weight:400;color:#fff;line-height:1.1;text-shadow:0 0 12px var(--pink),0 0 34px #ff4fa3aa}h1{font-size:clamp(3.2rem,15vw,7rem)}h2{font-size:clamp(2.3rem,9vw,3.6rem)}
h3{font-family:'Great Vibes',cursive;font-weight:400;color:#fff;font-size:clamp(1.6rem,6vw,2.2rem);text-shadow:0 0 10px #ff4fa388}
.sub{color:var(--mut);max-width:34rem}.small{font-size:.95rem}.script{font-family:'Great Vibes',cursive;color:var(--rose);font-size:clamp(1.7rem,6vw,2.4rem)}.tag{letter-spacing:.35em;text-transform:uppercase;font-size:.8rem;color:var(--rose)}
.ur{font-family:'Noto Nastaliq Urdu',serif;direction:rtl;line-height:2.5;font-size:clamp(1.1rem,4.4vw,1.45rem)}
.btn{display:inline-block;text-decoration:none;font:inherit;color:#fff;cursor:pointer;border:0;border-radius:99px;padding:.8rem 2rem;background:linear-gradient(135deg,#ff4fa3,#c2185b);box-shadow:0 0 26px #ff4fa388;transition:transform .2s}.btn:active{transform:scale(.96)}
button:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid var(--rose);outline-offset:3px}
input{font:inherit;color:#fff;background:#0007;border:1px solid #ff4fa377;border-radius:.9rem;padding:.75rem 1rem;width:100%}
#page{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:2.6rem;padding:4.6rem 1.1rem 7.6rem;max-width:44rem;margin:auto;animation:fi .8s}
@keyframes fi{from{opacity:0;transform:translateY(14px)}}
#page[data-page=lock]{min-height:100svh;justify-content:center;padding-bottom:2rem}
sec,section{width:100%;display:flex;flex-direction:column;align-items:center;gap:1rem;text-align:center}
section[hidden],sec[hidden]{display:none!important}
.hero{min-height:70svh;justify-content:center;position:relative;border-radius:1.4rem;overflow:hidden;padding:2.6rem 1.2rem}
.hero h1{animation:glow 3s infinite alternate}@keyframes glow{to{text-shadow:0 0 22px var(--pink),0 0 60px var(--pink)}}
.herobg{background:linear-gradient(0deg,#2a0514f2,#6e1240cc),var(--hb) center/cover}
.rv{opacity:0;transform:translateY(22px);transition:.8s cubic-bezier(.2,.7,.3,1)}.rv.in{opacity:1;transform:none}
.mem0.rv{transform:translate(-26px,14px)}.mem1.rv{transform:translate(26px,14px)}.mem0.rv.in,.mem1.rv.in{transform:none}
.tl0.rv{transform:translateX(-24px)}.tl1.rv{transform:translateX(24px)}.tl0.rv.in,.tl1.rv.in{transform:none}
.box{width:min(92vw,23rem);display:flex;flex-direction:column;align-items:center;gap:.8rem;text-align:center;padding:1.8rem;border:1px solid #ff4fa366;border-radius:1.5rem;background:#ffffff0a;backdrop-filter:blur(10px)}
.heartic{font-size:3rem;color:var(--pink);filter:drop-shadow(0 0 14px var(--pink));animation:bob 2.2s infinite ease-in-out}@keyframes bob{50%{transform:translateY(-8px) scale(1.06)}}
.err{color:var(--rose);min-height:1.3rem}.shake{animation:sh .4s}@keyframes sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
#hud{position:fixed;z-index:20;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top) + .5rem) .9rem .5rem;background:linear-gradient(#2a0514ee,transparent)}
.brand{font-family:'Great Vibes',cursive;font-size:1.8rem;color:var(--rose)}.round{width:2.5rem;height:2.5rem;border-radius:50%;border:1px solid #ff4fa388;background:#0009;color:var(--rose);font-size:1.2rem;cursor:pointer}.round.off{opacity:.45}
#nav{position:fixed;z-index:20;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + .6rem);display:flex;gap:.1rem;padding:.35rem;border-radius:99px;background:#2a0514dd;border:1px solid #ff4fa355;backdrop-filter:blur(12px);max-width:97vw;overflow-x:auto;scrollbar-width:none}
#nav::-webkit-scrollbar{display:none}
#nav a{display:flex;flex-direction:column;align-items:center;min-width:2.7rem;padding:.3rem .35rem;border-radius:99px;color:var(--mut);text-decoration:none;font-size:.58rem;line-height:1.2;flex:0 0 auto}#nav a b{font-size:1.1rem;font-weight:400}#nav a.on{background:linear-gradient(135deg,#ff4fa3,#c2185b);color:#fff}#nav a.lk{opacity:.5}
.toast{position:fixed;z-index:40;left:50%;bottom:5.5rem;transform:translateX(-50%);background:#ff4fa3;color:#fff;padding:.6rem 1.2rem;border-radius:99px;font-size:.95rem;animation:fi .4s}
.card{width:100%;padding:1.1rem 1.2rem;border:1px solid #ff4fa355;border-radius:1.2rem;background:linear-gradient(160deg,#ff4fa32a,#ffffff08)}
.pinkcard{padding:2rem 1.2rem;border-radius:1.6rem;background:radial-gradient(ellipse at 50% 0%,#ff8fc74d,#6e124033);border:1px solid #ff8fc755}
.photo{width:min(100%,22rem);aspect-ratio:4/5;border:8px solid #fff;border-bottom-width:30px;border-radius:.3rem;box-shadow:0 12px 40px #000c;transform:rotate(-1.5deg);overflow:hidden;background:#6e1240;cursor:zoom-in;position:relative}.photo img{width:100%;height:100%;object-fit:cover}
.cakephoto{aspect-ratio:3/4;border-color:#ffe3f1}
.memphoto{aspect-ratio:3/4}
.empty{display:grid;place-items:center;align-content:center;gap:.2rem;color:#ff8fc7aa;font-size:.8rem;padding:.5rem;text-align:center;background:#ff4fa314;border:1px dashed #ff4fa366;width:100%;height:100%}
.cap{position:absolute;left:0;right:0;bottom:-26px;color:#3d0a2b;font-family:'Great Vibes',cursive;font-size:1.2rem;line-height:1.6}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.1rem 1rem;width:100%}.grid .photo{width:100%;transform:rotate(-2deg);border-width:5px 5px 24px}.grid .photo:nth-child(even){transform:rotate(2deg)}
.phones{display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;width:100%}.phone{aspect-ratio:9/16;border:6px solid #2a0a20;border-radius:1.4rem;overflow:hidden;box-shadow:0 0 22px #ff4fa355;cursor:zoom-in;background:#2a0a20}.phone img{width:100%;height:100%;object-fit:cover}
.tabs{display:flex;gap:.5rem}.tabs button{font:inherit;color:var(--mut);background:none;border:1px solid #ff4fa377;border-radius:99px;padding:.4rem 1.1rem;cursor:pointer}.tabs button.on{background:#ff4fa3;color:#fff}
video{width:100%;border-radius:1rem;border:1px solid #ff4fa377;box-shadow:0 0 30px #ff4fa355;background:#000}
.reels{display:flex;flex-direction:column;gap:1.6rem;width:100%}.reel{width:100%;padding:1rem;border-radius:1.2rem;border:1px solid #ff4fa355;background:linear-gradient(160deg,#ff4fa31f,#ffffff06)}.reel video{aspect-ratio:9/16;object-fit:cover;max-height:70svh;margin:auto;display:block}.reel b{display:block;margin-top:.6rem;color:#fff;font-family:'Great Vibes',cursive;font-size:1.5rem}
.tl{width:100%;display:flex;flex-direction:column;gap:.9rem;text-align:left;border-left:2px solid #ff4fa377;padding-left:1rem}.tl .card b{color:var(--rose);font-weight:600}.lkc{cursor:pointer;border-color:var(--rose);text-align:center}
.rail{display:flex;gap:1rem;overflow-x:auto;width:100%;padding:.6rem .3rem;scroll-snap-type:x mandatory}.rail>*{flex:0 0 min(78vw,18rem);scroll-snap-align:center}.rail .card{padding:1.4rem}
.rail .pz{border-radius:.8rem;overflow:hidden;border:1px solid #ff4fa377;cursor:zoom-in;min-height:14rem;background:#2a0a20}.pz img{width:100%;display:block}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}.chips span{padding:.3rem .9rem;border:1px solid #ff4fa377;border-radius:99px;background:#ff4fa314}
.nums{display:flex;gap:.6rem;flex-wrap:wrap;justify-content:center}.nums div{min-width:4.6rem;padding:.7rem .5rem;border:1px solid #ff4fa377;border-radius:1rem;background:#0005;font-size:.9rem}.nums b{display:block;font-size:2rem;color:#fff;font-weight:600}.ymd{color:var(--rose);font-size:1.2rem}
.cds{display:flex;gap:1rem;margin-top:2.2rem}.cd{width:2.4rem;height:6.5rem;border:0;border-radius:.4rem;position:relative;cursor:pointer;background:linear-gradient(#ffe0f055,#ff8fc799)}
.cd:after{content:"";position:absolute;left:50%;top:-1.8rem;width:1rem;height:1.6rem;margin-left:-.5rem;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:radial-gradient(#fff,#ffd27a 55%,#ff5c8a);box-shadow:0 0 22px #ffb3d6;animation:fl .5s infinite alternate}.cd.out:after{display:none}@keyframes fl{to{transform:scale(1.15,.9) rotate(4deg)}}
.env{width:min(88vw,22rem);cursor:pointer;border:0;color:#fff;padding:2rem;border-radius:1rem;background:linear-gradient(135deg,#ff4fa3,#7a1250);box-shadow:0 12px 40px #000a;font:inherit}.env big{display:block;font-size:3rem}
.letter{display:none;text-align:left;line-height:1.85;white-space:pre-line}.letter.show{display:block;animation:fi 1s}
.fav{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;width:100%}.fav .card b{display:block;color:var(--rose);font-weight:600;letter-spacing:.1em;text-transform:uppercase;font-size:.8rem}
.todaybadge{letter-spacing:.25em;text-transform:uppercase;font-size:.75rem;color:#fff;background:linear-gradient(135deg,#ff4fa3,#c2185b);padding:.4rem 1.1rem;border-radius:99px;box-shadow:0 0 20px #ff4fa388;margin-bottom:.4rem;animation:bob 2.2s infinite ease-in-out}
.boxes{display:flex;gap:.9rem;flex-wrap:wrap;justify-content:center;margin-top:.4rem}
.gbox{width:4.2rem;height:4.2rem;border-radius:1rem;border:1px solid #ff4fa377;background:linear-gradient(160deg,#ff4fa33a,#ffffff0d);font-size:1.8rem;cursor:pointer;transition:transform .25s}
.gbox.open{background:linear-gradient(160deg,#ff4fa3,#c2185b);transform:scale(1.08) rotate(-4deg)}
.vbtn{width:7.5rem;height:7.5rem;border-radius:50%;border:2px solid var(--pink);background:radial-gradient(#ff4fa355,#0000 70%);color:#fff;font-size:2.8rem;cursor:pointer;animation:pulse 1.8s infinite;flex:0 0 auto}@keyframes pulse{50%{box-shadow:0 0 0 18px #ff4fa322}}
.vbtn.sm{width:3.6rem;height:3.6rem;font-size:1.3rem}
.voicecard{display:flex;align-items:center;gap:1rem;width:100%;text-align:left;padding:.9rem 1rem;border:1px solid #ff4fa355;border-radius:1.1rem;background:#ff4fa314}.voicecard b{color:#fff}
.surprisephoto{width:min(80%,16rem)}
audio{width:100%;max-width:22rem;filter:hue-rotate(300deg)}
#lb{position:fixed;inset:0;z-index:60;background:#000e;display:none;align-items:center;justify-content:center}#lb.on{display:flex}#lb img{max-width:95vw;max-height:92vh}
/* memories page */
.memcard{display:flex;flex-direction:column;align-items:center;gap:1.1rem;padding:1.4rem;border-radius:1.4rem;border:1px solid #ff4fa333;background:#ff4fa30d}
.memtext{max-width:28rem}
.placecard{text-align:left}.placecard b{display:block;color:var(--rose);font-weight:600;margin-bottom:.2rem}
/* distance page */
.distwrap{padding:1rem 0}
.distmap{width:100%;max-width:26rem}
.dlabel{fill:var(--rose);font:italic 9px 'Cormorant Garamond',serif}
.dkm{fill:#fff;font:600 11px 'Cormorant Garamond',serif;letter-spacing:.05em}
.plane text{fill:#fff}
@media(min-width:760px){.grid{grid-template-columns:repeat(3,1fr)}.phones{grid-template-columns:repeat(3,1fr)}
 .memcard{flex-direction:row;text-align:left}.mem1{flex-direction:row-reverse}.memcard .memphoto{width:16rem;flex:0 0 auto}
 .reels{flex-direction:row}.reel{flex:1}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}


/* Login input interaction fix */
#cv { pointer-events: none !important; z-index: 0 !important; }
#page { position: relative; z-index: 2; }
#page[data-page="lock"] .box {
  position: relative;
  z-index: 5;
  isolation: isolate;
}
#page[data-page="lock"] .box input {
  display: block;
  position: relative;
  z-index: 6;
  width: 100%;
  min-height: 3.2rem;
  pointer-events: auto !important;
  user-select: text !important;
  -webkit-user-select: text !important;
  touch-action: manipulation;
  cursor: text;
}
#page[data-page="lock"] .box input:focus {
  outline: 2px solid #ff8fc7;
  outline-offset: 2px;
}
