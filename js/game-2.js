const toast=(m,s=2.4)=>{toastM=m;toastT=s};
const at=(x,y)=>g[y]&&g[y][x],itemAt=(x,y)=>items.find(o=>o.x===x&&o.y===y);
const holeOpen=()=>!itemAt(hx,G-1);
const sol=(x,y)=>{const t=at(x,y);return t===undefined||'#124gHSCRP'.includes(t)};
const lad=(x,y)=>'LV'.includes(at(x,y)||'-');
const free=(x,y)=>{const t=at(x,y);return t==='L'||t==='V'||t==='0'||t==='X'||(t==='H'&&holeOpen())};
const sup=(x,y)=>free(x,y)||sol(x,y+1)||at(x,y+1)==='L'||!!itemAt(x,y+1);
const rest=o=>sol(o.x,o.y+1)||at(o.x,o.y+1)==='L'||items.some(q=>q!==o&&q.x===o.x&&q.y===o.y+1);
const inCell=()=>px>=ox&&px<=ox+6&&py>=2&&py<=4;
function settle(){while(!sup(px,py)&&at(px,py+1)!==undefined)py++;items.forEach(o=>{while(!rest(o)&&o.y<G)o.y++})}
function gen(n){cfg=LV[n];const F=cfg.F,Rm=cfg.R;ox=F>1?3:1;xw=ox+8*Rm-1;G=4*F+1;W=xw+12;H=G+10;ex=xw+6;hx=ox+3;
 g=[];for(let y=0;y<H;y++){g[y]=[];for(let x=0;x<W;x++){let t=' ';
  if(y>G)t=(x===0||x===W-1||y===H-1)?'4':soil(x,y,n);
  else if(y===G)t=x<=xw?'#':'g';
  else if(x<=xw&&y>=1)t=(y===1||x===0||x===xw)?'#':'.';
  g[y][x]=t}}
 for(let f=0;f<F;f++){const r0=2+4*f;if(f<F-1)for(let x=1;x<xw;x++)g[r0+3][x]='#';for(let k=0;k<Rm-1;k++)for(let y=r0;y<r0+3;y++)g[y][ox+7+8*k]=(f===0&&k===0)?'D':'d'}
 if(F>1){for(let y=2;y<G;y++){g[y][2]='#';g[y][1]=y>2?'L':'#'}g[3][2]='V';for(let y=G-3;y<G;y++)g[y][2]='.'}
 for(let f=0;f<F-1;f++){const sx=ox+8*((2*f+1)%Rm)+5;for(let y=5+4*f;y<=8+4*f;y++)g[y][sx]='L'}
 g[G][hx]='H';g[G][ex]=g[G][ex-1]=g[G][ex+1]='X';
 items=[];const add=(k,x,y)=>{if(g[y][x]==='.'&&!itemAt(x,y))items.push({k,x,y,hx:x,hy:y})};
 if(F>1){add('c',ox+2,4);add('b',ox+5,4);add('k',hx,G-1)}else{add('b',hx,4);add('c',ox+5,4)}
 for(let i=0;i<cfg.it;i++){const f=rnd(i,n,21)*F|0,k=rnd(i,n,22)*Rm|0;if(f===0&&k===0)continue;add('ctk'[i%3],ox+8*k+1+(rnd(i,n,23)*4|0),4+4*f)}
 guards=[];for(let i=0;i<cfg.g;i++){const wp=[];for(let j=0;j<3;j++){const f=rnd(i,j,31+n)*F|0,k=1+(rnd(i,j,32+n)*(Rm-1)|0);wp.push([ox+8*k+1+(rnd(i,j,33+n)*4|0),4+4*f])}
  if(F>1&&i%2)wp.push([ox+1,G-1]);
  guards.push({x:wp[0][0],y:wp[0][1],d:1,wait:0,sp:1.3+i*.1,st:'patrol',path:[],pt:0,wp,base:wp,wi:0,lk:0,dl:0,susT:0,tg:null})}furnish(n)}
