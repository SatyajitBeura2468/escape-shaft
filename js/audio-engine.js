/* ================= SOUND ENGINE v3 =================
 * Buses: master > (music | ui) and (ambience | sfx | foley) > hide-filter > master
 * Spatial: real-time distance rolloff to exact silence, stereo pan, floor/underground occlusion, locker muffle.
 * Files: audio/sfx/<kebab>.ogg load if present (existing files + anything listed in audio/sfx/manifest.json).
 * Fallback: every optional slot has a procedural foley buffer (noise bursts, resonant modes) - no raw square/saw tones.
 */
let AU=null;
const AUDIO_FILES={story:'music/story-loop.ogg',gameplay:'music/gameplay-loop.ogg',stepConcrete1:'sfx/step-concrete-1.ogg',stepConcrete2:'sfx/step-concrete-2.ogg',stepWood1:'sfx/step-wood-1.ogg',stepWood2:'sfx/step-wood-2.ogg',stepGravel:'sfx/step-gravel.ogg',stepStone:'sfx/step-stone.ogg',stepLeaves:'sfx/step-leaves.ogg',stepMud:'sfx/step-mud.ogg',doorOpen:'sfx/door-open.ogg',doorClose:'sfx/door-close.ogg',metalCreak:'sfx/metal-creak.ogg',metalLight:'sfx/metal-light.ogg',metalHeavy:'sfx/metal-heavy.ogg',woodMove:'sfx/wood-move.ogg',switch:'sfx/switch.ogg',cloth:'sfx/cloth.ogg',bell:'sfx/bell.ogg',uiConfirm:'sfx/ui-confirm.ogg',uiAlert:'sfx/ui-alert.ogg'};
const OPT_SFX=['stepMetal','stepLadder','stepVent','digDirt','breakDirt','digSand','breakSand','digClay','breakClay','digGravel','breakGravel','digRock','breakRock','digPipe','breakPipe','digTurf','breakTurf','caveIn','radioLoop','steamHiss','clockTick','tvHum','boilerRumble','alarmSiren','doorLocked','doorCreak','powerDown','powerUp','furnitureSlide','foleyPaper','ratSqueak','lightFlicker','gateCreak','phoneBuzz','tiffinClink','cupClink','snore','monitorClick','rollTick','mutedBang','barBang','drip','thunder','titleBoom','wail'];
const kebab=k=>k.replace(/[A-Z0-9]/g,m=>'-'+m.toLowerCase());

/* ---------- tiny DSP toolkit (offline, builds Float32Array buffers) ---------- */
const DSP={sr:44100,
 buf(s){return new Float32Array(Math.max(1,Math.ceil(s*this.sr)))},
 white(d,g=1){for(let i=0;i<d.length;i++)d[i]+=(Math.random()*2-1)*g;return d},
 pinkN(n){const o=new Float32Array(n);let a=0,b=0,c=0,e=0,f=0,h=0,k=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;a=.99886*a+w*.0555179;b=.99332*b+w*.0750759;c=.969*c+w*.153852;e=.8665*e+w*.3104856;f=.55*f+w*.5329522;h=-.7616*h-w*.016898;o[i]=(a+b+c+e+f+h+k+w*.5362)*.11;k=w*.115926}return o},
 brownN(n){const o=new Float32Array(n);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;o[i]=l*3.5}return o},
 bq(d,type,f,q=.7){const w=2*Math.PI*Math.min(f,this.sr*.45)/this.sr,c=Math.cos(w),s=Math.sin(w),al=s/(2*q);let b0,b1,b2;const a0=1+al,a1=-2*c/a0,a2=(1-al)/a0;
  if(type==='lp'){b0=(1-c)/2;b1=1-c;b2=b0}else if(type==='hp'){b0=(1+c)/2;b1=-(1+c);b2=b0}else{b0=al;b1=0;b2=-al}
  b0/=a0;b1/=a0;b2/=a0;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<d.length;i++){const x=d[i],y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;d[i]=y}return d},
 sweep(d,f0,f1){let y=0;const n=d.length;for(let i=0;i<n;i++){const f=f0+(f1-f0)*i/n,a=1-Math.exp(-2*Math.PI*f/this.sr);y+=a*(d[i]-y);d[i]=y}return d},
 env(d,a,dc){const sr=this.sr;for(let i=0;i<d.length;i++){const t=i/sr;d[i]*=Math.min(1,t/Math.max(a,.0005))*Math.exp(-t/dc)}return d},
 add(dst,src,at=0,g=1){const o=Math.round(at*this.sr);for(let i=0;i<src.length&&o+i<dst.length;i++)dst[o+i]+=src[i]*g;return dst},
 nb(d,at,dur,type,f,q,g,dc){const n=Math.ceil(dur*this.sr),s=new Float32Array(n);for(let i=0;i<n;i++)s[i]=Math.random()*2-1;this.bq(s,type,f,q);this.env(s,.002,dc||dur/3);return this.add(d,s,at,g)},
 modes(d,list,at=0,g=1){const sr=this.sr,o=Math.round(at*sr);for(const[f,dc,a]of list){const ph=Math.random()*6.283,amp=a===undefined?1:a;for(let i=0;o+i<d.length;i++){const t=i/sr,e=Math.exp(-t/dc);if(e<.003)break;d[o+i]+=Math.sin(2*Math.PI*f*t+ph)*e*amp*g}}return d},
 thud(d,f0,f1,dc,at=0,g=1){const sr=this.sr,o=Math.round(at*sr);let ph=0;for(let i=0;o+i<d.length;i++){const t=i/sr,e=Math.exp(-t/dc);if(e<.004)break;ph+=2*Math.PI*(f1+(f0-f1)*Math.exp(-t*30))/sr;d[o+i]+=Math.sin(ph)*e*g}return d},
 fin(d,peak=.8,fade=.004){let m=0;for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>m)m=a}const g=m>0?peak/m:1,f=Math.round(fade*this.sr);for(let i=0;i<d.length;i++){let v=d[i]*g;if(f){if(i<f*.25)v*=i/(f*.25);else if(d.length-i<f)v*=(d.length-i)/f}d[i]=v}return d},
 loop(d,xf){const n=Math.round(xf*this.sr),L=d.length-n;for(let i=0;i<n;i++){const w=i/n*Math.PI/2;d[i]=d[i]*Math.sin(w)+d[L+i]*Math.cos(w)}return d.slice(0,L)}};
