'use strict';
const $=s=>document.querySelector(s), wait=ms=>new Promise(r=>setTimeout(r,ms));
const INK='#241816', RED='#b33a2e', GREEN='#3f7d4c', GOLD='#e8b84a', CREAM='#fffaf0';
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---------- 手繪圖案 ---------- */
function wob(c,x1,y1,x2,y2,r,a=3){ const n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1)/60)); c.beginPath(); c.moveTo(x1,y1); for(let i=1;i<=n;i++) c.lineTo(x1+(x2-x1)*i/n+(i<n?(r()-.5)*a*2:0),y1+(y2-y1)*i/n+(i<n?(r()-.5)*a*2:0)); c.stroke(); }
const at=(c,x,y,s,rot,f)=>{ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s); c.lineJoin=c.lineCap='round'; f(c); c.restore(); };
const P=(c,d,fill,stroke,w=5)=>{ const p=new Path2D(d); if(fill){c.fillStyle=fill;c.fill(p)} if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)} };
const ART={
  star:c=>P(c,'M0-46Q5-6 40 0 5 6 0 46-5 6-40 0-5-6 0-46Z',GOLD,null),
  spark:c=>P(c,'M0-26V26M-26 0H26M-14-14L14 14M14-14L-14 14',null,'#d9b98a',4),
  dot:c=>P(c,'M0-8A8 8 0 1 1-.1-8Z',null,CREAM,4),
  tree:c=>P(c,'M0-48L22-12H11L32 24H-32L-11-12H-22ZM0 24V42',GREEN,CREAM,5),
  flake:c=>P(c,'M0-34V34M-30-17L30 17M30-17L-30 17M-8-28L0-20 8-28M-8 28L0 20 8 28',null,CREAM,4),
  cane:c=>{ P(c,'M-10 42V-14A17 17 0 0 1 24-14V-6',null,INK,20); P(c,'M-10 42V-14A17 17 0 0 1 24-14V-6',null,CREAM,12); c.setLineDash([10,14]); P(c,'M-10 42V-14A17 17 0 0 1 24-14V-6',null,'#d2594b',12); c.setLineDash([]); },
  holly:c=>{ P(c,'M0 8Q-14-4-22-22-34-18-44-26-42-6-30 0-34 12-24 18-10 20 0 8ZM0 8Q14-4 22-22 34-18 44-26 42-6 30 0 34 12 24 18 10 20 0 8Z',GREEN,INK,4); P(c,'M-7 14A8 8 0 1 1-7.1 14ZM9 14A8 8 0 1 1 8.9 14ZM1 28A8 8 0 1 1 .9 28Z',RED,INK,3); },
  bow:c=>P(c,'M0 0Q-44-40-46-8-46 26 0 0 44-40 46-8 46 26 0 0ZM-4 6L-24 44-10 40 0 12 10 40 24 44 4 6',RED,INK,5),
};
const quiet=(w,x,y)=>w===900?x>90&&x<810&&y>680&&y<920:x>50&&x<550&&y>1600; // 文字區不放圖案
const scatter=(kinds,step=150)=>(c,w,h,r)=>{ let i=0; for(let y=step*.4;y<h+20;y+=step*.8) for(let x=(i++%2?step*.15:step*.6);x<w+20;x+=step){ const k=kinds[Math.floor(r()*kinds.length)]; if(quiet(w,x,y)) continue; at(c,x+(r()-.5)*step*.35,y+(r()-.5)*step*.3,.6+r()*.5,(r()-.5)*.6,ART[k]); } };
const plaid=(c,w,h,r)=>{ for(const [col,wd,off] of [['#b33a2e55',46,60],['#3f7d4c55',26,130]]){ c.strokeStyle=col;c.lineWidth=wd; for(let x=off;x<w;x+=180)wob(c,x,-10,x,h+10,r,2); for(let y=off;y<h;y+=180)wob(c,-10,y,w+10,y,r,2); } c.strokeStyle='#24181655';c.lineWidth=3; for(let x=95;x<w;x+=180)wob(c,x,-10,x,h+10,r,3); for(let y=95;y<h;y+=180)wob(c,-10,y,w+10,y,r,3); };
const village=(c,w,h,r)=>{ for(let i=0;i<w*h/16000;i++){ const x=r()*w,y=r()*h*.86,z=.35+r()*.5; if(!quiet(w,x,y)) at(c,x,y,z,0,ART.dot); } let x=-20; while(x<w){ const bw=90+r()*70,bh=70+r()*110,y=h-bh; c.fillStyle=['#b33a2e','#7d5a38','#3f7d4c','#d8c6a8'][Math.floor(r()*4)]; c.strokeStyle=INK;c.lineWidth=6;c.lineJoin='round'; c.fillRect(x,y,bw,bh);c.strokeRect(x,y,bw,bh); c.beginPath();c.moveTo(x-12,y);c.lineTo(x+bw/2,y-54);c.lineTo(x+bw+12,y);c.closePath();c.fillStyle=CREAM;c.fill();c.stroke(); c.fillStyle=GOLD;c.fillRect(x+bw/2-14,y+26,28,30);c.strokeRect(x+bw/2-14,y+26,28,30); x+=bw+14; } };

