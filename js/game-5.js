function modePtr(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*960,y=(e.clientY-r.top)/r.height*600;if(S==='cred'){if(x>=770&&y>=548)skipCred()}else if(S==='egg'){if(eg<1)return;if(Math.hypot(x-480,y-320)<110)startOfficer(false);else if(y>540)toTitle()}else if(S==='ostory')os.i=99;else if(S==='lsel')lsPtr(e)}
function startOfficer(skip){OFF=1;pianoStop();ov.style.display='none';unlock();if(skip){beginOff();return}os={list:STORY.off,i:0,t:0};S='ostory'}
function beginOff(){setup(4);OFF=1;S='off';const homes=props.filter(p=>p.k==='P').map(p=>[p.x,p.y]);props=props.filter(p=>p.k!=='P'&&p.k!=='K');homes.slice().forEach(h=>{if(g[h[1]][h[0]+1]==='.'&&!homes.some(o=>o[0]===h[0]+1&&o[1]===h[1]))homes.push([h[0]+1,h[1]])});
 pris=homes.slice(0,6).map(([x,y])=>({x,y,hx:x,hy:y,st:'cell',path:[],sp:3,t:0,rt:0,ann:0,d:1}));guards.forEach(q=>{q.st='patrol';q.path=[];q.wait=0});ev=null;evT=1e9;px=xw-6;py=G-1;face=-1;ot=0;esc=7;nCaught=0;radioT=0;toastT=0;mt=0;keys.l=keys.r=keys.u=keys.d=0;camX=Math.max(0,Math.min(W*T-960,px*T-460));camY=Math.max(0,Math.min(H*T-600,py*T-280));toast('Night shift begins. Check the cells. Stop every runner.',4)}
function offOver(h,m){S='offover';ov.innerHTML='<h1>'+h+'</h1><p>'+m+'</p><div style="display:flex;gap:12px;justify-content:center"><button id="ob">RETRY</button><button id="ob2">EXIT</button></div>';ov.style.display='flex';document.getElementById('ob').onclick=()=>startOfficer(true);document.getElementById('ob2').onclick=toTitle}
const mmss=s=>Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2);
let cb='',ls={sel:0,t:0};
function cheatCredits(){OFF=0;ov.style.display='none';ac=ac||new (window.AudioContext||window.webkitAudioContext)();startCredits()}
function levelSelect(){OFF=0;ov.style.display='none';ac=ac||new (window.AudioContext||window.webkitAudioContext)();ls={sel:0,t:0};S='lsel'}
function lsGo(n){OFF=0;ov.style.display='none';ac=ac||new (window.AudioContext||window.webkitAudioContext)();audioBoot();setup(n)}
function lsKey(e){const k=e.key;if(k==='Escape'||k==='Backspace'||k==='b'||k==='B')toTitle();else if(/^[1-5]$/.test(k))lsGo(+k-1);else if(k==='ArrowRight'||k==='d'||k==='D')ls.sel=(ls.sel+1)%5;else if(k==='ArrowLeft'||k==='a'||k==='A')ls.sel=(ls.sel+4)%5;else if(k==='Enter'||k===' ')lsGo(ls.sel)}
const lsCard=n=>({x:31+n*182,y:150,w:170,h:300});
function lsPtr(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*960,y=(e.clientY-r.top)/r.height*600;for(let n=0;n<5;n++){const c=lsCard(n);if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h){lsGo(n);return}}if(y>505)toTitle()}
function wrapT(c,s,w){const out=[];let line='';s.split(' ').forEach(wd=>{const t=line?line+' '+wd:wd;if(c.measureText(t).width>w&&line){out.push(line);line=wd}else line=t});out.push(line);return out}
function lsStep(dt){ls.t+=dt;const c=ctx,t=ls.t;const gr=c.createRadialGradient(480,300,40,480,300,540);gr.addColorStop(0,'#161b32');gr.addColorStop(1,'#05060c');c.fillStyle=gr;c.fillRect(0,0,960,600);
 for(let i=0;i<60;i++){c.fillStyle='rgba(255,255,255,'+(.15+.4*Math.abs(Math.sin(t+i)))+')';c.fillRect(rnd(i,1,9)*960,rnd(i,2,9)*600,1.5,1.5)}
 c.textAlign='center';c.fillStyle='#ffb347';c.font='600 14px Arial, sans-serif';c.fillText('D E V   M O D E',480,66);c.fillStyle='#fff';c.font='900 46px Impact, Arial Black, sans-serif';c.fillText('SELECT A CELL',480,116);
 for(let n=0;n<5;n++){const cd=lsCard(n),T_=THM[n],sel=n===ls.sel,a=Math.max(0,Math.min(1,(t-n*.08)*4));c.save();c.globalAlpha=a;c.translate(cd.x,cd.y+(sel?-8:0));
  const bg=c.createLinearGradient(0,0,0,cd.h);bg.addColorStop(0,T_.s0);bg.addColorStop(1,T_.s1);c.fillStyle=bg;c.beginPath();if(c.roundRect)c.roundRect(0,0,cd.w,cd.h,12);else c.rect(0,0,cd.w,cd.h);c.fill();
  c.save();c.beginPath();c.rect(0,0,cd.w,172);c.clip();psil(c,n,85,150,.34,t);c.fillStyle='rgba(0,0,0,.5)';c.fillRect(0,150,cd.w,22);c.restore();
  c.shadowColor='rgb('+T_.l+')';c.shadowBlur=sel?20:0;c.strokeStyle=sel?'rgb('+T_.l+')':'rgba(255,255,255,.28)';c.lineWidth=sel?3:1.5;c.beginPath();if(c.roundRect)c.roundRect(0,0,cd.w,cd.h,12);else c.rect(0,0,cd.w,cd.h);c.stroke();c.shadowBlur=0;
  c.textAlign='center';c.fillStyle='rgb('+T_.l+')';c.font='700 12px Arial, sans-serif';c.fillText('C E L L   '+(n+1),85,196);c.fillStyle='#fff';const nm=LV[n].n.toUpperCase();c.font='900 19px Impact, Arial Black, sans-serif';const wd=c.measureText(nm).width;c.font='900 '+Math.min(19,Math.floor(19*150/wd))+'px Impact, Arial Black, sans-serif';c.fillText(nm,85,222);
  c.fillStyle='#c8cde0';c.font='11px Arial, sans-serif';wrapT(c,TAG[n],146).forEach((l,i)=>c.fillText(l,85,246+i*14));
  c.fillStyle='#8a90a8';c.font='10px monospace';c.fillText(LV[n].F+' FLOOR'+(LV[n].F>1?'S':'')+' \u00b7 '+LV[n].g+' GUARD'+(LV[n].g>1?'S':''),85,cd.h-14);c.restore()}
 c.globalAlpha=1;c.textAlign='center';c.fillStyle='#aab0c8';c.font='12px monospace';c.fillText('PRESS 1-5  \u00b7  \u2190 \u2192 + ENTER  \u00b7  OR TAP A CELL',480,500);c.fillStyle='#6a7088';c.fillText('ESC / TAP HERE TO RETURN TO THE TITLE',480,566)}
