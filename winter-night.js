'use strict';
const WN=(()=>{
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
function random(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);}
function makeModel(type,style,seed){
 const R=random(seed*929+23), n=(a,b)=>a+(b-a)*R(), particles=[],rails=[],items=[];
 const p=(x,y,z,b=.42,r=1,layer=0)=>particles.push({x,y,z,b,r,layer,k:R()});
 const item=(x,y,z,size,kind=style,a=0,step=0)=>items.push({x,y,z,size,kind,a,step,k:R()});
 const line=(arr,w=1,b=.5,kind='base')=>rails.push({arr,w,b,kind,k:R()});
 const ring=(y,r,z0=0)=>Array.from({length:109},(_,i)=>{let a=i*TAU/108;return [r*cos(a),y,r*sin(a)*.8+z0]});
 const peel=(h,a,r,shift=0)=>[shift+r*cos(a),-410*h,r*sin(a)];
 const crown=(h)=>183*(1-h)**.84;
 const dustRail=(ar,num=160,jitter=3,b=.47)=>{for(let i=0;i<num;i++){let pos=n(0,ar.length-1.01),k=Math.floor(pos),t=pos-k,A=ar[k],B=ar[k+1];p(A[0]+(B[0]-A[0])*t+n(-jitter,jitter),A[1]+(B[1]-A[1])*t+n(-jitter,jitter),A[2]+(B[2]-A[2])*t+n(-jitter,jitter),b*n(.7,1.5),n(.45,1.56));}};
 const bands=(amount,fn)=>{for(let i=0;i<amount;i++)fn(i/(amount-1),i);}
 switch(type){
 case 'spiral':
  for(let i=0;i<4300;i++){let h=1-R()**1.18,a=n(0,TAU),r=crown(h)*n(.6,1.03)*(.86+.13*cos(h*7.7*TAU));p(...peel(h,a,r),n(.19,.88),n(.45,2.4));}
  bands(3,(g,j)=>{let a=Array.from({length:440},(_,i)=>{let h=i/439;return peel(h,h*TAU*(4.9+j*.22)+j*2.2,crown(h)*(1.04+j*.025));});line(a,1.5,.65);dustRail(a,610,2.1,.61);});break;
 case 'needles':
  for(let i=0;i<3410;i++){let h=1-R()**1.2,a=n(0,TAU),r=crown(h)*n(.46,1.02)*(.60+.40*(h*9.6%1));let q=peel(h,a,r);p(...q,n(.16,.60),n(.55,1.8),i%6===0?1:0);if(i%87===0)item(...q,n(7,17),style,a,i%6);}
  bands(10,(h,i)=>{if(i===9)return;for(let j=0;j<7;j++){const a=j*TAU/7+h*2.1,q=peel(h,a,crown(h)*1.03);line([[0,-410*h-33,0],q,[q[0]*1.08,q[1]+8,q[2]*1.08]],n(2.1,5),.51,'struct');if(j%2===0)item(q[0],q[1]-18,q[2],n(17,30),'facets',a,i);}});break;
 case 'garlands':
  bands(12,(h,i)=>{if(i===11)return;const r=crown(h)*.99,y=-408*h-13;let a=ring(y,r);a=a.map(([x,y,z],j)=>[x,y+17*Math.abs(sin(j*.14)),z]);line(a,2.8,.55);dustRail(a,190,3);
   for(let j=0;j<14-i;j++){let v=j*TAU/(14-i)+i*.29,q=peel(h,v,r*.98);item(q[0],q[1]+15,q[2],n(4,10),'pearls',v,i);if(j%3===0){line([[q[0],q[1],q[2]],[q[0],q[1]+34,q[2]]],.55,.62);item(q[0],q[1]+36,q[2],n(8,13),'facets',v,i);}}});break;
 case 'ribbon':
  bands(6,(g,j)=>{const a=Array.from({length:253},(_,i)=>{let h=i/252,t=h*TAU*(3.7+.1*j)+j*.9;return peel(h,t,crown(h)*(1.03+.04*sin(7*h+j)),13*sin(h*5));});line(a,4.2+j*1.15,.30+j*.055,'silk');if(j%2===0)dustRail(a,530,3.5,.56);});break;
 case 'wire':
  bands(9,(h,i)=>{if(i===8)return;let r=crown(h),y=-409*h;let a=[];for(let k=0;k<6;k++){let t=k*TAU/5+i*.37;const q=[r*cos(t),y-13*sin(k*2),r*sin(t)];a.push(q);item(...q,5,'tubes',t,i);}line(a,4.5,.64,'neon');dustRail(a,196,3);if(i%2===0)line([[0,y-47,0],a[0],a[2],a[4],[0,y-47,0]],2,.45,'neon');});break;
 case 'weeping':
 case 'branches':
 case 'ink':
 case 'coral':
 case 'vine': {
  const ink=type==='ink',weeping=type==='weeping',coral=type==='coral',vine=type==='vine';let arms=coral?9:vine?11:7;
  const trunk=Array.from({length:27},(_,i)=>{let h=i/26;return [sin(h*4.0)*(ink?66:weeping?43:19),-405*h,5*cos(h*4)];});line(trunk,ink?15:8,.68,'struct');
  const bud=(q,i)=>{if(ink){for(let j=0;j<30;j++)p(q[0]+n(-38,38),q[1]+n(-16,16),q[2]+n(-20,20),n(.30,.72),n(.7,2.0),j%4===0?1:0);}else if(weeping){line([q,[q[0],q[1]+19,q[2]]],1,.65);item(q[0],q[1]+22,q[2],n(9,16),'lamps',0,i);}else item(...q,coral?n(3,8):n(7,16),style,n(-2,2),i);};
  for(let i=0;i<arms;i++){let h=(i+1)/(arms+1),sgn=i%2===0?-1:1,rr=crown(h)*(1.1+(weeping?.27:.07)*sin(i*7));const [cx,cy,cz]=trunk[Math.round(h*26)];let ar=Array.from({length:26},(_,j)=>{let k=j/25;return [cx+sgn*rr*k,cy-(22+rr*.39)*sin(k*1.28)+(weeping?44*k*k:0),cz+sin(i*3)*rr*k*.63];});
    line(ar,ink?5+(1-h)*5:coral?5.7:4.7,.70,'struct');if(!ink)dustRail(ar,70,5,.31);
    for(let j=0;j<6;j++){const [x,y,z]=ar[5+j*4];let q=[x+sgn*n(11,35),y+n(-32,-6),z+n(-29,29)];line([[x,y,z],[q[0]-.35*sgn*12,q[1]+7,q[2]],q],2,.61,'struct');bud(q,i);if(coral||vine){let m=[q[0]+n(-22,25),q[1]-n(12,31),q[2]+n(-21,21)];line([q,m],1.35,.57,'struct');bud(m,i);}}
  }break;}
 case 'constellation':
  let last=[];bands(10,(g,i)=>{let h=1-g,r=crown(h);let row=Array.from({length:i+1},(_,j)=>[i?(j/i-.5)*2*r+n(-12,12):0,-408*h+n(-9,9),n(-38,38)]);row.forEach((q,j)=>{item(...q,n(4,10),'stars',0,i);if(j)line([row[j-1],q],.72,.38,'link');if(last.length)line([last[Math.min(j,last.length-1)],q],.8,.46,'link');});last=row;});break;
 case 'jelly':
  bands(6,(h,i)=>{const y=-394*h,r=42+149*(1-h);let a=ring(y,r);line(a,2,.58,'silk');dustRail(a,290,4,.58);
   for(let j=0;j<17;j++){let z=j*TAU/17,ar=Array.from({length:45},(_,k)=>{const q=k/44;return [r*cos(z)*(1-q)+sin(q*5+z)*6,y-27*sin(q*Math.PI)+45*q,r*sin(z)*(1-q)];});dustRail(ar,60,2,.43);
   if(j%2===0)line(Array.from({length:18},(_,k)=>[r*cos(z)+sin(k*.43+z)*8,y+k*4.5,r*sin(z)+cos(k*.28)*10]),.93,.37);}});break;
 case 'tiers':case 'discs':case 'ruffles':case 'rail':
  bands(type==='ruffles'?14:10,(h,i)=>{if(h>.99)return;let r=crown(h)*(.91+.15*cos(i*1.7)),y=-402*h;let ar=ring(y,r);
   if(type==='ruffles')ar=ar.map(([x,y,z],j)=>[x*(1+.17*cos(j*.41)),y+13*sin(j*.4+i),z]);if(type==='rail')ar=ar.map(([x,y,z],j)=>[x,y-j*.37,z]);
   line(ar,type==='ruffles'?6:type==='discs'?4:2.3,.6,type==='ruffles'?'silk':'base');dustRail(ar,160,2.75,.57);
   if(type==='discs'){line(ring(y-5,r*.75),1.6,.43);line(ring(y+3,r*.56),.9,.54);item(0,y,0,10,'discs',0,i);}
   if(type==='tiers'||type==='rail'){for(let j=0;j<8-i*.55;j++){let a=j*TAU/(8-i*.55)+i*.32;item(r*.88*cos(a),y-15+(type==='rail'?-j*3:0),r*.73*sin(a),type==='tiers'?n(10,19):n(10,15),type==='tiers'?'cookies':'tracks',a,i);}}
  });break;
 case 'books':
  bands(17,(h,i)=>{let x=18*sin(i*7.6),len=350*(1-h)**.87+31,y=1-395*h;item(x,y,8*sin(i*.8),len,'books',sin(i*2)*.13,i);for(let k=0;k<44;k++)p(x+n(-len*.49,len*.49),y+n(-8,3),n(20,29),n(.15,.62),n(.45,1.2));});break;
 case 'stems':
  for(let i=0;i<28;i++){let h= i/29,r=crown(h),a=n(0,TAU),q=peel(h,a,r*n(.26,.91));item(...q,n(14,34)*(1-h*.45),'mushrooms',a,i);dustRail([[q[0],q[1]+13,q[2]],[q[0]+15*sin(a),q[1]-46,q[2]+6],[q[0]+32*cos(a),q[1]-92,q[2]+36]],55,14,.41);}break;
 case 'chevron':
  bands(10,(h,i)=>{if(i===9)return;let r=crown(h),y=-394*h;for(let j=0;j<4;j++){let a=j*TAU/4+.76;let tri1=[[r*cos(a-.61),y+11,r*sin(a-.61)],[0,y-63,0],[r*cos(a+.61),y+10,r*sin(a+.61)]];line(tri1,8.2,.69,'neon');line(tri1.map(q=>[q[0]*.9,q[1]+13,q[2]*.9]),1.1,.65);dustRail(tri1,100,2.8,.53);}});
  break;
 case 'shards':case 'kintsugi':
  bands(9,(h,i)=>{if(i===8)return;let r=crown(h),y=-398*h;for(let j=0;j<5;j++){let a=j*TAU/5+i*.23,q=peel(h,a,r*.8);item(...q,20+r*.19,style,a,i);const q2=peel(h+.10,a+.48,r*.46);const ar=[q,[q[0]*.76,y-14,q[2]*.86],[q2[0]+5,q2[1]+9,q2[2]-6],q2];line(ar,type==='kintsugi'?2.1:.8,.58,type==='kintsugi'?'seam':'base');dustRail(ar,58,2.0,.52);}});break;
 case 'rocket':
  bands(13,(h,i)=>{let r=h<.23?140-h*230:h>.70?(1-h)*207:60;let y=-401*h;line(ring(y,r),i%2?2.6:1,.58,'neon');dustRail(ring(y,r),141,2.1,.63);});
  for(let j=0;j<6;j++){let a=j*TAU/6;line([[43*cos(a),-253,43*sin(a)],[68*cos(a),-180,68*sin(a)],[148*cos(a),-53,148*sin(a)],[132*cos(a),6,132*sin(a)]],3.2,.76,'neon');}
  for(let j=0;j<590;j++){let y=n(-8,96),r=50*(1-y/115),a=n(0,TAU);p(r*cos(a),y,r*sin(a),n(.21,.81),n(.5,3));}break;
 case 'blocks':case 'hex':case 'cards':case 'suspended':
  bands(9,(h,i)=>{let k=9-i,r=crown(h),y=-396*h;for(let j=0;j<k;j++){let x=k===1?0:(j/(k-1)-.5)*2*r;if(type==='suspended'){x=(k===1?0:Math.cos(j*Math.PI/(k-1))*r*.89);y=-390*h+(k===1?0:14*sin(j*Math.PI/(k-1)));}
   const z=15*sin(j*9+i),sz=type==='cards'?30+i: type==='suspended'?13+i*.75:22+i*.41;
   item(x,y,z,sz,style, type==='cards'?(j-(k-1)*.5)*.17+sin(i)*.2:0,i);
   for(let u=0;u<23;u++)p(x+n(-sz*.76,sz*.76),y+n(-sz*.77,sz*.7),z+15,n(.22,.66),n(.55,1.5));
   if(type==='suspended')line([[x,y-28,z],[x,y-6,z]],.8,.62);
  }});break;
 case 'fan':
  for(let j=0;j<25;j++){const a=j/24*Math.PI+.075,r=290-(1-sin(a))*48, x=cos(a)*r,y=-110-sin(a)*r,z=sin(j)*38,ar=Array.from({length:47},(_,k)=>{let s=k/46;return [x*s*s,y*s,z*s];});
   line(ar,5,.47,'silk');dustRail(ar,170,4,.55);item(x,y,z,22,'feathers',a-Math.PI/2,j);}break;
 case 'globe':
  for(let i=0;i<1900;i++){let h=1-R()**1.2,a=n(0,TAU),r=149*(1-h)*n(.42,1);p(...peel(h*.84,a,r),n(.22,.70),n(.45,2.1),i%5===0?1:0);}
  for(let i=0;i<13;i++)line(ring(-22+i*2.9,154-i*.74),1,.27);break;
 case 'bursts':{
  let pos=[[0,-406,0],[9,-335,15],[-52,-265,13],[39,-268,-9],[-97,-189,18],[4,-191,-27],[102,-169,13],[-152,-58,21],[-47,-73,19],[62,-78,-16],[151,-39,16]];
  pos.forEach(([x,y,z],i)=>{const rr=27+i*5.5;for(let j=0;j<38;j++){let a=j*TAU/38,rr2=rr*n(.49,1),q=[x+cos(a)*rr2,y+sin(a)*rr2,z+n(-39,27)];const a0=[x+cos(a)*8,y+sin(a)*8,z];const ar=[a0,q];line(ar,.78,.38,'burst');dustRail(ar,12,1.8,.55);}});break;}
 case 'moon':
  bands(9,(h,i)=>{let r=28+crown(h)*.82,y=-405*h;item((i%2?20:-20)*(1-h),y,0,r,'moons',i%2?-.27:.25,i);dustRail(ring(y,r),240,2.2,.38);});
  break;
 default:throw new Error('Unknown scene geometry '+type);
 }
 return {particles,rails,items};
}
return {random,makeModel};
})(); 
(() => {
'use strict';
const pbody=document.body, cfg=JSON.parse(document.querySelector('#scene-data').textContent);
const [id,title,eng,subtitle,cta,district,form,style,action,night,mid,tone,bright]=cfg.data;
const cv=document.querySelector('canvas'),c=cv.getContext('2d',{alpha:false});
const n=cfg.n, seed=n*2873+7003, rnd=WN.random(seed), {particles,rails,items}=WN.makeModel(form,style,n);
const TAU=Math.PI*2, sin=Math.sin, cos=Math.cos, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fogStart=[1,2,4,7,8,13,14,16,17,22,23,24,26,27,29], wet=[1,5,6,8,16,17,26,29].includes(n), land=[4,12,16,17,18,24,25,27,30].includes(n), columns=[2,3,11,13,14,19,21,22,23,28].includes(n);
const rgb=(s)=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)].join(',');
const col=rgb(tone), midRgb=rgb(mid), warm=rgb(bright), clip=(x,a,b)=>Math.max(a,Math.min(b,x));
let W=0,H=0,dpr=1,X=0,Y=0,S=1,bg,bgctx,stamp=0,phase=0,last=0,stop=false,raf=0,spin=0,target=0,power=0,pulseAt=-20,count=0,clickX=.5,clickY=.53,bgDirty=true,flare=false,inkMark=false;
const rand=(a,b)=>a+(b-a)*rnd(), arr=(q,f)=>Array.from({length:q},f);
const snow=arr(168,()=>({x:rnd(),y:rnd(),r:.5+2.9*rnd()**2,v:rand(.014,.108),phase:rand(0,TAU),b:rand(.05,.62),z:rnd()}));
const distant=arr(310,()=>[rnd(),rnd(),rand(.3,1.65),rand(.08,.65),rnd()*7]);
const frost=arr(620,()=>[rnd(),rnd(),rnd(),rnd(),rnd()]);
const blast=arr(140,()=>[rnd(),rand(0,TAU),rand(.15,1),rnd()]);
const lightTypes=['#ff7b92','#ffc089','#fef4ce','#99e4c8','#a8d8ff','#b69bfc','#ff9ddb'];
function rgba(s,a){return 'rgba('+s+','+a+')';}
function E(g,x,y,rx,ry,f){if(rx<=0||ry<=0)return;g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill();}
function P(g,list,f,s=null,w=1){g.beginPath();for(let i=0;i<list.length;i++){let p=list[i];if(i===0)g.moveTo(...p);else g.lineTo(...p);}g.closePath();if(f){g.fillStyle=f;g.fill();}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke();}}
function L(g,ar,color,w){g.beginPath();ar.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=w;g.strokeStyle=color;g.stroke();}
function spr(rgb0){
 const z=document.createElement('canvas');z.width=z.height=88;const k=z.getContext('2d'),f=k.createRadialGradient(44,44,0,44,44,43);
 f.addColorStop(0,rgba(rgb0,.98));f.addColorStop(.10,rgba(rgb0,.90));f.addColorStop(.30,rgba(rgb0,.39));f.addColorStop(.58,rgba(rgb0,.11));f.addColorStop(1,rgba(rgb0,0));k.fillStyle=f;k.fillRect(0,0,88,88);return z;
}
const flash=spr(warm), halo=spr(col), lavender=spr('229,224,254');
function glow(g,s,x,y,r,a){g.globalAlpha=clip(a,0,1);g.drawImage(s,x-r,y-r,r*2,r*2);}
function haze(g,x,y,r,s,a){const z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,rgba(s,a));z.addColorStop(.45,rgba(s,a*.35));z.addColorStop(1,'transparent');g.fillStyle=z;g.fillRect(x-r,y-r,r*2,r*2);}
function star(g,x,y,r,a=.9,hu=bright){g.globalAlpha=clip(a,0,1);P(g,[[x,y-r],[x+r*.13,y-r*.17],[x+r*.74,y],[x+r*.12,y+r*.14],[x,y+r],[x-r*.10,y+r*.14],[x-r*.74,y],[x-r*.13,y-r*.17]],hu);}
function pine(g,x,y,k,co){P(g,[[-.04,-1],[-.13,-.72],[-.09,-.73],[-.27,-.58],[-.18,-.59],[-.38,-.36],[-.29,-.41],[-.52,-.16],[-.40,-.21],[-.59,-.09],[-.08,-.10],[-.08,0],[.08,0],[.08,-.12],[.52,-.09],[.38,-.21],[.51,-.19],[.25,-.40],[.33,-.36],[.15,-.59],[.24,-.55],[.08,-.76],[.12,-.75]].map(([a,b])=>[x+a*k,y+b*k]),co);}
function backdrop(){
 const g=bgctx;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;
 const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,night);q.addColorStop(.71,mid);q.addColorStop(1,night);
 g.fillStyle=q;g.fillRect(0,0,W,H);g.globalAlpha=.28;g.fillStyle='#02040c';g.fillRect(0,0,W,H);g.globalAlpha=1;
 haze(g,X,Y-176*S,Math.max(W*.54,H*.4),midRgb,.72);haze(g,X,Y-74*S,260*S,col,n===5?.34:.22);
 for(const [x,y,r,b,k] of distant){g.globalAlpha=b*.72;E(g,x*W,y*H*.89,r*(n===8?.7:1),r,bright);}g.globalAlpha=1;
 if(n===1||n===7||n===30){
   for(let i=0;i<9;i++){const mod=(i-4)*8*S;g.beginPath();g.moveTo(-25,H*.20+mod);g.bezierCurveTo(W*.24,H*.12+mod,W*.38,H*.42+mod,W*.74,H*.31+mod);g.bezierCurveTo(W*.88,H*.26+mod,W*.9,H*.19+mod,W+35,H*.14+mod);g.lineWidth=(2+i*1.4)*S;g.strokeStyle=rgba(col,.037+i*.006);g.stroke();}
 }
 if([4,17,25,27,30].includes(n)){
   const mx=X+174*S,my=Y-402*S,rr=(n===25?38:n===30?51:31)*S;haze(g,mx,my,156*S,warm,.14);E(g,mx,my,rr,rr, n===25?'#9f635a':bright);
   if(n!==25&&n!==17)E(g,mx+rr*.36,my-rr*.19,rr*.98,rr*.98,mid);
 }
 if(n===4||n===7||n===30){
  for(let j=0;j<5;j++){g.beginPath();g.moveTo(-30,H*(.25+j*.014));g.bezierCurveTo(W*.22,H*.17+j*16,W*.68,H*.22-j*12,W+40,H*.07+j*18);g.strokeStyle=rgba(col,.06+j*.025);g.lineWidth=(1+j*7)*S;g.stroke();}
 }
 if(land||[7,8,22,26,29].includes(n)){
  for(let j=0;j<3;j++){const yy=Y-(110-j*40)*S,co=j===2?night:j===1?rgba(midRgb,.92):rgba(midRgb,.68),p=[[0,H],[0,yy]];
   for(let x=0;x<=W+20;x+=Math.max(13,W/44)){const dx=x/W; p.push([x,yy+S*(35+j*5)*sin(dx*(16+n%6)+j*3)+S*(30+j*9)*sin(dx*(37+n%7)+j*2.2)]);}p.push([W,H]);P(g,p,co);
   if(![8,18,25,26,29,30].includes(n))for(let i=0;i<29;i++){const x=W*((i+.57)/29), y=yy+sin(i*1.53+j*2)*29*S;if(Math.abs(x-X)>90*S)pine(g,x,y,(23+26*j+19*sin(i*7+n))*S,co);}
  }
 }
 if(columns){
  g.save();g.translate(X,Y);g.scale(S,S);
  for(let j=0;j<6;j++){const o=j*36, x=225+o;
   g.beginPath();g.moveTo(-x,27);g.lineTo(-x,-215+j*12);g.bezierCurveTo(-x,-368-j*8,-99,-450-j*7,0,-470-j*5);g.bezierCurveTo(99,-450-j*7,x,-368-j*8,x,-215+j*12);g.lineTo(x,27);g.lineWidth=j%2?1:2.2;g.strokeStyle=rgba(col,.18-j*.016);g.stroke();
  }
  if(n===3||n===19){for(const sign of [-1,1]){const g1=g.createLinearGradient(sign*178,0,sign*438,0);g1.addColorStop(0,'transparent');g1.addColorStop(.5,rgba(col,.28));g1.addColorStop(1,rgba(midRgb,.5));P(g,[[sign*239,-515],[sign*520,-515],[sign*510,100],[sign*218,100],[sign*315,-177]],g1);}}
  if(n===11){
   for(let y=-350;y<50;y+=62){L(g,[[-365,y],[365,y]],rgba(warm,.11),3.4);for(let i=0;i<42;i++){const px=-352+i*17,hh=23+14*sin(i*21+y);if(Math.abs(px)<139)continue;g.fillStyle=rgba(col,.09+(i%7)*.014);g.fillRect(px,y-hh,11,hh);}}
  }
  if(n===14){for(let i=0;i<22;i++){let x=cos(i*TAU/22)*168,y=-270+sin(i*TAU/22)*163;L(g,[[0,-270],[x,y]],rgba(col,.17),1.3);}}
  g.restore();
 }
 if([5,9,10,18,29].includes(n)){
   for(let i=0;i<46;i++){let x=(i+.11*sin(i*23))*W/45,h=(27+Math.abs(sin(i*13.8+n))*65)*S,y=Y-h*.69;if(Math.abs(x-X)<89*S)continue;
    g.fillStyle=n===5?'#0d0d26':night;g.fillRect(x-9*S,y,18*S,h);for(let j=0;j<3;j++){g.globalAlpha=.39+.3*sin(i*j*3.87);g.fillStyle=[bright,tone,'#a5c9f1'][i%3];g.fillRect(x-4*S,y+(j+.6)*h/4,2.2*S,3*S);}g.globalAlpha=1;
   }
 }
 if(n===24){
  E(g,X,Y-172*S,218*S,218*S,rgba(col,.09));g.lineWidth=2*S;g.strokeStyle=rgba(warm,.46);g.beginPath();g.arc(X,Y-172*S,218*S,0,TAU);g.stroke();
  const x=X+107*S,y=Y+3*S;E(g,X,Y+54*S,165*S,25*S,rgba(col,.29));
  P(g,[[x-42*S,y],[x+38*S,y],[x+38*S,y-39*S],[x-42*S,y-39*S]],night,tone,1);
  P(g,[[x-50*S,y-38*S],[x-3*S,y-79*S],[x+45*S,y-38*S]],bright,tone,.9*S);
  g.fillStyle='#ffd391';g.fillRect(x-29*S,y-26*S,12*S,14*S);g.fillRect(x+12*S,y-26*S,13*S,14*S);haze(g,x,y-15*S,48*S,'255,195,117',.52);
 }
 g.globalAlpha=1;
 g.save();g.translate(X,Y+20*S);g.scale(1,wet?.16:.28);haze(g,0,0,341*S,col,.36);g.restore();
 if(n===6){g.strokeStyle=rgba(warm,.22);g.lineWidth=2*S;g.beginPath();g.moveTo(0,Y+4*S);g.quadraticCurveTo(W*.14,Y-106*S,W*.36,Y+0*S);g.stroke();}
}
function size(){
 W=Math.max(1,cv.clientWidth);H=Math.max(1,cv.clientHeight);dpr=Math.min(devicePixelRatio||1,1.6);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 const wide=W>H*1.36;S=Math.min(W/(wide?867:483),H/(wide?640:844));X=W*(wide?.652:.5);Y=H*(wide?.76:.73);
 bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;bgctx=bg.getContext('2d',{alpha:false});backdrop();draw();
}
function project(p,axis,mag=1,dy=0){
 const [x,y,z]=p,rx=x*cos(axis)+z*sin(axis),rz=z*cos(axis)-x*sin(axis),f=1/(1-rz/930);
 return [X+rx*S*f*mag,Y+(y+rz*.238+dy)*S*f,f,rz];
}
function stage(age){
 const max=n===16?1.2:2.7, activity=age<max?Math.sin(Math.PI*clip(age/max,0,1))**2:0;
 c.globalCompositeOperation='lighter';
 for(const [x,y,r,a,k] of frost){
   const spin1=x*TAU+phase*(wet?.042:.101)+k*.1,rr=(32+Math.floor(y*10)*23+r*9);
   const p=project([rr*cos(spin1)*1.14,12+5*sin(x*113),rr*sin(spin1)],0),q=(.18+a*.58)*(.66+.34*sin(k*76+phase*1.3));
   c.globalAlpha=q;c.fillStyle=Math.floor(y*9)%2?tone:bright;
   const z=(.55+r*1.25)*S*p[2];c.fillRect(p[0],p[1],z*1.6,Math.max(.55,z*.7));if(k>.988)glow(c,halo,p[0],p[1],8*S,q*.47);
   if(wet&&k>.92){c.globalAlpha=q*.27;c.fillRect(p[0]-7*S,Y+35*S+(p[1]-Y)*.76,16*S,z);}
 }
 glow(c,halo,X,Y+9*S,75*S,.65+activity*.25);c.globalAlpha=1;c.globalCompositeOperation='source-over';
}
function precip(near){
 for(const p of snow){
  if((p.z>.78)!==near)continue;
  const down= n===8||n===26?-1:1, y=((p.y+phase*p.v*down)%1+1)%1*H,x=p.x*W+(13+p.z*22)*sin(p.phase+phase*(.37+p.z));
  c.globalAlpha=p.b*(near?.82:.50);
  if([5,10].includes(n)){L(c,[[x,y],[x-5-p.z*4,y+8+p.z*28]],bright,near?1.25:.6);}
  else if([8,26].includes(n)){c.strokeStyle=bright;c.lineWidth=1;c.beginPath();c.arc(x,y,p.r*(near?1.8:1),0,TAU);c.stroke();}
  else if(n===17){c.save();c.translate(x,y);c.rotate(p.phase+phase*.6);E(c,0,0,p.r*1.6,p.r*.65,tone);c.restore();}
  else{if(near&&p.r>1.8)glow(c,lavender,x,y,p.r*3,p.b*.28);c.globalAlpha=p.b*(near?.74:.63);E(c,x,y,p.r,p.r*.85,bright);}
 }c.globalAlpha=1;
}
function motif(p){
 const {x,y,z,s,kind,k,step,a}=p, hue=lightTypes[(Math.floor(k*7)+Math.floor(count*(action==='prism'?2:0)))%7];
 c.save();c.translate(x,y);c.rotate(a||0);c.globalAlpha=clip(.66+(z||0)*.0018,0,1);
 const dark=rgba(midRgb,.91), tender=rgba(col,.72), line=bright;
 const poly=(q,f,st=line,w=1.12)=>P(c,q.map(([x,y])=>[x*s,y*s]),f,st,Math.max(.6,w*S));
 if(kind==='stars'){star(c,0,0,s,.92);}
 else if(kind==='facets'||kind==='shards'){poly([[0,-1],[-.62,-.23],[-.82,.38],[-.1,.63],[.79,.43],[.64,-.22]],n===14?hue:dark);poly([[0,-1],[-.62,-.23],[-.1,.63]],rgba(warm,.43),tone);poly([[0,-1],[.64,-.22],[.79,.43],[-.1,.63]],tender);poly([[0,-1],[-.62,-.23],[.64,-.22]],rgba(warm,.28),line,.6);}
 else if(kind==='blocks'){poly([[-.85,-.05],[0,-.47],[.85,-.05],[0,.41]],hue);poly([[-.85,-.05],[0,.41],[0,1],[-.85,.53]],dark);poly([[0,.41],[.85,-.05],[.85,.53],[0,1]],tender);E(c,-.32*s,.34*s,.15*s,.15*s,bright);}
 else if(kind==='hex'){poly(arr(6,i=>[cos(i*TAU/6),sin(i*TAU/6)]),tender,tone,1.35);poly(arr(6,i=>[cos(i*TAU/6)*.67,sin(i*TAU/6)*.67]),dark,line,.62);E(c,0,0,.22*s,.22*s,bright);}
 else if(kind==='books'){poly([[-.51,-.047],[.51,-.047],[.51,.047],[-.51,.047]],dark,tone,.72);L(c,[[-s*.47,-s*.026],[s*.47,-s*.023]],line,1.2*S);glow(c,halo,s*.33,0,8*S,.7);}
 else if(kind==='cards'){poly([[-.58,-.77],[.58,-.77],[.58,.77],[-.58,.77]],rgba(warm,.83),line);c.fillStyle=night;c.font=Math.max(7,s*.67)+'px Georgia';c.textAlign='center';c.fillText(step%2?'♥':'♠',0,s*.21);}
 else if(kind==='mushrooms'){L(c,[[0,.94*s],[0,0]],line,Math.max(1,s*.13));c.fillStyle=tender;c.beginPath();c.ellipse(0,0,.97*s,.67*s,0,Math.PI,TAU);c.lineTo(s,0);c.fill();L(c,[[-s,0],[s,0]],line,1.4*S);E(c,-.19*s,-.29*s,.12*s,.10*s,bright);}
 else if(kind==='lamps'||kind==='bells'){L(c,[[0,-1.23*s],[0,-.63*s]],line,1.2*S);if(kind==='lamps'){E(c,0,0,.73*s,.77*s,tone);c.strokeStyle=line;c.lineWidth=1*S;c.beginPath();c.ellipse(0,0,.37*s,.69*s,0,0,TAU);c.stroke();L(c,[[-s*.37,s*.71],[s*.37,s*.71]],line,1.2*S);}else{poly([[-.82,.49],[-.46,.13],[-.35,-.42],[0,-.56],[.35,-.42],[.46,.13],[.82,.49]],tender);E(c,0,s*.51,.77*s,.19*s,dark);E(c,0,s*.63,.15*s,.15*s,line);}}
 else if(kind==='pearls'||kind==='cookies'||kind==='discs'){E(c,0,0,s,kind==='discs'?s*.44:s*.85,kind==='pearls'?bright:tender);c.strokeStyle=line;c.lineWidth=.8*S;c.beginPath();c.ellipse(0,0,s*.77,(kind==='discs'?.29:.61)*s,0,0,TAU);c.stroke();if(kind==='cookies')star(c,0,0,s*.61,.90);}
 else if(kind==='flowers'||kind==='petals'||kind==='feathers'){for(let i=0;i<(kind==='feathers'?4:5);i++){let a0=i*TAU/5;E(c,cos(a0)*s*.47,sin(a0)*s*.47,s*.36,s*.25,i%2?tone:bright);}E(c,0,0,s*.22,s*.18,line);}
 else if(kind==='tracks'){poly([[-.8,-.57],[.81,-.57],[.81,.33],[-.8,.33]],dark,line,.56);E(c,-s*.5,-s*.08,s*.2,s*.16,bright);E(c,s*.41,-s*.08,s*.21,s*.16,bright);}
 else if(kind==='moons'){E(c,0,0,s,s*.75,bright);E(c,s*.24,-s*.26,s*.91,s*.68,night);}
 else {E(c,0,0,s*.44,s*.44,tone);}
 c.restore();
}

