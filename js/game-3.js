
const GE={sheriff:{n:'Sheriff',c:'#6b5a1e',L:[['Good evening. The Sheriff, here to inspect the cell block.','Y-yes sir! Right away, Sheriff!'],['Any incidents tonight?','None, sir. All quiet... mostly.'],['Keep your guard up. Escape attempts are rising.','Understood, sir. Eyes open.'],['I will want a surprise roll call after this.','Sir! I will arrange it immediately!']]},
family:{n:'Visitor',c:'#a0447a',L:[['Namaste. I came to meet my brother, he is in block C.','Visiting hours are over, madam. Come tomorrow.'],['Please, I brought food from home.','Alright, I will pass it on. Name?'],['He has not eaten properly in weeks.','Do not worry. He is fine, just quiet.'],['Thank you, officer. God bless you.','Take care. Mind the road.']]},
lawyer:{n:'Lawyer',c:'#3a4a6a',L:[['Good evening. I am the lawyer for prisoner number 47.','At this hour? Visiting time is over.'],['It is urgent. His appeal hearing is tomorrow morning.','Hmm. Show me your bar council card.'],['Here. Please tell him the court accepted the petition.','I will pass the message in the morning.'],['Thank you. Justice is slow, but it does arrive.','Hah. Not in this prison, sir.']]},
delivery:{n:'Delivery',c:'#d9622b',L:[['Sir, tiffin delivery for the night staff!','Finally! I was starving. Which stall?'],['Kamla Aunty tiffin service. Two parathas and a sabzi.','Perfect. How much?'],['Two hundred rupees, sir. Plus delivery.','Delivery is extra?! Highway robbery!'],['Sir, I came by cycle for six kilometres!','Fine, fine. Keep the change. Do not tell anyone.']]}};
function startAct(q){const ks=Object.keys(ACT);q.ak=ks[Math.random()*ks.length|0];q.st='act';q.at=ACT[q.ak].d;q.sayT=1;q.path=[];q.ac=16+Math.random()*16}
function say2(q,s){q.msg=s;q.mt=3.4;speak(s,q,true)}
function bub(X,FY,msg,mt,x,y){const d=Math.hypot(x-px,y-py),a=d<5?1:Math.max(0,1-(d-5)/8);if(!(mt>0&&msg&&a>.05))return;ctx.globalAlpha=a;const m=d>8?msg.slice(0,Math.ceil(msg.length*.35))+'...':msg;ctx.font='12px monospace';const w=ctx.measureText(m).width+14;ctx.fillStyle='rgba(255,255,255,.93)';ctx.fillRect(X-w/2,FY-100,w,20);ctx.fillStyle='#111';ctx.textAlign='center';ctx.fillText(m,X,FY-86);ctx.globalAlpha=1}
function ad(q,X,FY){const d=q.d,k=q.ak,t=tm;
 if(k==='phone'){ctx.fillStyle='#111';ctx.fillRect(X+d*6-2,FY-50,5,9);ctx.fillStyle='#8cf';ctx.fillRect(X+d*6-1,FY-49,3,6)}
 else if(k==='tiffin'){ctx.fillStyle='#c8ccd2';for(let i=0;i<3;i++)ctx.fillRect(X+d*16-8,FY-30+i*7,16,6);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(X+d*16-2+Math.sin(t*3)*2,FY-40-(t*20%10),3,6)}
 else if(k==='chai'){ctx.fillStyle='#fff';ctx.fillRect(X+d*12-4,FY-30,8,9);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(X+d*12+Math.sin(t*4)*2,FY-36-(t*18%8),2,5)}
 else if(k==='read'){ctx.fillStyle='#f3f0e4';ctx.fillRect(X+d*10-9,FY-42,18,22);ctx.fillStyle='#777';for(let i=0;i<4;i++)ctx.fillRect(X+d*10-7,FY-39+i*5,14,2)}
 else if(k==='ctrl'){ctx.fillStyle='#223';ctx.fillRect(X+d*10-8,FY-36,16,12);ctx.fillStyle='rgba(80,255,140,'+(.5+.4*Math.sin(t*6))+')';ctx.fillRect(X+d*10-6,FY-34,12,8)}
 else if(k==='nap'){ctx.fillStyle='#fff';ctx.font='bold 14px monospace';ctx.textAlign='center';ctx.fillText('Z'.repeat(1+(t*1.5|0)%3),X+10,FY-62-(t*10%8))}
 else if(k==='stretch'){ctx.strokeStyle='#1f3a6b';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(X-10,FY-30);ctx.lineTo(X-16,FY-56);ctx.moveTo(X+10,FY-30);ctx.lineTo(X+16,FY-56);ctx.stroke()}
 else{ctx.fillStyle='#ffd34d';ctx.fillRect(X+d*8-1,FY-38,3,8);ctx.fillStyle='rgba(255,200,80,'+(.6+.3*Math.sin(t*8))+')';ctx.beginPath();ctx.arc(X+d*8,FY-41,3,0,7);ctx.fill()}}
