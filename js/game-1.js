
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),ov=document.getElementById('ov');
const T=40,VW=24,VH=15,VR=8,R=Math.round;
const LV=[{n:'County Lockup',F:1,R:2,g:1,rock:0,thr:.85,insp:34,it:1},{n:'Cellblock C',F:2,R:2,g:2,rock:.08,thr:.8,insp:30,it:3},{n:'Warehouse Annex',F:2,R:3,g:2,rock:.12,thr:.75,insp:27,it:5},{n:'Fortress Wing',F:3,R:3,g:3,rock:.16,thr:.7,insp:25,it:8},{n:'Maximum Security',F:3,R:4,g:4,rock:.2,thr:.65,insp:22,it:11}];
const QUOTES=["Aspirants who plan like this don't miss AIIMS. Retry.","Even redox reactions need patience. So does tunnelling.","Caught! Balance one equation as penance.","Rule of tunnels: put the chair BACK."];
let S='intro',lv=0,cfg,W,H,G,ox,xw,ex,hx,g,items=[],guards=[],px,py,mt=0,face=1,shovel=false,gr=null,dig,noise=0,thr=1,insT=0,parts=[],tm=0,toastT=0,toastM='',camX=0,camY=0,digSnd=0,digging=false,ac,props=[],decor=[],cams=[],hid=false,power=true,pwT=0,cave=[],lx=-1,ly=-1,vOn=true,ev=null,evT=10,flk=0,rat=null,vc='#888',scout=0,carry='',TM={w:'#3b3e4a',b:'#262933',l:'255,220,140',s0:'#05071a',s1:'#1c2447',tx:'brick'};
const keys={l:0,r:0,u:0,d:0};
const rnd=(x,y,k)=>{let n=Math.sin(x*127.1+y*311.7+k*74.7)*43758.5453;return n-Math.floor(n)};