function renderTree(age){
 const wave = age<4?Math.sin(Math.PI*clip(age/4,0,1))**2:0,
 exp=['scatter','spores','spin','aurora','shake','bubbles','petals','fan','burst'].includes(action)?wave:0;
 const planar=['constellation','weeping','branches','ink','coral','vine','books','cards','blocks','hex','suspended','fan','moon','bursts'].includes(form);
 const axis=planar?clip(spin,-.44,.44)*.86+.25*sin(phase*.36+n*.41):spin+(n%2===0?-1:1)*phase*(items.length?.058:.146)+n*.35;
 const rise=action==='launch'&&age>1.8&&age<4.4?-Math.min(790,(age-1.8)**2*246):0;
 const advance=(action==='build'||action==='connect'||action==='hive'||action==='bloom'||action==='repair')?(count-1)%10:-1;
 const hue=action==='prism'&&count>0?lightTypes[count%7]:tone;
 c.globalCompositeOperation='lighter';
 for(const r of rails){
   let a=clip(r.b*.58+sin(phase*1.64+r.k*13)**2*.24+wave*.06,0,1);
   if(r.kind==='link'&&advance<0)a*=.76;else if(r.kind==='seam'&&advance>=0)a=clip(a+.3,0,1);
   c.globalAlpha=a;const pp=r.arr.map((f,i)=>{const y=exp*22*sin(i*.18+phase+(f[0]*.01));return project([f[0],f[1]+y,f[2]],axis,1+exp*.29,rise);});
   if(r.kind==='struct'){c.globalCompositeOperation='source-over';L(c,pp,rgba(midRgb,.86),Math.max(1,r.w*S*1.7));c.globalCompositeOperation='lighter';}
   if(['neon','silk','seam'].includes(r.kind)){c.globalAlpha=a*.14;L(c,pp,hue,Math.max(.5,r.w*S*4.1));c.globalAlpha=a*.59;}
   L(c,pp,r.kind==='struct'?hue:r.kind==='seam'?bright:r.kind==='silk'?hue:bright,Math.max(.55,r.w*S*(r.kind==='struct'?.43:1)));
 }
 for(const f of particles){
   const q=exp*(action==='fan'?.32:action==='spin'?.5:1);
   const pp=project([f.x+q*34*sin(f.k*81),f.y+q*43*cos(f.k*63)+sin(phase*(.6+f.k)+f.k*7)*.88,f.z*(1+q*.35)],axis,1+q*.74,rise);
   const flick=(.52+.48*sin(phase*(1.5+f.k*1.7)+f.k*96)**2);
   const sw=action==='build'||action==='bloom'?wave*f.k*.31:0;
   const alpha=clip(f.b*flick*(.84+pp[3]*.00135)+sw,.04,.95);
   c.globalAlpha=alpha;c.fillStyle=f.k>.40?bright:hue;
   const s=Math.max(.57,f.r*S*pp[2]);
   if(f.layer===1){L(c,[[pp[0]-s*2.1,pp[1]-s*.14],[pp[0]+s*1.7,pp[1]+s*2.6]],hue,Math.max(.55,s*.74));}
   else c.fillRect(pp[0],pp[1],s,s*(.75+f.k*.23));
   if((f.k>.982||(n===24&&f.k>.963))&&S>.45)glow(c,f.k>.99?flash:halo,pp[0],pp[1],(5+f.r*4.9)*S*pp[2],alpha*.72);
 }
 const projected=items.map(f=>{
   const swing=(f.kind==='lamps'||f.kind==='bells')?sin(phase*(1.8+wave*3.3)+f.k*8)*(.08+wave*.22):0;
   const pp=project([f.x+exp*(22*sin(f.k*48)),f.y+sin(phase*1.3+f.k*32)*1.1,f.z],axis,1+exp*(action==='fan'?.33:.26),rise);
   return {x:pp[0],y:pp[1],z:pp[3],s:f.size*S*pp[2],kind:f.kind,a:f.a+swing+(f.kind==='moons'&&count>0?(count%8)*.27:0),k:f.k,step:f.step};
 }).sort((a,b)=>a.z-b.z);
 for(const f of projected){const active=advance>=0&&f.step<=advance;
  c.globalCompositeOperation='lighter';glow(c,halo,f.x,f.y,Math.min(70*S,7*S+f.s*(f.kind==='books'?.07:1.2)),((active?.58:.29)+.13*sin(f.k*45+phase*1.8)**2));
  c.globalCompositeOperation='source-over';motif(f);
  if(active){c.globalCompositeOperation='lighter';glow(c,flash,f.x,f.y,Math.min(48*S,7*S+f.s*.47),.32);}
 }
 c.globalCompositeOperation='lighter';
 for(let i=0;i<7;i++){
  const f=particles[(i*576+51)%particles.length];if(!f)break;
  const pulse=.5+.5*sin(phase*(2+i*.1)+i*3.11);if(pulse>.76){const q=project([f.x,f.y,f.z],axis,1+exp*.56,rise);star(c,q[0],q[1],(7+pulse*6)*S,(pulse-.69)*1.7);}
 }
 if(!['branches','coral','vine','ink','bursts','rocket','fan','weeping'].includes(form)){
  const h=form==='globe'?349:415,x=X,y=Y-h*S+rise*S;
  glow(c,halo,x,y,54*S,.68+.09*sin(phase*1.4));glow(c,flash,x,y,19*S,.86);star(c,x,y,(14+2*sin(phase*1.91))*S,.92);
 }
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 if(form==='globe'){
  const gr=c.createLinearGradient(X-220*S,0,X+220*S,0);gr.addColorStop(0,rgba(col,.02));gr.addColorStop(.22,rgba(warm,.46));gr.addColorStop(.4,'transparent');gr.addColorStop(.76,rgba(warm,.41));gr.addColorStop(1,rgba(col,.14));
  c.lineWidth=2.1*S;c.strokeStyle=gr;c.beginPath();c.arc(X,Y-169*S,216*S,0,TAU);c.stroke();
  c.lineWidth=3*S;c.strokeStyle=rgba(warm,.42);c.beginPath();c.arc(X,Y-169*S,199*S,3.48,4.11);c.stroke();
 }
 if(action==='curtain'){
  c.save();c.translate(X,Y);c.scale(S,S);const q=count%2===1?78:0;
  for(const sign of [-1,1]){
    const gg=c.createLinearGradient(sign*(184+q),0,sign*(357+q),0);gg.addColorStop(0,rgba(midRgb,.02));gg.addColorStop(.18,rgba(midRgb,.59));gg.addColorStop(.6,rgba(col,.23));gg.addColorStop(1,rgba(midRgb,.54));
    P(c,[[sign*(188+q),-495],[sign*(558+q),-495],[sign*(506+q),70],[sign*(243+q),70],[sign*(290+q),-132]],gg);
    for(let i=0;i<14;i++){let xx=sign*(218+q+i*12);L(c,[[xx,-493],[xx+sign*i*3,-295],[xx+sign*45,-104],[xx-sign*7,60]],rgba(col,.075+i*.004),1.1);}
  }c.restore();
 }
}
function actFx(age){
 if(age>=4.7||age<0)return;
 const f=clip(1-age/4.7,0,1), x=clickX*W,y=clickY*H;
 c.globalCompositeOperation='lighter';
 if(['ripple','aurora','shake'].includes(action)){for(let i=0;i<5;i++){let p=clip((age-i*.13)/3.0,0,1);if(!p||p>=1)continue;c.globalAlpha=(1-p)*.72;c.strokeStyle=bright;c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,8+240*S*p,(8+180*S*p)*(action==='aurora'?.22:.72),0,0,TAU);c.stroke();}}
 if(action==='spot'){glow(c,flash,X+sin(age*2.5)*186*S,Y-182*S,148*S,.62*f);}
 if(action==='train'){let q=age/3.8*TAU*3.2,r=190*(1-clip(age/4.1,0,.99));let [x,y]=project([r*cos(q),-91*age,r*sin(q)],0);glow(c,flash,x,y,28*S,f);c.fillStyle=tone;c.globalAlpha=f;c.fillRect(x-15*S,y-6*S,32*S,12*S);E(c,x+16*S,y-3*S,4*S,4*S,bright);}
 if(action==='launch'&&age<1.77){
  c.globalAlpha=f;c.fillStyle=bright;c.font=(68*S)+'px Georgia,serif';c.textAlign='center';c.fillText(String(3-Math.floor(age/.6)),X,Y-197*S);
 }
 if(action==='seal'){
  c.globalCompositeOperation='source-over';c.save();c.translate(x,y);c.rotate(-.16);c.globalAlpha=.86*f;c.strokeStyle='#ee8c83';c.strokeRect(-23,-23,46,46);c.font='18px Georgia,serif';c.textAlign='center';c.fillStyle='#ffa493';c.fillText('平安',0,5);c.restore();
 }
 for(let i=0;i<blast.length;i++){
   const [q,a,s,t]=blast[i],rg=(24+q*114)*S*age;
   let dx=rg*cos(a)*s,dy=rg*sin(a)*.87*s;
   if(['candy','petals','rain','snow'].includes(action))dy+=Math.pow(age,1.36)*52*S;
   if(['lantern','spores','bubbles','launch'].includes(action))dy-=age*(34+t*78)*S;
   if(['launch','train','build','music','hive','repair','moon','story','cards','prism','seal'].includes(action)&&i>47)break;
   const px=x+dx,py=y+dy,f2=f*f*(.36+.55*sin(q*55+age*2.7)**2);
   if(action==='lantern'&&i%7===0){glow(c,halo,px,py,13*S,f2);E(c,px,py,4*S,6*S,tone);}
   else if(action==='bubbles'&&i%3===0){c.globalAlpha=f2;c.strokeStyle=bright;c.lineWidth=1;c.beginPath();c.arc(px,py,(2+t*7)*S,0,TAU);c.stroke();}
   else {c.globalAlpha=f2;c.fillStyle=t>.45?bright:tone;c.fillRect(px,py,(.68+q*2.6)*S,(.68+q*2.6)*S);if(q>.95)glow(c,flash,px,py,9*S,f2);}
 }
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
}
function draw(){
 if(!bg)return;
 c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(bg,0,0,W,H);
 if(fogStart.includes(n)){const x=X+sin(phase*.41+n)*167*S;glow(c,halo,x,Y-81*S,180*S,.042+Math.pow(sin(phase*.23),2)*.022);c.globalAlpha=1;}
 precip(false);const age=phase-pulseAt;stage(age);renderTree(age);actFx(age);precip(true);
}
function loop(t){if(stop||reduced){raf=0;return;}if(last)phase+=Math.min(.048,(t-last)/1000);last=t;
 spin+=(target-spin)*.058;target*=.992;draw();raf=requestAnimationFrame(loop);
}
const oldText=['窗边那本书里夹着第一场雪。','最后一封冬信写着：今夜好梦。','一颗星悄悄留在了书页里。','风敲了三下窗户，灯火并没有熄。'];
const verbs={scatter:'星尘散开，又会慢慢聚成树。',prism:'折光现在换成了另一组颜色。',curtain:'帷幕开合，珍珠在里面亮起来。',aurora:'一道淡淡的新极光掠过树梢。',rain:'霓虹忽然亮了，街上的雨还在下。',lantern:'一串暖灯升起来了。',ripple:'水波和光一起向外荡开。',candy:'糖星落进了雪里。',music:'唱针落下，听到一小段和弦。',spores:'孢子正穿过林雾。',spot:'一束暖光扫过了树。',spin:'薄纱展开，再缓缓落回去。',launch:'倒数三声，光塔升空。',petals:'晚风吹下了一阵冬樱。',fan:'羽扇展开又合上了。',bells:'夜风摇响了一串小铃。',shake:'雪球里的雪被摇起来了。',seal:'在夜色里盖了一枚「平安」印。',bubbles:'珍珠泡泡沿着珊瑚升起来了。',train:'列车带着灯火绕树上行。',burst:'你点亮了一束烟花。',moon:'月相向前转了一格。'};
const progressive={connect:'已连亮星座',build:'已点亮雪镇',hive:'蜂巢光传到',bloom:'兰花已亮到',repair:'金线补到'};
let ac=null;
function chime(isBell){try{
 let A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=ac||new A();ac.resume().catch(()=>{});let t0=ac.currentTime+.035;
 (isBell?[523.25,659.25,783.99]:[261.63,329.63,392,523.25]).forEach((hz,i)=>{let t=t0+i*.18,o=ac.createOscillator(),g=ac.createGain();o.type=isBell?'triangle':'sine';o.frequency.value=hz;g.gain.setValueAtTime(.0002,t);g.gain.exponentialRampToValueAtTime(.048,t+.025);g.gain.exponentialRampToValueAtTime(.0002,t+.66);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.70);});
}catch(e){}}
const label=document.querySelector('#live');
function interact(e){count++;if(e?.currentTarget===cv){clickX=clip(e.clientX/W,.05,.95);clickY=clip(e.clientY/H,.08,.88);target=(clickX-.5)*1.4;}else{clickX=X/W;clickY=(Y-212*S)/H;}
 pulseAt=phase;if(action==='music'||action==='bells')chime(action==='bells');
 label.textContent=action==='story'?oldText[(count-1)%oldText.length]:progressive[action]?progressive[action]+'第 '+((count-1)%10+1)+' 段。':verbs[action]||'冬夜回应了你的触碰。';
 if(stop||reduced){phase+=.92;spin+=.19;draw();}
}
cv.addEventListener('pointerdown',interact);
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!reduced)target=(e.clientX/W-.5)*1.12;});
document.querySelector('#interact').addEventListener('click',interact);
document.querySelector('#pause').addEventListener('click',e=>{if(reduced){spin+=.25;draw();return;}stop=!stop;last=0;e.currentTarget.textContent=stop?'继续':'暂停';e.currentTarget.setAttribute('aria-pressed',String(stop));if(!stop&&!raf)raf=requestAnimationFrame(loop);});
document.querySelector('#share').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href});return;}catch(e){if(e.name==='AbortError')return;}}try{await navigator.clipboard.writeText(location.href);label.textContent='链接已复制。';}catch(e){label.textContent='可以从地址栏复制当前网页的网址。';}});
addEventListener('resize',size,{passive:true});document.addEventListener('visibilitychange',()=>{last=0;});
size();
if(!reduced)raf=requestAnimationFrame(loop);else document.querySelector('#pause').textContent='换角度';
})();

