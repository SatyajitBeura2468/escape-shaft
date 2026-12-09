function man(x,fy,k,d,lamp){ctx.fillStyle='#222';ctx.fillRect(x-7,fy-14,14,14);
 ctx.fillStyle=k==='p'?'#f4f4f4':k==='v'?vc:'#1f3a6b';ctx.fillRect(x-10,fy-34,20,21);
 if(k==='p'){ctx.fillStyle='#111';for(let i=0;i<4;i++)ctx.fillRect(x-10,fy-32+i*5,20,2.5)}else{ctx.fillStyle='#d9b24a';ctx.fillRect(x-10,fy-20,20,3)}
 ctx.fillStyle='#e0b48a';ctx.beginPath();ctx.arc(x,fy-42,8,0,7);ctx.fill();ctx.fillStyle='#111';ctx.fillRect(x+d*3-1,fy-44,2.5,3);
 if(k==='v'&&ev&&ev.k==='sheriff'){ctx.fillStyle='#6b4a1e';ctx.fillRect(x-12,fy-50,24,3);ctx.fillRect(x-7,fy-57,14,8);ctx.fillStyle='#ffd34d';ctx.fillRect(x+3,fy-30,4,4)}if(k==='g'){ctx.fillStyle='#14264a';ctx.fillRect(x-9,fy-53,18,6);ctx.fillRect(x+(d>0?2:-14),fy-48,12,3)}else if(lamp){ctx.fillStyle='#ffd34d';ctx.fillRect(x+d*5-2,fy-50,5,4)}}
function item(o){const X=o.x*T,Y=o.y*T;
 if(o.k==='b'){ctx.fillStyle='#4a2f1b';ctx.fillRect(X,Y+30,T,10);ctx.fillStyle='#6f86a8';ctx.fillRect(X,Y+18,T,12);ctx.fillStyle='#eee';ctx.fillRect(X+2,Y+13,13,7)}
 else if(o.k==='c'){ctx.fillStyle='#8a5a2e';ctx.fillRect(X+10,Y+18,20,5);ctx.fillRect(X+10,Y+5,4,14);ctx.fillRect(X+11,Y+23,3,17);ctx.fillRect(X+26,Y+23,3,17)}
 else if(o.k==='t'){ctx.fillStyle='#7a4f27';ctx.fillRect(X+2,Y+16,36,6);ctx.fillRect(X+5,Y+22,4,18);ctx.fillRect(X+31,Y+22,4,18)}
 else{ctx.fillStyle='#a8742e';ctx.fillRect(X+3,Y+6,34,34);ctx.strokeStyle='#5c3b14';ctx.lineWidth=2;ctx.strokeRect(X+3,Y+6,34,34);ctx.beginPath();ctx.moveTo(X+3,Y+6);ctx.lineTo(X+37,Y+40);ctx.moveTo(X+37,Y+6);ctx.lineTo(X+3,Y+40);ctx.stroke()}}