/* ---------- 卡片 ---------- */
const FOLD={w:1800,h:1200,info:'Greeting card, 5 photos, 6 x 4 in',boxes:[[900,0,450,600],[1350,0,450,600],[900,600,450,600],[1350,600,450,600]],cover:[285,240,330,440],text:[450,800,820,96],date:868,bg:[900,1200]};
const STRIP={w:600,h:1800,info:'Photo strip, 4 photos, prints two on 4 x 6 in',boxes:[0,1,2,3].map(i=>[36,36+i*400,528,380]),text:[300,1704,530,72],date:1758,bg:[600,1800]};
const CARDS=[
  {name:'Cocoa Stars',lay:FOLD,bg:'#4a332a',fg:CREAM,art:scatter(['star','star','spark','dot'])},
  {name:'Pine Woods',lay:FOLD,bg:'#24483a',fg:CREAM,art:scatter(['tree','tree','flake','dot'])},
  {name:'Candy Shop',lay:FOLD,bg:'#8f2b24',fg:CREAM,art:scatter(['cane','holly','star','dot'])},
  {name:'Snowy Village',lay:FOLD,bg:'#2b3b57',fg:CREAM,art:village},
  {name:'Picnic Plaid',lay:FOLD,bg:'#fbf1dc',fg:INK,art:plaid,patch:true},
  {name:'Bow Strip',lay:STRIP,bg:'#f6e6cf',fg:INK,art:scatter(['bow','holly','star'],130)},
  {name:'Forest Strip',lay:STRIP,bg:'#24483a',fg:CREAM,art:scatter(['tree','flake','star'],120)},
];
const grain=(()=>{ let g; return ()=>{ if(g) return g; g=document.createElement('canvas'); g.width=g.height=256; const c=g.getContext('2d'),d=c.createImageData(256,256),r=rng(5); for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16} c.putImageData(d,0,0); return g; }; })();
function backdrop(k){ if(k.cache) return k.cache; const [w,h]=k.lay.bg,cv=document.createElement('canvas'); cv.width=w;cv.height=h; const c=cv.getContext('2d'); c.fillStyle=k.bg;c.fillRect(0,0,w,h); k.art(c,w,h,rng(k.name.length*31)); c.fillStyle=c.createPattern(grain(),'repeat'); c.fillRect(0,0,w,h); return k.cache=cv; }
const TONES={color:'Color',warm:'Warm',soft:'Soft'};
function toned(p){
  if(tone==='color') return p.src; if(p.tone===tone) return p.done;
  const cv=document.createElement('canvas'); cv.width=p.src.width;cv.height=p.src.height; const c=cv.getContext('2d',{willReadFrequently:true}); c.drawImage(p.src,0,0);
  const im=c.getImageData(0,0,cv.width,cv.height),d=im.data,w=tone==='warm';
  for(let i=0;i<d.length;i+=4){ const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11,s=w?.86:.72,n=w?(Math.random()-.5)*14:0; const f=v=>l+(v-l)*s; if(w){d[i]=f(d[i])*1.06+10+n;d[i+1]=f(d[i+1])+3+n;d[i+2]=f(d[i+2])*.82+8+n}else{d[i]=34+f(d[i])*.86;d[i+1]=32+f(d[i+1])*.86;d[i+2]=32+f(d[i+2])*.85} }
  c.putImageData(im,0,0); p.tone=tone; return p.done=cv;
}
function fit(p,w,h){ const z=Math.max(w/p.src.width,h/p.src.height); return {z,sw:w/z,sh:h/z}; }
function putPhoto(c,p,[x,y,w,h]){
  if(!p){ c.fillStyle='#fff'; c.fillRect(x,y,w,h); return; }
  const {sw,sh}=fit(p,w,h); c.drawImage(toned(p),(p.src.width-sw)*p.ox,(p.src.height-sh)*p.oy,sw,sh,x,y,w,h);
}
const today=()=>{ const d=new Date(),z=n=>String(n).padStart(2,'0'); return `${d.getFullYear()}.${z(d.getMonth()+1)}.${z(d.getDate())}`; };
function drawCard(cv,k,ph,text){
  const l=k.lay,c=cv.getContext('2d'),r=rng(9); if(cv.width!==l.w||cv.height!==l.h){cv.width=l.w;cv.height=l.h}
  c.drawImage(backdrop(k),0,0); l.boxes.forEach((b,i)=>putPhoto(c,ph[i],b));
  c.strokeStyle=INK;c.lineWidth=8;c.lineCap='round';
  if(l===FOLD){ wob(c,900,0,900,1200,r); wob(c,1350,0,1350,1200,r); wob(c,900,600,1800,600,r); }
  else for(const [x,y,w,h] of l.boxes){ wob(c,x,y,x+w,y,r);wob(c,x+w,y,x+w,y+h,r);wob(c,x+w,y+h,x,y+h,r);wob(c,x,y+h,x,y,r); }
  if(l.cover){ const [x,y,w,h]=l.cover; c.fillStyle='#fff';c.fillRect(x-14,y-14,w+28,h+28); putPhoto(c,ph[COVER],l.cover); }
  let [tx,ty,tw,ts]=l.text; c.textAlign='center'; do c.font=`700 ${ts}px Caveat, cursive`; while(c.measureText(text).width>tw&&(ts-=4)>30);
  const half=Math.max(c.measureText(text).width/2,110)+28, top=ty-l.text[3]*.72;
  if(k.patch){ c.fillStyle=k.bg; c.globalAlpha=.92; c.beginPath(); c.roundRect(tx-half,top,half*2,l.date+16-top,20); c.fill(); c.globalAlpha=1; }
  c.fillStyle=k.fg; c.fillText(text,tx,ty); c.font='34px "Patrick Hand", sans-serif'; c.fillText(today(),tx,l.date);
}

