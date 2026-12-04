
(() => {
'use strict';
const root=document.body,art=document.querySelector('.art'),layer=document.querySelector('.effects'),scene=document.querySelector('#scene');
const trigger=document.querySelector('#perform'),status=document.querySelector('#result'),pause=document.querySelector('#pause'),share=document.querySelector('#share');
if(!art||!trigger)return;
const mode=root.dataset.mode, colors=[root.dataset.a,root.dataset.b,'#fff3d6','#fcc3eb','#a6eef0'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let count=0, timers=[], running=false, audio=null;
function msg(s){status.textContent=s;}
function later(fn,ms){timers.push(setTimeout(fn,ms));if(timers.length>20)timers.shift();}
function xy(e){const r=art.getBoundingClientRect();return e&&e.target.closest('.art')?[100*Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),100*Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]:[50,46];}
function piece(x,y,text,p={}){
 const el=document.createElement('span');el.className='piece '+(p.cls||'');el.textContent=text;
 el.style.setProperty('--x',x+'%');el.style.setProperty('--y',y+'%');
 el.style.setProperty('--dx',(p.dx||0)+'px');el.style.setProperty('--dy',(p.dy??-100)+'px');
 el.style.setProperty('--size',(p.size||18)+'px');el.style.setProperty('--piece',p.color||colors[Math.floor(Math.random()*colors.length)]);
 el.style.setProperty('--dur',(p.dur||1800)+'ms');el.style.setProperty('--start',p.start||.6);
 el.style.setProperty('--end',p.end||1.3);if(p.stay)el.dataset.life='stay';
 layer.append(el);if(!p.stay)later(()=>el.remove(),(p.dur||1800)+60);
 while(layer.childElementCount>105)layer.firstElementChild.remove();return el;
}
function scatter(x,y,num,glyphs,gain=1,direction=0,dur=1600){
 const total=reduced?Math.min(9,num):num;
 for(let i=0;i<total;i++){const q=Math.random()*Math.PI*2,velocity=25+Math.random()*120;
  piece(x+(Math.random()-.5)*14,y+(Math.random()-.5)*17,glyphs[i%glyphs.length],{dx:Math.cos(q)*velocity*gain,dy:Math.sin(q)*velocity*.8+direction,dur:dur+i%7*100,size:8+Math.random()*15,stay:reduced});}
}
function flash(cls='celebrate',dur=1800){art.classList.remove(cls);void art.offsetWidth;art.classList.add(cls);if(!reduced)later(()=>art.classList.remove(cls),dur);}
function rows(sel,k){const nodes=[...scene.querySelectorAll(sel)];for(const x of nodes)x.classList.toggle('on',Number(x.dataset.step)<=k);return nodes;}
function tone(freqs,soft=false){
 try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio=audio||new AC();audio.resume().catch(()=>{});
 const t=audio.currentTime+.04;freqs.forEach((f,i)=>{const v=audio.createOscillator(),amp=audio.createGain(),start=t+i*.19;v.type=soft?'sine':'triangle';v.frequency.value=f;amp.gain.setValueAtTime(.0001,start);amp.gain.exponentialRampToValueAtTime(.053,start+.018);amp.gain.exponentialRampToValueAtTime(.0001,start+.60);v.connect(amp);amp.connect(audio.destination);v.start(start);v.stop(start+.66);});}catch(e){}
}
function act(e){
 if(e?.target?.closest('.art') && e.type==='pointerdown' && root.classList.contains('paused'))return;
 if(reduced)layer.replaceChildren();
 const [x,y]=xy(e);count++;
 switch(mode){
 case 'wind':flash();scatter(50,29,27,['✧','·','✦'],1.4,-12);msg('极光换了一个方向。');break;
 case 'prism':scene.style.setProperty('--prism',(count*62%360)+'deg');scatter(50,44,17,['✦','◇','✧'],.83,-40);msg('折光模式 '+(count%6+1)+' / 6');break;
 case 'curtain':art.classList.toggle('curtain-open');scatter(50,43,37,['✧','✦','∙'],1.14,-60);msg(art.classList.contains('curtain-open')?'帷幕拉开，金灯亮了。':'金色帷幕合上了。');break;
 case 'gears':scene.style.setProperty('--gear',(count%4===0?26:16-count%4*4)+'s');scatter(49,52,12,['⚙','·','✦'],.64,-30);msg('发条档位 '+(count%4+1)+' / 4');break;
 case 'flip':flash('celebrate',1600);scatter(50,43,16,['◇','▱'],1,-14);msg('叠纸翻过一面，露出新的折痕。');break;
 case 'launch':for(let j=0;j<9;j++)piece(x+(j-4)*5,y+12,'',{cls:'lamp',dx:(j-4)*14,dy:-115-j*12,dur:2100+j*190,end:.5,stay:reduced});msg('放飞了九盏灯。');break;
 case 'connect':rows('.linkline',((count-1)%9)*5+4);msg('星座进度 '+((count-1)%9+1)+' / 9');break;
 case 'ripple':for(let j=0;j<3;j++)piece(x,y,'',{cls:'ring',dur:1300+j*350,start:.4,end:5+j*2,dy:0,stay:reduced});flash();msg('回声穿过了水母群。');break;
 case 'collect':scatter(50,31,39,['◆','●','✦','♡','▪'],1.15,145,1750);flash();msg('姜饼塔收到了一场糖霜雨。');break;
 case 'sound':tone([261.6,329.6,392,523.2],true);flash();scatter(55,64,16,['♫','♪','✧'],.85,-112);msg('唱片放出了一小段和弦。');break;
 case 'story':msg(['窗边那本书里，夹着第一场雪。','风把秘密吹开，书页没有告密。','邮差留下一颗星，等天亮再取。','壁炉慢慢熄灭，窗外的松树却亮了。','最后一页写着：愿你今夜好梦。'][(count-1)%5]);piece(50,47,'❦',{size:42,dy:-50,stay:reduced});break;
 case 'spores':scatter(50,72,38,['·','✧','●'],1,-185,2500);flash();msg('孢子醒了，正沿着雾向上漂。');break;
 case 'spot':flash('spotlight',2700);msg('追光扫过了黄金树。');break;
 case 'dance':flash('celebrate',2800);scatter(50,54,28,['·','✧','◦'],1.22,-33);msg('芭蕾裙摆转了一圈。');break;
 case 'rocket':if(running){msg('火箭正在发射。');break;}running=true;for(let i=0;i<3;i++)later(()=>{msg('发射倒计时 '+(3-i));piece(50,39,String(3-i),{cls:'big',dur:770,dy:0,stay:false});},i*650);later(()=>{flash('launching',1800);scatter(50,69,46,['·','✦','✧'],1.64,137);msg('升空！圣诞快乐。');later(()=>{running=false;},1850);},1950);break;
 case 'petals':scatter(51,28,44,['❀','✿','·'],1.14,150,2450);msg('冬樱飘落了。');break;
 case 'build':rows('.block',(count-1)%8);piece(50,58,'▨',{size:31,dy:-86,stay:reduced});msg('积木点亮第 '+((count-1)%8+1)+' 层');break;
 case 'cards':{const symbols=['A♥','K♠','Q♦','J♣','★'];rows('.card',(count-1)%8);piece(50,40,symbols[(count-1)%5],{size:38,dy:-76,stay:reduced});msg('你翻到了 '+symbols[(count-1)%5]+'。');break;}
 case 'honey':rows('.honeycell',(count-1)%8);scatter(x,y,12,['⬡','✦'],.65,-35);msg('蜂房亮到了第 '+((count-1)%8+1)+' 圈。');break;
 case 'fan':art.classList.toggle('celebrate');msg(art.classList.contains('celebrate')?'孔雀羽扇展开了。':'孔雀羽扇合拢了。');break;
 case 'bell':tone([523.25,659.25,783.99]);flash('celebrate',2400);scatter(50,46,16,['♪','◦','✧'],1,-75);msg('三声钟响已经送到。');break;
 case 'bloom':rows('.flower',(count*7-1)%35);scatter(x,y,22,['❀','✿','·'],1,-90);msg('夜花沿着藤蔓向上开放。');break;
 case 'shake':flash();scatter(50,48,51,['·','❄','✧'],1.12,-56,2600);msg('雪花在玻璃罩里打转。');break;
 case 'stamp':for(const z of layer.querySelectorAll('.seal'))z.remove();piece(e?.type==='pointerdown'?x:76,e?.type==='pointerdown'?y:81,'平安',{cls:'seal',size:26,stay:true});msg('盖好了「平安」印。');break;
 case 'bubbles':for(let j=0;j<10;j++)piece(x+(j-5)*4,y+20,'◌',{size:14+4*j,dx:Math.sin(j)*40,dy:-70-j*16,dur:1700+j*120,stay:reduced});msg('珍珠小气泡正在上浮。');break;
 case 'train':flash('train-running',4000);piece(29,72,'汽',{size:14,dx:-12,dy:-44,stay:reduced});msg('午夜列车已发车。');break;
 case 'repair':rows('.seam',(count-1)%9);msg('金线已经补到第 '+((count-1)%9+1)+' 段。');break;
 case 'burst':scatter(x,y,54,['✦','·','✧','＊'],1.72,20);msg('这一束烟花是你放的。');break;
 case 'moon':scene.style.setProperty('--prism',(count*30%360)+'deg');{const moons=['◐','◑','◒','◓','○','●'];piece(50,22,moons[(count-1)%6],{size:58,dy:-48,stay:reduced});msg('月相拨到了第 '+((count-1)%6+1)+' 格。');}break;
 default:throw new Error(mode);
 }
}
trigger.addEventListener('click',act);art.addEventListener('pointerdown',act);
pause.addEventListener('click',()=>{const paused=root.classList.toggle('paused');pause.textContent=paused?'继续':'暂停';pause.setAttribute('aria-pressed',String(paused));msg(paused?'动画已暂停。':'动画已继续。');});
share.addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href});return;}catch(e){if(e.name==='AbortError')return;}}try{await navigator.clipboard.writeText(location.href);msg('链接已复制，可以发到微信。');}catch(e){msg('可从浏览器地址栏复制这个网页的链接。');}});
})();