function draw(){
 const gr2=ctx.createLinearGradient(0,0,0,600);gr2.addColorStop(0,TM.s0);gr2.addColorStop(1,TM.s1);ctx.fillStyle=gr2;ctx.fillRect(0,0,960,600);
 camX+=(Math.max(0,Math.min(W*T-960,px*T-460))-camX)*.12;camY+=(Math.max(0,Math.min(H*T-600,py*T-280))-camY)*.12;
 ctx.save();ctx.translate(-R(camX),-R(camY));
 const x0=Math.max(0,camX/T|0),x1=Math.min(W-1,x0+VW+1),y0=Math.max(0,camY/T|0),y1=Math.min(H-1,y0+VH+1);
 ctx.fillStyle='#f3efd0';ctx.beginPath();ctx.arc(camX+840,camY+60,22,0,7);ctx.fill();
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=g[y][x],X=x*T,Y=y*T,sh=y*3;
  if(t==='#'){ctx.fillStyle=TM.w;ctx.fillRect(X,Y,T,T);ctx.fillStyle='rgba(0,0,0,.3)';TEX(X,Y,x,y);ctx.fillRect(X,Y+19,T,2);ctx.fillRect(X+((y%2)?10:30),Y,2,19);ctx.fillRect(X+((y%2)?30:10),Y+21,2,19)}
  else if(t==='1'){ctx.fillStyle=`rgb(${120-sh},${80-sh*.8},${48-sh*.5})`;ctx.fillRect(X,Y,T,T);ctx.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<5;k++)ctx.fillRect(X+rnd(x,y,k)*34,Y+rnd(x,y,k+9)*34,3,3)}
  else if(t==='2'){ctx.fillStyle='#5d616b';ctx.fillRect(X,Y,T,T);ctx.fillStyle='#8a8f9a';ctx.fillRect(X+5,Y+6,16,12);ctx.fillRect(X+20,Y+20,14,12)}
  else if(t==='S'){ctx.fillStyle='#d4b878';ctx.fillRect(X,Y,T,T);ctx.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<9;k++)ctx.fillRect(X+rnd(x,y,k)*37,Y+rnd(x,y,k+5)*37,2,2)}
  else if(t==='C'){ctx.fillStyle='#a8553a';ctx.fillRect(X,Y,T,T);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(X,Y+12,T,3);ctx.fillRect(X,Y+27,T,3)}
  else if(t==='R'){ctx.fillStyle='#6f6b63';ctx.fillRect(X,Y,T,T);for(let k=0;k<9;k++){ctx.fillStyle=k%2?'#a29c90':'#58554e';ctx.beginPath();ctx.arc(X+4+rnd(x,y,k)*32,Y+4+rnd(x,y,k+3)*32,4,0,7);ctx.fill()}}
  else if(t==='P'){ctx.fillStyle='#6b4a2e';ctx.fillRect(X,Y,T,T);ctx.fillStyle='#7f8b99';ctx.fillRect(X,Y+9,T,22);ctx.fillStyle='#b8c4d2';ctx.fillRect(X,Y+12,T,5);ctx.fillStyle='#4a5260';ctx.fillRect(X+17,Y+9,6,22)}
  else if(t==='4'){ctx.fillStyle='#2f323a';ctx.fillRect(X,Y,T,T);ctx.strokeStyle='#555965';ctx.lineWidth=2;ctx.strokeRect(X+2,Y+2,T-4,T-4);ctx.beginPath();ctx.moveTo(X+7,Y+T-7);ctx.lineTo(X+T-7,Y+7);ctx.moveTo(X+7,Y+7);ctx.lineTo(X+T-7,Y+T-7);ctx.stroke()}
  else if(t==='0'){ctx.fillStyle='#24180f';ctx.fillRect(X,Y,T,T);ctx.fillStyle='#5a3b1e';ctx.fillRect(X,Y,T,4);if(x%3===0)ctx.fillRect(X,Y,4,T)}
  else if(t==='g'){ctx.fillStyle='#2a5a2a';ctx.fillRect(X,Y,T,T);ctx.fillStyle='#3a7a38';ctx.fillRect(X,Y,T,7)}
  else if(t==='X'){ctx.fillStyle='#2a5a2a';ctx.fillRect(X,Y,T,T);ctx.fillStyle=`rgba(80,255,120,${.6+.4*Math.sin(tm*4)})`;ctx.fillRect(X+2,Y,T-4,9);ctx.fillStyle='#8f8';ctx.font='bold 14px monospace';ctx.textAlign='center';if(x===ex)ctx.fillText('EXIT',X+20,Y-14-Math.abs(Math.sin(tm*3))*6)}
  else if(t==='H'){const o=holeOpen();ctx.fillStyle=o?'#000':TM.w;ctx.fillRect(X,Y,T,T);if(!o){ctx.fillStyle='rgba(0,0,0,.3)';TEX(X,Y,x,y);ctx.fillRect(X,Y+19,T,2);ctx.fillRect(X+((y%2)?10:30),Y,2,19);ctx.fillRect(X+((y%2)?30:10),Y+21,2,19)}}
  else if(t!==' '){ctx.fillStyle=TM.b;ctx.fillRect(X,Y,T,T);
   if(t==='.'&&at(x,y-1)==='#'&&x%6===3){const f=.8+.2*Math.sin(tm*9+x),gl=ctx.createRadialGradient(X+20,Y+8,2,X+20,Y+30,110);gl.addColorStop(0,'rgba('+TM.l+','+.3*f+')');gl.addColorStop(1,'rgba('+TM.l+',0)');ctx.fillStyle=gl;ctx.fillRect(X-90,Y-10,220,150);ctx.fillStyle='#ffe9a8';ctx.fillRect(X+14,Y,12,5)}
   else if(t==='L'||t==='V'){ctx.fillStyle=t==='V'?'#0d0e12':'#1a1c24';ctx.fillRect(X,Y,T,T);if(t==='V'){ctx.strokeStyle='rgba(255,211,77,'+(.5+.4*Math.sin(tm*4))+')';ctx.lineWidth=2;ctx.strokeRect(X+2,Y+2,T-4,T-4)}ctx.fillStyle=t==='V'?'#667':'#9a7a45';ctx.fillRect(X+8,Y,4,T);ctx.fillRect(X+28,Y,4,T);for(let r=4;r<T;r+=10)ctx.fillRect(X+8,Y+r,24,3)}
   else if(t==='d'){ctx.fillStyle='#7a5230';ctx.fillRect(X+4,Y,T-8,T);ctx.fillStyle='#4a2f18';ctx.fillRect(X+4,Y,T-8,3);ctx.fillRect(X+8,Y+6,T-16,12);ctx.fillStyle='#d9b24a';ctx.fillRect(X+27,Y+22,4,4)}
   else if(t==='D'){ctx.fillStyle='#889';for(let b=4;b<T;b+=8)ctx.fillRect(X+b,Y,3,T);ctx.fillRect(X,Y,T,3)}}}
 if(xw<W)for(let x=0;x<=xw;x+=1){}
 ctx.fillStyle='#5b3d22';ctx.fillRect(xw*T+4,(G-2)*T,T-8,2*T);ctx.fillStyle='#9a8';for(let b=10;b<T-8;b+=8)ctx.fillRect(xw*T+b,(G-2)*T+4,2,2*T-8);
 if(ev){vc=GE[ev.k].c;man(ev.gx*T+20,G*T,'v',-1);bub(ev.gx*T+20,G*T,ev.msg,ev.mt,ev.gx,G-1)}
 if(rat){ctx.fillStyle='#777';ctx.beginPath();ctx.ellipse(rat.x*T+20,(rat.y+1)*T-5,8,4,0,0,7);ctx.fill();ctx.fillRect(rat.x*T+27,(rat.y+1)*T-6,10,1.5)}
 if(flk>0&&Math.sin(tm*40)>0){ctx.fillStyle='rgba(0,0,15,.55)';ctx.fillRect(0,T,(xw+1)*T,(G-1)*T)}
 decor.forEach(d=>DR[d.k](d.x*T,d.y*T));props.forEach(prop);
 cams.forEach(c=>{const X=c.x*T+20,Y=(c.y-2)*T+6;ctx.fillStyle='#ccc';ctx.fillRect(X-8,Y-6,16,8);ctx.fillStyle=power?'#f33':'#555';ctx.fillRect(X+(c.d>0?4:-8),Y-4,4,4);if(power){ctx.fillStyle='rgba(255,60,60,.1)';ctx.beginPath();ctx.moveTo(X,Y+2);ctx.lineTo(X+c.d*VR*T,(c.y+1)*T);ctx.lineTo(X+c.d*VR*T,(c.y-2)*T);ctx.fill()}});
 items.forEach(item);if(!power){ctx.fillStyle='rgba(0,0,15,.5)';ctx.fillRect(0,T,(xw+1)*T,(G-1)*T)}
 ctx.fillStyle='#8f8';ctx.font='12px monospace';ctx.textAlign='left';ctx.fillText('FREEDOM: tunnel out here, then dig UP through the grass',(xw+2)*T,(G-2)*T);
 if(digging){const need=(MAT[at(dig.x,dig.y)]||MAT.g).t;ctx.fillStyle='#000';ctx.fillRect(dig.x*T+4,dig.y*T-8,32,5);ctx.fillStyle='#ffb347';ctx.fillRect(dig.x*T+4,dig.y*T-8,32*Math.min(1,dig.p/need),5)}
 if(!hid)man(px*T+20,py*T+T-1,OFF?'g':'p',face,py>G);
 if(shovel&&!hid){ctx.strokeStyle='#bbb';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px*T+20+face*8,py*T+T-14);ctx.lineTo(px*T+20+face*18,py*T+T-36);ctx.stroke();ctx.fillStyle='#999';ctx.fillRect(px*T+20+face*18-4,py*T+T-40,8,6)}
 parts.forEach(q=>{ctx.fillStyle=q.c;ctx.fillRect(q.x,q.y,4,4)});
 if(py>G){const cx=px*T+20,cy=py*T+20,dk=ctx.createRadialGradient(cx,cy,120,cx,cy,380);dk.addColorStop(0,'rgba(0,0,0,0)');dk.addColorStop(1,'rgba(0,0,0,.6)');ctx.fillStyle=dk;ctx.fillRect(camX,(G+1)*T,960,H*T)}
 guards.forEach(q=>{const X=q.x*T+20+(q.st==='mad'?Math.sin(tm*45)*3:0),FY=(q.y+1)*T,h=q.st==='hunt',s='susp look check fix'.includes(q.st),md=q.st==='mad';ctx.fillStyle=h?'rgba(255,70,70,.22)':'rgba(255,240,150,.16)';ctx.beginPath();ctx.moveTo(X+q.d*10,FY-28);ctx.lineTo(X+q.d*8*T,FY-2);ctx.lineTo(X+q.d*8*T,FY-70);ctx.fill();man(X,FY,'g',q.d);if(q.st==='act')ad(q,X,FY);if(h||s||md){ctx.fillStyle=h||md?'#f33':'#ffd34d';ctx.font='bold 24px monospace';ctx.textAlign='center';ctx.fillText(md?'#@%!':h?'!':'?',X,FY-60)}bub(X,FY,q.msg,q.mt,q.x,q.y);});if(OFF)offWorld();
 ctx.restore();
 if(OFF){offHud();return}ctx.textAlign='left';ctx.font='bold 14px monospace';ctx.fillStyle='#fff';ctx.fillText('LEVEL '+(lv+1)+'/5 · '+cfg.n+'   '+(shovel?'SHOVEL: OUT':'SHOVEL: HIDDEN')+(power?'':'   POWER OFF')+(carry?'   ITEM: '+carry:''),12,20);
 ctx.fillStyle='#000a';ctx.fillRect(12,28,150,10);const sus=guards.some(q=>q.st==='susp');ctx.fillStyle=noise/thr>.6?'#f33':'#ffb347';ctx.fillRect(12,28,150*Math.min(1,noise/thr),10);ctx.strokeStyle='#fff';ctx.strokeRect(12,28,150,10);ctx.font='11px monospace';ctx.fillStyle='#fff';ctx.fillText('NOISE'+(sus?'  (guard suspicious: tiny sounds count!)':''),170,37);
 if(scout>0)miniMap();ctx.textAlign='center';{ctx.font='12px monospace';const ob='GOAL: '+obj(),ow=ctx.measureText(ob).width+20;ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(480-ow/2,512,ow,22);ctx.fillStyle='#ffd34d';ctx.fillText(ob,480,527)}if(guards.some(q=>q.st==='hunt')){ctx.fillStyle=`rgba(255,0,0,${.08+.06*Math.sin(tm*10)})`;ctx.fillRect(0,0,960,600);ctx.fillStyle='#f44';ctx.font='bold 22px monospace';ctx.fillText('ALARM! RUN FOR THE EXIT!',480,70)}else if(insT>0&&insT<=8){ctx.fillStyle=Math.floor(tm*4)%2?'#f44':'#ff9';ctx.font='bold 22px monospace';ctx.fillText('ROLL CALL IN '+Math.ceil(insT),480,70)}
 const nb=items.find(o=>o.k==='b'&&Math.abs(o.x-px)<=1&&o.y===py),ni=items.find(o=>o.y===py&&Math.abs(o.x-px)===1),np=props.filter(o=>Math.abs(o.x-px)<=1&&o.y===py).sort((a,b)=>Math.abs(a.x-px)-Math.abs(b.x-px))[0];ctx.fillStyle='#fff';ctx.font='bold 13px monospace';
 if(gr)ctx.fillText('Holding: move toward = push, away = pull · [G] release',480,548);else if(hid)ctx.fillText('Hidden in locker. Move to step out',480,548);else if(np&&!nb)ctx.fillText({L:'[E] Hide in locker',F:'[E] Toggle power (lights + cameras)',R:'[E] Play radio (lures a guard)',M:'[E] Watch CCTV (shows guards)',K:'[E] Pick up item',P:'[E] Talk to prisoner'}[np.k],480,548);else if(nb)ctx.fillText(shovel?'[E] Hide shovel under bed':'[E] Take shovel from under bed',480,548);else if(ni)ctx.fillText('[G] Grab furniture (push / pull)',480,548);else if(py>G&&shovel)ctx.fillText('[E] Collapse the tunnel behind you (traps chasing guards)',480,548);
 if(toastT>0){ctx.fillStyle='#000b';ctx.fillRect(220,560,520,28);ctx.fillStyle='#ffe9a8';ctx.font='14px monospace';ctx.fillText(toastM,480,579)}
 const vg=ctx.createRadialGradient(480,300,300,480,300,640);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');ctx.fillStyle=vg;ctx.fillRect(0,0,960,600)}