const PROC={
 /* digging: strike + break per material */
 digDirt:()=>{const d=DSP.buf(.28);DSP.nb(d,0,.2,'lp',650,.8,1.1,.05);DSP.nb(d,.01,.08,'bp',1800,1.2,.25,.02);DSP.thud(d,95,55,.05,0,.7);return DSP.fin(d,.8)},
 breakDirt:()=>{const d=DSP.buf(.8);DSP.nb(d,0,.6,'lp',420,.7,1,.16);DSP.thud(d,80,45,.14,0,.7);for(let i=0;i<7;i++)DSP.nb(d,.04+Math.random()*.4,.06,'bp',700+Math.random()*900,1.5,.25,.02);return DSP.fin(d,.85)},
 digSand:()=>{const d=DSP.buf(.32);DSP.nb(d,0,.28,'bp',3200,.55,.9,.1);DSP.nb(d,.02,.2,'hp',5000,.7,.25,.08);return DSP.fin(d,.5)},
 breakSand:()=>{const d=DSP.buf(.9),s=DSP.white(DSP.buf(.85));DSP.bq(s,'bp',3800,.6);for(let i=0;i<s.length;i++){const t=i/DSP.sr;s[i]*=Math.min(1,t/.04)*Math.exp(-t/.28)*(.7+.3*Math.sin(t*37))}DSP.add(d,s,0,1);return DSP.fin(d,.5)},
 digClay:()=>{const d=DSP.buf(.42),s=DSP.pinkN(d.length);DSP.sweep(s,900,180);DSP.env(s,.01,.12);DSP.add(d,s,0,2.2);DSP.thud(d,70,42,.1,0,.9);DSP.nb(d,.1,.2,'bp',420,4,.18,.08);return DSP.fin(d,.8)},
 breakClay:()=>{const d=DSP.buf(.7),s=DSP.pinkN(d.length);DSP.sweep(s,700,140);DSP.env(s,.01,.22);DSP.add(d,s,0,2.4);DSP.thud(d,62,38,.2,0,1);DSP.nb(d,.2,.25,'bp',380,3.5,.2,.1);return DSP.fin(d,.85)},
 digGravel:()=>{const d=DSP.buf(.34);for(let i=0;i<10;i++)DSP.nb(d,Math.random()*.22,.025,'bp',1800+Math.random()*2800,2,.5,.008);DSP.thud(d,110,70,.04,0,.25);return DSP.fin(d,.6)},
 breakGravel:()=>{const d=DSP.buf(.9);for(let i=0;i<34;i++){const t=Math.pow(Math.random(),1.6)*.7;DSP.nb(d,t,.03,'bp',1500+Math.random()*3000,2,.45*(1-t*.8),.01)}DSP.nb(d,0,.5,'lp',500,.7,.35,.14);return DSP.fin(d,.65)},
 digRock:()=>{const d=DSP.buf(.5);DSP.modes(d,[[2350,.03,1],[3720,.022,.6],[5210,.016,.35],[1480,.04,.5]]);DSP.nb(d,0,.012,'hp',2500,.8,.8,.004);DSP.thud(d,190,110,.03,0,.45);return DSP.fin(d,.8)},
 breakRock:()=>{const d=DSP.buf(1.2);DSP.nb(d,0,.06,'bp',1400,.5,1.2,.015);DSP.thud(d,90,38,.22,0,1);DSP.nb(d,.02,.7,'lp',380,.7,.8,.22);for(let i=0;i<14;i++)DSP.modes(d,[[1500+Math.random()*2800,.02,1]],.05+Math.pow(Math.random(),1.5)*.8,.14);return DSP.fin(d,.9)},
 digPipe:()=>{const d=DSP.buf(.9);DSP.modes(d,[[392,.32,1],[906,.26,.62],[1572,.2,.4],[2330,.14,.25]]);DSP.nb(d,0,.01,'hp',2000,.8,.7,.004);DSP.thud(d,160,90,.04,0,.5);return DSP.fin(d,.8)},
 breakPipe:()=>{const d=DSP.buf(1.1);DSP.nb(d,0,.015,'hp',1800,.8,1,.005);DSP.modes(d,[[310,.22,1],[740,.18,.6],[1290,.12,.3]]);const h=DSP.white(DSP.buf(.95));DSP.bq(h,'hp',2800,.6);DSP.env(h,.06,.35);DSP.add(d,h,.04,.45);return DSP.fin(d,.8)},
 digTurf:()=>{const d=DSP.buf(.34),s=DSP.pinkN(d.length);DSP.bq(s,'bp',1100,.7);for(let i=0;i<s.length;i++){const t=i/DSP.sr;s[i]*=Math.min(1,t/.01)*Math.exp(-t/.1)*(.55+.45*Math.sin(t*140+Math.sin(t*50)*3))}DSP.add(d,s,0,2);DSP.thud(d,90,55,.06,.02,.5);return DSP.fin(d,.7)},
 breakTurf:()=>{const d=DSP.buf(.9),s=DSP.pinkN(d.length);DSP.bq(s,'bp',1300,.6);for(let i=0;i<s.length;i++){const t=i/DSP.sr;s[i]*=Math.min(1,t/.01)*Math.exp(-t/.16)*(.5+.5*Math.sin(t*90))}DSP.add(d,s,0,2.2);DSP.thud(d,85,45,.15,0,.7);DSP.nb(d,.08,.5,'hp',4500,.6,.18,.15);return DSP.fin(d,.75)},
 caveIn:()=>{const d=DSP.buf(2.2),b=DSP.brownN(d.length);DSP.bq(b,'lp',240,.7);DSP.env(b,.08,.7);DSP.add(d,b,0,3);DSP.thud(d,70,32,.4,0,1);DSP.thud(d,60,30,.35,.35,.8);DSP.thud(d,55,30,.3,.75,.6);for(let i=0;i<46;i++){const t=.05+Math.pow(Math.random(),1.2)*1.6;DSP.nb(d,t,.04,'bp',500+Math.random()*1800,1.5,.3*(1-t/2),.012)}return DSP.fin(d,.9)},
 /* surfaces */
 stepMetal:()=>{const d=DSP.buf(.3);DSP.modes(d,[[640,.07,1],[1240,.05,.5],[2100,.03,.3]]);DSP.nb(d,0,.04,'bp',1600,1.2,.5,.012);DSP.thud(d,140,90,.03,0,.35);return DSP.fin(d,.7)},
 stepLadder:()=>{const d=DSP.buf(.32);DSP.modes(d,[[520,.11,1],[1130,.08,.5],[1790,.05,.25]]);DSP.thud(d,170,110,.04,0,.5);DSP.nb(d,0,.03,'bp',2200,1,.35,.01);return DSP.fin(d,.7)},
 stepVent:()=>{const d=DSP.buf(.42);DSP.modes(d,[[250,.16,1],[540,.12,.7],[880,.09,.45],[1330,.06,.25]]);DSP.nb(d,0,.05,'bp',900,1.5,.5,.014);DSP.thud(d,120,80,.05,0,.4);return DSP.fin(d,.7)},
 /* props */
 doorLocked:()=>{const d=DSP.buf(.9);for(let i=0;i<6;i++){const t=i*.07+Math.random()*.03,g=.9-i*.1;DSP.modes(d,[[520+Math.random()*140,.1,1],[1210+Math.random()*200,.07,.55],[2300,.04,.3]],t,g);DSP.nb(d,t,.02,'hp',2500,.8,.4*g,.007)}DSP.thud(d,120,70,.06,0,.4);return DSP.fin(d,.8)},
 doorCreak:()=>{const d=DSP.buf(.7),s=new Float32Array(d.length);let ph=0;for(let i=0;i<s.length;i++){const t=i/DSP.sr,f=300+160*Math.sin(t*5)+t*130;ph+=2*Math.PI*f/DSP.sr;s[i]=(Math.sin(ph)*.35+Math.sin(ph*2.01)*.2+(Math.random()*2-1)*.12)*(.5+.5*Math.sin(t*95+Math.sin(t*9)*2))*Math.sin(Math.PI*i/s.length)}DSP.bq(s,'bp',650,.8);DSP.add(d,s,0,2.5);return DSP.fin(d,.5)},
 powerDown:()=>{const d=DSP.buf(1.5),n=DSP.brownN(d.length);DSP.sweep(n,1200,60);DSP.env(n,.02,.5);DSP.add(d,n,0,2.2);let ph=0;for(let i=0;i<d.length;i++){const t=i/DSP.sr;ph+=2*Math.PI*110*Math.exp(-t*1.3)/DSP.sr;d[i]+=(Math.sin(ph)*.35+Math.sin(ph*2)*.15)*Math.exp(-t/.7)}DSP.nb(d,0,.03,'bp',1800,1,.5,.01);return DSP.fin(d,.8)},
 powerUp:()=>{const d=DSP.buf(1.2);let ph=0;for(let i=0;i<d.length;i++){const t=i/DSP.sr;ph+=2*Math.PI*(40+70*Math.min(1,t/.7))/DSP.sr;d[i]+=(Math.sin(ph)*.35+Math.sin(ph*2)*.18)*Math.min(1,t/.3)*(t<.9?1:Math.exp(-(t-.9)/.12))}const n=DSP.brownN(d.length);DSP.sweep(n,80,1400);DSP.env(n,.2,.5);DSP.add(d,n,0,1.2);DSP.nb(d,.82,.04,'bp',2200,1,.6,.012);DSP.thud(d,100,60,.08,.82,.5);return DSP.fin(d,.8)},
 furnitureSlide:()=>{const d=DSP.buf(.5),s=DSP.pinkN(d.length);DSP.bq(s,'lp',420,.7);for(let i=0;i<s.length;i++){const t=i/DSP.sr;s[i]*=Math.min(1,t/.03)*Math.min(1,(.5-t)/.08)*(.55+.45*Math.sin(t*88))}DSP.add(d,s,0,3);DSP.nb(d,0,.4,'bp',1000,1,.08,.2);return DSP.fin(d,.6)},
 foleyPaper:()=>{const d=DSP.buf(.42);for(let i=0;i<9;i++)DSP.nb(d,Math.random()*.3,.035,'hp',2400+Math.random()*2400,.7,.4,.012);DSP.nb(d,0,.35,'bp',3400,.6,.12,.15);return DSP.fin(d,.5)},
 ratSqueak:()=>{const d=DSP.buf(.34);for(const t0 of[0,.14]){let ph=0;const n=Math.round(.1*DSP.sr),o=Math.round(t0*DSP.sr);for(let i=0;i<n;i++){const t=i/DSP.sr;ph+=2*Math.PI*(3300-1100*t/.1+120*Math.sin(t*180))/DSP.sr;d[o+i]+=(Math.sin(ph)*.6+Math.sin(ph*2)*.15)*Math.sin(Math.PI*i/n)*.6}}DSP.nb(d,0,.25,'hp',4500,.6,.05,.08);return DSP.fin(d,.45)},
 lightFlicker:()=>{const d=DSP.buf(.9);for(const[t0,len]of[[0,.14],[.2,.08],[.34,.22],[.62,.1]]){const n=Math.round(len*DSP.sr),o=Math.round(t0*DSP.sr);for(let i=0;i<n&&o+i<d.length;i++){const t=i/DSP.sr,e=Math.sin(Math.PI*i/n);d[o+i]+=(Math.sin(2*Math.PI*100*t)*.4+Math.sin(2*Math.PI*200*t)*.25+Math.sin(2*Math.PI*300*t)*.2+Math.sin(2*Math.PI*500*t)*.1+(Math.random()*2-1)*.12)*e}DSP.nb(d,t0,.01,'hp',3000,.8,.5,.004)}return DSP.fin(d,.5)},
 gateCreak:()=>{const d=DSP.buf(1.6),s=new Float32Array(d.length);let ph=0;for(let i=0;i<s.length;i++){const t=i/DSP.sr;ph+=2*Math.PI*(170+90*Math.sin(t*1.9)+t*30)/DSP.sr;s[i]=(Math.sin(ph)*.4+Math.sin(ph*2.02)*.25+Math.sin(ph*3.01)*.12)*(.55+.45*Math.sin(t*60+Math.sin(t*6)*2.5))*Math.sin(Math.PI*i/s.length)}DSP.bq(s,'bp',420,.7);DSP.add(d,s,0,2.4);DSP.nb(d,0,1.2,'bp',900,5,.05,.5);return DSP.fin(d,.6)},
 phoneBuzz:()=>{const d=DSP.buf(.6);for(const t0 of[0,.26]){const n=Math.round(.2*DSP.sr),o=Math.round(t0*DSP.sr);for(let i=0;i<n;i++){const t=i/DSP.sr;d[o+i]+=Math.sin(2*Math.PI*165*t)*(.6+.4*Math.sin(2*Math.PI*38*t))*Math.sin(Math.PI*i/n)*.6}}DSP.nb(d,0,.02,'bp',1500,1,.3,.006);return DSP.fin(d,.45)},
 tiffinClink:()=>{const d=DSP.buf(.5);DSP.modes(d,[[2150,.07,1],[3380,.05,.6],[4700,.03,.3]]);DSP.modes(d,[[1980,.06,1],[3100,.04,.5]],.13,.7);DSP.nb(d,0,.012,'hp',3000,.8,.4,.004);return DSP.fin(d,.5)},
 cupClink:()=>{const d=DSP.buf(.5);DSP.modes(d,[[3120,.09,1],[4730,.06,.5],[6100,.03,.25]]);DSP.nb(d,0,.01,'hp',3500,.8,.35,.004);DSP.thud(d,300,200,.02,0,.2);return DSP.fin(d,.45)},
 snore:()=>{const d=DSP.buf(1.8),s=DSP.pinkN(d.length);DSP.bq(s,'lp',480,.8);for(let i=0;i<s.length;i++){const t=i/DSP.sr,e=t<.7?Math.pow(Math.sin(Math.PI*t/.7),1.5):(t>.95&&t<1.5?Math.sin(Math.PI*(t-.95)/.55)*.7:0);s[i]*=e*(.7+.3*Math.sin(t*70))}DSP.add(d,s,0,3);return DSP.fin(d,.4)},
 monitorClick:()=>{const d=DSP.buf(.12);DSP.nb(d,0,.01,'hp',3200,.8,.9,.003);DSP.modes(d,[[1250,.012,.5]]);return DSP.fin(d,.45)},
 rollTick:()=>{const d=DSP.buf(.14);DSP.nb(d,0,.02,'bp',1900,1.5,.9,.006);DSP.thud(d,140,90,.015,0,.4);return DSP.fin(d,.5)},
 mutedBang:()=>{const d=DSP.buf(.5),s=DSP.brownN(d.length);DSP.bq(s,'lp',260,.7);DSP.env(s,.004,.07);DSP.add(d,s,0,4);DSP.thud(d,85,45,.1,0,1);return DSP.fin(d,.8)},
 barBang:()=>{const d=DSP.buf(1);DSP.modes(d,[[238,.4,1],[571,.3,.6],[1104,.2,.35],[1830,.12,.2]]);DSP.thud(d,150,95,.05,0,.5);DSP.nb(d,0,.012,'hp',2000,.8,.6,.004);return DSP.fin(d,.8)},
 drip:()=>{const d=DSP.buf(.3),n=Math.round(.12*DSP.sr);let ph=0;for(let i=0;i<n;i++){const t=i/DSP.sr;ph+=2*Math.PI*(1800-900*Math.min(1,t/.05))/DSP.sr;d[i]=Math.sin(ph)*Math.exp(-t/.03)*.6}DSP.modes(d,[[900,.05,.2]],.02);return DSP.fin(d,.35)},
 thunder:()=>{const d=DSP.buf(2.8),b=DSP.brownN(d.length);DSP.bq(b,'lp',200,.7);DSP.env(b,.15,.9);DSP.add(d,b,0,3.5);DSP.thud(d,60,28,.5,.1,.8);for(let i=0;i<4;i++)DSP.thud(d,55,30,.25,.4+i*.35,.4);return DSP.fin(d,.85)},
 titleBoom:()=>{const d=DSP.buf(2);DSP.thud(d,60,30,.6,0,1);const n=DSP.brownN(d.length);DSP.bq(n,'lp',160,.7);DSP.env(n,.01,.5);DSP.add(d,n,0,3);return DSP.fin(d,.9)},
 wail:()=>{const d=DSP.buf(.3);let ph=0;for(let i=0;i<d.length;i++){const t=i/DSP.sr;ph+=2*Math.PI*760/DSP.sr;d[i]=(Math.sin(ph)*.7+Math.sin(ph*2)*.2+Math.sin(ph*3)*.08)*Math.min(1,t/.02)*Math.min(1,(.3-t)/.05)}return DSP.fin(d,.6)},
 /* seamless loops */
 radioLoop:()=>{const d=DSP.buf(3.3),s=DSP.pinkN(d.length);DSP.bq(s,'bp',1900,.9);DSP.bq(s,'hp',500,.7);let g=0,tg=0;const seg=Math.round(.11*DSP.sr);for(let i=0;i<s.length;i++){if(i%seg===0)tg=Math.random()<.35?0:Math.random();g+=(tg-g)*.01;s[i]*=g*.9+.08}for(let i=0;i<d.length;i++)d[i]=s[i]*1.6+Math.sin(2*Math.PI*1120*i/DSP.sr)*.012*(.5+.5*Math.sin(i/DSP.sr*2.3));return DSP.loop(DSP.fin(d,.5,0),.3)},
 boilerRumble:()=>{const d=DSP.buf(4.4),b=DSP.brownN(d.length);DSP.bq(b,'lp',140,.7);DSP.add(d,b,0,3);const p=DSP.pinkN(d.length);DSP.bq(p,'lp',320,.7);for(let i=0;i<p.length;i++)p[i]*=.5+.5*Math.sin(i/DSP.sr*1.7);DSP.add(d,p,0,.8);for(let i=0;i<d.length;i++)d[i]+=Math.sin(2*Math.PI*55*i/DSP.sr)*.12;return DSP.loop(DSP.fin(d,.6,0),.4)},
 steamHiss:()=>{const d=DSP.buf(1.5),s=DSP.white(DSP.buf(1.5));DSP.bq(s,'hp',2400,.6);DSP.bq(s,'lp',9000,.6);for(let i=0;i<s.length;i++){const t=i/DSP.sr;s[i]*=Math.min(1,t/.08)*Math.exp(-Math.max(0,t-.3)/.45)}DSP.add(d,s,0,1);DSP.nb(d,0,.3,'bp',1200,1,.15,.2);return DSP.fin(d,.5)},
 clockTick:()=>{const d=DSP.buf(2);for(let k=0;k<2;k++){DSP.nb(d,k,.012,'hp',2800,.9,.9,.004);DSP.modes(d,[[k?1550:1800,.012,.6],[k?900:1050,.02,.3]],k);DSP.thud(d,k?180:210,120,.015,k,.25)}return DSP.fin(d,.45)},
 tvHum:()=>{const d=DSP.buf(1);for(let i=0;i<d.length;i++){const t=i/DSP.sr;d[i]=Math.sin(2*Math.PI*100*t)*.5+Math.sin(2*Math.PI*200*t)*.22+Math.sin(2*Math.PI*300*t)*.1}return DSP.fin(d,.3,0)},
 alarmSiren:()=>{const L=2.4,d=DSP.buf(L+.1);let ph=0;for(let i=0;i<d.length;i++){const t=i/DSP.sr;ph+=2*Math.PI*(520+110*Math.sin(2*Math.PI*t/L*2))/DSP.sr;d[i]=Math.sin(ph)*.55+Math.sin(ph*2)*.2+Math.sin(ph*3)*.1}DSP.bq(d,'lp',2600,.7);return DSP.loop(DSP.fin(d,.6,0),.1)}
};