/* ---------- 狀態 ---------- */
const COVER=4; // photos[0..3] 是格子，photos[4] 是封面
let page='home', cardNo=0, photos=Array(5).fill(null), nextAt=null, picked=null, tone='color', run=0, shooting=false, loading=false;
let stream=null, camOn=false, camToken=0, camId='', camPicked=false, idle=0;
const demo=new URLSearchParams(location.search).has('demo'), video=$('#video'), paper=$('#paper'), K=()=>CARDS[cardNo], spots=()=>K().lay.cover?[COVER,0,1,2,3]:[0,1,2,3], empties=()=>spots().filter(i=>!photos[i]), nextSpot=()=>empties().includes(nextAt)?nextAt:empties()[0], say=t=>{$('#msg').textContent=t};
function go(n){ page=n; document.body.dataset.page=n; document.querySelectorAll('.steps li').forEach(li=>li.dataset.step===n?li.setAttribute('aria-current','step'):li.removeAttribute('aria-current')); scrollTo(0,0); rest(); }
function home(){ run++; shooting=false; stopCam(); photos=Array(5).fill(null); nextAt=picked=null; tone='color'; say(''); $('#caption').value='Merry Christmas'; $('#printImg').removeAttribute('src'); paper.width=paper.width; $('#booth').classList.remove('open'); $('.machine').classList.remove('feeding'); go('home'); }
function rest(){ clearTimeout(idle); if(page==='print') idle=setTimeout(home,180000); }
for(const e of ['pointerdown','keydown','pointermove']) addEventListener(e,rest,{passive:true});

