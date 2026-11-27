const pages = ['home','match','pictures','forum','intern'];
function openPage(page){
  if(!pages.includes(page)) page='home';
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  document.querySelectorAll('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>openPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openPage(b.dataset.go)}));
const themeToggle=document.getElementById('themeToggle');
function setTheme(dark){document.body.classList.toggle('dark',dark);themeToggle.innerHTML=dark?'☀ <span>Light</span>':'☾ <span>Dark</span>';localStorage.setItem('jw-theme',dark?'dark':'light');}
setTheme(localStorage.getItem('jw-theme')==='dark');themeToggle.addEventListener('click',()=>setTheme(!document.body.classList.contains('dark')));
document.getElementById('forumLogin').addEventListener('submit',e=>{e.preventDefault();document.getElementById('forumDemo').classList.remove('hidden');document.getElementById('forumDemo').scrollIntoView({behavior:'smooth'});});
document.getElementById('sendReply').addEventListener('click',()=>{const t=document.querySelector('#forumDemo textarea');if(t.value.trim()){const p=document.createElement('p');p.textContent='Demo-Beitrag: '+t.value;document.getElementById('replyOutput').appendChild(p);t.value='';}});
document.getElementById('internLogin').addEventListener('submit',e=>{e.preventDefault();document.getElementById('adminDemo').classList.remove('hidden');document.getElementById('adminDemo').scrollIntoView({behavior:'smooth'});});
document.getElementById('saveText').addEventListener('click',()=>{const value=document.getElementById('editText').value;document.querySelector('.hero-line').innerHTML=value.replace(/\n/g,'<br>');alert('Nur in dieser Vorschau übernommen (nicht dauerhaft gespeichert).');});
document.getElementById('uploadPhotos').addEventListener('change',e=>{const output=document.getElementById('uploadPreview');output.innerHTML='';for(const file of e.target.files){const img=document.createElement('img');img.src=URL.createObjectURL(file);img.alt=file.name;img.style.cssText='width:100%;height:160px;object-fit:cover;border:1px solid var(--line)';output.appendChild(img);}});