/* ---------- graph + loading ---------- */
function audioBoot(){
 if(!ac)return null;
 if(AU&&AU.ctx===ac){try{if(ac.state==='suspended')ac.resume()}catch(e){}return AU}
 DSP.sr=ac.sampleRate;
 const mk=()=>ac.createGain(),master=mk(),music=mk(),ambience=mk(),sfx=mk(),foley=mk(),ui=mk(),hide=ac.createBiquadFilter();
 master.gain.value=.82;music.gain.value=.78;ambience.gain.value=.72;sfx.gain.value=.82;foley.gain.value=.8;ui.gain.value=.8;
 hide.type='lowpass';hide.frequency.value=20000;hide.Q.value=.5;
 ambience.connect(hide);sfx.connect(hide);foley.connect(hide);hide.connect(master);music.connect(master);ui.connect(master);master.connect(ac.destination);
 AU={ctx:ac,buses:{master,music,ambience,sfx,foley,ui},hide,buffers:{},proc:{},loaded:false,pending:[],voices:{},last:{},loops:new Map(),hissT:{},pd:{},lastStep:0,lastSlide:0,bump:0,musicSource:null,musicGain:null,musicKey:null,musicWanted:null,ambienceKey:'none',ambienceNodes:[],siren:null,muted:false,ambTick:8};
 const load=async(name,path)=>{try{const r=await fetch('audio/'+path);if(!r.ok)throw new Error('HTTP '+r.status);return[name,await ac.decodeAudioData(await r.arrayBuffer())]}catch(e){return[name,null]}};
 fetch('audio/sfx/manifest.json').then(r=>r.ok?r.json():{files:[]}).catch(()=>({files:[]})).then(m=>{
  const have=new Set((m&&m.files)||[]),extra=OPT_SFX.filter(k=>have.has(kebab(k)+'.ogg')).map(k=>[k,'sfx/'+kebab(k)+'.ogg']);
  return Promise.all(Object.entries(AUDIO_FILES).concat(extra).map(([n,p])=>load(n,p)))
 }).catch(()=>[]).then(entries=>{
  if(!AU||AU.ctx!==ac)return;(entries||[]).forEach(([name,buffer])=>{if(buffer)AU.buffers[name]=buffer});AU.loaded=true;
  if(AU.musicWanted)audioSetMusic(AU.musicWanted);
  const now=performance.now(),pending=AU.pending.splice(0);pending.forEach(([t,fn])=>{if(now-t<=250)try{fn()}catch(e){}});   // drop stale startup one-shots
 });
 try{if(ac.state==='suspended')ac.resume()}catch(e){}
 return AU;
}
function audioBuf(a,name){
 if(a.buffers[name])return a.buffers[name];if(a.proc[name])return a.proc[name];
 if(a.loaded&&PROC[name]){try{const d=PROC[name](),b=a.ctx.createBuffer(1,d.length,a.ctx.sampleRate);b.getChannelData(0).set(d);return a.proc[name]=b}catch(e){PROC[name]=null}}
 return null;
}
function pickKey(a,n){if(!Array.isArray(n))return n;const id=n.join();let i;do{i=Math.random()*n.length|0}while(n.length>1&&i===a.last[id]);a.last[id]=i;return n[i]}
function voicePlay(a,key,buf,bus,vol,rate,pan,lpf){
 if((a.voices[key]||0)>=4)return false;                       // voice limit per sound key
 const c=a.ctx,src=c.createBufferSource(),g=c.createGain(),nodes=[g];src.buffer=buf;src.playbackRate.value=rate;g.gain.value=vol;src.connect(g);let out=g;
 if(lpf){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=lpf;out.connect(f);out=f;nodes.push(f)}
 if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));out.connect(p);out=p;nodes.push(p)}
 out.connect(bus);a.voices[key]=(a.voices[key]||0)+1;
 src.onended=()=>{a.voices[key]=Math.max(0,(a.voices[key]||1)-1);nodes.forEach(n=>{try{n.disconnect()}catch(e){}})};
 src.start();return true;
}
/* non-spatial one-shot (UI, player foley). opts: volume, rate, pan, bus, jitter, lp */
function audioPlay(name,opts={}){
 const a=audioBoot();if(!a||a.muted)return false;
 const key=pickKey(a,name),buf=audioBuf(a,key);
 if(!buf){if(!a.loaded&&a.pending.length<24)a.pending.push([performance.now(),()=>audioPlay(name,opts)]);return false}
 const j=opts.jitter===undefined?.05:opts.jitter,vol=(opts.volume===undefined?.35:opts.volume)*(1+(Math.random()*2-1)*j*1.5),rate=(opts.rate||1)*(1+(Math.random()*2-1)*j);
 return voicePlay(a,key,buf,a.buses[opts.bus||'sfx'],vol,rate,opts.pan||0,opts.lp||0);
}
/* ---------- spatial core ---------- */
const occluded=(wx,wy)=>Math.abs(wy-py)>=3||((py>G)!==(wy>G));       // different floor, or one side underground
function spatialParams(wx,wy,md){
 const d=Math.hypot(wx-px,wy-py);if(d>=md)return null;               // beyond range = exact silence
 const k=d/md;let gain=Math.pow(Math.max(0,1-k),1.8),lp=18000-13500*k;
 if(occluded(wx,wy)){lp=Math.min(lp,650+300*(1-k));gain*=.55}
 return{g:gain,lp,pan:Math.max(-1,Math.min(1,(wx-px)/md)),d};
}
function playSpatial(name,wx,wy,o={}){
 const a=audioBoot();if(!a||a.muted)return false;
 const sp=spatialParams(wx,wy,o.maxDist||10);if(!sp)return false;
 const key=pickKey(a,name),buf=audioBuf(a,key);
 if(!buf){if(!a.loaded&&a.pending.length<24)a.pending.push([performance.now(),()=>playSpatial(name,wx,wy,o)]);return false}
 const j=o.jitter===undefined?.07:o.jitter,vol=(o.vol===undefined?.4:o.vol)*sp.g*(1+(Math.random()*2-1)*.1),rate=(o.rate||1)*(1+(Math.random()*2-1)*j);
 if(vol<.003)return false;
 return voicePlay(a,key,buf,a.buses[o.bus||'sfx'],vol,rate,sp.pan,sp.lp);
}
const SoundEngine={boot:audioBoot,play:audioPlay,spatial:playSpatial,params:spatialParams};