function offUpdate(dt){ot+=dt;tm+=dt;if(toastT>0)toastT-=dt;if(radioT>0)radioT-=dt;mt-=dt;
 const d=keys.l?[-1,0]:keys.r?[1,0]:keys.u?[0,-1]:keys.d?[0,1]:null;
 if(d&&mt<=0){const nx=px+d[0],ny=py+d[1];if(d[0])face=d[0];if(gp(nx,ny)&&(!d[1]||free(px,py)||free(nx,ny))){const ox0=px,oy0=py;px=nx;py=ny;mt=.075;settle();if(px!==ox0||py!==oy0){audioFootstep();if(AU)doorCreakCheck({x:px,y:py},AU.pd)}}}
 guards.forEach(q=>{if(q.mt>0)q.mt-=dt;patrol(q,dt,q.sp)});
 const ramp=Math.min(1,ot/SHIFT);
 if((esc-=dt)<=0){const c=pris.filter(p=>p.st==='cell');if(c.length){const p=c[Math.random()*c.length|0];p.st='out';p.t=0;p.ann=0;p.rt=0;p.sp=3+ramp*1.8;p.path=bfs(R(p.x),R(p.y),xw-1,G-1);if(!p.path.length)p.st='cell';esc=Math.max(5,12-ot/28)*(.75+Math.random()*.5)}else esc=3}
 pris.forEach(p=>{if(p.st==='cell'){p.x=p.hx+Math.sin(ot*.8+p.hx)*.12}
  else if(p.st==='out'){p.t+=dt;if((p.rt-=dt)<=0){p.rt=.5;p.path=bfs(R(p.x),R(p.y),xw-1,G-1)}walk(p,dt,p.sp);
   if(Math.hypot(p.x-px,p.y-py)<1.1){p.st='cell';p.x=p.hx;p.y=p.hy;p.path=[];nCaught++;toast('CAUGHT! Back to the cell.',2);audioPlay('uiConfirm',{volume:.22,rate:1.1,bus:'ui'});audioPlay('metalLight',{volume:.2});return}
   if(Math.hypot(p.x-(xw-1),p.y-(G-1))<.7){offOver('A PRISONER ESCAPED','You held the line for '+mmss(ot)+' and caught '+nCaught+'. One got out the gate. The warden will not be pleased.');audioPlay('uiAlert',{volume:.45,rate:.8,bus:'ui'});playSpatial('gateCreak',xw,G-1,{vol:.5,maxDist:30});return}
   if(p.t>6&&!p.ann&&radioT<=0){p.ann=1;radioT=8;const f=Math.round((p.y-4)/4);toast('RADIO: Movement reported on the '+['TOP','MIDDLE','GROUND'][Math.max(0,Math.min(2,f))]+' floor!',4);audioPlay('uiAlert',{volume:.16,rate:1.3,bus:'ui'})}}});
 if(ot>=SHIFT&&S==='off')offOver('SHIFT COMPLETE','Six AM. Every prisoner is still inside, and you caught '+nCaught+' runners. The warden nods. Maybe he even smiles.')}