const MAT={1:{t:.45,n:.4,c:'#8a5a35'},S:{t:.25,n:.2,c:'#d8bd80'},C:{t:.8,n:.3,c:'#b0583a'},R:{t:.6,n:.7,c:'#8d887d'},2:{t:1.3,n:1,c:'#999'},P:{t:1,n:1.6,c:'#9aa7b5'},g:{t:.5,n:.25,c:'#3a7a38'}};
function soil(x,y,n){const d=y-G,r=rnd(x,y,3+n);
 if(d>3&&rnd(x>>1,y,13+n)<.05+.02*n)return'4';
 if((d===4&&rnd(x>>3,y,11+n)<.5)||(d===7&&n>1&&rnd(x>>3,y,12+n)<.4))return'P';
 if(d<=2&&r<.65)return'S';
 if(rnd(x>>2,y>>1,7+n)<.3)return'C';
 if(rnd(x>>1,y>>1,9+n)<.16)return'R';
 return r<cfg.rock*(d/3)?'2':'1'}
const TH={cell:[['L',0],['tl',6],['po',3],['wd',4]],laundry:[['ln',1],['ln',2],['br',4],['wd',3]],kitchen:[['st',1],['sk',2],['br',4],['cl',3]],library:[['bk',1],['bk',2],['pl',3],['cl',4]],workshop:[['br',1],['F',2],['po',3],['br',4]],guard:[['tv',1],['F',2],['L',3],['R',4]],shower:[['sk',1],['sk',2],['tl',3],['tl',4]],storage:[['br',1],['br',2],['L',3],['po',4]],gym:[['br',1],['po',2],['cl',3],['pl',4]]};
Object.assign(TH,{c0:[['L',0],['tl',6],['po',3],['wd',4]],c1:[['L',0],['tl',6],['wd',4],['bk',1],['cl',3]],c2:[['L',0],['sk',6],['po',3],['po',4],['wt',1]],c3:[['L',0],['tl',6],['wd',2],['wd',4],['ar',1]],c4:[['L',0],['tl',6],['gl',4],['sk',5]],
hall:[['hp',1],['bn',3],['Q',5],['R',2],['L',6]],control:[['mn',1],['mn',2],['M',3],['F',4],['dk',5],['cl',6]],cellblock:[['bc',1],['P',2],['bc',4],['P',5],['bc',6]],canteen:[['sv',1],['bn',3],['bn',4],['R',5],['cl',6]],infirmary:[['hb',1],['hb',3],['L',5],['sk',6]],chapel:[['ar',3],['pw',1],['pw',5],['wd',2],['wd',4]],visit:[['gl',2],['gl',3],['bn',1],['bn',5],['po',6]],warden:[['fg',1],['dk',3],['R',4],['sf',5],['bk',6]],boiler:[['bl',1],['pp',2],['pp',4],['br',5]]});
const RM=[[['c0','hall']],[['c1','control'],['laundry','cellblock']],[['c2','canteen','control'],['laundry','cellblock','infirmary']],[['c3','warden','control'],['chapel','cellblock','visit'],['boiler','canteen','hall']],[['c4','warden','control','visit'],['chapel','cellblock','infirmary','canteen'],['kitchen','hall','cellblock','boiler']]];
function furnish(n){props=[];decor=[];cams=[];const F=cfg.F,Rm=cfg.R,nm=Object.keys(TH),rooms=[];
 for(let f=0;f<F;f++)for(let k=0;k<Rm;k++){const y=4+4*f,bx=ox+8*k,id=f*7+k;
  const th=RM[n][f][k];rooms.push({f,k,th,bx,y});
  const put=(kd,x)=>{if(g[y][x]==='.')(kd.length===1?props:decor).push({k:kd==='Q'?'P':kd,x,y,hx:x,hy:y,on:0,t:0,st:kd==='Q'?2:0})};
  TH[th].forEach(([kd,dx])=>put(kd,bx+dx));
  for(let e=0;e<1+(n>>1);e++)put(['pl','cl','po','br','sk'][rnd(id,e,41+n)*5|0],bx+1+(rnd(id,e,42+n)*5|0));
  if(n>=2&&th!=='cell'&&cams.length<n-1&&rnd(f,k,50+n)<.6)cams.push({x:bx+3,y,d:1})}
 const pf={cig:['hall','canteen'],book:['warden','control'],photo:['chapel','visit'],meds:['infirmary','kitchen'],letter:['visit','warden','canteen']};
 props.filter(q=>q.k==='P'&&q.st===0).forEach((p,i)=>{const w=['cig','book','photo','meds','letter'][(n+i*2)%5];p.want=w;
  const rm=rooms.find(r=>pf[w].includes(r.th))||rooms.find(r=>!['cell','cellblock','laundry'].includes(r.th)&&!/^c\d/.test(r.th));
  if(rm)for(const dx of [2,3,1,4])if(g[rm.y][rm.bx+dx]==='.'){props.push({k:'K',it:w,x:rm.bx+dx,y:rm.y,hx:rm.bx+dx,hy:rm.y,on:0,t:0,taken:0});break}})}