/* ---------- looping spatial emitters (re-evaluated every frame) ---------- */
function fadeLoop(l,now){try{l.g.gain.cancelScheduledValues(now);l.g.gain.setTargetAtTime(0,now,.06);l.src.stop(now+.4)}catch(e){}setTimeout(()=>{[l.g,l.lp,l.pn].forEach(n=>{try{n.disconnect()}catch(e){}})},600)}
function audioClearLoops(){if(!AU)return;const now=AU.ctx.currentTime;AU.loops.forEach(l=>fadeLoop(l,now));AU.loops.clear()}
function steamTick(d,id,dt){const a=AU;a.hissT[id]=(a.hissT[id]===undefined?1+Math.random()*5:a.hissT[id])-dt;if(a.hissT[id]<=0){a.hissT[id]=5+Math.random()*8;playSpatial('steamHiss',d.x,d.y,{vol:.55,maxDist:9,jitter:.1,bus:'ambience'})}}
function updateSpatialLoops(dt){
 const a=AU;if(!a)return;const c=a.ctx,now=c.currentTime,live=(S==='play'||S==='off')&&!!g;
 a.hide.frequency.setTargetAtTime(live&&hid&&S==='play'&&!a.muted?1100:20000,now,.07);   // locker = claustrophobic muffle
 if(!live){if(a.loops.size)audioClearLoops();return}
 if(a.muted)return;
 const want=new Map(),add=(id,key,x,y,md,vol,bus)=>want.set(id,{key,x,y,md,vol,bus});
 props.forEach(p=>{if(p.k==='R'&&p.on)add('R'+p.x+','+p.y,'radioLoop',p.x,p.y,11,.42,'sfx');else if(p.k==='M'&&power)add('M'+p.x+','+p.y,'tvHum',p.x,p.y,6,.16,'ambience')});
 decor.forEach(d=>{const id=d.k+d.x+','+d.y;
  if(d.k==='bl'){add(id,'boilerRumble',d.x,d.y,9,.5,'ambience');steamTick(d,id,dt)}
  else if(d.k==='pp')steamTick(d,id,dt);
  else if(d.k==='cl')add(id,'clockTick',d.x,d.y,5,.3,'ambience');
  else if((d.k==='tv'||d.k==='mn')&&power)add(id,'tvHum',d.x,d.y,6,d.k==='tv'?.18:.15,'ambience')});
 want.forEach((w,id)=>{
  const sp=spatialParams(w.x,w.y,w.md);let l=a.loops.get(id);
  if(!sp){if(l){fadeLoop(l,now);a.loops.delete(id)}return}
  if(!l){const buf=audioBuf(a,w.key);if(!buf)return;
   const src=c.createBufferSource(),gn=c.createGain(),lp=c.createBiquadFilter(),pn=c.createStereoPanner();
   src.buffer=buf;src.loop=true;gn.gain.value=0;lp.type='lowpass';lp.frequency.value=sp.lp;pn.pan.value=sp.pan;
   src.connect(gn);gn.connect(lp);lp.connect(pn);pn.connect(a.buses[w.bus]);src.start(0,Math.random()*buf.duration);
   l={src,g:gn,lp,pn};a.loops.set(id,l)}
  l.g.gain.setTargetAtTime(w.vol*sp.g,now,.07);l.lp.frequency.setTargetAtTime(sp.lp,now,.07);l.pn.pan.setTargetAtTime(sp.pan,now,.07)});
 a.loops.forEach((l,id)=>{if(!want.has(id)){fadeLoop(l,now);a.loops.delete(id)}});
}

