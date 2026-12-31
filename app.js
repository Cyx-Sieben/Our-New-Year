'use strict';
const $=id=>document.getElementById(id);
const config=window.CONFIG||{};
const songs=Array.isArray(config.songs)?config.songs.filter(Boolean):[];
const targetDate=Date.parse('2027-01-01T00:00:00+08:00');
const test=location.hash==='#test';
const target=test?Date.now()+10000:targetDate;
const minute=60000;
const gifts={flower:{icon:'🌷',text:'sent flowers'},pat:{icon:'🐾',text:'sent a pat'},uppies:{icon:'💗',text:'sent uppies'}};
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Navigation
$('menuToggle').addEventListener('click',()=>{let open=$('mainNav').classList.toggle('open');$('menuToggle').setAttribute('aria-expanded',String(open))});
$('mainNav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>$('mainNav').classList.remove('open')));
// The envelope unlocks at midnight in Malaysia on 1 January 2027.
// The #test countdown does not unlock the letter early.
const letterReleaseAt=targetDate;
const letterReady=()=>Date.now()>=letterReleaseAt;
function updateLetterLock(){
 const unlocked=letterReady();
 $('envelope').disabled=!unlocked;
 $('envelope').setAttribute('aria-label',unlocked?'Open your New Year letter':'Letter locked until midnight, 1 January 2027 Malaysia time');
 $('letterLock').hidden=unlocked;
 $('letterHint').textContent=unlocked?($('letterPaper').hidden?'The wait is over. Tap the envelope to open your letter ♡':'A little piece of my heart. ♡'):'Your letter unlocks at midnight, 1 January 2027 (Malaysia time). ♡';
 if(!unlocked){$('letterPaper').hidden=true;$('envelope').setAttribute('aria-expanded','false')}
}
$('envelope').addEventListener('click',()=>{
 if(!letterReady()){updateLetterLock();return}
 const opening=$('letterPaper').hidden;
 $('letterPaper').hidden=!opening;
 $('envelope').setAttribute('aria-expanded',String(opening));
 if(opening){
  $('letterBody').textContent=config.letter||'Our words will live here, when we’re ready to write them. ♡';
  $('letterPaper').scrollIntoView({behavior:reduceMotion?'instant':'smooth',block:'nearest'});
 }
 updateLetterLock();
});
$('closeLetter').addEventListener('click',()=>{$('letterPaper').hidden=true;$('envelope').setAttribute('aria-expanded','false');updateLetterLock()});
updateLetterLock();
setInterval(updateLetterLock,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateLetterLock()});
// Playlist controls: play/pause resumes the same position; Stop rewinds and stops.
let songIndex=0;
const audio=$('audioPlayer');
const fmt=s=>Number.isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'0:00';
const songPath=s=>typeof s==='string'?s:s.src;
const songName=s=>typeof s==='string'?decodeURIComponent(s.split('/').pop()).replace(/\.[^.]+$/,'').replace(/[_-]/g,' '):(s.title||'Our song');
function renderQueue(){
 const list=$('trackList');
 if(!list)return;
 list.replaceChildren();
 songs.forEach((song,i)=>{
  const btn=document.createElement('button');
  btn.type='button';btn.className='track-item'+(i===songIndex?' active':'');
  btn.setAttribute('aria-label',`Play ${songName(song)}`);
  const num=document.createElement('span');num.textContent=String(i+1).padStart(2,'0');
  const title=document.createElement('span');title.textContent=songName(song);
  btn.append(num,title);
  btn.onclick=()=>{songIndex=i;loadSong();playCurrent()};
  list.append(btn);
 });
}
function loadSong(){
 const song=songs[songIndex];
 if(!song){
  $('songTitle').textContent='Your songs will go here';
  $('musicStatus').textContent='Add your MP3 files to the songs folder.';
  audio.removeAttribute('src');audio.load();$('playTrack').textContent='▶';return;
 }
 audio.src=songPath(song);
 audio.load();
 $('songTitle').textContent=songName(song);
 $('musicStatus').textContent=`Track ${songIndex+1} of ${songs.length}`;
 $('currentTime').textContent='0:00';
 $('duration').textContent='0:00';
 $('seek').value='0';
 renderQueue();
}
async function playCurrent(){
 try{await audio.play();$('musicStatus').textContent=`Playing · ${songIndex+1} of ${songs.length}`}
 catch(e){$('musicStatus').textContent='Unable to play this track. Confirm the MP3 is uploaded to GitHub.'}
}
$('playTrack').onclick=()=>{if(!songs.length)return;if(audio.paused)playCurrent();else audio.pause()};
$('stopTrack').onclick=()=>{audio.pause();audio.currentTime=0;$('musicStatus').textContent='Stopped · press Play to start again.'};
function advance(delta){if(!songs.length)return;songIndex=(songIndex+delta+songs.length)%songs.length;loadSong();playCurrent()}
$('prevTrack').onclick=()=>advance(-1);
$('nextTrack').onclick=()=>advance(1);
audio.onended=()=>advance(1);
audio.onplay=()=>{$('playTrack').textContent='Ⅱ';$('playTrack').setAttribute('aria-label','Pause song')};
audio.onpause=()=>{$('playTrack').textContent='▶';$('playTrack').setAttribute('aria-label','Play song')};
audio.ontimeupdate=()=>{$('currentTime').textContent=fmt(audio.currentTime);$('duration').textContent=fmt(audio.duration);$('seek').value=audio.duration?String(audio.currentTime/audio.duration*100):'0'};
audio.onloadedmetadata=()=>{$('duration').textContent=fmt(audio.duration)};
$('seek').oninput=e=>{if(audio.duration)audio.currentTime=Number(e.target.value)/100*audio.duration};
audio.onerror=()=>{$('musicStatus').textContent='Track file missing. Upload the matching MP3 to songs/ in GitHub.'};
loadSong();
// Countdown and lightweight accessible fireworks
function updateCountdown(){const ms=Math.max(0,target-Date.now()),sec=Math.floor(ms/1000);$('days').textContent=String(Math.floor(sec/86400)).padStart(2,'0');$('hours').textContent=String(Math.floor(sec%86400/3600)).padStart(2,'0');$('minutes').textContent=String(Math.floor(sec%3600/60)).padStart(2,'0');$('seconds').textContent=String(sec%60).padStart(2,'0');$('timerMessage').textContent=ms?'Counting every little moment together.':'Happy New Year, my love! ✨';if(!ms&&Date.now()-target<minute&&!reduceMotion&&Math.random()>.6)firework()};updateCountdown();setInterval(updateCountdown,1000);
const canvas=$('fireworks'),ctx=canvas.getContext('2d');let particles=[];function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}resize();window.addEventListener('resize',resize);
function firework(){let x=innerWidth*(.15+Math.random()*.7),y=innerHeight*(.15+Math.random()*.4),colors=['#f66b7a','#fff5bb','#7fc9b8','#fff'];for(let i=0;i<45;i++){let angle=Math.PI*2*i/45,speed=1+Math.random()*3;particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,age:50,color:colors[i%colors.length]})}}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.age-->0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;ctx.globalAlpha=Math.max(0,p.age/50);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,3,3)}ctx.globalAlpha=1;requestAnimationFrame(draw)}draw();
// Firebase Realtime Database; the existing shared room is preserved.
let room=null;let userName='';try{userName=localStorage.getItem('new-year-name')||''}catch{}$('chatName').value=userName;
$('chatName').addEventListener('change',()=>{try{localStorage.setItem('new-year-name',$('chatName').value.trim())}catch{}});
function identity(){const name=$('chatName').value.trim().slice(0,20);if(!name){$('chatName').focus();$('chatStatus').textContent='Enter your name before chatting.';return null}userName=name;try{localStorage.setItem('new-year-name',name)}catch{}return name}
function appendMessage(m){if(!m||typeof m.who!=='string'||typeof m.kind!=='string')return;const empty=$('messages').querySelector('.empty-message');if(empty)empty.remove();const div=document.createElement('div');div.className='message'+(m.who===userName?' own':'');const who=document.createElement('strong');who.textContent=m.who;div.append(who);const txt=document.createElement('span');txt.textContent=gifts[m.kind]?`${gifts[m.kind].icon} ${gifts[m.kind].text}`:String(m.text||'');div.append(txt);$('messages').append(div);$('messages').scrollTop=$('messages').scrollHeight}
function sendMessage(kind,text=''){const who=identity();if(!who)return Promise.reject(new Error('Enter name'));if(!room){$('chatStatus').textContent='Chat unavailable. Check Firebase settings and rules.';return Promise.reject(new Error('Chat unavailable'))}return room.push({who,kind,text,t:Date.now()}).catch(err=>{$('chatStatus').textContent='Not sent: '+err.message;throw err})}
$('chatForm').addEventListener('submit',e=>{e.preventDefault();const t=$('chatText').value.trim();if(!t)return;sendMessage('chat',t).then(()=>$('chatText').value='').catch(()=>{})});
document.querySelectorAll('[data-gift]').forEach(b=>b.addEventListener('click',()=>{const g=b.dataset.gift;sendMessage(g).then(()=>{const burst=$('giftBurst');burst.textContent=gifts[g].icon;burst.style.animation='none';void burst.offsetWidth;burst.style.animation='';$('giftStatus').textContent=`${gifts[g].icon} Sent with love!`}).catch(()=>{$('giftStatus').textContent='Could not send. Check chat connection.'})}));
if(config.firebase?.apiKey&&config.firebase.databaseURL&&config.firebase.projectId&&typeof config.room==='string'&&config.room.length>=20&&window.firebase){try{firebase.initializeApp(config.firebase);const db=firebase.database();room=db.ref('rooms/'+config.room);db.ref('.info/connected').on('value',snap=>{$('chatStatus').textContent=snap.val()?'Connected ♡':'Reconnecting…'});room.limitToLast(100).on('child_added',snap=>appendMessage(snap.val()),err=>$('chatStatus').textContent='Chat blocked: '+err.message)}catch(e){$('chatStatus').textContent='Firebase error: '+e.message}}else $('chatStatus').textContent='Chat requires Firebase configuration.';