/* ---------- 聲音 ---------- */
let ac=null, sound=true;
function tick(f=700,t=.09,type='triangle',v=.12){ if(!sound) return; try{ ac??=new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); const o=ac.createOscillator(),g=ac.createGain(); o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t); }catch(e){} }
$('#btnSound').onclick=e=>{ sound=!sound; e.target.textContent=sound?'Sound on':'Sound off'; e.target.setAttribute('aria-pressed',sound); };

/* ---------- 首頁、選卡 ---------- */
$('#btnEnter').onclick=async()=>{ if($('#booth').classList.contains('open')) return; tick(520,.2); $('#booth').classList.add('open'); await wait(650); showCard(); go('card'); };
$('#btnHome').onclick=home;
function showCard(){ const cv=$('#preview'); drawCard(cv,K(),[],'Merry Christmas'); cv.classList.remove('swap'); void cv.offsetWidth; cv.classList.add('swap'); $('#cardName').textContent=K().name; $('#cardInfo').textContent=K().lay.info; }
const turn=d=>{ cardNo=(cardNo+d+CARDS.length)%CARDS.length; tick(440,.06); showCard(); };
$('#prev').onclick=()=>turn(-1); $('#next').onclick=()=>turn(1);
$('#btnUse').onclick=()=>{ const [,,w,h]=K().lay.boxes[0],a=w/h/(4/3); $('#guide').style.width=Math.min(1,a)*100+'%'; $('#guide').style.height=Math.min(1,1/a)*100+'%'; if(!K().lay.cover&&photos[COVER]&&empties().length){ photos[empties()[0]]=photos[COVER]; photos[COVER]=null; } nextAt=picked=null; go('ready'); refresh(); };