/* ---------- music / ambience / siren ---------- */
function audioSetMusic(name){
 const a=audioBoot();if(!a||a.musicKey===name)return;a.musicWanted=name;const buffer=a.buffers[name];if(!buffer)return;
 const now=a.ctx.currentTime;
 if(a.musicSource){const old=a.musicSource,oldGain=a.musicGain;oldGain.gain.cancelScheduledValues(now);oldGain.gain.setValueAtTime(oldGain.gain.value,now);oldGain.gain.linearRampToValueAtTime(0,now+1.1);try{old.stop(now+1.15)}catch(e){}}
 const src=a.ctx.createBufferSource(),gain=a.ctx.createGain();src.buffer=buffer;src.loop=true;gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(name==='gameplay'?.23:.19,now+1.5);
 src.connect(gain);gain.connect(a.buses.music);src.start(now);a.musicSource=src;a.musicGain=gain;a.musicKey=name;a.musicWanted=null;
}
function audioStopMusic(){
 if(!AU)return;const a=AU;a.musicWanted=null;if(!a.musicSource)return;
 const now=a.ctx.currentTime,src=a.musicSource,g=a.musicGain;g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+.9);
 try{src.stop(now+.95)}catch(e){}a.musicSource=null;a.musicGain=null;a.musicKey=null;
}
function audioNoiseNode(a,filterType,frequency,volume){
 const size=a.ctx.sampleRate*4,buffer=a.ctx.createBuffer(1,size,a.ctx.sampleRate),data=buffer.getChannelData(0);let brown=0;
 for(let i=0;i<size;i++){const white=Math.random()*2-1;brown=(brown+.018*white)/1.018;data[i]=filterType==='lowpass'?brown*7:white*.45}
 const src=a.ctx.createBufferSource(),filter=a.ctx.createBiquadFilter(),gain=a.ctx.createGain();src.buffer=buffer;src.loop=true;filter.type=filterType;filter.frequency.value=frequency;filter.Q.value=.55;
 gain.gain.setValueAtTime(0,a.ctx.currentTime);gain.gain.setTargetAtTime(volume,a.ctx.currentTime,.7);src.connect(filter);filter.connect(gain);gain.connect(a.buses.ambience);src.start();return{source:src,gain};
}
function audioSetAmbience(key){
 const a=audioBoot();if(!a||a.ambienceKey===key)return;const now=a.ctx.currentTime;
 a.ambienceNodes.forEach(n=>{n.gain.gain.cancelScheduledValues(now);n.gain.gain.setValueAtTime(n.gain.gain.value,now);n.gain.gain.linearRampToValueAtTime(0,now+.7);try{n.source.stop(now+.75)}catch(e){}});
 a.ambienceNodes=[];a.ambienceKey=key;if(key==='none')return;
 if(key.startsWith('prison-')){
  a.ambienceNodes.push(audioNoiseNode(a,'lowpass',260+lv*70,.035));
  const osc=a.ctx.createOscillator(),gain=a.ctx.createGain();osc.type='sine';osc.frequency.value=48+lv*4;gain.gain.setValueAtTime(0,now);gain.gain.setTargetAtTime(.012,now,.8);osc.connect(gain);gain.connect(a.buses.ambience);osc.start();a.ambienceNodes.push({source:osc,gain});
 }else if(key==='storm'){a.ambienceNodes.push(audioNoiseNode(a,'highpass',1150,.028));a.ambienceNodes.push(audioNoiseNode(a,'lowpass',240,.024))}
 else if(key==='outdoor')a.ambienceNodes.push(audioNoiseNode(a,'lowpass',340,.022));
}
function audioStartSiren(){
 const a=audioBoot();if(!a||a.siren||a.muted)return;const buf=audioBuf(a,'alarmSiren');if(!buf)return;
 const c=a.ctx,now=c.currentTime,src=c.createBufferSource(),g=c.createGain();src.buffer=buf;src.loop=true;g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.2,now+.5);
 src.connect(g);g.connect(a.buses.sfx);src.start();a.siren={src,g};
}
function audioStopSiren(){
 if(!AU||!AU.siren)return;const a=AU,s=a.siren,now=a.ctx.currentTime;s.g.gain.cancelScheduledValues(now);s.g.gain.setValueAtTime(s.g.gain.value,now);s.g.gain.linearRampToValueAtTime(0,now+.45);
 try{s.src.stop(now+.5)}catch(e){}a.siren=null;
}
function audioToggleMaster(){
 if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}}
 const a=audioBoot();if(!a)return;a.muted=!a.muted;a.buses.master.gain.setTargetAtTime(a.muted?0:.82,a.ctx.currentTime,.04);
 if(a.muted){audioClearLoops();audioStopSiren();if(window.speechSynthesis)speechSynthesis.cancel()}
 toast(a.muted?'All audio muted':'All audio enabled',1.8);
}