let last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(S==='intro')introStep(dt);else if(S==='trans')transStep(dt);else if(S==='cred')creditsStep(dt);else if(S==='lsel')lsStep(dt);else if(S==='egg')eggStep(dt);else if(S==='ostory'){playBeats(os,dt);if(os.i>=os.list.length)beginOff()}else if(S==='off'){offUpdate(dt);draw()}else if(g){update(dt);draw()}audioSceneStep(dt);requestAnimationFrame(loop)}
document.getElementById('ob').onclick=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();setup(0)};
const km={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'d',s:'d'};
addEventListener('keydown',e=>{if(e.key==='n'||e.key==='N'){e.preventDefault();audioToggleMaster();return}if(S==='cred'||S==='egg'||S==='ostory'||S==='lsel'){e.preventDefault();ac=ac||new (window.AudioContext||window.webkitAudioContext)();modeKey(e);return}if(S==='trans'){e.preventDefault();ac=ac||new (window.AudioContext||window.webkitAudioContext)();skipTrans();return}if(S==='intro'&&ov.style.display==='none'){introKey(e);return}const k=km[e.key];if(k){keys[k]=1;e.preventDefault()}else if(e.key==='e'||e.key===' '){e.preventDefault();act()}else if(e.key==='r'&&S==='play'){setup(lv)}else if(e.key==='m'){vOn=!vOn;if(!vOn&&window.speechSynthesis)speechSynthesis.cancel();toast(vOn?'Guard voices ON':'Guard voices muted')}else if(e.key==='g'||e.key==='Shift'){grab()}else if(e.key==='Enter'&&ov.style.display!=='none'){e.preventDefault();ac=ac||new (window.AudioContext||window.webkitAudioContext)();document.getElementById('ob').click()}});
addEventListener('keyup',e=>{const k=km[e.key];if(k)keys[k]=0});
document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=1});['pointerup','pointerleave','pointercancel'].forEach(v=>b.addEventListener(v,()=>keys[k]=0))});
document.getElementById('act').addEventListener('pointerdown',e=>{e.preventDefault();act()});
document.getElementById('grab').addEventListener('pointerdown',e=>{e.preventDefault();grab()});
cv.addEventListener('pointerdown',e=>{if(S==='cred'||S==='egg'||S==='ostory'||S==='lsel'){modePtr(e);return}if(S==='trans'){skipTrans();return}if(S!=='intro'||ov.style.display!=='none')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*960,y=(e.clientY-r.top)/r.height*600;ac=ac||new (window.AudioContext||window.webkitAudioContext)();audioBoot();if(it<TT){pro.i=99;it=TT;return}if(x>=400&&x<=560&&y>=428&&y<=460)howTo();else if(it>TT+1.8){if(!UNL)startGame();else if(x>=215&&x<=465&&y>=345&&y<=415)startGame();else if(x>=495&&x<=745&&y>=345&&y<=415)startOfficer(false)}});
requestAnimationFrame(loop);