function offWorld(){const c=ctx;pris.forEach(p=>man(p.x*T+20,(p.y+1)*T,'p',p.d||1));
 if(!D){D=document.createElement('canvas');D.width=960;D.height=600}const dx=D.getContext('2d'),sx=px*T+20-R(camX),sy=py*T+22-R(camY);
 dx.globalCompositeOperation='source-over';dx.clearRect(0,0,960,600);dx.fillStyle='rgba(0,0,8,.96)';dx.fillRect(0,0,960,600);dx.globalCompositeOperation='destination-out';
 const rg=dx.createRadialGradient(sx,sy,8,sx,sy,125);rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(1,'rgba(0,0,0,0)');dx.fillStyle=rg;dx.fillRect(0,0,960,600);
 const lg=dx.createLinearGradient(sx,0,sx+face*300,0);lg.addColorStop(0,'rgba(0,0,0,.95)');lg.addColorStop(1,'rgba(0,0,0,0)');dx.fillStyle=lg;dx.beginPath();dx.moveTo(sx,sy);dx.lineTo(sx+face*300,sy-80);dx.lineTo(sx+face*300,sy+80);dx.fill();
 dx.globalCompositeOperation='source-over';c.drawImage(D,R(camX),R(camY))}
function offHud(){const c=ctx,sh=Math.min(1,ot/SHIFT),m=Math.floor(22*60+sh*480),h=Math.floor(m/60)%24,mi=m%60;c.textAlign='left';c.font='bold 14px monospace';c.fillStyle='#fff';c.fillText('OFFICER DEV  \u00b7  MAXIMUM SECURITY  \u00b7  '+((h%12)||12)+':'+('0'+mi).slice(-2)+(h>=12?' PM':' AM'),12,20);c.fillStyle='#7fe0a0';c.fillText('CAUGHT: '+nCaught+'    PRISONERS: '+pris.length,12,38);
 c.fillStyle='rgba(0,0,0,.6)';c.fillRect(700,12,248,10);c.fillStyle='#7fb4ff';c.fillRect(700,12,248*sh,10);c.strokeStyle='#fff';c.strokeRect(700,12,248,10);c.font='11px monospace';c.textAlign='right';c.fillStyle='#fff';c.fillText('SHIFT ENDS 6:00 AM',948,40);
 c.textAlign='center';c.font='bold 13px monospace';c.fillStyle='#fff';if(ot<14)c.fillText('Check every cell. Stop every runner before they reach the gate.',480,548);
 if(toastT>0){c.fillStyle='#000b';c.fillRect(200,560,560,28);c.fillStyle='#ffe9a8';c.font='14px monospace';c.fillText(toastM,480,579)}
 const vg=c.createRadialGradient(480,300,300,480,300,640);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=vg;c.fillRect(0,0,960,600)}