/* ---------- 照片格 ---------- */
const spotName=i=>i===COVER?'cover':`box ${i+1}`, boxOf=i=>i===COVER?K().lay.cover:K().lay.boxes[i];
const swap=(a,b)=>{ [photos[a],photos[b]]=[photos[b],photos[a]]; picked=null; tick(620,.07); };
function slotEl(i){
  const p=photos[i],[x,y,w,h]=boxOf(i),d=document.createElement('div'),b=document.createElement('button'); d.className='slot'+(p?' full':'')+(picked===i?' picked':'')+(!p&&camOn&&nextSpot()===i?' next':''); d.dataset.i=i; b.className='pick'; b.disabled=shooting||loading;
  if(K().lay.cover) d.style.cssText=`left:${x/18}%;top:${y/12}%;width:${w/18}%;height:${h/12}%`; else d.style.aspectRatio=w/h;
  if(p){
    const cv=document.createElement('canvas'); cv.width=180;cv.height=Math.round(180*h/w); const f=fit(p,cv.width,cv.height); cv.getContext('2d').drawImage(p.src,(p.src.width-f.sw)*p.ox,(p.src.height-f.sh)*p.oy,f.sw,f.sh,0,0,cv.width,cv.height); b.append(cv); b.setAttribute('aria-label',`Photo in ${spotName(i)}. Tap to swap`); b.setAttribute('aria-pressed',picked===i);
    const rm=document.createElement('button'); rm.className='rm'; rm.textContent='×'; rm.disabled=b.disabled; rm.setAttribute('aria-label',`Remove photo in ${spotName(i)}`); rm.onclick=()=>{ photos[i]=null; nextAt=i; picked=null; say(''); refresh(); }; d.append(b,rm);
  }else{ b.innerHTML=`<span>+</span><small>${i===COVER?'Cover':i+1}</small>`; b.setAttribute('aria-label',camOn?`Put the next photo in ${spotName(i)}`:`Upload a photo to ${spotName(i)}`); d.append(b); }
  b.onclick=()=>{ if(Date.now()-dropped<300) return; if(picked!==null&&picked!==i){ swap(picked,i); refresh(); } else if(p){ picked=picked===i?null:i; refresh(); } else{ nextAt=i; refresh(); if(!camOn) $('#file').click(); } };
  if(p&&!b.disabled) b.onpointerdown=e=>dragSlot(e,d,i);
  return d;
}
let dropped=0;
function dragSlot(e,d,i){ // 拖到另一格就對調
  if(e.button) return; let on=false; const id=e.pointerId;
  const under=v=>document.elementsFromPoint(v.clientX,v.clientY).map(n=>n.closest('.slot')).find(n=>n&&n!==d);
  const move=v=>{ if(v.pointerId!==id) return; const dx=v.clientX-e.clientX,dy=v.clientY-e.clientY; if(!on&&Math.hypot(dx,dy)<8) return; on=true; d.classList.add('drag'); d.style.transform=`translate(${dx}px,${dy}px)`; const u=under(v); document.querySelectorAll('.slot').forEach(n=>n.classList.toggle('over',n===u)); };
  const end=v=>{ if(v.pointerId!==id) return; removeEventListener('pointermove',move); removeEventListener('pointerup',end); removeEventListener('pointercancel',end); if(!on) return; dropped=Date.now(); const u=v.type==='pointerup'&&under(v); if(u) swap(i,+u.dataset.i); refresh(); };
  addEventListener('pointermove',move); addEventListener('pointerup',end); addEventListener('pointercancel',end);
}
function refresh(){
  const box=$('#slots'), full=!empties().length, had=document.activeElement?.closest?.('.slot')?.dataset.i; box.classList.toggle('map',!!K().lay.cover); box.style.setProperty('--card',K().bg); box.replaceChildren(...spots().map(slotEl)); if(had) box.querySelector(`[data-i="${had}"] .pick`)?.focus();
  $('#slotHint').textContent=picked!==null?'Now tap the spot it should go to.':spots().some(i=>photos[i])?'Drag a photo to another spot, or tap one and then the spot you want.':camOn?'Tap a spot to choose where the next photo goes.':'Tap a spot to upload a photo there.'; $('#slotHint').hidden=shooting;
  $('#goLabel').textContent=shooting?'Stop':full?'Print it':'Start'; $('#btnGo path').setAttribute('d',shooting?'M6 6h12v12H6z':'M7 4l13 8-13 8z'); $('#btnGo').disabled=loading||(!shooting&&!full&&!camOn);
  $('#finder').classList.toggle('live',camOn); $('#finder').classList.toggle('mir',$('#mirror').checked); $('#lamp').textContent=camOn?'Camera on':'Camera off'; $('#lamp').classList.toggle('on',camOn);
  $('#opts').hidden=!camOn||shooting; $('#btnStop').hidden=!camOn||shooting; $('#upMore').hidden=!camOn||shooting; $('#btnBack').hidden=shooting;
  document.querySelectorAll('.up').forEach(b=>b.disabled=loading);
  $('#readyTitle').textContent=full?'Looking good':'Get ready'; $('#readyText').textContent=full?'Swap photos until you like it, then print your card.':camOn?'Line up inside the dashed frame, then press Start.':'Take photos here, upload your own, or mix both.';
}
$('#btnBack').onclick=()=>{ showCard(); go('card'); };
$('#mirror').onchange=refresh;

