(() => {
const {mode,color,number}=document.body.dataset, picture=document.querySelector('.scene'), canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d'), note=document.querySelector('.note'), button=document.querySelector('.action');
const motion=matchMedia('(prefers-reduced-motion: reduce)'), rand=(a,b)=>a+Math.random()*(b-a); let w=1,h=1,scale=1, sparks=[], waves=[], ribbons=[], snow=[], wind=0,t=0,active=0,drawing=false,last=0,spot=[0,0];
const outside=!['03','04','05','11','12','15','16','17','19','21','25','27','30'].includes(number);
function resize(){const b=picture.getBoundingClientRect();w=Math.round(b.width)||1;h=Math.round(b.height)||1;scale=Math.min(devicePixelRatio||1,1.8); canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);ctx.setTransform(scale,0,0,scale,0,0);
snow=Array.from({length:outside?96:36},()=>[rand(0,w),rand(0,h),rand(.5,2.4),rand(10,37),rand(0,6.28)]);}
if('ResizeObserver' in window)new ResizeObserver(resize).observe(picture);else window.addEventListener?.('resize',resize);resize();
function glow(x,y,r,c,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function star(x,y,r){ctx.beginPath();ctx.moveTo(x-r,y);ctx.quadraticCurveTo(x,y-r*.18,x,y-r*1.5);ctx.quadraticCurveTo(x+r*.12,y,x+r,y);ctx.quadraticCurveTo(x+r*.12,y,x,y+r*1.5);ctx.quadraticCurveTo(x,y+r*.12,x-r,y);ctx.fill();}
function burst(x,y,type,n=26){for(let k=0;k<n;k++){let a=rand(0,7),v=rand(12,118);sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d:rand(.65,2.2),r:rand(1.2,4.6),type,j:rand(0,7)});} if(sparks.length>250)sparks.splice(0,sparks.length-250);}
let audio;
function bell(){try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});const at=audio.currentTime;[523.25,659.25,783.99].forEach((f,k)=>{let o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;o.connect(g);g.connect(audio.destination);let s=at+k*.13;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.048,s+.02);g.gain.exponentialRampToValueAtTime(.0002,s+.74);o.start(s);o.stop(s+.77);});}catch{}}
function engage(x,y,user=true){spot=[x,y]; active=1;note.classList.add('show');button.setAttribute('aria-pressed','true'); if(motion.matches){if(mode==='chime'&&user)bell();return;}
switch(mode){
case 'aurora': case 'beacon': break;
case 'curtain': burst(w*.50,h*.24,'spark',14);break;
case 'letter': burst(w*.5,h*.73,'spark',22);break;
case 'ink': ribbons.push([x,y,t,true]);burst(x,y,'spark',8);break;
case 'ripple': waves.push({x,y:Math.max(h*.58,y),d:1});break;
case 'mirror': waves.push({x,y,d:1}); waves.push({x:w-x,y,d:1});burst(w-x,y,'spark');break;
case 'mist':burst(x,y,'mist',18);break;
case 'ember':burst(x,y,'ember',43);break;
case 'petal':burst(x,y,'petal',32);break;
case 'frost':wind=(x<w*.5?1:-1)*2.5;burst(x,y,'frost',46);break;
case 'lantern':burst(x,y,'lantern',12);break;
case 'firework':burst(x,Math.min(y,h*.43),'spark',58);waves.push({x,y:Math.min(y,h*.43),d:1});break;
case 'candy':burst(x,y,'candy',34);break;
case 'chime':if(user)bell(); waves.push({x,y,d:1});burst(x,y,'spark',38);break;}
}
function point(e){let b=picture.getBoundingClientRect();return [Math.max(0,Math.min(w,e.clientX-b.left)),Math.max(0,Math.min(h,e.clientY-b.top))];}
picture.addEventListener('pointerdown',e=>{if(e.target!==canvas)return;drawing=true; let [x,y]=point(e);engage(x,y); try{canvas.setPointerCapture(e.pointerId);}catch{}});
picture.addEventListener('pointermove',e=>{if(!drawing||motion.matches)return;let [x,y]=point(e);spot=[x,y];if(mode==='aurora'||mode==='beacon')active=1;
if(t-last>.045){last=t;if(mode==='ink'){ribbons.push([x,y,t]);if(ribbons.length>90)ribbons.shift();}if(mode==='frost'){wind=(e.movementX>=0?1:-1)*2;burst(x,y,'frost',4);}if(mode==='mist')burst(x,y,'mist',2);}});
['pointerup','pointercancel','lostpointercapture'].forEach(k=>picture.addEventListener(k,()=>{drawing=false;}));
button.addEventListener('click',()=>engage(w*(mode==='ember'?.65:.50),h*(mode==='firework'?.25:mode==='ripple'?.75:.52)));
let lp=0;
function frame(ms){requestAnimationFrame(frame);if(document.hidden||motion.matches||!w||!h){lp=0;return;}const dt=Math.min((ms-(lp||ms))/1000,.034);lp=ms;t+=dt;active=Math.max(0,active-dt*(drawing?.03:.20)); wind*=Math.pow(.44,dt);
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='source-over';
snow.forEach(([x,y,r,v,a],i)=>{x=(x+(Math.sin(t*.6+a)*8+wind*42)*dt+w)%w;y=(y+v*dt)%h;snow[i][0]=x;snow[i][1]=y;const alp=(outside?.62:.26)*(r/2.4);ctx.globalAlpha=alp;ctx.fillStyle=outside?'#eef6ff':color;ctx.beginPath();ctx.arc(x,y,outside?r:r*.65,0,7);ctx.fill();});
if(active>0){let [x,y]=spot;ctx.globalCompositeOperation='screen';if(mode==='aurora'){
for(let i=0;i<7;i++){ctx.globalAlpha=.021*active;ctx.strokeStyle=color;ctx.lineWidth=11+i*4;ctx.beginPath();for(let j=0;j<=32;j++){let xx=(j/32)*w,yy=h*.30+Math.sin(j*.20+t*.65+x/w*2)*h*.078+Math.sin(j*.32+y/h*3)*h*.030; if(j===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);}ctx.stroke();}}
if(mode==='beacon'){const ang=(x/w-.5)*2.5+t*.24,px=w*.55,py=h*.29,dist=h*.7;const grad=ctx.createRadialGradient(px,py,0,px,py,dist);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');for(let k=0;k<8;k++){ctx.globalAlpha=.072*active;ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(px,py);[-1,1].forEach(s=>ctx.lineTo(px+Math.cos(ang+s*(.09+k*.018))*dist,py+Math.sin(ang+s*(.09+k*.018))*dist));ctx.fill();}}
if(mode==='curtain'){const g=ctx.createRadialGradient(w*.5,h*.43,w*.08,w*.5,h*.43,w*.72);g.addColorStop(0,'transparent');g.addColorStop(1,'#000d');ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.85*active;ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='screen';glow(w*.5,h*.4,w*.45,color,active*.12);const band=Math.min(w*.35,Math.max(0,active-.72)*w*1.2);for(const side of [0,1]){const left=side?w-band:0;const vg=ctx.createLinearGradient(left,0,left+Math.max(1,band),0);vg.addColorStop(0,'#380412');vg.addColorStop(.5,'#8e2435');vg.addColorStop(1,'#2c0714');ctx.globalCompositeOperation='source-over';ctx.globalAlpha=active*.68;ctx.fillStyle=vg;ctx.beginPath();ctx.moveTo(side?w:0,0);ctx.lineTo(side?w-band:band,0);ctx.quadraticCurveTo(side?w-band*.48:band*.48,h*.48,side?w-band*.68:band*.68,h);ctx.lineTo(side?w:0,h);ctx.fill();}}
if(mode==='letter'||mode==='lantern')glow(x,y,w*.39,color,active*.14);
}
ctx.globalCompositeOperation='screen';
waves=waves.filter(p=>(p.d-=dt*.65)>0); for(let p of waves){const r=(1-p.d)*w*.7+5;ctx.strokeStyle=color;for(let i=0;i<3;i++){ctx.globalAlpha=p.d*.33;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(p.x,p.y,r*(1+i*.2),r*(mode==='ripple'?.29:.89)*(1+i*.2),0,0,7);ctx.stroke();}}
sparks=sparks.filter(p=>(p.d-=dt)>0);
for(let p of sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;const up=['ember','lantern','mist'].includes(p.type);p.vy+=(up?-35:31)*dt;p.vx*=Math.pow(.50,dt);p.vy*=Math.pow(.68,dt);const a=Math.min(.82,p.d*.7);
if(p.type==='mist'){glow(p.x,p.y,30+p.r*13,color,a*.10);continue;}ctx.globalAlpha=a;ctx.fillStyle=color;
if(p.type==='lantern'){glow(p.x,p.y,p.r*5+7,color,a*.64);ctx.globalAlpha=a;ctx.fillStyle='#fff1ba';ctx.fillRect(p.x-p.r*.65,p.y-p.r,p.r*1.30,p.r*1.75);}
else if(p.type==='spark'||p.type==='ember'){glow(p.x,p.y,p.r*3,color,a*.6);ctx.globalAlpha=a;ctx.fillStyle='#fff8e1';star(p.x,p.y,p.r);}
else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.j+t*1.9);if(p.type==='candy')ctx.fillRect(-p.r,-p.r*.35,p.r*2,p.r*.7);else{ctx.beginPath();ctx.ellipse(0,0,p.r,p.r*(p.type==='petal'?.55:.8),0,0,7);ctx.fill();}ctx.restore();}}
ribbons=ribbons.filter(p=>t-p[2]<2.2);
for(let i=0;i<ribbons.length;i++){const p=ribbons[i],q=ribbons[i-1];ctx.globalAlpha=.75*(1-(t-p[2])/2.2);ctx.strokeStyle=color;ctx.fillStyle='#fff6db';if(q&&!p[3]){ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();}if(i%3===0)star(p[0],p[1],2);}
ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
requestAnimationFrame(frame);
document.querySelector('.share').addEventListener('click',async e=>{let el=e.currentTarget;try{if(navigator.share){await navigator.share({title:document.title,url:location.href});return;}await navigator.clipboard.writeText(location.href);el.textContent='已复制';setTimeout(()=>el.textContent='分享',1800);}catch(err){if(err.name!=='AbortError'){try{await navigator.clipboard.writeText(location.href);el.textContent='已复制';}catch{el.textContent='请从菜单转发';}}}});
})();