const DR={
 bk:(X,Y)=>{ctx.fillStyle='#5a3a1c';ctx.fillRect(X+3,Y-6,34,46);['#c44','#4a8','#48c','#ca4'].forEach((c,i)=>{ctx.fillStyle=c;for(let r=0;r<3;r++)ctx.fillRect(X+6+i*8,Y-2+r*14,6,11)})},
 tv:(X,Y)=>{ctx.fillStyle='#111';ctx.fillRect(X+6,Y+14,28,20);ctx.fillStyle=`rgba(90,160,255,${.5+.3*Math.sin(tm*7+X)})`;ctx.fillRect(X+9,Y+17,22,14);ctx.fillStyle='#432';ctx.fillRect(X+4,Y+34,32,6)},
 sk:(X,Y)=>{ctx.fillStyle='#dde';ctx.fillRect(X+8,Y+16,24,8);ctx.fillRect(X+16,Y+24,8,16);ctx.fillStyle='#888';ctx.fillRect(X+18,Y+8,4,8)},
 tl:(X,Y)=>{ctx.fillStyle='#eef';ctx.fillRect(X+10,Y+20,20,10);ctx.fillRect(X+12,Y+30,16,10);ctx.fillRect(X+26,Y+10,8,12)},
 cl:(X,Y)=>{ctx.fillStyle='#eee';ctx.beginPath();ctx.arc(X+20,Y-4,9,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X+20,Y-4);ctx.lineTo(X+20,Y-10);ctx.moveTo(X+20,Y-4);ctx.lineTo(X+25,Y-2);ctx.stroke()},
 po:(X,Y)=>{ctx.fillStyle='#d9c27a';ctx.fillRect(X+10,Y-8,20,26);ctx.fillStyle='#b44';ctx.fillRect(X+14,Y-4,12,10)},
 wd:(X,Y)=>{ctx.fillStyle='#10131f';ctx.fillRect(X+6,Y-6,28,24);ctx.fillStyle='#889';for(let i=0;i<4;i++)ctx.fillRect(X+10+i*7,Y-6,2,24)},
 ln:(X,Y)=>{ctx.fillStyle='#cfd5dd';ctx.fillRect(X+3,Y+8,34,32);ctx.fillStyle='#456';ctx.beginPath();ctx.arc(X+20,Y+26,10,0,7);ctx.fill()},
 st:(X,Y)=>{ctx.fillStyle='#333';ctx.fillRect(X+3,Y+12,34,28);ctx.fillStyle='#f84';ctx.fillRect(X+8,Y+10,8,3);ctx.fillRect(X+24,Y+10,8,3)},
 pl:(X,Y)=>{ctx.fillStyle='#6a3a1a';ctx.fillRect(X+12,Y+28,16,12);ctx.fillStyle='#3a9a3a';ctx.beginPath();ctx.arc(X+20,Y+20,12,0,7);ctx.fill()},
 br:(X,Y)=>{ctx.fillStyle='#6a4a2a';ctx.fillRect(X+8,Y+10,24,30);ctx.fillStyle='#333';ctx.fillRect(X+8,Y+16,24,3);ctx.fillRect(X+8,Y+30,24,3)}};