function startTrans(){tr={from:lv,to:lv<4?lv+1:null,t:0,pl:{list:lv<4?STORY['t'+lv]:STORY.end,i:0,t:0}};S='trans'}
function skipTrans(){const e=tr.to===null,pl=tr.pl;if(pl.i<pl.list.length){pl.i=pl.list.length;tr.t=e?0:4.4;return}if(e){if(tr.t>1.2)startCredits();return}const TA=9.4;if(tr.t<TA)tr.t=TA;else if(tr.t>TA+1.2)setup(tr.to)}
function _unusedStart(){tr={from:lv,to:lv<4?lv+1:null,t:0};S='trans'}
function transStep(dt){const pl=tr.pl;if(pl.i<pl.list.length){playBeats(pl,dt);if(pl.i>=pl.list.length)tr.t=tr.to===null?0:4.4;return}if(tr.to===null){finCard(dt);return}tr.t+=dt;const t=tr.t,c=ctx,e=tr.to===null,TA=e?10:9.4,fr=tr.from,to=tr.to;
 const q=e?0:ease((t-4.8)/4.6),m=e?ease((t-3)/6):q,f0=THM[fr],f1=e?{s0:'#2b1a4e',s1:'#ff9a5a'}:THM[to];
 let gr=c.createLinearGradient(0,0,0,480);gr.addColorStop(0,mixc(f0.s0,f1.s0,m));gr.addColorStop(1,mixc(f0.s1,f1.s1,m));c.fillStyle=gr;c.fillRect(0,0,960,600);
 for(let i=0;i<70;i++){c.fillStyle='rgba(255,255,255,'+(.2+.5*Math.abs(Math.sin(t+i)))*(1-(e?m:0))+')';c.fillRect(((rnd(i,1,9)*1100-q*70)%1000+1000)%1000-20,rnd(i,2,9)*330,1.6,1.6)}
 if(e){const sy=480-ease((t-3)/6)*150,sg=c.createRadialGradient(480,sy,10,480,sy,260);sg.addColorStop(0,'rgba(255,230,160,.9)');sg.addColorStop(1,'rgba(255,160,90,0)');c.fillStyle=sg;c.fillRect(0,0,960,600);c.fillStyle='#ffe9a8';c.beginPath();c.arc(480,sy,44,0,7);c.fill()}else{c.fillStyle='#f3efd0';c.beginPath();c.arc(790-q*60,100,28,0,7);c.fill()}
 [['#0b0916',.25,345,30],['#08060f',.45,400,22]].forEach(([col,par,by,amp])=>{c.fillStyle=col;c.beginPath();c.moveTo(0,490);for(let x=0;x<=960;x+=30){const wx=x+q*900*par;c.lineTo(x,by+Math.sin(wx*.011)*amp+Math.sin(wx*.031)*amp*.4)}c.lineTo(960,490);c.fill()});
 const s2=1-.5*q,ox2=380-q*620;psil(c,fr,ox2,490,s2,t);if(!e)psil(c,to,1700-q*1000,490,.45+.7*q,t);
 c.fillStyle='#0a0810';c.fillRect(0,490,960,110);c.fillStyle='#15121c';c.fillRect(0,505,960,42);c.fillStyle='#6c6a78';for(let i=0;i<20;i++)c.fillRect(((i*60-q*2200)%1200+1200)%1200-60,525,32,3);
 for(let i=0;i<8;i++){const pp=((i*190-q*1500)%1520+1520)%1520-80;c.fillStyle='#1a1624';c.fillRect(pp,410,5,95);c.fillRect(pp-18,420,41,4)}
 if(q<.2){const hxp=ox2+250*s2,gl=.5+.5*Math.sin(t*5);c.fillStyle='rgba(90,255,140,'+(.5+.4*gl)+')';c.fillRect(hxp-14,488,28,6)}
 const run=e?t<3.4:t<2.4,man2=(x,fy,s,d,arms)=>{c.save();c.translate(x,fy);c.scale(s,s);man(0,0,'p',d);if(arms){c.strokeStyle='#f4f4f4';c.lineWidth=5;c.beginPath();c.moveTo(-10,-30);c.lineTo(-16,-58);c.moveTo(10,-30);c.lineTo(16,-58);c.stroke()}c.restore()};
 if(t<(e?10:4.3)){let x=ox2+250*s2,arms=false,s=1.15,a=1;if(e){x+=Math.min(t,3.4)*50;if(t>3.4){x+=(t-3.4)*26;s=Math.max(.5,1.15-(t-3.4)*.1)}}else{x+=Math.min(t,2.4)*50;if(t>2.4){arms=t<3.9;a=t<3.9?1:Math.max(0,1-(t-3.9)/.4)}}c.globalAlpha=a;man2(x,515+(run?Math.sin(t*14)*2:0),s,1,arms);c.globalAlpha=1}
 if(!e){const vx=t<2.4?-200:t<3.7?-200+780*ease((t-2.4)/1.3):580;van(c,vx,545,t,t<TA,q*60+t*6)}
 const cap=(s,a,b,y,col)=>{const u=t-a;if(u<0||t>b)return;c.globalAlpha=Math.max(0,Math.min(1,u*4,(b-t)*3));c.fillStyle=col||'#fff';c.font='600 19px Arial, sans-serif';c.textAlign='center';c.fillText(s.slice(0,Math.floor(u*34)),480,y);c.globalAlpha=1};
 c.fillStyle='#000';c.fillRect(0,0,960,44);c.fillRect(0,556,960,44);
 if(!e){cap('YOU ESCAPED  '+LV[fr].n.toUpperCase(),.4,2.5,584);cap('...BUT NO ONE ESCAPES FOREVER.',2.9,4.7,584,'#ff7a6a');cap('TRANSFERRED TO A HARSHER PRISON.',5.2,8.2,584)}
 else{cap('YOU ESCAPED  '+LV[fr].n.toUpperCase(),.4,3,584);cap('AT DAWN, THE WALLS ARE BEHIND YOU.',3.6,6.4,584);cap('THE WORLD IS WIDE. GO LIVE IT.',6.8,9.6,584)}
 if(t<TA){c.fillStyle='rgba(255,255,255,.4)';c.font='11px monospace';c.textAlign='right';c.fillText('press any key / tap to skip',944,28)}
 if(!e&&t>2.4&&t<TA&&Math.floor(t*6)%2){c.fillStyle='rgba(255,40,40,.05)';c.fillRect(0,0,960,600)}
 if(t>=TA){const u=t-TA,a=Math.min(1,u*1.6);c.fillStyle='rgba(0,0,0,'+.55*a+')';c.fillRect(0,0,960,600);c.globalAlpha=a;c.textAlign='center';
  if(!e){const col='rgb('+THM[to].l+')';c.fillStyle='#ffb347';c.font='600 16px Arial, sans-serif';c.fillText('L E V E L   '+(to+1)+'   O F   5',480,238);c.font='900 64px Impact, Arial Black, sans-serif';c.shadowColor=col;c.shadowBlur=26;c.fillStyle=col;c.fillText(LV[to].n.toUpperCase(),480,306);c.shadowBlur=0;c.fillStyle='#d6d9ea';c.font='600 16px Arial, sans-serif';c.fillText(TAG[to].slice(0,Math.floor(Math.max(0,u-.6)*30)),480,342)}
  else{c.font='900 92px Impact, Arial Black, sans-serif';c.shadowColor='rgba(255,170,70,.8)';c.shadowBlur=30;c.fillStyle='#ffd98a';c.fillText('FREEDOM',480,290);c.shadowBlur=0;c.fillStyle='#fff';c.font='600 16px Arial, sans-serif';c.fillText('ALL 5 PRISONS BEATEN.  NOW GO BEAT CHEMISTRY.',480,334);c.fillStyle='#aab0c8';c.font='13px Arial, sans-serif';if(u>1.2)c.fillText('PRESS ANY KEY / TAP TO PLAY AGAIN',480,380)}
  c.globalAlpha=1}
 const vg=c.createRadialGradient(480,300,250,480,300,620);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=vg;c.fillRect(0,0,960,600);
 if(!e&&t>TA+2.8){const f=Math.min(1,(t-TA-2.8)/.6);c.fillStyle='rgba(0,0,0,'+f+')';c.fillRect(0,0,960,600);if(f>=1){setup(to);return}}
 if(ac){if(!e&&t>2.4&&t<6&&Math.floor(t*3)!==Math.floor((t-dt)*3))audioPlay('wail',{volume:.12,rate:Math.floor(t*3)%2?1:1.26,jitter:0});if(t>=TA&&t-dt<TA)audioPlay('titleBoom',{volume:.3,jitter:.03})}}
