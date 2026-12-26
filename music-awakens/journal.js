'use strict';
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const alertBox=$('#alert'),dialog=$('dialog'),sample=dialog.querySelector('audio');
const desc={
 original:'原版沿用 Suno 原創〈煙火終曲〉，銅管和弦樂帶出第一波煙火。',
 a:'試作 A 用本機管弦樂取樣重奏《1812 序曲》尾聲，加入鐘聲與合成禮砲。',
 b:'試作 B 重新分配弦樂與銅管的音量，加上 Suno 另行生成的鼓與鈸。'
};
let current;
const mmss=t=>'00:'+String(Math.floor(t)).padStart(2,'0');
function message(){alertBox.hidden=false;alertBox.textContent='音訊暫時無法播放，請再試一次。'}
function stop(){current?.pause();sample.pause();alertBox.hidden=true}
for(const deck of all('.deck')){
 const player=new Audio(),toggle=deck.querySelector('.toggle'),canvas=deck.querySelector('canvas'),range=deck.querySelector('input');
 const duration=Number(deck.dataset.len),choices=Array.from(deck.querySelectorAll('.choices button'));
 let file=deck.dataset.file,position=0,raf=0,queued=null;
 player.preload='none';
 function draw(){
  const w=canvas.width,h=canvas.height,c=canvas.getContext('2d'),data=peaks[file];
  if(w<1)return;
  const n=Math.min(data.length,Math.round(w/6)),step=w/n;
  c.clearRect(0,0,w,h);
  c.fillStyle=getComputedStyle(deck).color;
  for(let i=0;i<n;i++){
   const h0=Math.max(4,h*data[Math.floor(i*data.length/n)]*.01);
   c.globalAlpha=i/n<=position/duration?1:.48;
   c.fillRect(Math.round(step*i),(h-h0)/2,Math.max(step*.62,2),h0);
  }
  c.globalAlpha=1;
  c.fillRect(Math.min(w-3,w*position/duration),0,3,h);
 }
 function paint(){
  range.value=position;
  deck.querySelector('.elapsed').textContent=mmss(position);
  draw();
 }
 function tick(){
  if(queued===null&&!player.seeking)position=Math.min(duration,player.currentTime);
  paint();
  if(!player.paused)raf=requestAnimationFrame(tick);
 }
 new ResizeObserver(()=>{
  canvas.width=2*canvas.clientWidth;
  canvas.height=2*canvas.clientHeight;
  draw()
 }).observe(canvas);
 function cue(time){
  position=time;
  if(player.readyState>=1){queued=null;player.currentTime=time}
  else queued=time;
  paint();
 }
 function start(){
  if(current!==player)stop();
  current=player;
  alertBox.hidden=true;
  if(!player.getAttribute('src')){player.src='audio/'+file+'.mp3';queued=position}
  if(position>=duration-.03)cue(0);
  player.play().catch(e=>{if(e.name!=='AbortError')message()});
 }
 function status(playing){
  deck.classList.toggle('playing',playing);
  toggle.setAttribute('aria-label',playing?'暫停':'播放');
  cancelAnimationFrame(raf);
  if(playing)tick();
 }
 player.onloadedmetadata=()=>{if(queued!==null)cue(queued)};
 player.onplay=()=>status(true);
 player.onpause=()=>status(false);
 player.onended=()=>{position=duration;paint();status(false)};
 player.onerror=message;
 toggle.onclick=()=>player.paused?start():player.pause();
 range.oninput=()=>cue(Number(range.value));
 for(const b of choices)b.onclick=()=>{
  if(file!==b.dataset.file){
   const t=position>=duration-.03?0:position;
   player.pause();
   file=b.dataset.file;
   player.src='audio/'+file+'.mp3';
   queued=t;position=t;
   for(const c of choices)c.setAttribute('aria-pressed',String(c===b));
   if(desc[file])$('.selection').textContent=desc[file];
   paint();
  }
  start();
 };
}
const scenes=all('.scene');
let sceneNumber=0;
function showScene(i){
 stop();
 sceneNumber=(i+scenes.length)%scenes.length;
 const a=scenes[sceneNumber];
 $('#large').src=a.href;
 $('#large').alt=a.querySelector('img').alt;
 $('#scene-title').textContent=a.querySelector('time').textContent+'　'+a.querySelector('strong').textContent;
 $('#scene-copy').textContent=a.querySelector('.sceneText').textContent;
 $('#scene-music').textContent=a.dataset.song+' · '+a.dataset.at+' 起';
 $('.browse span').textContent=(sceneNumber+1)+' / '+scenes.length;
 sample.src='audio/'+a.dataset.file+'.mp3';
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
scenes.forEach((a,i)=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||!dialog.showModal)return;
 e.preventDefault();showScene(i)
});
$('.prevScene').onclick=()=>showScene(sceneNumber-1);
$('.nextScene').onclick=()=>showScene(sceneNumber+1);
dialog.onkeydown=e=>{
 if(e.target===sample)return;
 if(e.key==='ArrowLeft')showScene(sceneNumber-1);
 if(e.key==='ArrowRight')showScene(sceneNumber+1)
};
dialog.onclose=()=>sample.pause();
dialog.onclick=e=>{if(e.target===dialog&&e.clientX!==0){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
const rail=$('.rail');
function update(){
 const distance=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 const visible=Number(getComputedStyle(rail).getPropertyValue('--columns'));
 const total=rail.children.length;
 const first=1+Math.max(0,Math.min(total-visible,Math.round(rail.scrollLeft/distance)));
 const label=(visible===1?first:first+'–'+(first+visible-1))+' / '+total;
 if($('.count').textContent!==label)$('.count').textContent=label;
 $('.meter div').style.transform='scaleX('+Math.min(1,(rail.scrollLeft+rail.clientWidth)/rail.scrollWidth)+')';
 $('.back').disabled=rail.scrollLeft<=2;
 $('.forth').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
}
function step(dir){
 const distance=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 rail.scrollBy({left:distance*dir,behavior:quiet.matches?'instant':'smooth'});
}
$('.back').onclick=()=>step(-1);$('.forth').onclick=()=>step(1);
rail.onscroll=update;
new ResizeObserver(update).observe(rail);
update();
all('.live,.watch').forEach(a=>a.addEventListener('click',stop));
if(!quiet.matches && 'IntersectionObserver' in window){
 const show=new IntersectionObserver(entries=>{
  let delay=0;
  for(const entry of entries)if(entry.isIntersecting){
   const item=entry.target;
   item.style.animationDelay=delay+'ms';
   item.classList.add('enter');
   delay=Math.min(delay+65,195);
   show.unobserve(item);
  }
 },{rootMargin:'0px 0px 60px 0px'});
 all('.split>*,.facts div,.scene,.rail article,.railhead,.folder h3,.leaf>div,.decision>*,.post>div').forEach(item=>show.observe(item));
}