const THM=[{w:'#4a4a54',b:'#2d2f38',l:'255,220,140',s0:'#05071a',s1:'#1c2447',tx:'brick'},{w:'#2f4a50',b:'#1c3035',l:'150,255,220',s0:'#041a1a',s1:'#17383a',tx:'panel'},{w:'#5e3b2e',b:'#2e2019',l:'255,170,90',s0:'#1a0d06',s1:'#4a2a18',tx:'brick'},{w:'#3c4064',b:'#1b1e36',l:'190,210,255',s0:'#070a22',s1:'#252a5a',tx:'stone'},{w:'#2c2c31',b:'#121216',l:'255,80,70',s0:'#100408',s1:'#2a0a12',tx:'steel'}];
const PL=['I swear I did not do it.','Anyone got a cigarette?','Fifteen years... fifteen years.','Hey new guy, keep it down.','I am innocent! Innocent, I tell you!','The food here is poison.','Do not mess with the guards tonight.','They say the warden hides sweets in his safe.','I dream of fresh jalebi every night.','Shhh... the walls have ears.','My lawyer is useless.','I was framed. Framed by my own cousin.','Day 1,462. I am counting.','Is it true someone is digging out?','Do not look at me, I am a quiet man.'];
function TEX(X,Y,x,y){if(TM.tx==='panel'){ctx.fillRect(X+38,Y,2,T);ctx.fillRect(X+4,Y+4,3,3)}else if(TM.tx==='stone'){ctx.fillRect(X+((x+y)%2?12:28),Y,2,T);ctx.fillRect(X,Y+(x%2?30:8),T,2)}else if(TM.tx==='steel'){ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(X+3,Y+3,3,3);ctx.fillRect(X+34,Y+3,3,3);ctx.fillRect(X+3,Y+34,3,3);ctx.fillRect(X+34,Y+34,3,3);ctx.fillStyle='rgba(0,0,0,.3)'}}
function miniMap(){const s=5,x0=700,y0=70,w=(xw+1)*s,h=(G+1)*s;ctx.fillStyle='rgba(0,0,0,.78)';ctx.fillRect(x0-4,y0-4,w+8,h+8);ctx.fillStyle='#334';ctx.fillRect(x0,y0,w,h);ctx.fillStyle='#5cf';props.forEach(p=>{if(p.k==='P')ctx.fillRect(x0+p.x*s,y0+p.y*s,s,s)});ctx.fillStyle='#fc3';cams.forEach(c=>ctx.fillRect(x0+c.x*s,y0+(c.y-2)*s,s,s));ctx.fillStyle='#f55';guards.forEach(q=>ctx.fillRect(x0+q.x*s,y0+q.y*s,s,s));ctx.fillStyle='#fff';ctx.fillRect(x0+px*s,y0+py*s,s,s)}
Object.assign(DR,{
 mn:(X,Y)=>{ctx.fillStyle='#111';ctx.fillRect(X+2,Y-4,36,28);for(let i=0;i<3;i++){ctx.fillStyle='rgba(80,255,140,'+(.35+.3*Math.sin(tm*5+i*2+X))+')';ctx.fillRect(X+5+i*11,Y-1,9,10);ctx.fillRect(X+5+i*11,Y+12,9,8)}},
 dk:(X,Y)=>{ctx.fillStyle='#6b4a2a';ctx.fillRect(X+2,Y+20,36,6);ctx.fillRect(X+5,Y+26,4,14);ctx.fillRect(X+31,Y+26,4,14);ctx.fillStyle='#ccc';ctx.fillRect(X+10,Y+10,12,10)},
 bn:(X,Y)=>{ctx.fillStyle='#8a5a2e';ctx.fillRect(X+2,Y+26,36,5);ctx.fillRect(X+5,Y+31,4,9);ctx.fillRect(X+31,Y+31,4,9)},
 hp:(X,Y)=>{ctx.fillStyle='#eee';ctx.fillRect(X+8,Y-8,24,16);ctx.fillStyle='#e63';ctx.fillRect(X+14,Y+8,12,3)},
 hb:(X,Y)=>{ctx.fillStyle='#f4f6f8';ctx.fillRect(X+2,Y+22,36,10);ctx.fillStyle='#889';ctx.fillRect(X+4,Y+32,3,8);ctx.fillRect(X+33,Y+32,3,8);ctx.fillStyle='#d22';ctx.fillRect(X+17,Y+24,6,6)},
 ar:(X,Y)=>{ctx.fillStyle='#8a8f9a';ctx.fillRect(X+4,Y+18,32,22);ctx.fillStyle='#ffd34d';ctx.fillRect(X+8,Y+10,3,8);ctx.fillRect(X+29,Y+10,3,8)},
 pw:(X,Y)=>{ctx.fillStyle='#5a3a1c';ctx.fillRect(X+2,Y+14,36,6);ctx.fillRect(X+2,Y+26,36,5);ctx.fillRect(X+4,Y+31,4,9);ctx.fillRect(X+32,Y+31,4,9)},
 fg:(X,Y)=>{ctx.fillStyle='#aaa';ctx.fillRect(X+8,Y-8,2,48);ctx.fillStyle='#f93';ctx.fillRect(X+10,Y-6,22,6);ctx.fillStyle='#fff';ctx.fillRect(X+10,Y,22,5);ctx.fillStyle='#2a2';ctx.fillRect(X+10,Y+5,22,5)},
 sf:(X,Y)=>{ctx.fillStyle='#555a63';ctx.fillRect(X+6,Y+14,28,26);ctx.fillStyle='#ddd';ctx.beginPath();ctx.arc(X+20,Y+27,6,0,7);ctx.fill()},
 pp:(X,Y)=>{ctx.fillStyle='#7a8794';ctx.fillRect(X,Y-6,T,8);ctx.fillRect(X+16,Y-6,8,34);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(X+18+Math.sin(tm*3)*3,Y-14-(tm*12%8),5,5)},
 bl:(X,Y)=>{ctx.fillStyle='#4a4f58';ctx.fillRect(X+2,Y+4,36,36);ctx.fillStyle='rgba(255,120,40,'+(.5+.3*Math.sin(tm*9))+')';ctx.fillRect(X+10,Y+26,20,10);ctx.fillStyle='#ddd';ctx.beginPath();ctx.arc(X+20,Y+14,5,0,7);ctx.fill()},
 gl:(X,Y)=>{ctx.fillStyle='rgba(150,200,255,.25)';ctx.fillRect(X+2,Y-6,36,46);ctx.strokeStyle='#9ab';ctx.lineWidth=2;ctx.strokeRect(X+2,Y-6,36,46)},
 bc:(X,Y)=>{ctx.fillStyle='#889';for(let b=4;b<T;b+=7)ctx.fillRect(X+b,Y-30,2,70);ctx.fillRect(X,Y-30,T,3)},
 sv:(X,Y)=>{ctx.fillStyle='#b8bec6';ctx.fillRect(X+2,Y+16,36,24);ctx.fillStyle='#833';ctx.fillRect(X+8,Y+8,14,8);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(X+12+Math.sin(tm*3)*2,Y-2-(tm*10%8),3,5)},
 wt:(X,Y)=>{ctx.fillStyle='#333';ctx.fillRect(X+6,Y+30,28,4);ctx.fillRect(X+4,Y+24,6,16);ctx.fillRect(X+30,Y+24,6,16)}});
