let keyTurned=false;
function turnKey(){
  if(keyTurned)return; keyTurned=true;
  const key=document.getElementById('hotel-key');
  const content=document.getElementById('intro-content');
  const intro=document.getElementById('intro-screen');
  const dL=document.getElementById('dl');
  const dR=document.getElementById('dr');
  const main=document.getElementById('main-site');

  // 1. Turn key
  key.classList.add('turning');
  document.querySelector('.key-lbl').textContent='— Welcome —';

  // 2. Fade out intro text
  setTimeout(()=>{ content.classList.add('fade-content'); }, 400);

  // 3. Reveal door details once text is gone
  setTimeout(()=>{ dL.classList.add('details-visible'); dR.classList.add('details-visible'); }, 850);

  // 4. Doors swing open
  setTimeout(()=>{ dL.classList.add('open'); dR.classList.add('open'); }, 1100);

  // 4. Reveal main site underneath
  setTimeout(()=>{ main.classList.remove('hidden'); main.style.opacity='0'; }, 1400);
  setTimeout(()=>{ main.style.transition='opacity .7s ease'; main.style.opacity='1'; }, 1500);

  // 5. Fade out entire intro screen
  setTimeout(()=>{ intro.style.transition='opacity .7s ease'; intro.style.opacity='0'; }, 2200);
  setTimeout(()=>{ intro.style.display='none'; }, 2900);
}

const readEntries=new Set();
function toggleEntry(el){
  const wasOpen=el.classList.contains('open');
  el.classList.toggle('open');
  if(!wasOpen){ readEntries.add(el); }
  const total=document.querySelectorAll('.reg-entry').length;
  const read=readEntries.size;
  document.getElementById('reg-count').textContent=read+' of '+total+' entries read';
  document.getElementById('reg-fill').style.width=Math.round((read/total)*100)+'%';
}


let currentSlide=0;
function changeSlide(d){
  const s=document.querySelectorAll('.slide');
  s[currentSlide].classList.remove('active');
  currentSlide=(currentSlide+d+s.length)%s.length;
  s[currentSlide].classList.add('active');
  document.getElementById('current-slide').textContent=currentSlide+1;
}

function toggleNav(){document.querySelector('.nav-links').classList.toggle('open');}
document.querySelectorAll('.nav-links a').forEach(l=>l.addEventListener('click',()=>document.querySelector('.nav-links').classList.remove('open')));

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('total-slides').textContent=document.querySelectorAll('.slide').length;
  ['audio_1','audio_2','audio_3'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.addEventListener('ended',()=>document.querySelectorAll('.portrait-frame').forEach(f=>f.classList.remove('playing')));
  });
});

function playAudio(id,el){
  ['audio_1','audio_2','audio_3'].forEach(a=>{if(a!==id)document.getElementById(a).pause();});
  document.querySelectorAll('.portrait-frame').forEach(f=>f.classList.remove('playing'));
  document.getElementById(id).play(); el.classList.add('playing');
}
function pauseAudio(id,el){document.getElementById(id).pause();el.classList.remove('playing');}

function openPDF(p,t){document.getElementById('pdf-frame').src=p;document.getElementById('pdf-modal-title').textContent=t;document.getElementById('pdf-overlay').classList.add('open');}
function closePDF(){document.getElementById('pdf-overlay').classList.remove('open');document.getElementById('pdf-frame').src='';}
