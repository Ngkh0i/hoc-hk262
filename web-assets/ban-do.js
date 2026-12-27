
const all=t=>Array.from(document.querySelectorAll(t)),chap=all('article'),courses=all('.course'),nav=all('[data-nav]'),q=document.querySelector('#q'),reset=document.querySelector('#reset'),stat=document.querySelector('.result');
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\s+/g,' ').trim();
const clean=chap.map(e=>norm(e.dataset.index));
function run(){
 const phrase=norm(q.value),tight=phrase.length>0&&clean.some(x=>x.includes(phrase));
 const key=phrase.split(' ').filter(Boolean);
 let found=0;
 chap.forEach((a,i)=>{a.hidden=!(tight?clean[i].includes(phrase):key.every(w=>clean[i].includes(w)));if(!a.hidden)found++});
 courses.forEach((s,i)=>{nav[i+1].hidden=s.hidden=!s.querySelector('article:not([hidden])')});
 stat.textContent=found?'Đang hiện '+found+' trong '+chap.length+' chương.':'Chưa tìm thấy chương phù hợp. Hãy nhập ít từ hơn.';
 track()
}
function track(){
 let active='tong';
 for(const part of courses)if(!part.hidden && part.getBoundingClientRect().top<window.innerHeight*.33)active=part.id;
 for(const a of nav)if(a.dataset.nav===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
}
let frame=0;
window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;track()})},{passive:true});
q.oninput=run;reset.onclick=()=>{q.value='';run();q.focus()};run();