function where(){const dx=hx-px,fl=Math.round((G-1-py)/4);return ' Dig spot: '+(fl>0?fl+' floor'+(fl>1?'s':'')+' down, ':'')+(Math.abs(dx)<2?'right here.':dx<0?(-dx)+' tiles left.':dx+' tiles right.')}
function obj(){const F=cfg.F;
 if(hid)return 'Hiding in the locker. Press any direction to step out.';
 if(guards.some(q=>q.st==='hunt'))return 'ALARM! Reach the exit, or press E underground to cave in the tunnel behind you.';
 if(py>=G)return 'Dig right toward EXIT, then dig UP through the grass past the wall.';
 const ch=items.find(o=>o.k==='c'&&o.hy===4&&o.hx>=ox&&o.hx<=ox+6);
 if(F===1){if(!shovel)return 'Stand next to your bed and press E to take the shovel.';if(!holeOpen())return 'Press G beside the bed, then move to push it aside and uncover the hole.';return 'Stand over the hole and press Down, then dig right.'}
 if(inCell()){if(!shovel)return 'Stand next to your bed and press E to take the shovel. The door is locked.';if(!ch||ch.x!==ox)return 'Door locked! Press G by the chair and push it to the left wall, under the glowing vent.';return 'Walk into the chair to climb it, then step left into the glowing vent.'}
 if(px<=2&&py<G-1)return 'Climb down the shaft ladder (press Down) to the ground floor.';
 if(py<G-1)return 'Upper floors are solid. Find a way down to the ground floor.';if(!holeOpen())return 'This floor is solid too... but something heavy here may be hiding a way down. (G moves furniture)';
 return 'Stand on the open hole and press Down.'}