/* ---------- 鏡頭 ---------- */
const WAIT_CAM=15000, isPhone=d=>/iphone/i.test(d.label)&&!/desk|桌/i.test(d.label);
const cams=async()=>(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput');
const limit=(p,ms)=>new Promise((ok,no)=>{ const t=setTimeout(()=>no(new DOMException('no picture','TimeoutError')),ms); p.then(v=>{clearTimeout(t);ok(v)},e=>{clearTimeout(t);no(e)}); });
function stopCam(){ camToken++; camOn=false; if(stream){stream.getTracks().forEach(t=>t.stop());stream=null} video.srcObject=null; }
async function openCam(id,tk){
  let late=false; const v={width:{ideal:1920},height:{ideal:1080}}; if(id) v.deviceId={exact:id}; else v.facingMode={ideal:'user'};
  const ask=demo?Promise.resolve(demoStream()):navigator.mediaDevices.getUserMedia({video:v,audio:false}).then(s=>{ if(late||tk!==camToken) s.getTracks().forEach(t=>t.stop()); return s; });
  let s; try{ s=await (id?limit(ask,WAIT_CAM):ask); }catch(e){ late=true; throw e; }
  if(tk!==camToken) return false; stream=s; video.srcObject=s;
  try{ await limit(video.play(),WAIT_CAM); }catch(e){ if(tk===camToken){ s.getTracks().forEach(t=>t.stop()); stream=null; video.srcObject=null; } throw e; }
  return tk===camToken;
}
async function startCam(){
  stopCam(); refresh(); const tk=camToken; let note='', phone=false; say('Opening the camera...'); $('#btnCam').disabled=true;
  try{
    if(!demo&&!navigator.mediaDevices) throw new Error('insecure');
    if(!camId&&!demo){ if(!await openCam('',tk)) return; const p=(await cams()).find(isPhone); if(tk!==camToken) return; if(p&&!camPicked&&p.deviceId!==stream.getVideoTracks()[0].getSettings().deviceId){ stream.getTracks().forEach(t=>t.stop()); stream=null; camId=p.deviceId; } }
    if(!stream){
      phone=!demo&&(await cams()).some(d=>d.deviceId===camId&&isPhone(d)); if(tk!==camToken) return; if(phone) say('Connecting to your iPhone. This can take 15 seconds.');
      try{ if(!await openCam(camId,tk)) return; }
      catch(e){ if(tk!==camToken) return; if(!phone&&!['OverconstrainedError','NotFoundError'].includes(e.name)) throw e; const m=(await cams()).find(d=>d.deviceId!==camId&&!/iphone/i.test(d.label)); if(!m) throw e; camId=m.deviceId; if(!await openCam(camId,tk)) return; if(phone) note='Your iPhone sent no picture, so this is the Mac camera. Lock the phone, plug it in with a cable, then pick it under Camera.'; }
    }
    const tr=stream.getVideoTracks()[0]; tr.onended=()=>{ if(tk!==camToken) return; run++; shooting=false; stopCam(); say('The camera was disconnected. Take photos again, or upload your own.'); refresh(); };
    const id=tr.getSettings().deviceId, list=demo?[]:await cams(); if(tk!==camToken) return;
    $('#camSel').replaceChildren(...(list.length?list:[{label:'Demo picture',deviceId:''}]).map((d,i)=>new Option(d.label||`Camera ${i+1}`,d.deviceId,false,d.deviceId===id)));
    camOn=true; say(note);
  }catch(e){ if(tk!==camToken) return; console.warn(e); stopCam(); camId=''; camPicked=false; say({NotAllowedError:'The camera is blocked. Allow it from the icon in the address bar, or upload photos.',NotFoundError:'No camera found. You can still upload photos.',NotReadableError:'Another app is using the camera. Close it and try again, or upload photos.',TimeoutError:'The camera sent no picture. Try again, or upload photos.'}[e.name]||'The camera did not open. Try again, or upload photos.'); }
  finally{ if(tk===camToken||!camOn) $('#btnCam').disabled=false; refresh(); }
}
$('#btnCam').onclick=startCam; $('#btnStop').onclick=()=>{ stopCam(); say(''); refresh(); };
$('#camSel').onchange=e=>{ camPicked=true; camId=e.target.value; startCam(); };
function demoStream(){ const cv=document.createElement('canvas'); cv.width=1280;cv.height=720; const c=cv.getContext('2d'); let n=0; const f=()=>{ n++; c.fillStyle='#d9c3a0';c.fillRect(0,0,1280,720);c.fillStyle=GREEN;c.fillRect(0,0,320,720);c.fillStyle='#e9b78f';c.beginPath();c.arc(640+Math.sin(n/9)*40,330,130,0,7);c.fill();c.fillStyle=RED;c.fillRect(480,470,320,250); if(stream||n<20) setTimeout(f,60); }; f(); return cv.captureStream(15); }
const photo=(src,oy)=>({src,ox:.5,oy});
function capture(){ // 存成取景框看到的 4:3 畫面
  const W=video.videoWidth,H=video.videoHeight,w=Math.min(W,H*4/3),h=w*3/4,cv=document.createElement('canvas'); cv.width=Math.min(1440,Math.round(w));cv.height=Math.round(cv.width*3/4); const c=cv.getContext('2d'); if($('#mirror').checked){c.translate(cv.width,0);c.scale(-1,1)} c.drawImage(video,(W-w)/2,(H-h)/2,w,h,0,0,cv.width,cv.height); return photo(cv,.5);
}
async function shoot(){
  shooting=true; say(''); refresh(); const id=++run; let left;
  while((left=empties()).length){
    for(let n=+$('#timer').value;n>0;n--){ $('#count').textContent=n; tick(n===1?1000:660); await wait(1000); if(id!==run) return; }
    $('#count').textContent=''; photos[nextSpot()]=capture(); nextAt=null; tick(1800,.05,'square'); const f=$('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); refresh(); await wait(900); if(id!==run) return;
  }
  shooting=false; refresh();
}
function stopShoot(){ run++; shooting=false; $('#count').textContent=''; refresh(); }
$('#btnGo').onclick=()=>shooting?stopShoot():empties().length?shoot():develop();

/* ---------- 上傳 ---------- */
async function decode(b){ const u=URL.createObjectURL(b); try{ const im=new Image(); im.src=u; await im.decode(); return im; }finally{ setTimeout(()=>URL.revokeObjectURL(u),1000); } }
let heicLib=null; // HEIC 解碼器（lib/，在瀏覽器內執行，照片不上傳），用到才載入
const loadHeic=()=>heicLib??=import('./lib/heic-to.js').catch(e=>{ heicLib=null; throw Object.assign(e,{noLib:true}); });
async function isHeif(f){ const t=new TextDecoder('latin1').decode(await f.slice(4,12).arrayBuffer()); return /^ftyp(hei|hev|mif1|msf1)/.test(t); } // 看內容，不看副檔名
async function readPhoto(f){ try{ return await decode(f); }catch(e){ if(!await isHeif(f)) throw e; say(`Converting ${f.name}. The first one takes a little longer.`); const {heicTo}=await loadHeic(); return heicTo({blob:f,type:'bitmap'}); } }
async function addPhotos(files,at=null){
  let noLib=false; const list=[...files]; if(!list.length||loading||shooting||page!=='ready') return; const room=empties().length, id=run, bad=[]; if(!room&&at===null){ say('Every spot is full. Remove a photo with × first.'); return; }
  loading=true; picked=null; refresh(); let used=0;
  for(const f of list){ if(at===null&&!empties().length) break; used++; say(`Loading ${f.name}`); try{ const im=await readPhoto(f); if(id!==run) break; const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,z=Math.min(1,1600/Math.min(iw,ih)),cv=document.createElement('canvas'); cv.width=Math.max(1,Math.round(iw*z));cv.height=Math.max(1,Math.round(ih*z)); const c=cv.getContext('2d'); c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.imageSmoothingQuality='high';c.drawImage(im,0,0,cv.width,cv.height); im.close?.(); photos[at??nextSpot()]=photo(cv,.4); at=nextAt=null; refresh(); }catch(e){ console.warn(e); if(e?.noLib) noLib=true; bad.push(f.name); } }
  loading=false; if(id!==run){ refresh(); return; }
  const over=list.length-used, n=empties().length; say([bad.length?`Could not open ${bad.join(', ')}.${noLib?' The HEIC converter did not load. Check your connection and try again.':''}`:'',over?`This card holds ${spots().length} photos, so ${over} did not fit.`:'',n&&!bad.length?`${n} more to go.`:''].filter(Boolean).join(' ')); refresh();
}
document.querySelectorAll('.up').forEach(b=>b.onclick=()=>$('#file').click());
$('#file').onchange=e=>{ addPhotos(e.target.files); e.target.value=''; };
addEventListener('dragover',e=>e.preventDefault()); addEventListener('drop',e=>{ e.preventDefault(); const d=e.target.closest?.('.slot'); addPhotos(e.dataTransfer.files,d?+d.dataset.i:null); });

/* ---------- 印卡、調整、存檔 ---------- */
const redraw=()=>drawCard(paper,K(),photos,$('#caption').value);
async function develop(){
  stopCam(); say(''); refresh(); const id=++run, m=$('.machine'); await document.fonts.ready; redraw(); $('#printTitle').textContent='Printing...'; $('#printText').textContent='Your card is on its way.'; m.classList.add('feeding'); mark(null); go('print');
  for(let i=0;i<16;i++){ tick(90+i%4*14,.18,'sawtooth',.04); await wait(250); if(id!==run) return; }
  m.classList.remove('feeding'); tick(880,.3); $('#printTitle').textContent='All done'; $('#printText').textContent='Save it before you start over. Photos are not kept.'; $('#editHint').textContent='Drag a photo to move it inside its box. Tap two photos to swap them.';
}
$('#tones').append(...Object.entries(TONES).map(([k,n])=>{ const b=document.createElement('button'); b.textContent=n; b.dataset.k=k; b.setAttribute('aria-pressed',k===tone); b.onclick=()=>{tone=k;tones();redraw()}; return b; }));
const tones=()=>document.querySelectorAll('#tones button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===tone));
$('#caption').oninput=redraw;
$('#btnEdit').onclick=()=>{ run++; mark(null); go('ready'); refresh(); };
let drag=null; const spot=e=>{ const r=paper.getBoundingClientRect(); return [(e.clientX-r.left)*paper.width/r.width,(e.clientY-r.top)*paper.height/r.height]; };
const mark=i=>{ picked=i; const m=$('#mark'); m.hidden=i===null; if(i===null) return; const [x,y,w,h]=boxOf(i),k=paper.clientWidth/paper.width; m.style.cssText=`left:${paper.offsetLeft+x*k}px;top:${paper.offsetTop+y*k}px;width:${w*k}px;height:${h*k}px`; };
addEventListener('resize',()=>{ if(page==='print') mark(null); });
paper.onpointerdown=e=>{ if($('.machine').classList.contains('feeding')) return; const [x,y]=spot(e),i=spots().find(n=>{ const [a,b,w,h]=boxOf(n); return x>=a&&x<a+w&&y>=b&&y<b+h; }),p=photos[i]; if(p){ drag={i,p,x,y,ox:p.ox,oy:p.oy,moved:false}; paper.setPointerCapture(e.pointerId); } };
paper.onpointermove=e=>{ if(!drag) return; const [x,y]=spot(e),{p}=drag,[,,w,h]=boxOf(drag.i),{z}=fit(p,w,h),fx=p.src.width*z-w,fy=p.src.height*z-h,k=v=>Math.max(0,Math.min(1,v)); if(Math.hypot(x-drag.x,y-drag.y)>14&&!drag.moved){ drag.moved=true; mark(null); } if(!drag.moved) return; if(fx>1)p.ox=k(drag.ox-(x-drag.x)/fx); if(fy>1)p.oy=k(drag.oy-(y-drag.y)/fy); redraw(); };
paper.onpointerup=()=>{ if(drag&&!drag.moved){ if(picked===null) mark(drag.i); else{ if(picked!==drag.i){ swap(picked,drag.i); redraw(); } mark(null); } } drag=null; }; paper.onpointercancel=()=>drag=null;
$('#btnSave').onclick=()=>paper.toBlob(async b=>{ // 手機用分享選單，可直接存進相簿
  const name=`holiday-card-${today().replaceAll('.','-')}.jpg`, file=new File([b],name,{type:'image/jpeg'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){ try{ await navigator.share({files:[file]}); return; }catch(e){ if(e.name==='AbortError') return; } }
  const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000);
},'image/jpeg',.95);
const pageRule=document.head.appendChild(document.createElement('style'));
async function printSheet(){ let cv=paper; const strip=K().lay===STRIP; if(strip){ cv=document.createElement('canvas');cv.width=1200;cv.height=1800;const c=cv.getContext('2d');c.drawImage(paper,0,0);c.drawImage(paper,600,0) } pageRule.textContent=`@page{size:${strip?'4in 6in':'6in 4in'};margin:0}`; const im=$('#printImg'); im.src=cv.toDataURL('image/jpeg',.95); await im.decode(); }
$('#btnPrint').onclick=async()=>{ await printSheet(); print(); };
addEventListener('keydown',e=>{ if(e.key==='Escape'&&shooting) stopShoot(); if(page==='card'&&e.key==='ArrowLeft') turn(-1); if(page==='card'&&e.key==='ArrowRight') turn(1); });
document.fonts.load('700 40px Caveat').then(()=>{ if(page==='card') showCard(); });
document.fonts.load('30px "Patrick Hand"');