/* ---------- surfaces + footsteps ---------- */
const SURF={ladder:'stepLadder',vent:'stepVent',wood:['stepWood1','stepWood2'],gravel:'stepGravel',mud:'stepMud',grass:'stepLeaves',stone:'stepStone',metal:'stepMetal',concrete:['stepConcrete1','stepConcrete2']};
const SURFV={ladder:.9,vent:.95,wood:1,gravel:1,mud:1,grass:.95,stone:1,metal:.95,concrete:1};
function getSurfaceAt(x,y){
 if(!g)return'concrete';const tx=R(x),ty=R(y),t=at(tx,ty);
 if(t==='L')return'ladder';if(t==='V')return'vent';
 const below=itemAt(tx,ty+1);if(below&&'ctkb'.includes(below.k))return'wood';          // standing on / climbing wooden furniture
 if(ty>G){const b=at(tx,ty+1)||'1';return'RS2P'.includes(b)?'gravel':'mud'}              // tunnel soil, never concrete
 if(x>xw+.4||(ty===G&&tx>=xw-1)||t==='g'||t==='X')return'grass';                         // outdoors / exit
 const m=TM&&TM.tx;return m==='stone'?'stone':m==='steel'?'metal':'concrete';
}
function audioFootstep(q){
 const a=AU;if(!a)return;const me=!q,e=q||{x:px,y:py};
 if(me){const t=a.ctx.currentTime;if(t-a.lastStep<.2)return;a.lastStep=t}                // player cadence limit (grid moves are fast)
 const s=getSurfaceAt(e.x,e.y);
 playSpatial(SURF[s],e.x,e.y,{vol:(me?.36:q.st==='hunt'?.3:.24)*SURFV[s],maxDist:me?30:10,jitter:.09,bus:'foley'});
}
function doorCreakCheck(e,st){const on=at(R(e.x),R(e.y))==='d';if(on&&!st.inD)playSpatial('doorCreak',e.x,e.y,{vol:.36,maxDist:14,bus:'foley',jitter:.08});st.inD=on}