function evStep(dt){if(flk>0)flk-=dt;if(rat){rat.x-=2.2*dt;rat.sq=(rat.sq===undefined?.1:rat.sq)-dt;if(rat.sq<=0){rat.sq=.55+Math.random()*.9;playSpatial('ratSqueak',rat.x,rat.y,{vol:.5,maxDist:12})}if((rat.t-=dt)<=0)rat=null}
 if(!ev)return;const e=ev,c=e.g,E=GE[e.k];if(e.mt>0)e.mt-=dt;
 if(c.st!=='gate'&&c.st!=='gtalk'){ev=null;return}
 if(e.ph==='come'){if(!e.cr){e.cr=1;playSpatial('gateCreak',xw,G-1,{vol:.55,maxDist:26})}const g0=e.gx;e.gx=Math.max(xw+1.4,e.gx-1.6*dt);if(e.gx<g0)visStep(e,dt);if(e.gx<=xw+1.41&&c.st==='gtalk'){e.ph='talk';e.s=.8;e.i=0;e.w=0}}
 else if(e.ph==='talk'){if((e.s-=dt)<=0){const p=E.L[e.i];if(e.w===0){e.msg=p[0];e.mt=3.4;e.w=1;speak(p[0],{x:e.gx,y:G-1},true)}else{say2(c,p[1]);e.w=0;e.i++}e.s=3.4;if(e.i>=E.L.length){e.ph='leave';e.s=3}}}
 else{if(e.s>0)e.s-=dt;else{if(!e.lc){e.lc=1;playSpatial('gateCreak',xw,G-1,{vol:.55,maxDist:26})}e.gx+=1.6*dt;visStep(e,dt);if(e.gx>xw+10){ev=null;c.path=[];c.wait=.5;if(e.k==='sheriff'){c.st='patrol';send(c);say(c,'roll');toast('The Sheriff ordered an immediate inspection!',3)}else if(e.k==='delivery'){c.st='act';c.ak='tiffin';c.at=14;c.sayT=1;c.ac=20}else c.st='patrol'}}}}
function say(q,k){const a=SAY[k],s=a[Math.random()*a.length|0];q.msg=s;q.mt=3.6;speak(s,q)}
function speak(s,q,priority=false){if(!vOn)return;const d=Math.hypot(q.x-px,q.y-py);if(d>9)return;if(window.speechSynthesis){try{if(!priority&&speechSynthesis.speaking)return;if(priority)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.pitch=.4+Math.random()*.3;u.rate=.95;u.volume=AU&&AU.muted?0:Math.max(.12,1-d/11);speechSynthesis.speak(u)}catch(e){}}}
function alarm(q,k='seen'){say(q,k);audioPlay('uiAlert',{volume:.48});guards.forEach((o,i)=>{if(lv>=2||o===q){o.st='hunt';o.dl=o===q?1.3:2+i*.5;o.path=[];o.pt=0}});insT=999;toast('ALARM! Prisoner spotted. Run!',3)}
function send(q){q.st='check';q.path=[];q.pt=0;insT=999;audioPlay('uiAlert',{volume:.2,bus:'ui'})}
function scan(q){if(seen(q,px,py)){if(!inCell())return alarm(q);if(shovel&&q.st!=='susp'){enterSusp(q);say(q,'shov');toast('He saw the shovel...',3)}}
 if(holeOpen()&&seen(q,hx,G-1))return alarm(q);
 for(const o of items)if((o.x!==o.hx||o.y!==o.hy)&&seen(q,o.x,o.y)){q.st='fix';q.tg=o;q.path=[];q.pt=0;say(q,'moved');toast('A guard noticed something out of place!',3);break}}
function judge(q){insT=cfg.insp*(.85+Math.random()*.3);if(!inCell())return alarm(q,'empty');
 if(shovel){enterSusp(q);say(q,'shov');toast('He saw the shovel... suspicious and listening!',3.5);return}
 const bad=items.find(o=>(o.x!==o.hx||o.y!==o.hy)&&o.x>=ox&&o.x<=ox+6&&o.y>=2&&o.y<=4);
 if(bad){q.st='fix';q.tg=bad;q.path=[];q.pt=0;say(q,'moved');toast('"Who moved this?" He is suspicious.',3)}else{q.st='patrol';q.path=[];say(q,'clean');toast('Clean cell. The guard moves on.',2.5)}}
