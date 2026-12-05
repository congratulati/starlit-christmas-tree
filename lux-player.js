(()=>{const v=document.querySelector('video'),play=document.querySelector('.cover-play'),shade=document.querySelector('.shade'),sound=document.querySelector('.sound'), replay=document.querySelector('.replay'), share=document.querySelector('.share');if(!v)return;
let state=false,vp=()=>{shade.hidden=true;v.controls=true;return v.play().catch(()=>{v.controls=true;shade.hidden=false;});};v.muted=true;
v.addEventListener('playing',()=>{state=true;shade.hidden=true;v.controls=true;});v.addEventListener('ended',()=>{play.textContent='再看一次';shade.hidden=false;});
play.addEventListener('click',()=>{if(v.ended)v.currentTime=0;vp();});
replay.addEventListener('click',()=>{v.currentTime=0;vp();});
sound.addEventListener('click',()=>{const on=v.muted;v.muted=!on;sound.setAttribute('aria-pressed',String(on));sound.textContent=on?'关闭声音':'开启声音';if(v.paused){if(v.ended)v.currentTime=0;vp();}});
share.addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:document.title,url:location.href});return;}if(navigator.clipboard){await navigator.clipboard.writeText(location.href);share.textContent='链接已复制';return;}}catch(e){if(e.name==='AbortError')return;}share.textContent='请用右上角转发';});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){vp();}else{v.autoplay=false;v.pause();shade.hidden=false;}
setTimeout(()=>{if(!state&&v.paused)shade.hidden=false;},950);
})();