function startGame(){OFF=0;ac=ac||new (window.AudioContext||window.webkitAudioContext)();audioBoot();setup(0)}
function howTo(){show('HOW TO PLAY','<p><b>Goal:</b> take the shovel from under your bed, find a way out of your cell, and dig a tunnel under the wall to the green hatch.</p><p><b>Move:</b> arrows / WASD. Walk into chairs, crates and beds to climb them. Ladders and vents link floors.</p><p><b>E</b> use things (shovel, locker, fuse box, radio, CCTV, pickups, prisoners) &middot; <b>G</b> grab furniture, then move toward = push, away = pull &middot; <b>M</b> mute voices &middot; <b>R</b> restart</p><p><b>Stealth:</b> digging is noisy. Guards notice moved furniture, open holes and the shovel. Underground, press E to cave in the tunnel and trap chasers.</p>','BACK',()=>{ov.style.display='none'})}
function introKey(e){if(['Shift','Control','Alt','Meta','Tab'].includes(e.key))return;e.preventDefault();ac=ac||new (window.AudioContext||window.webkitAudioContext)();audioBoot();if(/^[0-9]$/.test(e.key)){cb=(cb+e.key).slice(-5);if(cb==='55555'){cb='';cheatCredits()}else if(cb==='00000'){cb='';levelSelect()}return}cb='';if(it<TT){pro.i=99;it=TT;return}if(e.key==='h'||e.key==='H')howTo();else if((e.key==='o'||e.key==='O')&&UNL)startOfficer(false);else if(it>TT+1.8||e.key==='Enter')startGame()}
function setup(n){lv=n;gen(n);px=ox+1;py=4;mt=0;shovel=false;gr=null;hid=false;power=true;pwT=0;cave=[];lx=-1;ly=-1;ev=null;evT=10+Math.random()*8;flk=0;rat=null;scout=0;carry='';TM=THM[n];dig={x:-1,y:-1,p:0};noise=0;insT=cfg.insp;parts=[];S='play';ov.style.display='none';camX=Math.max(0,Math.min(W*T-960,px*T-460));camY=Math.max(0,Math.min(H*T-600,py*T-280));audioBoot();audioClearLoops();audioPlay('uiConfirm',{volume:.14,bus:'ui'});toast('Level '+(n+1)+': '+cfg.n,3.5)}
function show(h,p,b,fn){ov.innerHTML='<h1>'+h+'</h1><p>'+p+'</p><button id="ob">'+b+'</button>';ov.style.display='flex';document.getElementById('ob').onclick=fn}
function caught(m){if(S!=='play')return;S='caught';audioPlay('doorClose',{volume:.4,rate:.88,bus:'foley'});audioPlay('metalHeavy',{volume:.28,rate:.8});show('BUSTED',m+'<br><i>'+QUOTES[Math.random()*QUOTES.length|0]+'</i>','RETRY LEVEL',()=>setup(lv))}
function win(){audioPlay('uiConfirm',{volume:.5,rate:.9,bus:'ui'});startTrans()}
function act(){if(S!=='play')return;if(hid){hid=false;playSpatial('doorOpen',px,py,{vol:.38,maxDist:18,bus:'foley'});return}
 if(py>G&&shovel&&at(lx,ly)==='0'&&Math.abs(lx-px)+Math.abs(ly-py)===1&&!guards.some(q=>R(q.x)===lx&&R(q.y)===ly)){playSpatial('caveIn',lx,ly,{vol:.8,maxDist:32,jitter:.04});g[ly][lx]='1';cave.push({x:lx,y:ly,t:16});noise+=.25;toast('CAVE-IN! You sealed the tunnel behind you.',3);for(let i=0;i<14;i++)parts.push({x:lx*T+20,y:ly*T+20,vx:(Math.random()-.5)*200,vy:-Math.random()*150,l:.7,c:'#8a5a35'});return}
 const b=items.find(o=>o.k==='b'&&Math.abs(o.x-px)<=1&&o.y===py),p=props.filter(o=>Math.abs(o.x-px)<=1&&o.y===py).sort((a,b)=>Math.abs(a.x-px)-Math.abs(b.x-px))[0];
 if(b){shovel=!shovel;playSpatial(shovel?'metalLight':'cloth',px,py,{vol:.42,maxDist:20,bus:'foley'});toast(shovel?'Shovel taken from under the bed':'Shovel hidden under the bed')}
 else if(p&&p.k==='L'){hid=true;px=p.x;gr=null;playSpatial('doorClose',px,py,{vol:.4,maxDist:20,bus:'foley'});toast('Hiding in the locker. Move to step out.')}
 else if(p&&p.k==='F'){power=!power;playSpatial('switch',p.x,p.y,{vol:.5,maxDist:22,bus:'foley'});playSpatial(power?'powerUp':'powerDown',p.x,p.y,{vol:.55,maxDist:26});toast(power?'Power restored':'POWER OFF: cameras dead, guards half-blind. They will fix it soon!',3)}
 else if(p&&p.k==='M'){scout=10;audioPlay('uiConfirm',{volume:.26,bus:'ui'});playSpatial('monitorClick',p.x,p.y,{vol:.5,maxDist:12,bus:'foley'});toast('CCTV feeds: guards and cameras shown on the map (10s)',3)}
 else if(p&&p.k==='K'&&!p.taken){if(carry)toast('Your hands are full');else{carry=p.it;p.taken=1;pickupSound(p.it,p.x,p.y);toast('Picked up: '+p.it)}}
 else if(p&&p.k==='P'){const A={cig:'Psst... bring me a cigarette pack from the hall and I will owe you one.',book:'I need that thick book from the warden office. Fetch it?',photo:'My daughter photo is in the chapel. Please bring it to me.',meds:'My cough is killing me. Get meds from the infirmary.',letter:'A letter is stuck in the visiting room. Bring it, friend.'};
  if(!p.want||p.st===2)say2(p,PL[Math.random()*PL.length|0]);
  else if(p.st===0){if(carry===p.want){carry='';p.st=1;say2(p,'You are a good man! Press E near me when you need a distraction.');audioPlay('uiConfirm',{volume:.3,rate:1.15,bus:'ui'});toast('Prisoner ally gained!',3)}else say2(p,A[p.want])}
  else if(p.st===1){p.st=3;p.t=25;say2(p,'HEY GUARDS!! FIGHT! FIGHT IN THE BLOCK!!');playSpatial('barBang',p.x,p.y,{vol:.6,maxDist:24});guards.filter(q=>q.st==='patrol'||q.st==='susp'||q.st==='act').sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)).slice(0,2).forEach(q=>{q.st='lure';q.tg=p;q.path=[];q.pt=0});toast('Your ally started a riot! Guards rush to him.',3)}
  else say2(p,'Go! I will hold them!')}
 else if(p&&p.k==='R'&&!p.on){p.on=true;p.t=8;playSpatial('monitorClick',p.x,p.y,{vol:.6,maxDist:16,bus:'foley'});const c=guards.filter(q=>q.st==='patrol'||q.st==='susp').sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(c){c.st='lure';c.tg=p;c.path=[];c.pt=0;say(c,'radio');toast('Radio blaring! A guard goes to check it.',3)}}
 else toast('Nothing to use here')}