function can(nx,ny,dy){const t=at(nx,ny);if(t==='V')return lad(px,py)||!!itemAt(px,py+1);if(t==='L'||t==='0'||t==='X'||t==='d'||(t==='H'&&holeOpen()))return true;if(t==='.')return !dy||free(px,py);return false}
let it=0,boom=0;const TT=10;
const ease=x=>{x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)};
function scene(t,z,p){const c=ctx;c.save();c.translate(480,300);c.scale(z,z);c.translate(-480,-300);
 let gr=c.createLinearGradient(0,-60,0,400);gr.addColorStop(0,'#02030a');gr.addColorStop(.6,'#140f2e');gr.addColorStop(1,'#4a2340');c.fillStyle=gr;c.fillRect(-120,-120,1200,520);
 for(let i=0;i<90;i++){c.fillStyle='rgba(255,255,255,'+(.25+.5*Math.abs(Math.sin(t*1.2+i)))+')';c.fillRect(rnd(i,1,9)*1000-20,rnd(i,2,9)*300-40,1.6,1.6)}
 const mg=c.createRadialGradient(760,110,10,760,110,170);mg.addColorStop(0,'rgba(255,245,200,.5)');mg.addColorStop(1,'rgba(255,245,200,0)');c.fillStyle=mg;c.fillRect(580,-70,360,360);c.fillStyle='#f6f0d0';c.beginPath();c.arc(760,110,34,0,7);c.fill();
 c.fillStyle='#0a0814';c.beginPath();c.moveTo(-120,400);for(let x=-120;x<=1080;x+=40)c.lineTo(x,335+Math.sin(x*.01)*25+Math.sin(x*.027)*14);c.lineTo(1080,400);c.fill();
 c.fillStyle='#0c0a16';c.fillRect(250,250,360,150);c.fillRect(300,212,260,42);c.fillRect(420,190,20,24);
 for(let r=0;r<2;r++)for(let k=0;k<9;k++){const on=rnd(k,r,3)>.35&&Math.sin(t*.8+k*3+r)>-.6;c.fillStyle=on?'#ffcf70':'#221b33';c.fillRect(268+k*36,268+r*42,14,20)}
 [[150,0],[700,1.7]].forEach(([x,ph])=>{c.fillStyle='#0c0a16';c.fillRect(x,232,26,168);c.fillRect(x-14,208,54,26);c.fillStyle='#ffe9a0';c.fillRect(x+4,214,18,10);const a=1.15+Math.sin(t*.7+ph)*.65,L=540,x0=x+13,y0=221,gx=c.createLinearGradient(x0,y0,x0+Math.cos(a)*L,y0+Math.sin(a)*L);gx.addColorStop(0,'rgba(255,245,190,.42)');gx.addColorStop(1,'rgba(255,245,190,0)');c.fillStyle=gx;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+Math.cos(a-.09)*L,y0+Math.sin(a-.09)*L);c.lineTo(x0+Math.cos(a+.09)*L,y0+Math.sin(a+.09)*L);c.fill()});
 c.fillStyle='#0f0d1b';c.fillRect(-120,372,1200,28);c.strokeStyle='#8a8fa0';c.lineWidth=1.4;c.beginPath();for(let x=-120;x<1080;x+=10)c.lineTo(x,(x/10)%2?364:372);c.stroke();
 const gx2=((t*34)%1300)-130;c.fillStyle='#05040a';c.fillRect(gx2,350,8,22);c.beginPath();c.arc(gx2+4,346,4.6,0,7);c.fill();
 const sg=c.createLinearGradient(0,400,0,660);sg.addColorStop(0,'#5a3a22');sg.addColorStop(1,'#1d120a');c.fillStyle=sg;c.fillRect(-120,400,1200,280);
 c.fillStyle='rgba(216,189,128,.45)';c.fillRect(-120,404,1200,22);c.fillStyle='rgba(176,88,58,.35)';c.fillRect(-120,478,1200,26);c.fillStyle='rgba(140,140,150,.3)';for(let i=0;i<9;i++)c.fillRect(rnd(i,7,4)*1100-60,520+rnd(i,8,4)*90,26,16);
 for(let i=0;i<70;i++){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(rnd(i,4,4)*1200-60,410+rnd(i,5,4)*200,4,3)}
 const L1=52,L2=550,s=p*(L1+L2);c.strokeStyle='#120a05';c.lineWidth=24;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(330,400);const y1=400+Math.min(s,L1);c.lineTo(330,y1);let hxp=330,hyp=y1;if(s>L1){hxp=330+Math.min(s-L1,L2);hyp=452;c.lineTo(hxp,hyp)}c.stroke();
 const lg=c.createRadialGradient(hxp,hyp,2,hxp,hyp,100);lg.addColorStop(0,'rgba(255,190,90,.6)');lg.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=lg;c.fillRect(hxp-110,hyp-110,220,220);
 c.save();c.translate(hxp-16,hyp+12);c.scale(.42,.42);man(0,0,'p',1,true);c.restore();
 c.strokeStyle='#bbb';c.lineWidth=2;c.beginPath();const sw=Math.sin(t*8)*.5;c.moveTo(hxp-6,hyp+2);c.lineTo(hxp+8+sw*8,hyp-8+sw*8);c.stroke();
 c.fillStyle='rgba(190,140,90,.85)';for(let i=0;i<5;i++)c.fillRect(hxp+10+((t*70+i*13)%26),hyp-8+Math.sin(t*9+i)*8,2,2);
 if(p>=1){const gl=.5+.5*Math.sin(t*4);c.fillStyle='rgba(90,255,140,'+(.5+.4*gl)+')';c.fillRect(868,398,26,8);const hg=c.createRadialGradient(880,398,2,880,398,80);hg.addColorStop(0,'rgba(90,255,140,'+.35*gl+')');hg.addColorStop(1,'rgba(90,255,140,0)');c.fillStyle=hg;c.fillRect(780,300,200,200)}
 c.fillStyle='#0f0d1b';c.fillRect(-120,372,1200,6);c.restore()}