function prop(p){const X=p.x*T,Y=p.y*T;
 if(p.k==='L'){ctx.fillStyle='#5b6b82';ctx.fillRect(X+6,Y-6,28,46);ctx.fillStyle='#3d4a5e';for(let i=0;i<4;i++)ctx.fillRect(X+10,Y-2+i*5,20,2);if(hid&&px===p.x&&py===p.y){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(X+6,Y-6,28,46)}}
 else if(p.k==='F'){ctx.fillStyle='#bba22a';ctx.fillRect(X+10,Y-8,20,24);ctx.fillStyle=power?'#3d3':'#d33';ctx.fillRect(X+17,Y-4+(power?0:8),6,8)}
 else if(p.k==='M'){ctx.fillStyle='#223';ctx.fillRect(X+2,Y+16,36,24);ctx.fillStyle='rgba(80,255,140,'+(.5+.4*Math.sin(tm*5))+')';ctx.fillRect(X+6,Y+6,28,14);ctx.fillStyle='#f55';ctx.fillRect(X+8,Y+28,4,4)}
 else if(p.k==='K'){if(!p.taken){const c={cig:'#eee',book:'#b33',photo:'#d9c27a',meds:'#9cf',letter:'#fff'}[p.it];ctx.fillStyle=c;ctx.fillRect(X+12,Y+30,16,10);ctx.fillStyle='rgba(255,255,90,'+(.6+.4*Math.sin(tm*6))+')';ctx.fillRect(X+18,Y+18-Math.abs(Math.sin(tm*4))*4,4,6)}}
 else if(p.k==='P'){man(X+20,Y+T-1,'p',p.x%2?1:-1);ctx.fillStyle='#c55';ctx.fillRect(X+12,Y-12,16,4);ctx.textAlign='center';if(p.want&&p.st===0){ctx.fillStyle='#ffd34d';ctx.font='bold 20px monospace';ctx.fillText('!',X+20,Y-18)}if(p.st===1||p.st===3){ctx.fillStyle='#6f6';ctx.font='bold 14px monospace';ctx.fillText(p.st===3?'RIOT':'ally',X+20,Y-18)}bub(X+20,Y+T,p.msg,p.mt,p.x,p.y)}
 else{ctx.fillStyle='#222';ctx.fillRect(X+8,Y+22,24,18);ctx.fillStyle=p.on?`rgba(255,200,80,${.5+.5*Math.sin(tm*20)})`:'#666';ctx.fillRect(X+12,Y+26,10,8);ctx.fillStyle='#aaa';ctx.fillRect(X+28,Y+10,2,14)}}
const gp=(x,y)=>{const t=at(x,y);return t==='.'||t==='L'||t==='D'||t==='d'||t==='0'||(t==='H'&&holeOpen())};
const gs=(x,y)=>gp(x,y)&&(free(x,y)||sol(x,y+1)||at(x,y+1)==='L');
function bfs(sx,sy,tx,ty){if(sx===tx&&sy===ty)return[];const k=(x,y)=>y*W+x,pr=new Map([[k(sx,sy),null]]),qu=[[sx,sy]];
 for(let i=0;i<qu.length;i++){const [x,y]=qu[i];if(x===tx&&y===ty)break;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,kk=k(nx,ny);if(!pr.has(kk)&&gs(nx,ny)&&(!dy||free(x,y)||free(nx,ny))){pr.set(kk,[x,y]);qu.push([nx,ny])}}}
 const out=[];let c=pr.has(k(tx,ty))?[tx,ty]:null;while(c&&!(c[0]===sx&&c[1]===sy)){out.unshift(c);c=pr.get(k(c[0],c[1]))}return out}