function grab(){if(S!=='play')return;if(gr){gr=null;playSpatial('woodMove',px,py,{vol:.26,maxDist:18,bus:'foley'});toast('Released');return}const o=items.find(o=>o.y===py&&Math.abs(o.x-px)===1);if(o){gr=o;playSpatial('woodMove',px,py,{vol:.34,maxDist:18,bus:'foley'});toast('Holding it: move toward = push, away = pull')}else toast('Nothing to grab')}
function update(dt){tm+=dt;if(toastT>0)toastT-=dt;
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=500*dt;if((q.l-=dt)<0)parts.splice(i,1)}
 if(S!=='play')return;
 mt-=dt;digging=false;let rock=false;
 if(gr&&(Math.abs(gr.x-px)!==1||gr.y!==py))gr=null;
 let d=keys.l?[-1,0]:keys.r?[1,0]:keys.u?[0,-1]:keys.d?[0,1]:null;const oldStepX=px,oldStepY=py;if(hid){if(d){hid=false;mt=.3}d=null}
 if(d){if(d[0])face=d[0];const nx=px+d[0],ny=py+d[1],t=at(nx,ny);
  if(gr){if(d[0]&&mt<=0){const dx=d[0];
    if(gr.x===px+dx){const bx=gr.x+dx;if(at(bx,py)==='.'&&!itemAt(bx,py)){gr.x=bx;px+=dx;mt=.16;noise+=.1;pushSound(.28)}}
    else{if(at(nx,py)==='.'&&!itemAt(nx,py)){gr.x=px;px=nx;mt=.16;noise+=.1;pushSound(.26)}}
    settle()}}
  else if(d[0]&&itemAt(nx,py)){if(mt<=0&&at(px,py-1)==='.'&&!itemAt(px,py-1)&&at(nx,py-1)==='.'&&!itemAt(nx,py-1)){px=nx;py=py-1;mt=.15}}
  else if(can(nx,ny,d[1])){dig.p=0;if(mt<=0){lx=px;ly=py;px=nx;py=ny;mt=.12;if(at(px,py)==='X')return win();settle()}}
  else if(t==='D'){if(AU&&AU.ctx.currentTime-AU.bump>.7){AU.bump=AU.ctx.currentTime;playSpatial('doorLocked',nx,ny,{vol:.55,maxDist:20,bus:'foley'})}if(toastT<=0)toast('The cell door is locked. Find another way out: look for the glowing vent in the wall.',3.5)}
  else if(MAT[t]&&(t!=='g'||nx>xw+1)){const M=MAT[t];if(!shovel)toast('Bare hands? Get the shovel from your bed!');else{
    if(dig.x!==nx||dig.y!==ny)dig={x:nx,y:ny,p:0};
    rock=M.n;dig.p+=dt;digging=true;
    if((digSnd-=dt)<=0){digSnd=DIGT[t]||.2;hit(t,nx,ny)}
    if(Math.random()<.6)parts.push({x:nx*T+20,y:ny*T+20,vx:(Math.random()-.5)*120,vy:-Math.random()*120,l:.5,c:M.c});
    if(dig.p>=M.t){brk(t,nx,ny);if(t==='g')return win();g[ny][nx]='0';dig.p=0;noise+=.05}}}
 }else dig.p=0;
 if(px!==oldStepX||py!==oldStepY){audioFootstep();if(AU)doorCreakCheck({x:px,y:py},AU.pd)}
 thr=guards.some(q=>q.st==='susp')?.12:cfg.thr;
 const busy=guards.some(q=>'check look hunt fix'.includes(q.st));
 if(digging)noise+=dt*rock;else noise=Math.max(0,noise-dt*.3);
 const fr=guards.filter(q=>q.st==='patrol'||q.st==='susp').sort((a,b)=>Math.abs(a.x-ox-3)-Math.abs(b.x-ox-3))[0];
 if(noise>=thr){if(busy||!fr)noise=thr*.9;else{send(fr);say(fr,'noise');noise=0;toast('Noise! A guard is coming to check your cell!',3)}}
 if(insT>0&&insT<900)insT-=dt;
 if(insT>0&&insT<=5&&Math.floor(insT)!==Math.floor(insT+dt))audioPlay('rollTick',{volume:.3,jitter:.02,bus:'ui'});
 if(insT<=0&&!busy&&fr){send(fr);rollBell();say(fr,'roll');toast('ROLL CALL! Get back to your cell!',3)}
 for(const c of cave)if((c.t-=dt)<=0&&g[c.y][c.x]==='1')g[c.y][c.x]='0';cave=cave.filter(c=>c.t>0);
 props.forEach(p=>{if(p.on&&(p.t-=dt)<=0)p.on=false;if(p.k==='P'&&p.st===3&&(p.bt=(p.bt||0)-dt)<=0){p.bt=.25+Math.random()*.45;playSpatial(Math.random()<.65?'barBang':'mutedBang',p.x,p.y,{vol:.5,maxDist:16,jitter:.1})}if(p.k==='P'){if(p.mt>0)p.mt-=dt;if(p.st===3&&(p.t-=dt)<=0)p.st=1;if((p.ch=(p.ch===undefined?3+Math.random()*6:p.ch)-dt)<=0){p.ch=9+Math.random()*9;say2(p,PL[Math.random()*PL.length|0])}}});
 if(!power){if((pwT+=dt)>14&&fr){fr.st='fix';fr.tg=props.find(p=>p.k==='F');say(fr,'power');fr.path=[];fr.pt=0;pwT=0}}else pwT=0;
 if(power&&!hid&&!inCell()&&!guards.some(q=>q.st==='hunt'))cams.forEach(c=>{c.d=Math.floor(tm/3+c.x)%2?1:-1;if(S==='play'&&seen(c,px,py))alarm(guards[0])});
 if(!ev&&!guards.some(q=>q.st==='hunt')&&(evT-=dt)<=0){evT=14+Math.random()*16;const r=Math.random();
  if(r<.6){const c=guards.filter(q=>q.st==='patrol').sort((a,b)=>Math.hypot(a.x-xw,a.y-G)-Math.hypot(b.x-xw,b.y-G))[0];if(c){const ks=Object.keys(GE);ev={k:ks[Math.random()*ks.length|0],g:c,ph:'come',gx:xw+9,i:0,s:0,w:0,msg:'',mt:0};c.st='gate';c.path=[];c.pt=0}}
  else if(r<.8){flk=2;playSpatial('lightFlicker',ox+8*Math.max(0,Math.floor((px-ox)/8))+4,py,{vol:.5,maxDist:22});const c=guards.find(q=>q.st==='patrol'||q.st==='act');if(c)say(c,'flick')}
  else{rat={x:ox+8*(Math.random()*cfg.R|0)+4,y:4+4*(Math.random()*cfg.F|0),t:5};const c=guards.find(q=>Math.hypot(q.x-rat.x,q.y-rat.y)<9);if(c)say(c,'rat')}}
 evStep(dt);if(scout>0)scout-=dt;
 guards.forEach(q=>{const st=q.st;if(q.mt>0)q.mt-=dt;
  if(st==='patrol'||st==='susp'){if(st==='susp'&&(q.susT-=dt)<=0){q.wp=q.base;q.st='patrol';q.path=[];q.wi=0}patrol(q,dt,st==='susp'?1.7:q.sp);if(S==='play')scan(q);q.ac=(q.ac===undefined?6+Math.random()*10:q.ac)-dt;if(st==='patrol'&&q.ac<=0&&!q.path.length&&q.wait>0)startAct(q);if((q.ch=(q.ch===undefined?2+Math.random()*4:q.ch)-dt)<=0){q.ch=st==='susp'?7+Math.random()*4:8+Math.random()*7;say(q,st==='susp'?'susp':'idle')}}
  else if(st==='fix'){if(!q.path.length&&Math.hypot(q.x-q.tg.x,q.y-q.tg.y)<.4){q.tg.x=q.tg.hx;q.tg.y=q.tg.hy;if(q.tg.k==='F'){power=true;playSpatial('switch',q.tg.x,q.tg.y,{vol:.5,maxDist:22,bus:'foley'});playSpatial('powerUp',q.tg.x,q.tg.y,{vol:.5,maxDist:26});toast('A guard restored the power',2.5)}settle();enterSusp(q)}else{if((q.pt-=dt)<=0){q.pt=.4;q.path=bfs(R(q.x),R(q.y),q.tg.x,q.tg.y)}walk(q,dt,q.sp+2)}}
  else if(st==='check'){const tx=ox+3;if(!q.path.length&&Math.abs(q.x-tx)<.3&&R(q.y)===4){q.st='look';q.lk=1.5}else{if((q.pt-=dt)<=0){q.pt=.4;q.path=bfs(R(q.x),R(q.y),tx,4)}walk(q,dt,q.sp+3)}}
  else if(st==='act'){q.at-=dt;actFoley(q,dt);if(q.ak!=='nap')scan(q);if((q.sayT-=dt)<=0){q.sayT=ACT[q.ak].s+Math.random()*1.5;say(q,q.ak)}if(q.at<=0){q.st='patrol';q.wait=.4;q.path=[];q.ac=16+Math.random()*16}}
  else if(st==='gate'){if(!ev){q.st='patrol';q.path=[]}else if(!q.path.length&&Math.abs(q.x-(xw-1))<.3&&R(q.y)===G-1){q.st='gtalk';q.d=1}else{if((q.pt-=dt)<=0){q.pt=.4;q.path=bfs(R(q.x),R(q.y),xw-1,G-1)}walk(q,dt,q.sp+1.2)}}
  else if(st==='gtalk'){scan(q);if(!ev){q.st='patrol';q.path=[];q.wait=.5}}
  else if(st==='mad'){q.madT+=dt;if(Math.hypot(q.x-px,q.y-py)<1.1)caught('The mad guard grabbed you through the dirt!');if((q.sayT-=dt)<=0){q.sayT=1.5+Math.random()*1.2;say(q,'mad');playSpatial('mutedBang',q.x,q.y,{vol:.55,maxDist:18})}
   if((q.pt-=dt)<=0){q.pt=.5;for(const [a,b] of [[0,0],[0,1],[0,-1],[-1,0],[1,0]]){q.path=bfs(R(q.x),R(q.y),px+a,py+b);if(q.path.length){q.st='hunt';q.dl=.6;q.alerted=0;break}}}
   if(q.madT>6&&!q.alerted){q.alerted=1;const f=guards.find(o=>o.st==='patrol'||o.st==='susp');if(f){send(f);say(f,'noise');toast('Other guards heard the screaming!',3)}}}
  else if(st==='lure'||st==='wait'){if(st==='wait'){if((q.lk-=dt)<=0){q.st='patrol';q.path=[];q.wi=0}scan(q)}else if(!q.path.length&&Math.hypot(q.x-q.tg.x,q.y-q.tg.y)<.4){q.st='wait';q.lk=5}else{if((q.pt-=dt)<=0){q.pt=.4;q.path=bfs(R(q.x),R(q.y),q.tg.x,q.tg.y)}walk(q,dt,q.sp+1.5)}}
  else if(st==='look'){q.d=Math.sign(px-q.x)||1;if((q.lk-=dt)<=0)judge(q)}
  else if(st==='hunt'){if(q.dl>0){q.dl-=dt;return}
   if((q.pt-=dt)<=0){q.pt=.25;q.path=[];for(const [a,b] of [[0,0],[0,1],[0,-1],[-1,0],[1,0]]){q.path=bfs(R(q.x),R(q.y),px+a,py+b);if(q.path.length)break}if(!q.path.length&&q.y>G&&Math.hypot(q.x-px,q.y-py)>1.5){if((q.tr=(q.tr||0)+.25)>=1){q.st='mad';q.tr=0;q.madT=0;q.sayT=0;q.path=[];toast('A guard is TRAPPED and going MAD!',3.5)}}else q.tr=0}
   walk(q,dt,9);if((q.cs=(q.cs||0)-dt)<=0){q.cs=4+Math.random()*3;say(q,'chase')}if(Math.hypot(q.x-px,q.y-py)<1.1)caught('A guard ran you down and dragged you back!')}})}