function titleDraw(tt){const c=ctx,txt='ESCAPE SHAFT';c.save();c.font='900 90px Impact, Arial Black, sans-serif';c.textAlign='left';c.lineJoin='round';
 const ws=[...txt].map(ch=>c.measureText(ch).width+(ch===' '?18:7)),w=ws.reduce((a,b)=>a+b,0);let x=480-w/2;
 const fg=c.createLinearGradient(0,140,0,225);fg.addColorStop(0,'#fff6d8');fg.addColorStop(.5,'#ffb347');fg.addColorStop(1,'#b8620f');
 [...txt].forEach((ch,i)=>{const a=ease((tt-i*.07)*3.2);if(a>0){c.globalAlpha=a;c.shadowColor='rgba(255,150,40,'+(.55+.25*Math.sin(tt*3+i))+')';c.shadowBlur=26;c.lineWidth=7;c.strokeStyle='#2a1204';c.strokeText(ch,x,215-(1-a)*70);c.fillStyle=fg;c.fillText(ch,x,215-(1-a)*70)}x+=ws[i]});
 c.shadowBlur=0;const a2=ease((tt-1)/.8);c.globalAlpha=a2;c.fillStyle='#ffb347';c.fillRect(480-210*a2,236,420*a2,2);
 c.font='600 15px Arial, sans-serif';c.textAlign='center';c.fillStyle='#d6d9ea';c.fillText('D I G .    H I D E .    D O N \u2019 T   G E T   C A U G H T .',480,268);
 const a3=ease((tt-1.8)/.6);c.globalAlpha=a3;const pu=1+.025*Math.sin(tt*4);c.translate(480,UNL?-999:380);c.scale(pu,pu);
 const bg=c.createLinearGradient(0,-28,0,28);bg.addColorStop(0,'#ffcf70');bg.addColorStop(1,'#e8891a');c.shadowColor='rgba(255,170,60,.6)';c.shadowBlur=22;c.fillStyle=bg;c.beginPath();if(c.roundRect)c.roundRect(-110,-28,220,56,14);else c.rect(-110,-28,220,56);c.fill();c.shadowBlur=0;c.fillStyle='#1a0f05';c.font='bold 21px Arial, sans-serif';c.fillText('START ESCAPE',0,7);
 if(UNL){c.setTransform(1,0,0,1,0,0);c.globalAlpha=a3;[['PLAY AS ARJUN','#ffcf70','#e8891a','#1a0f05',215],['PLAY AS THE OFFICER','#7fa8ff','#2f5fd0','#ffffff',495]].forEach(([s,c1,c2,tc,x])=>{const bg=c.createLinearGradient(0,345,0,415);bg.addColorStop(0,c1);bg.addColorStop(1,c2);c.shadowColor=c2;c.shadowBlur=18;c.fillStyle=bg;c.beginPath();if(c.roundRect)c.roundRect(x,345,250,70,14);else c.rect(x,345,250,70);c.fill();c.shadowBlur=0;c.fillStyle=tc;c.font='bold 19px Arial, sans-serif';c.textAlign='center';c.fillText(s,x+125,386)})}
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=a3;c.font='13px Arial, sans-serif';c.fillStyle='#aab0c8';c.fillText('HOW TO PLAY',480,444);c.font='11px monospace';c.fillStyle='rgba(255,255,255,.45)';c.fillText('B E U R A   L A B S   \u00b7   F I V E   P R I S O N S   \u00b7   O N E   W A Y   O U T',480,566);c.fillText('ENTER / TAP TO BEGIN',480,588);c.restore()}
function introStep(dt){it+=dt;const c=ctx;c.fillStyle='#000';c.fillRect(0,0,960,600);
 if(it<2.6){const a=Math.sin(it/2.6*Math.PI);c.globalAlpha=a;c.textAlign='center';c.fillStyle='#d9dde8';c.font='300 24px Arial, sans-serif';c.fillText('B E U R A   L A B S',480,296);c.font='12px monospace';c.fillStyle='#ffb347';c.fillText('P R E S E N T S',480,324);c.globalAlpha=1;return}
 const t=it,p=Math.min(1,Math.max(0,(t-2.6)/7.4)),z=1+Math.min(t,TT)*.011;if(pro.i<pro.list.length){it=2.6;playBeats(pro,dt);return}scene(t,z,p);weather(t);if(t>5&&t<9.8)cutaway(t);
 const fd=Math.min(1,(t-2.6)/1.2);if(fd<1){c.fillStyle='rgba(0,0,0,'+(1-fd)+')';c.fillRect(0,0,960,600)}
 const tt=t-TT;
 if(tt<0){c.fillStyle='#000';c.fillRect(0,0,960,56);c.fillRect(0,544,960,56);
  [[3.4,'CELLBLOCK C.  11:47 PM.'],[5.2,'FORTY GUARDS.  SIX CAMERAS.  ONE WALL.'],[7.1,'NO ONE HAS EVER ESCAPED.'],[8.7,'TONIGHT, SOMEONE DIGS.']].forEach(([st,s])=>{const u=t-st;if(u<0||u>1.7)return;c.globalAlpha=Math.max(0,Math.min(1,u*4,(1.7-u)*3));c.fillStyle='#fff';c.font='600 18px Arial, sans-serif';c.textAlign='center';c.fillText(s.slice(0,Math.floor(u*34)),480,578);c.globalAlpha=1});
  c.fillStyle='rgba(255,255,255,.4)';c.font='11px monospace';c.textAlign='right';c.fillText('press any key / tap to skip',944,22)}
 else{const bar=56*(1-ease(tt/1.2));c.fillStyle='#000';c.fillRect(0,0,960,bar);c.fillRect(0,600-bar,960,bar);const dm=c.createLinearGradient(0,0,0,600);dm.addColorStop(0,'rgba(0,0,0,.2)');dm.addColorStop(.5,'rgba(0,0,0,.5)');dm.addColorStop(1,'rgba(0,0,0,.35)');c.fillStyle=dm;c.fillRect(0,0,960,600);embers(tt);titleDraw(tt);if(!boom&&ac){boom=1;audioBoot();audioPlay('titleBoom',{volume:.5,jitter:0,bus:'ui'})}}
 const vg=c.createRadialGradient(480,300,250,480,300,620);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=vg;c.fillRect(0,0,960,600)}