/* ---------- world foley helpers ---------- */
const DIGK={1:'digDirt',S:'digSand',C:'digClay',R:'digGravel',2:'digRock',P:'digPipe',g:'digTurf'},BRKK={1:'breakDirt',S:'breakSand',C:'breakClay',R:'breakGravel',2:'breakRock',P:'breakPipe',g:'breakTurf'},DIGV={1:.42,S:.34,C:.46,R:.4,2:.5,P:.55,g:.38},DIGT={1:.24,S:.2,C:.34,R:.22,2:.32,P:.45,g:.28};
function hit(t,x,y){playSpatial(DIGK[t]||'digDirt',x,y,{vol:DIGV[t]||.4,maxDist:26,jitter:.09})}
function brk(t,x,y){playSpatial(BRKK[t]||'breakDirt',x,y,{vol:(DIGV[t]||.4)*1.3,maxDist:30,jitter:.07})}
function pickupSound(it,x,y){const k=it==='cig'?'cloth':it==='meds'?'metalLight':'foleyPaper';playSpatial(k,x,y,{vol:.45,maxDist:14,bus:'foley'});audioPlay('uiConfirm',{volume:.18,rate:1.1,bus:'ui'})}
function pushSound(v){const a=AU;if(!a)return;const t=a.ctx.currentTime;if(t-a.lastSlide<.3)return;a.lastSlide=t;playSpatial('furnitureSlide',px,py,{vol:v*1.5,maxDist:18,bus:'foley',jitter:.1});if(Math.random()<.5)playSpatial('woodMove',px,py,{vol:v*.7,maxDist:18,bus:'foley'})}
function rollBell(){[0,1100,2200].forEach(ms=>setTimeout(()=>audioPlay('bell',{volume:.3,rate:.8,lp:2600,jitter:.02}),ms))}
function visStep(e,dt){e.fs=(e.fs||0)-dt;if(e.fs<=0){e.fs=.48;playSpatial('stepLeaves',e.gx,G-1,{vol:.22,maxDist:10,bus:'foley',jitter:.09})}}
const AF={phone:['phoneBuzz',3,3,.4],tiffin:['tiffinClink',1.6,2.2,.4],chai:['cupClink',2.4,2.6,.35],read:['foleyPaper',2,3,.35],nap:['snore',2.2,.6,.4],puja:['bell',4.5,3,.09,2.2],ctrl:['monitorClick',1.4,1.8,.35],stretch:['cloth',1.2,1.5,.25]};
function actFoley(q,dt){q.fT=(q.fT===undefined?.6+Math.random():q.fT)-dt;if(q.fT>0)return;const m=AF[q.ak];if(!m)return;q.fT=m[1]+Math.random()*m[2];playSpatial(m[0],q.x,q.y,{vol:m[3],maxDist:8,bus:'foley',rate:m[4]||1})}
const AMB_EV=[['metalCreak',.16,3],['metalLight',.14,3],['doorClose',.2,2],['digPipe',.07,1],['drip',.14,2],['mutedBang',.1,1]];
function ambientEvent(){
 let r=Math.random()*12,e=AMB_EV[0];for(const v of AMB_EV){if((r-=v[2])<=0){e=v;break}}
 const x=Math.max(ox,Math.min(xw-1,px+(Math.random()<.5?-1:1)*(5+Math.random()*13))),y=4+4*(Math.random()*(cfg?cfg.F:1)|0);
 playSpatial(e[0],x,y,{vol:e[1],maxDist:20,jitter:.12,bus:'ambience'});
}