function walk(q,dt,sp){let b=sp*dt,mv=0;while(b>0&&q.path.length){const [tx,ty]=q.path[0],dx=tx-q.x,dy=ty-q.y,dist=Math.hypot(dx,dy);if(dist<=b){q.x=tx;q.y=ty;b-=dist;mv+=dist;q.path.shift()}else{q.x+=dx/dist*b;q.y+=dy/dist*b;mv+=b;b=0}if(Math.abs(dx)>.01)q.d=Math.sign(dx)}
 if(mv>.002){q.stepCd=(q.stepCd===undefined?.1:q.stepCd)-dt;if(AU)doorCreakCheck(q,q);if(q.stepCd<=0){audioFootstep(q);q.stepCd=Math.max(.15,Math.min(.46,.56/Math.max(.5,sp)))}}else q.stepCd=.12}
function patrol(q,dt,sp){if(q.wait>0){q.wait-=dt;q.stepCd=.12;return}if(!q.path.length){q.wi=(q.wi+1)%q.wp.length;const w=q.wp[q.wi];q.path=bfs(R(q.x),R(q.y),w[0],w[1]);q.wait=.5+Math.random();if(!q.path.length)return}walk(q,dt,sp)}
function seen(q,tx,ty){if(hid&&tx===px&&ty===py)return false;const dx=tx-q.x;if(dx*q.d<=0||Math.abs(dx)>(q.st==='act'?(q.ak==='nap'?0:4):power?VR:3)||Math.abs(ty-q.y)>1.5)return false;if(Math.abs(dx)<1)return true;const y=R(q.y);for(let x=R(q.x)+q.d,n=0;x!==tx&&n<20;x+=q.d,n++){if(sol(x,y)||'Dd'.includes(at(x,y)||'-'))return false}return true}
function enterSusp(q){q.st='susp';q.susT=22;q.path=[];q.wi=0;q.wp=[[Math.min(xw-2,ox+9),4],[Math.min(xw-2,ox+13),4]]}
const SAY={noise:['Heard a thud from the cells. Checking it out.',"What's that scratching noise?",'Rats again? That sounded too heavy for rats.',"Something's wrong down there. I'm going in."],roll:['Roll call! Stand by your bed!','Count time. Let me see that cell.','Inspection! Everybody where they should be.'],shov:['Why is there a shovel in here?!','A shovel? In a cell? Interesting...',"I'm watching you, prisoner. Closely."],moved:['Who moved this?',"That chair wasn't there before.","Somebody's been rearranging the furniture.","I'm sure that crate was somewhere else.","Hmm. Things don't move by themselves."],power:['Who turned the lights off?!','The fuse box again... not a coincidence.','Great, another blackout. I will fix it.'],radio:['Who left the radio on?','That radio is blaring. I swear I turned it off.','Turn that racket down!'],empty:['The cell is EMPTY! Sound the alarm!',"He's gone! The prisoner escaped!",'Where did he go?! Follow the tunnel!'],seen:['HEY! You there! Stop!','Prisoner out of the cell! ALARM!','Stop right there!'],chase:['Get back here!',"You can't outrun me!","I'm right behind you!",'Nowhere to run, prisoner!',"I can hear you breathing!",'Stop, or it gets worse for you!'],clean:['All clear. Must have been nothing.','Everything looks fine... for now.','Hmm. Nothing out of place.'],mad:['LET ME OUT OF HERE!!',"I'M STUCK! SOMEBODY HELP ME!",'Open this up, you rat!!',"I'll get you for this, prisoner!!",'This is NOT in my contract!',"AAARGH! I'm going crazy in here!",'I can taste dirt! HELP!'],susp:["Something's off tonight. I can feel it.",'Quiet... too quiet.',"I'll stay right here and listen.",'Anyone there? Show yourself.',"Not leaving until I know what's going on."],idle:["I wonder what's for dinner tonight.",'My feet are killing me.','Three more hours till my shift ends.',"Should've taken that desk job.",'Did I leave the stove on at home?','These night shifts are murder.','I could really use some chai.','Humming a tune...','My back hurts. Getting too old for this.','Forgot my sandwich again.','Who keeps stealing my pens?','I need a vacation.','Did I pay the electricity bill?','I swear this building is haunted.','Why is it so cold in here?','Left, right, left, right... boring.','Note to self: call mom.','What if I just open a tea stall?','The prisoners are too quiet today.','Cricket match tonight. Hope we win.','I once studied for exams. Chemistry nearly broke me.','Pretty sure that prisoner plans better than half the NEET batch.','Is it Friday yet?','Counting the bricks again... 4,012.','Maybe I should get a dog.']};
const ACT={phone:{d:15,s:3},tiffin:{d:17,s:3.6},chai:{d:11,s:3.6},read:{d:13,s:4},ctrl:{d:14,s:3.6},nap:{d:13,s:3.4},stretch:{d:7,s:2.6},puja:{d:9,s:3.2}};
Object.assign(SAY,{
phone:['Hello? Yes, I am at work. No, I cannot talk long.','Did you eat? I will be late tonight, do not wait up.','Tell Pappu to finish his homework first.','Haan haan, I will bring vegetables on the way back.','What? The gas cylinder is empty again?!','Listen, I am on night duty. Call me tomorrow.','No no, nothing happens here. Very boring job.','Okay okay, I will ask sir about the leave.','Haha, really? Tell me more... what did he say?'],
tiffin:['Mmm, aloo paratha. Wife made it fresh.','Oh, she packed extra pickle today!','Rice, dal and a little ghee. Perfect.','Nobody makes bhindi like my mother.','I should not eat this fast. Gas problem.','Who took the last piece from my tiffin?!','Cold now, but still tastes like home.','This is the best part of the whole shift.','Hmm, a little too much salt today.'],
chai:['Ahh, chai. Now the night can continue.','Two sugars. Not three. Not one. Two.','This tea is stronger than my boss temper.','Hot! Hot! Careful... okay now it is fine.','Nothing beats ginger tea at night.','The canteen chai gets worse every year.','Should I ask for a biscuit too?','Slurp... ahh. Life is good.'],
read:['Fuel prices up again... of course.','Hmm, our cricket team lost. Disappointing.','Local news: someone stole a goat. A GOAT.','The crossword is too hard tonight.','Horoscope says: avoid conflict. Easy, I am in a prison.','Another scam in the news. People never learn.','Obituary page... I am too young for that.','Hmm, a job ad for a bank clerk. Interesting.'],
ctrl:['Camera two is clear. Camera three... clear.','Everything looks normal on the monitors.','Why is the picture so grainy?','Checking the log. Nothing unusual tonight.','Signal strong. Fuse panel fine.','The cameras sweep slowly. Good coverage.','One more round and I can sit down.','Control room says all clear. For now.'],
nap:['Zzz... five more minutes...','Mmm... no mother, I am not late...','*snore* ...pakoras... *snore*','Zzzz... sir, I was not sleeping... zzz','Hnnngh... huh? ... zzz...','*soft snoring*','Zzz... the cow is on the roof... zzz'],
stretch:['Ahhh, my back is cracking like old wood.','One, two... stretch. I am too old for this.','Aaaah! That felt good.','*YAWN* This shift never ends.','Neck pain from this uniform collar...','Okay, a little yoga and I am fine.'],
puja:['Hey Ram... let this night pass peacefully.','Lord Hanuman, protect this prison tonight.','Om... may no prisoner try anything silly tonight.','Jai Bajrang Bali. Keep the trouble away.','Please let my promotion come through this year.'],
flick:['Old wiring again...','Is that the ghost of the old warden?','Bad fuse. I will report it. Again.'],
rat:['EEK! A rat!','Shoo! Go on! Get out!','Third rat this week. The kitchen again.','Nice rat. Stay away from my tiffin!']});