const TAG=['Small cell. Big plans.','Two floors. One locked door. One vent.','A warehouse of secrets. Every room has a price.','Stone walls. Cameras. Prisoners with debts.','Maximum security. Nobody has ever left.'];
let tr=null,thd=0;
const hx2=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mixc=(a,b,m)=>{const A=hx2(a),B=hx2(b);return 'rgb('+A.map((v,i)=>v+(B[i]-v)*m|0).join(',')+')'};
function psil(c,n,x,gy,s,t){const T_=THM[n],col=T_.b,lit='rgba('+T_.l+',.92)',edge=T_.w;c.save();c.translate(x,gy);c.scale(s,s);
 const rc=(a,b,w,h,f)=>{c.fillStyle=f||col;c.fillRect(a,b,w,h)},wn=(a,b,w,h,k)=>{c.fillStyle=(Math.sin(t*.8+k*2.3)>-.5&&rnd(k,n,5)>.3)?lit:'#12101c';c.fillRect(a,b,w,h)};
 if(n===0){rc(-90,-70,180,70);rc(-95,-76,190,8,edge);rc(60,-130,24,60);rc(54,-140,36,12,edge);for(let k=0;k<5;k++)wn(-70+k*30,-50,12,16,k)}
 else if(n===1){rc(-130,-120,260,120);rc(-136,-126,272,8,edge);rc(90,-190,28,70);for(let k=0;k<8;k++){wn(-110+k*30,-100,12,16,k);wn(-110+k*30,-60,12,16,k+9)}}
 else if(n===2){rc(-170,-80,340,80);for(let k=0;k<5;k++){c.fillStyle=col;c.beginPath();c.moveTo(-170+k*68,-80);c.lineTo(-170+k*68,-120);c.lineTo(-102+k*68,-80);c.fill()}rc(120,-170,22,90,edge);for(let k=0;k<9;k++)wn(-150+k*34,-50,14,18,k);c.fillStyle='rgba(180,180,190,.18)';c.beginPath();c.arc(131+Math.sin(t)*6,-185-((t*20)%40),10+((t*20)%40)*.3,0,7);c.fill()}
 else if(n===3){rc(-60,-200,120,200);rc(-130,-150,60,150);rc(70,-150,60,150);for(const X of [-130,-100,70,100])rc(X,-166,16,16,edge);for(let k=-60;k<60;k+=24)rc(k,-216,12,16,edge);c.fillStyle=col;c.beginPath();c.moveTo(-40,-200);c.lineTo(0,-270);c.lineTo(40,-200);c.fill();for(let k=0;k<6;k++)wn(-44+(k%2)*54,-170+((k/2|0))*40,14,22,k)}
 else{rc(-200,-110,400,110);rc(-120,-190,240,90);rc(-60,-250,120,70);for(const X of [-230,190])rc(X,-210,40,210);for(let k=0;k<14;k++){wn(-180+k*26,-90,12,14,k);if(k<9)wn(-110+k*26,-170,12,14,k+20)}rc(-4,-290,8,50,edge);c.fillStyle=Math.sin(t*5)>0?'#f33':'#400';c.fillRect(-6,-296,12,8)}
 c.restore()}
