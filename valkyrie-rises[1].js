/* Valkyrie Rises: inline pass animation for ACT Lab's Agilent 7850 ("Valkyrie").
   Usage: <div data-valkyrie="rises" data-kick="Passed: tune check report" data-date="Tuesday, December 15, 2026" data-checks="Precision|Oxide|..."></div>
          <script src="https://cdn.jsdelivr.net/gh/Shatoshi-Anderson/valkyrie-assets@COMMIT/valkyrie-rises.js"></script> */
(function(){
const me=document.currentScript;const B=me.src.replace(/[^/]*$/,'');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const host=document.querySelector('[data-valkyrie="rises"]')||(()=>{const d=document.createElement('div');me.parentNode.insertBefore(d,me);return d})();
const kick=host.dataset.kick||'Passed: tune check report';
const date=host.dataset.date||new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
const checks=(host.dataset.checks||'Sensitivity|Precision (RSD)|Oxide ratio|Doubly charged|Mass axis|Background').split('|');
if(!document.getElementById('vr-font')){const l=document.createElement('link');l.id='vr-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Metal+Mania&family=Barlow+Condensed:wght@500;600;700&display=swap';document.head.appendChild(l)}
const st=document.createElement('style');st.textContent=`.vr{--bg:#0b0806;--ink:#f6ecd9;--muted:#bfae95;--gold:#e8b04a;--dawn:#ffb347;--line:rgba(232,176,74,.3);background:var(--bg);color:var(--ink);font:17px/1.5 "Barlow Condensed",system-ui,sans-serif;border-radius:12px;overflow:hidden}
.vr *{box-sizing:border-box}
@media (prefers-reduced-motion:reduce){.vr *{animation:none!important}}
.scene{position:relative;aspect-ratio:1200/700;background:#0b0806;overflow:hidden}
.scene>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
@media(max-width:560px){.scene{aspect-ratio:880/640}}
.fb{transform-box:fill-box;transform-origin:50% 100%}
.fc{transform-box:fill-box;transform-origin:50% 50%}
#cam{transform-box:view-box;transform-origin:700px 640px;animation:push 16s ease-in-out infinite alternate}
@keyframes push{to{transform:scale(1.05)}}
.dusk{opacity:0}
.vr.play .dusk{animation:dusk 1.6s ease-out .2s both}
@keyframes dusk{from{opacity:.55}}
.fireglow{mix-blend-mode:screen;filter:blur(9px) brightness(1.35) saturate(1.3);animation:flick 2.3s steps(9,jump-none) infinite}
@keyframes flick{0%{opacity:.4}12%{opacity:.6}23%{opacity:.35}37%{opacity:.66}48%{opacity:.45}61%{opacity:.62}74%{opacity:.38}86%{opacity:.56}100%{opacity:.42}}
.sun{mix-blend-mode:screen;transform-box:fill-box;transform-origin:50% 50%;animation:sunp 4.2s ease-in-out infinite alternate}
@keyframes sunp{to{transform:scale(1.12);opacity:.8}}
.vr.play .sunin{animation:sunin 1.4s cubic-bezier(.2,.8,.3,1) .35s both}
@keyframes sunin{0%{opacity:0;transform:scale(.4)}45%{opacity:1;transform:scale(1.35)}100%{transform:none}}
.rays{mix-blend-mode:screen;transform-box:view-box;transform-origin:339px 218px;animation:rsw 9s ease-in-out infinite alternate}
@keyframes rsw{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
.raysin{opacity:.55}
.vr.play .raysin{animation:raysin 1.8s ease-out .4s both}
@keyframes raysin{0%{opacity:0}40%{opacity:1}}
.flame{animation:fk var(--t) ease-in-out infinite alternate}
@keyframes fk{0%{transform:scale(1,1)}50%{transform:scale(.9,1.14)}100%{transform:scale(1.06,.92)}}
.ember{opacity:0;animation:ember var(--t) ease-out var(--d) infinite}
@keyframes ember{10%{opacity:.9}100%{transform:translate(var(--x),-520px);opacity:0}}
.mote{opacity:0;animation:mote var(--t) ease-in-out var(--d) infinite}
@keyframes mote{20%{opacity:.7}100%{transform:translate(var(--x),-260px);opacity:0}}
.feather{opacity:0;animation:drift var(--t) ease-in var(--d) infinite}
@keyframes drift{6%{opacity:.95}100%{transform:translate(var(--x),360px) rotate(var(--r));opacity:0}}
.flash,.cflash,.dust,.ring{opacity:0}
.vr.play .flash{animation:flash .55s ease-out 1.3s both}
@keyframes flash{0%{opacity:0}14%{opacity:.62}100%{opacity:0}}
.vr.play svg.shake{animation:shake .45s linear 1.36s both}
@keyframes shake{10%{transform:translate(-8px,6px)}25%{transform:translate(7px,-5px)}45%{transform:translate(-4px,3px)}70%{transform:translate(2px,-2px)}100%{transform:none}}
.vr.play .dust{animation:dust 1.1s ease-out 1.36s both}
@keyframes dust{0%{opacity:0;transform:scale(.3,.15)}5%{opacity:.75;transform:scale(.3,.15)}100%{opacity:0;transform:scale(2.8,.55)}}
.vr.play .ring{animation:ring 1s ease-out 1.36s both}
@keyframes ring{0%{opacity:.9;transform:scale(.2,.08)}100%{opacity:0;transform:scale(3.2,.9)}}
#fig{transform-box:view-box;transform-origin:750px 662px;filter:drop-shadow(0 0 7px rgba(255,190,100,.32)) brightness(.97)}
.vr.play #fig{animation:charge 1s ease-in-out .3s both,gild 1.4s ease-out 1.3s}
@keyframes charge{30%{transform:translateY(4px) scale(1.01,.985)}70%{transform:translateY(7px) scale(1.015,.975)}100%{transform:none}}
@keyframes gild{from{filter:drop-shadow(0 0 22px rgba(255,214,140,.9)) brightness(1.28)}}
.poseS,.poseF,.hover{transform-box:view-box;transform-origin:750px 662px}
.poseS{opacity:0}
.vr.play .poseS{animation:outS .16s linear 1.36s both}
@keyframes outS{from{opacity:1}to{opacity:0}}
.poseF{transform:translateY(-44px)}
.vr.play .poseF{animation:lift 1.25s cubic-bezier(.2,.75,.25,1) 1.36s both}
@keyframes lift{0%{opacity:0;transform:none}12%{opacity:1;transform:translateY(-6px)}100%{transform:translateY(-44px)}}
.hover{animation:bob 2.8s ease-in-out infinite alternate}
@keyframes bob{from{transform:translateY(5px)}to{transform:translateY(-6px)}}
.shadowF{transform-box:fill-box;transform-origin:50% 50%;opacity:.55;transform:scale(.7)}
.vr.play .shadowF{animation:shf 1.25s ease-out 1.36s both}
@keyframes shf{from{opacity:1;transform:none}}
.wg{transform-box:view-box;animation:var(--wa) var(--wt) ease-in-out infinite alternate}
@keyframes wL{from{transform:rotate(var(--w1))}to{transform:rotate(var(--w2))}}
@keyframes wR{from{transform:rotate(calc(var(--w1)*-1))}to{transform:rotate(calc(var(--w2)*-1))}}
.cut{opacity:0}
.vr.play .cut{animation:cut 2.5s ease-in-out 2.2s both}
@keyframes cut{0%{opacity:0;transform:translateX(-90px)}10%{opacity:1;transform:none}86%{opacity:1;transform:none}100%{opacity:0;transform:translateX(60px)}}
.cupush{transform-box:view-box;transform-origin:600px 305px}
.vr.play .cupush{animation:cupush 2.6s linear 2.2s both}
@keyframes cupush{from{transform:scale(1)}to{transform:scale(1.1)}}
.vr.play .cry{animation:cry .08s linear 2.95s both}
@keyframes cry{from{opacity:0}}
.vr.play .cryjolt{animation:jolt .32s linear 2.95s both}
@keyframes jolt{15%{transform:translate(-5px,3px)}35%{transform:translate(4px,-3px)}60%{transform:translate(-2px,1px)}100%{transform:none}}
.vr.play .cflash{animation:flash .4s ease-out 2.95s both}
.vr.play .up{animation:up1 1s cubic-bezier(.3,1.5,.5,1) var(--d) both}
@keyframes up1{0%{transform:scaleY(.22);filter:grayscale(1) brightness(.55)}45%{filter:none}100%{transform:none}}
.vr.play .tip{animation:tipin .4s ease-out calc(var(--d) + .55s) both}
@keyframes tipin{from{opacity:0}}
.chk{transform-box:fill-box;transform-origin:50% 50%}
.vr.play .chk{animation:chk .45s cubic-bezier(.3,1.6,.5,1) calc(var(--d) + .7s) both}
@keyframes chk{from{opacity:0;transform:scale(.2)}}
.lab{paint-order:stroke;stroke:#0b0806;stroke-width:7px;stroke-linejoin:round}
.info{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px;padding:20px 24px 24px;background:linear-gradient(#20160a,var(--bg) 90px)}
.txt{flex:1 1 300px}
.kick{font:700 17px/1.2 "Barlow Condensed",sans-serif;color:var(--dawn);margin:0 0 4px}
.vr h1{font:400 52px/1 "Metal Mania",Impact,serif;color:var(--gold);margin:0 0 8px}
.mark{width:.9em;height:.9em;vertical-align:-.1em;margin-right:.18em}
.meta{color:var(--muted);margin:0 0 12px}
.passed{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0}
.passed li{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 7px;border:1px solid var(--line);border-radius:4px;font-weight:600;font-size:15px}
.passed svg{width:16px;height:16px}
.side{display:flex;flex-direction:column;align-items:center;gap:14px}
.seal{display:grid;place-items:center;width:132px;height:132px;border-radius:50%;border:4px solid var(--gold);color:var(--muted);text-align:center;font:700 14px/1.1 "Barlow Condensed",sans-serif;text-transform:uppercase;padding:16px;transform:rotate(-8deg);box-shadow:inset 0 0 0 7px var(--bg),inset 0 0 0 10px rgba(232,176,74,.7)}
.seal b{display:block;font:400 26px/1 "Metal Mania",Impact,serif;text-transform:none;color:var(--gold);margin-bottom:4px}
.vr button{font:700 17px "Barlow Condensed",sans-serif;text-transform:uppercase;min-height:40px;padding:0 22px;border:2px solid var(--gold);border-radius:4px;background:transparent;color:var(--ink);cursor:pointer}
.vr button:hover{background:var(--gold);color:#1a1208}
.vr.play h1{animation:hrise .6s cubic-bezier(.2,.9,.3,1.2) 2.3s both}
@keyframes hrise{0%{opacity:0;transform:translateY(40px) scale(.94)}70%{opacity:1;transform:translateY(-6px)}100%{transform:none}}
.vr.play .meta,.vr.play .kick{animation:upt .5s ease-out 2.7s both}
@keyframes upt{from{opacity:0;transform:translateY(14px)}}
.vr.play .passed li{animation:slide .4s ease-out var(--d) both}
@keyframes slide{from{opacity:0;transform:translateX(-30px)}}
.vr.play .seal{animation:seal .5s cubic-bezier(.3,1.5,.5,1) 4.1s both}
@keyframes seal{0%{opacity:0;transform:scale(2.2) rotate(-30deg)}100%{transform:rotate(-8deg)}}
`;document.head.appendChild(st);
host.innerHTML=`<div class="vr play" id="vr">
<div class="scene">
<svg id="sv" class="shake" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
<linearGradient id="gb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8a00"/><stop offset=".5" stop-color="#ffb347"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></linearGradient>
<linearGradient id="gc" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></linearGradient>
<radialGradient id="sun"><stop offset="0" stop-color="#fff6d8" stop-opacity=".95"/><stop offset=".18" stop-color="#ffd27a" stop-opacity=".6"/><stop offset=".5" stop-color="#ff9a3c" stop-opacity=".18"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
<linearGradient id="ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff1c8" stop-opacity=".5"/><stop offset="1" stop-color="#fff1c8" stop-opacity="0"/></linearGradient>
<radialGradient id="mt"><stop offset="0" stop-color="#fff0c8" stop-opacity=".9"/><stop offset=".6" stop-color="#ffc36b" stop-opacity=".35"/><stop offset="1" stop-color="#ffc36b" stop-opacity="0"/></radialGradient>
<radialGradient id="footsh"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".6" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="ringg"><stop offset=".55" stop-color="#ffd27a" stop-opacity="0"/><stop offset=".8" stop-color="#ffe7a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<linearGradient id="pk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#a8650f"/><stop offset=".55" stop-color="#e8b04a"/><stop offset="1" stop-color="#fff3c4"/></linearGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="hairS" x="-50%" y="-50%" width="200%" height="200%"><feTurbulence type="fractalNoise" baseFrequency=".018 .045" numOctaves="2" seed="4" result="n"/><feOffset in="n" result="m"><animate attributeName="dx" values="0;34;0" dur="5.4s" repeatCount="indefinite"/><animate attributeName="dy" values="0;-12;0" dur="3.6s" repeatCount="indefinite"/></feOffset><feDisplacementMap in="SourceGraphic" in2="m" scale="8" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="hairF" x="-50%" y="-50%" width="200%" height="200%"><feTurbulence type="fractalNoise" baseFrequency=".006 .016" numOctaves="2" seed="9" result="n"/><feOffset in="n" result="m"><animate attributeName="dx" values="0;60;0" dur="4.6s" repeatCount="indefinite"/><animate attributeName="dy" values="0;-30;0" dur="3.3s" repeatCount="indefinite"/></feOffset><feDisplacementMap in="SourceGraphic" in2="m" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>
<g id="cam">
<image id="bgi" href="${B}bg.webp" x="0" y="0" width="1200" height="700" preserveAspectRatio="xMidYMid slice"/>
<use class="fireglow" href="#bgi"/>
<g id="fires" filter="url(#soft)" style="mix-blend-mode:screen;opacity:.55"></g>
<g class="raysin"><g class="rays" id="rays"></g></g>
<g class="sunin fc"><circle class="sun" cx="339" cy="218" r="170" fill="url(#sun)"/></g>
<rect class="dusk" x="-100" y="-100" width="1400" height="900" fill="#05030a"/>
<g id="motes"></g>
<g id="embers"></g>
<line x1="160" y1="662" x2="1040" y2="662" stroke="#e8d3a8" stroke-opacity=".5" stroke-width="2"/>
<g id="peaks"></g>
<ellipse class="ring fc" cx="750" cy="660" rx="120" ry="30" fill="url(#ringg)"/>
<g id="fig">
<g class="poseS"><g transform="translate(750 662) scale(.84) translate(-672 -741)">
<ellipse cx="672" cy="740" rx="170" ry="18" fill="url(#footsh)"/>
<g class="wg" style="transform-origin:628px 300px;--wa:wL;--wt:3.4s;--w1:1.6deg;--w2:-1.4deg"><image href="${B}stand_wingL.webp" x="320" y="18" width="707" height="731"/></g>
<g class="wg" style="transform-origin:718px 300px;--wa:wR;--wt:3.4s;--w1:1.6deg;--w2:-1.4deg"><image href="${B}stand_wingR.webp" x="320" y="18" width="707" height="731"/></g>
<image href="${B}stand_body.webp" x="320" y="18" width="707" height="731"/>
<image href="${B}stand_hair.webp" x="603" y="252" width="142" height="120" filter="url(#hairS)"/>
</g></g>
<g transform="translate(750 662) scale(.84) translate(-672 -741)"><ellipse class="shadowF" cx="672" cy="740" rx="170" ry="18" fill="url(#footsh)"/></g>
<g class="poseF"><g class="hover"><g transform="translate(750 662) scale(.84) translate(-672 -741)">
<g class="wg" style="transform-origin:628px 300px;--wa:wL;--wt:.85s;--w1:5deg;--w2:-3.5deg"><image href="${B}fly_wingL.webp" x="320" y="19" width="707" height="717"/></g>
<g class="wg" style="transform-origin:718px 300px;--wa:wR;--wt:.85s;--w1:5deg;--w2:-3.5deg"><image href="${B}fly_wingR.webp" x="320" y="19" width="707" height="717"/></g>
<image href="${B}fly_body.webp" x="320" y="19" width="707" height="717"/>
<image href="${B}fly_hair.webp" x="603" y="252" width="142" height="120" filter="url(#hairS)"/>
</g></g></g>
</g>
<g id="feathers"></g>
<ellipse class="dust fc" cx="750" cy="656" rx="210" ry="56" fill="#d8c3a0" fill-opacity=".3"/>
</g>
<clipPath id="cutclip"><rect x="452" y="236" width="296" height="138"/></clipPath>
<g class="cut"><rect x="-100" y="232" width="1400" height="146" fill="#0b0806" opacity=".9"/><line x1="-100" y1="232" x2="1300" y2="232" stroke="#e8b04a" stroke-width="3"/><line x1="-100" y1="378" x2="1300" y2="378" stroke="#e8b04a" stroke-width="3"/>
<g clip-path="url(#cutclip)"><rect x="452" y="236" width="296" height="138" fill="#1a1208"/>
<g class="cryjolt"><g class="cupush"><g transform="translate(319.1 150.3) scale(.418)">
<image href="${B}face_4.webp" x="0" y="0" width="1344" height="756"/>
<image href="${B}face_hair.webp" x="300" y="300" width="744" height="380" filter="url(#hairF)"/>
<image class="cry" href="${B}face_5.webp" x="0" y="0" width="1344" height="756"/>
</g></g></g>
<rect class="cflash" x="452" y="236" width="296" height="138" fill="#fff1c8"/>
</g></g>
<rect class="flash" x="-100" y="-100" width="1400" height="900" fill="#fff0c8"/>
</svg>
</div>
<div class="info">
<div class="txt">
<p class="kick">${esc(kick)}</p>
<h1><svg class="mark" id="sigt" viewBox="0 0 100 100" aria-hidden="true"></svg>Valkyrie rises.</h1>
<p class="meta" id="meta">Agilent 7850 ICP-MS</p>
<ul class="passed" id="passed" aria-label="Checks passed"></ul>
</div>
<div class="side">
<div class="seal" aria-label="Pass, cleared for calibration"><div><b>Pass</b>cleared for calibration</div></div>
<button id="again" type="button">Ride again</button>
</div>
</div>
</div>
`;
const $v=host.querySelector('#vr');

const root=$v;
let s=20261215;const r=()=>(s=s*16807%2147483647)/2147483647;
const $=id=>document.getElementById(id);
const set=(id,h)=>{$(id).innerHTML=h};
const f=n=>n.toFixed(1);
const flame=(x,b,w,h,lean)=>{const t=x+lean;return `M${f(x-w/2)},${b} C${f(x-w/2)},${f(b-h*.35)} ${f(t-w*.14)},${f(b-h*.6)} ${f(t)},${f(b-h)} C${f(t+w*.2)},${f(b-h*.62)} ${f(x+w/2)},${f(b-h*.38)} ${f(x+w/2)},${b} Z`};
const tongue=(x,b,w,h,lean,t)=>`<g class="flame fb" style="--t:${t}s"><path d="${flame(x,b,w,h,lean)}" fill="url(#gb)"/><path d="${flame(x,b,w*.55,h*.58,lean*.6)}" fill="url(#gc)"/></g>`;
let fi='';
for(const [x,b,w,h] of [[265,606,34,58],[1034,566,30,52],[955,430,16,26],[362,404,14,24]])for(let i=0;i<3;i++)fi+=tongue(x+(i-1)*w*.3,b,w*(.6+r()*.3),h*(.7+r()*.4),(r()-.5)*8,(.3+r()*.35).toFixed(2));
set('fires',fi);
let ry='';for(let i=0;i<9;i++){const a=(-10+i*14+r()*6)*Math.PI/180,w=(3+r()*4)*Math.PI/180,L=1200;
ry+=`<polygon points="339,218 ${f(339+L*Math.cos(a-w))},${f(218+L*Math.sin(a-w))} ${f(339+L*Math.cos(a+w))},${f(218+L*Math.sin(a+w))}" fill="url(#ray)" opacity="${(.25+r()*.35).toFixed(2)}"/>`}
set('rays',ry);
let mo='';for(let i=0;i<22;i++)mo+=`<circle class="mote" cx="${f(100+r()*1000)}" cy="${f(360+r()*300)}" r="${f(4+r()*10)}" fill="url(#mt)" style="--t:${(5+r()*5).toFixed(2)}s;--d:${(r()*6).toFixed(2)}s;--x:${f((r()-.5)*120)}px"/>`;
set('motes',mo);
let em='';for(let i=0;i<46;i++)em+=`<rect class="ember" x="${f(r()*1200)}" y="${f(640+r()*80)}" width="${(1.5+r()*3).toFixed(1)}" height="${(1.5+r()*2.5).toFixed(1)}" fill="${['#ffb347','#ffd27a','#ff6a1f'][i%3]}" style="--t:${(4+r()*5).toFixed(2)}s;--d:${(r()*6).toFixed(2)}s;--x:${f((r()-.5)*200)}px"/>`;
set('embers',em);
let fth='';
for(let i=0;i<10;i++){const L=34+r()*22;
fth+=`<g transform="translate(${f(440+r()*640)} ${f(120+r()*160)})"><path class="feather" d="M0,0 C${f(L*.25)},-8 ${f(L*.75)},-7 ${f(L)},0 C${f(L*.8)},4 ${f(L*.3)},5 0,0Z" fill="${i%2?'#f3e2bd':'#fff6e2'}" style="--t:${(4+r()*2.5).toFixed(2)}s;--d:${(1.6+r()*4).toFixed(2)}s;--x:${f((r()-.5)*180)}px;--r:${f((r()-.5)*540)}deg"/></g>`}
set('feathers',fth);
const sg=(c,w)=>`<circle cx="50" cy="50" r="43" stroke="${c}" stroke-width="${w}"/><circle cx="50" cy="50" r="36" stroke="${c}" stroke-width="1.6"/><path d="M19,28 L50,82 L81,28" stroke="${c}" stroke-width="${w}"/><path d="M30,28 L50,62 L70,28" stroke="${c}" stroke-width="${w*.6}"/><path d="M50,82 L50,46" stroke="${c}" stroke-width="${w}"/><path d="M33,46 L40,46 C45,46 47,19 50,11 C53,19 55,46 60,46 L67,46" stroke="${c}" stroke-width="${w}"/>`;
$('sigt').innerHTML=`<circle cx="50" cy="50" r="50" fill="#1e1408"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${sg('#e8b04a',5)}</g>`;
const base=662;
const pk=(x,h,q=11)=>{let d=`M${x-44},${base}`;for(let i=-44;i<=44;i+=2)d+=` L${x+i},${f(base-h*Math.exp(-(i*i)/(2*q*q)))}`;return d+` L${x+44},${base}Z`};
const lab=(x,m,e)=>`<text class="lab" x="${x}" y="694" text-anchor="middle" fill="#e8d3a8" font-family="Barlow Condensed,sans-serif" font-size="28" font-weight="700"><tspan font-size="17" dy="-10">${m}</tspan><tspan dy="10">${e}</tspan></text>`;
const tick=(cx,cy,rr)=>`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="#1a1208" stroke="#e8b04a" stroke-width="2.5"/><path d="M${cx-rr*.45},${cy} L${cx-rr*.1},${cy+rr*.38} L${cx+rr*.5},${cy-rr*.4}" fill="none" stroke="#ffd27a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
set('peaks',[[300,150,'7','Li'],[430,190,'89','Y'],[560,165,'205','Tl']].map(([x,h,m,e],i)=>{const d=(.5+i*.2).toFixed(2);
return `<g class="up fb" style="--d:${d}s"><path d="${pk(x,h)}" fill="url(#pk)" stroke="#fff3c4" stroke-width="2"/><g class="tip" style="--d:${d}s">${tongue(x,base-h+6,26,60,0,(.3+r()*.3).toFixed(2))}</g></g><g class="chk" style="--d:${d}s">${tick(x,base-h-80,15)}</g>${lab(x,m,e)}`}).join(''));
const C=checks;
set('passed',C.map((c,i)=>`<li style="--d:${(2.95+i*.08).toFixed(2)}s"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="none" stroke="#e8b04a" stroke-width="1.6"/><path d="M5,9.2 L8,12 L13,6.4" fill="none" stroke="#ffd27a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${c}</li>`).join(''));
$('meta').textContent='Agilent 7850 ICP-MS, '+date;
const sv=$('sv'),mq=matchMedia('(max-width:560px)');const fr=()=>sv.setAttribute('viewBox',mq.matches?'240 60 880 640':'0 0 1200 700');fr();mq.addEventListener('change',fr);
$('again').addEventListener('click',()=>{root.classList.remove('play');void root.offsetWidth;root.classList.add('play')});

})();
