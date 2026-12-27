'use strict';
(()=>{
 const id=x=>document.getElementById(x),perPage=18;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
 const ext=(u,t,c='')=>'<a href="'+esc(u)+'" class="'+c+'" target="_blank" rel="noopener noreferrer">'+esc(t)+' ↗</a>';
 const course=id('mon'),kind=id('loai'),input=id('ten-hinh'),pager=id('pager'),cards=id('cards'),status=id('result');
 const all=[];
 for(const [k,[name]]of Object.entries(META))course.add(new Option(k+' · '+name,k));
 for(const [section,group] of Object.entries(BAI262)){
  const [c,s]=section.split('/');
  for(const [key,rot,title,alt]of group){
   const [file,w,h,cat,book,url,license,author]=ANH262[key];
   const lic=license&&license.replace(/^https?:\/\/creativecommons.org\/(?:licenses|publicdomain)\//,'CC ').replace(/\/$/,'').replace('/',' ').toUpperCase().replace('CC ZERO','CC0');
   const others=TAI_LIEU_DOI_CHIEU[key]||[];
   const search=fold([section,META[c][0],title,key,book,lic,author,alt,...others.map(x=>x[0])].join(' '));
   all.push({c,s,key,rot,title,alt,file,w,h,cat,book,url,license,author,lic,search,others});
  }
 }
 const args=new URLSearchParams(location.search);
 course.value=Object.hasOwn(META,args.get('mon'))?args.get('mon'):'';
 kind.value=['book','draw'].includes(args.get('loai'))?args.get('loai'):'';
 let focus=all.find(x=>x.key===location.hash.slice(1));
 if(focus){course.value=focus.c;kind.value=''}
 window.addEventListener('pageshow',e=>{if(!e.persisted&&focus){course.value=focus.c;kind.value=''}})
 function row(x){
  const href='index.html#tranh/'+x.c+'/'+x.s.split('.')[0]+'/all/'+encodeURIComponent(x.key);
  const ref=x.url?ext(x.url,x.book):esc(x.book);
  return '<article><a href="'+href+'" tabindex="-1" aria-hidden="true"><img src="hinh-sach/'+esc(x.file)+'" loading="lazy" width="'+x.w+'" height="'+x.h+'" alt="" style="transform:rotate('+x.rot+'deg)"></a><div>'+
    '<small class="course-key"><a href="index.html#'+x.c+'/'+x.s+'">'+x.c+' · Mục '+x.s+'</a> &nbsp;·&nbsp; '+esc(x.cat)+'</small>'+
    '<h2 class="credit-heading"><a href="'+href+'">'+esc(x.title)+'</a></h2><p>'+ref+(x.license?' · '+ext(x.license,x.lic,'lic'):'')+'</p>'+
    (x.author?'<small>'+esc(x.author)+'</small>':'')+
    (x.others.length?'<details><summary>Tài liệu đối chiếu khác ('+x.others.length+')</summary>'+x.others.map(([t,u])=>'<p>'+ext(u,t)+'</p>').join('')+'</details>':'')+
    (x.url||x.license?'':'<small><a href="index.html#nguon/'+x.c+'">Học liệu đối chiếu của '+x.c+'</a></small>')+'</div></article>'
 }
 function render(n=1){
  const words=fold(input.value.trim()).split(/\s+/);
  const results=focus?[focus]:all.filter(x=>(!course.value||course.value===x.c)&&(!kind.value||kind.value===(x.license?'book':'draw'))&&words.every(w=>x.search.includes(w)));
  const size=results.length,last=Math.max(1,Math.ceil(size/perPage)),page=Math.min(n,last);
  const slice=results.slice((page-1)*perPage,page*perPage);
  status.textContent=!size?'Chưa tìm thấy hình phù hợp. Thử tên tiểu mục hoặc bỏ bớt bộ lọc.':focus?'Nguồn của hình đang xem':size+' hình · '+((page-1)*perPage+1)+'–'+Math.min(page*perPage,size);
  id('clear').hidden=!(focus||input.value||kind.value||course.value);
  cards.innerHTML=slice.map(row).join('');
  pager.innerHTML=last===1?'':(page>1?'<button class="simple" data-step="-1">← Trang trước</button>':'')+'<span>Trang '+page+' / '+last+'</span>'+(page<last?'<button class="simple" data-step="1">Trang sau →</button>':'');
  for(const button of pager.querySelectorAll('button'))button.onclick=()=>{
   render(page+Number(button.dataset.step));status.scrollIntoView({block:'start'});
   cards.querySelector('h2 a')?.focus({preventScroll:true})
  }
 }
 function change(){
  focus=null;
  const url=new URL(location.href);url.hash='';url.search='';
  if(course.value)url.searchParams.set('mon',course.value);
  if(kind.value)url.searchParams.set('loai',kind.value);
  if(location.href!==url.href)history.replaceState(null,'',url);
  render()
 }
 kind.onchange=course.onchange=input.oninput=change;
 window.addEventListener('hashchange',()=>{if(location.hash!=='#ten-hinh'){focus=all.find(x=>x.key===location.hash.slice(1));if(focus){course.value=focus.c;kind.value='';input.value=''}render()}});
 render();
})();