function weather(t){const c=ctx;c.strokeStyle='rgba(180,200,255,.22)';c.lineWidth=1;c.beginPath();for(let i=0;i<150;i++){const x=((rnd(i,1,2)*1100+t*150)%1100)-70,y=((rnd(i,2,2)*700+t*(800+rnd(i,3,2)*300))%700)-50;c.moveTo(x,y);c.lineTo(x-4,y+16)}c.stroke();
 for(let k=0;k<3;k++){const fg=c.createLinearGradient(0,0,0,90);fg.addColorStop(0,'rgba(170,180,210,0)');fg.addColorStop(.5,'rgba(170,180,210,.07)');fg.addColorStop(1,'rgba(170,180,210,0)');c.save();c.translate(((t*14*(k+1))%1400)-440,330+k*45);c.fillStyle=fg;c.fillRect(0,0,900,90);c.restore()}
 const lf=Math.pow(Math.max(0,Math.sin(t*2.3)*Math.sin(t*5.1+1.3)),6)*1.6;if(lf>.02){c.fillStyle='rgba(215,225,255,'+Math.min(.42,lf*.3)+')';c.fillRect(0,0,960,600)}if(lf>.9&&!thd){thd=1;if(ac){audioBoot();audioPlay('thunder',{volume:.55,jitter:.05,bus:'ambience'})}}if(lf<.1)thd=0}
function cutaway(t){const c=ctx,a=Math.max(0,Math.min(1,(t-5)*2,(9.8-t)*2)),X=40,Y=76,W_=300,H_=172;c.save();c.globalAlpha=a;c.fillStyle='#0b0a12';c.fillRect(X,Y,W_,H_);c.beginPath();c.rect(X,Y,W_,H_);c.clip();
 const sw=Math.sin(t*1.5)*10,lg=c.createLinearGradient(0,Y+20,0,Y+H_);lg.addColorStop(0,'rgba(255,220,140,.5)');lg.addColorStop(1,'rgba(255,220,140,0)');c.fillStyle=lg;c.beginPath();c.moveTo(X+150+sw,Y+22);c.lineTo(X+50,Y+H_);c.lineTo(X+250,Y+H_);c.fill();c.fillStyle='#ffe9a8';c.fillRect(X+146+sw,Y+14,8,8);c.fillStyle='#3a3d49';c.fillRect(X,Y+130,W_,42);
 c.fillStyle='#4a2f1b';c.fillRect(X+40,Y+108,170,16);c.fillStyle='#6f86a8';c.fillRect(X+40,Y+90,170,18);c.fillStyle='#e8e8e8';c.fillRect(X+46,Y+84,40,10);
 const pull=Math.max(0,Math.min(1,(t-5.6)/1.6)),sx=X+215-pull*110;c.fillStyle='#d9b45a';c.fillRect(sx-10,Y+125,90*(.4+.6*pull),6);c.fillStyle='#d0d6e4';c.fillRect(sx-30,Y+116,24,22);c.fillStyle='#8a90a0';c.fillRect(sx-30,Y+116,24,4);c.fillStyle='#e0b48a';c.beginPath();c.arc(sx+82*pull+30,Y+128,9,0,7);c.fill();c.fillRect(sx+82*pull+30,Y+124,60,9);
 c.restore();c.save();c.globalAlpha=a;c.strokeStyle='#ffb347';c.lineWidth=2;c.strokeRect(X,Y,W_,H_);c.fillStyle='#ffb347';c.font='11px monospace';c.textAlign='left';c.fillText('CELL 47  \u00b7  UNDER THE BED',X+6,Y+H_+14);c.restore()}
function embers(tt){for(let i=0;i<36;i++){const x=rnd(i,1,3)*960,y=600-((tt*(30+rnd(i,2,3)*50)+rnd(i,3,3)*600)%620);ctx.fillStyle='rgba(255,'+(140+rnd(i,4,3)*80|0)+',60,'+(.2+.5*rnd(i,5,3))+')';ctx.fillRect(x+Math.sin(tt*2+i)*12,y,2,2)}}
function van(c,x,gy,t,fl,sp){c.save();c.translate(x,gy);c.fillStyle='#e9ecf2';c.fillRect(-72,-48,144,34);c.fillRect(-72,-70,92,24);c.fillStyle='#2a3350';c.fillRect(-64,-66,36,18);c.fillRect(-22,-66,36,18);c.fillStyle='#1d3a8a';c.fillRect(-72,-30,144,6);c.fillStyle='#222';c.fillRect(-72,-16,144,6);
 [-44,46].forEach(wx=>{c.fillStyle='#22222a';c.beginPath();c.arc(wx,-10,13,0,7);c.fill();c.strokeStyle='#9aa0ae';c.lineWidth=3;c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(wx,-10);c.lineTo(wx+Math.cos(sp)*10,-10+Math.sin(sp)*10);c.stroke()});
 const f=Math.floor(t*6)%2;if(fl){c.fillStyle=f?'#f33':'#36f';c.fillRect(-20,-76,40,6);const g2=c.createRadialGradient(0,-74,2,0,-74,110);g2.addColorStop(0,f?'rgba(255,50,50,.5)':'rgba(60,90,255,.5)');g2.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g2;c.fillRect(-120,-190,240,230)}
 const hg=c.createLinearGradient(72,0,330,0);hg.addColorStop(0,'rgba(255,240,180,.4)');hg.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=hg;c.beginPath();c.moveTo(72,-34);c.lineTo(330,-70);c.lineTo(330,10);c.lineTo(72,-24);c.fill();c.restore()}