function audioCurrentBeat(){if(S==='intro')return pro&&pro.list[pro.i];if(S==='trans')return tr&&tr.pl&&tr.pl.list[tr.pl.i];if(S==='ostory')return os&&os.list[os.i];return null}
function audioSceneStep(dt){
 if(!AU)return;let music=null,amb='none',beat=audioCurrentBeat();
 if(S==='intro'||S==='trans'||S==='ostory'||S==='lsel'||S==='egg'){music='story';if(beat){if(beat.rain||beat.sky==='storm')amb='storm';else if(beat.gr==='forest'||beat.gr==='day'||beat.gr==='water')amb='outdoor'}}
 else if(S==='play'||S==='off'){music='gameplay';amb='prison-'+lv}
 if(music)audioSetMusic(music);else audioStopMusic();audioSetAmbience(amb);
 const chase=(S==='play'||S==='off')&&guards.some(q=>q.st==='hunt'||q.st==='mad');if(chase)audioStartSiren();else audioStopSiren();
 AU.buses.music.gain.setTargetAtTime(chase?.42:.78,AU.ctx.currentTime,.4);          // duck music while chased
 if(amb.startsWith('prison-')){AU.ambTick-=dt;if(AU.ambTick<=0){ambientEvent();AU.ambTick=5+Math.random()*9}}
 else AU.ambTick=6+Math.random()*6;
 updateSpatialLoops(dt);
}