const SKY={dusk:['#2a1840','#e0794a'],night:['#02030a','#1c2447'],dawn:['#2b1a4e','#ff9a5a'],day:['#3f86d6','#cfeaff'],storm:['#0b0f16','#2a3442'],dark:['#030306','#0a0a12'],gold:['#6a3a2a','#ffd08a']};
const GRC={grass:'#10200f',dirt:'#1a120a',road:'#0a0810',forest:'#0a1a12',water:'#0a1a2a',day:'#2f7a34'};
const SPK={ARJUN:'#7fb4ff',MEERA:'#ff9ec0',RATHORE:'#ff7a6a',KAMLA:'#ffd36a',COP:'#ff9a7a',JUDGE:'#cfcfcf'};
const PF={tree:.9,pine:.9,fact:.5,prison:.6,city:.3,train:0,van:0,boat:0,jeep:0};let bd=8;
const PN=(n,c)=>Array.from({length:n},(_,i)=>['pine',60+i*(900/n)+rnd(i,1,8)*40,.9+rnd(i,2,8)*.7,c||'#0d2a22']);
function pr(c,p,t,gy,sc){const [k,x0,s,a,b]=p,x=x0-sc*(PF[k]===undefined?1:PF[k]);c.save();c.translate(x,gy);c.scale(s||1,s||1);const f=(col,X,Y,w,h)=>{c.fillStyle=col;c.fillRect(X,Y,w,h)};
 if(k==='house'){f('#2a2030',-40,-48,80,48);c.fillStyle='#3d2a3a';c.beginPath();c.moveTo(-50,-48);c.lineTo(0,-82);c.lineTo(50,-48);c.fill();f('rgba(255,200,110,'+(.8+.15*Math.sin(t*7))+')',-24,-36,18,16);f('#150e14',8,-30,16,30)}
 else if(k==='well'){f('#5a5a68',-20,-22,40,22);f('#3a2a1a',-24,-58,4,38);f('#3a2a1a',20,-58,4,38);f('#4a2a20',-30,-64,60,8);f('#222',-2,-52,4,24)}
 else if(k==='fact'){f('#14121c',-80,-80,160,80);f('#1c1a28',-60,-130,20,50);f('#1c1a28',30,-140,20,60);for(let i=0;i<5;i++){c.fillStyle='rgba(120,120,130,'+(.25-.04*i)+')';c.beginPath();c.arc(-50+Math.sin(t+i)*8+i*5,-140-i*22-((t*14)%20),10+i*4,0,7);c.fill()}f('#ff5a3a',-40,-50,12,14);f('#222',80,-14,50,8);f('#10050a',120,-8,10+((t*30)%14),70)}
 else if(k==='pine'){c.fillStyle=a||'#0d2a22';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-26+i*5,-i*30-10);c.lineTo(0,-i*30-60);c.lineTo(26-i*5,-i*30-10);c.fill()}f('#2a1a10',-4,-10,8,10)}
 else if(k==='tree'){f('#2a1a10',-5,-50,10,50);c.fillStyle=a||'#1f5a2a';c.beginPath();c.arc(0,-62,32,0,7);c.arc(-20,-48,22,0,7);c.arc(20,-48,22,0,7);c.fill()}
 else if(k==='prison')psil(c,a||0,0,0,1,t);
 else if(k==='hatch'){const gl=.5+.5*Math.sin(t*5);f('rgba(90,255,140,'+(.5+.4*gl)+')',-14,-6,28,6)}
 else if(k==='jeep'){const dr=a||1;c.scale(dr,1);f('#3a4a3a',-60,-40,120,26);f('#3a4a3a',-30,-64,64,26);f('#99bbdd',-22,-60,22,18);f('#222',-60,-16,120,6);[-34,34].forEach(w=>{c.fillStyle='#22222a';c.beginPath();c.arc(w,-10,13,0,7);c.fill();c.strokeStyle='#9aa0ae';c.lineWidth=3;c.stroke()});const g2=c.createLinearGradient(60,0,360,0);g2.addColorStop(0,'rgba(255,245,190,.5)');g2.addColorStop(1,'rgba(255,245,190,0)');c.fillStyle=g2;c.beginPath();c.moveTo(60,-30);c.lineTo(360,-70);c.lineTo(360,12);c.lineTo(60,-20);c.fill();if(b)f(Math.floor(t*6)%2?'#f33':'#36f',-14,-70,28,6)}
 else if(k==='van')van(c,0,0,t,b,t*6);
 else if(k==='train'){for(let i=0;i<6;i++){const X=-i*150;f('#2a2a34',X-70,-70,140,56);f('#3a3a48',X-70,-74,140,6);f('#14141c',X-60,-60,40,30);c.fillStyle='#111';[X-45,X+45].forEach(w=>{c.beginPath();c.arc(w,-8,10,0,7);c.fill()})}}
 else if(k==='city'){for(let i=0;i<14;i++){const w=50+rnd(i,1,6)*40,h=90+rnd(i,2,6)*170,X=i*70-60;f('#0a0a14',X,-h,w,h);for(let r=0;r<h/22;r++)for(let q=0;q<w/16;q++)if(rnd(i*9+q,r,7)>.55)f(Math.sin(t+q+r)>-.8?'rgba(255,214,120,.8)':'#222',X+4+q*14,-h+6+r*20,7,10)}}
 else if(k==='board'){f('#4a3320',-50,-110,100,110);f('#d8c9a0',-36,-98,72,86);f('#222',-30,-90,60,12);c.fillStyle='#e0b48a';c.beginPath();c.arc(0,-52,14,0,7);c.fill();f('#f4f4f4',-14,-36,28,16);f('#7a1010',-26,-24,52,6)}
 else if(k==='press'){f('#3a3d49',-70,-80,140,80);for(let i=0;i<3;i++){c.fillStyle='#8a90a0';c.beginPath();c.arc(-40+i*40,-50,14,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=2;c.beginPath();c.moveTo(-40+i*40,-50);c.lineTo(-40+i*40+Math.cos(t*10+i)*12,-50+Math.sin(t*10+i)*12);c.stroke()}f('#f2efe4',70,-30,40+((t*60)%30),6);for(let i=0;i<4;i++)f('#f2efe4',-90,-8-i*4,30,3)}
 else if(k==='boat'){c.translate((a||0)*t,Math.sin(t*3)*3);c.fillStyle='#fff';c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.lineTo(8,-8);c.lineTo(-8,-8);c.fill();c.beginPath();c.moveTo(0,-8);c.lineTo(0,-24);c.lineTo(10,-8);c.fill()}
 else if(k==='cabin'){const g_=a==='t'?Math.min(1,t/(bd-1)):(a||0),h=Math.min(1,g_*2.4)*60;f('#6b4a2a',-60,-h,120,h);if(g_>.45){c.fillStyle='#4a2f1a';c.beginPath();c.moveTo(-72,-60);c.lineTo(0,-60-50*Math.min(1,(g_-.45)*3));c.lineTo(72,-60);c.fill()}if(g_>.85){f('#ffd070',-40,-44,22,18);f('#2a1a10',20,-34,24,34)}}
 else if(k==='crops'){const g_=a==='t'?Math.min(1,t/(bd-1)):(a||0);for(let i=0;i<10;i++){f('#2a1c10',i*18-90,-6,12,6);f('#3fae4a',i*18-86,-6-g_*28,4,g_*28);if(g_>.6){c.fillStyle='#e8c040';c.beginPath();c.arc(i*18-84,-g_*28-4,4,0,7);c.fill()}}}
 else if(k==='solar'){c.fillStyle='#14305a';c.beginPath();c.moveTo(-30,-30);c.lineTo(30,-44);c.lineTo(30,-24);c.lineTo(-30,-10);c.fill();f('#444',-2,-24,4,24)}
 else if(k==='filt'){f('#aac8e0',-12,-60,24,60);f('#3a9ae0',-10,-30,20,28);f('rgba(90,170,255,.9)',-1,-62+((t*40)%30),2,6)}
 else if(k==='tent'){c.fillStyle='#8a5a2a';c.beginPath();c.moveTo(-50,0);c.lineTo(0,-50);c.lineTo(50,0);c.fill();f('#120a05',-12,-24,24,24)}
 else if(k==='fire'){f('#2a1a10',-14,-6,28,6);for(let i=0;i<3;i++){c.fillStyle=['#ff6a20','#ffb030','#ffe070'][i];c.beginPath();c.moveTo(-10+i*4,-6);c.lineTo(Math.sin(t*9+i)*4,-30+i*6-Math.sin(t*11+i)*5);c.lineTo(10-i*4,-6);c.fill()}const g2=c.createRadialGradient(0,-14,2,0,-14,110);g2.addColorStop(0,'rgba(255,170,60,.4)');g2.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g2;c.fillRect(-120,-130,240,240)}
 else if(k==='school'){f('#c9b48a',-90,-70,180,70);f('#8a3a2a',-100,-80,200,12);f('#2a1a10',-14,-34,28,34);for(let i=0;i<4;i++)f('#ffd070',-76+i*40,-52,18,16);f('#aaa',60,-130,3,50);f('#ff9933',63,-130,22,8);f('#fff',63,-122,22,8);f('#2a9a3a',63,-114,22,8)}
 else if(k==='wind'){f('#7a7a86',-4,-80,8,80);c.translate(0,-80);c.rotate(t*1.5);c.fillStyle='#dde';for(let i=0;i<3;i++){c.rotate(2.094);c.fillRect(-3,-4,6,-46)}}
 c.restore()}