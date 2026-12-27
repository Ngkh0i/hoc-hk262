'use strict';
// Mỗi ví dụ đi ngay sau phần giải thích đầu tiên, đọc trọn vẹn khi chưa đụng điều khiển.
const NOI_BAI=(()=>{
 const lessons={},figures={},
 paper='var(--leaf)',ink='var(--ink)',dim='var(--muted)',green='var(--mechanism)',wash='var(--mechanism-wash)',blue='var(--observation)',fog='var(--observation-wash)',rust='var(--accent)',tint='var(--tint)',gold='var(--recall)',wheat='var(--recall-wash)',line='var(--edge)';
 const rect=(x,y,w,h,fill=paper,r=5,stroke='none',lw=1.4,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+lw+'" '+more+'/>';
 const trace=(d,c=ink,r=2.2,dash='',f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+r+'" stroke-linecap="round" stroke-linejoin="round" fill="'+f+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
 const rule=(x,y,xx,yy,col=ink,w=2,d='')=>trace('M'+x+' '+y+'L'+xx+' '+yy,col,w,d);
 const dot=(x,y,r=6,col=ink,edge='none',w=1.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+edge+'" stroke-width="'+w+'"/>';
 const tip=(x,y,u,v,col=ink,w=2.4,k=9,dash='')=>{
  const theta=Math.atan2(v-y,u-x);
  return rule(x,y,u,v,col,w,dash)+[-.52,.52].map(b=>rule(u,v,u-k*Math.cos(theta+b),v-k*Math.sin(theta+b),col,w)).join('')
 };
 const txt=(x,y,s,col=ink,n=19,wt=590,at='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" font-weight="'+wt+'" fill="'+col+'" text-anchor="'+at+'">'+esc(s)+'</text>';
 const left=(x,y,s,col,n,t)=>txt(x,y,s,col,n,t,'start'),right=(x,y,s,col,n,t)=>txt(x,y,s,col,n,t,'end');
 const art=(h,drawing,desc,w=460)=>'<svg class="nb-diagram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(desc)+'"><title>'+esc(desc)+'</title>'+rect(0,0,w,h,paper,6)+drawing+'</svg>';
 const fig=(img,label='')=>'<figure>'+img+(label?'<figcaption>'+label+'</figcaption>':'')+'</figure>';
 const p=t=>'<p>'+t+'</p>';
 const ref=(url,s)=>url.startsWith('#')?'<a href="'+esc(url)+'">'+esc(s)+'</a>':ext(url,s);
 const cites=refs=>(refs||[]).map(r=>Array.isArray(r)?ref(...r):esc(r)).join(' · ');
 const fmt=(v,n=2)=>Number(v).toLocaleString('vi-VN',{maximumFractionDigits:n});
 const add=(code,id,title,intro,diagram,explanation,sources,control)=>{
  const key=code+'/'+id;
  if(lessons[key])throw new Error('Trùng ví dụ '+key);
  lessons[key]=function(){
   const start=control?control.value:0;
   const show=(val)=>diagram(+val)+(typeof explanation==='function'?explanation(+val):explanation||'');
   figures[key]=show;
   let tool='';
   if(control){
    const {label,choices,low,high,step=1}=control;
    const ctl=choices?'<select data-nb="'+key+'" aria-label="'+esc(label)+'">'+choices.map((t,j)=>option(j,t,start)).join('')+'</select>':
      '<input type="range" min="'+low+'" max="'+high+'" step="'+step+'" value="'+start+'" data-nb="'+key+'" aria-label="'+esc(label)+'">';
    const number=choices?'':'<b class="nb-reading" aria-hidden="true" style="color:var(--mechanism)">'+fmt(start)+'</b>';
    tool='<label class="nb-control"><span>'+esc(label)+(number?' · '+number:'')+'</span>'+ctl+'</label>'
   }
   return '<section class="noi-bai nb-case" data-extra="'+key+'"><h4>'+esc(title)+'</h4>'+intro+tool+'<div class="nb-view"'+(control?' aria-live="polite"':'')+'>'+show(start)+'</div>'+(sources?'<p class="nb-source">'+cites(sources)+'</p>':'')+'</section>'
  }
 };
 const render=(c,t)=>{
  const special=(c==='PH1007'&&typeof themVatLy==='function'?themVatLy(t):
    c==='IM1023'&&typeof themQuanLy==='function'?themQuanLy(t):
    c==='CH2111'&&typeof themHuuCo==='function'?themHuuCo(t):'');
  const core=special||lessons[c+'/'+t.id]?.()||'';
  return c==='IM1023'&&typeof CauNoiIM262!=='undefined'?CauNoiIM262.insert(t.id,core):core
 };
 function enlargeable(node){
  for(const svg of node.querySelectorAll('svg[viewBox]')){
   if(svg.closest('button,a,[data-no-zoom]')||svg.querySelector('[tabindex],a,[data-pick]'))continue;
   const label=svg.getAttribute('aria-label')||svg.querySelector('title')?.textContent||'Hình trong bài';
   const holder=document.createElement('div'),button=document.createElement('button');
   holder.className='nb-window'+(svg.closest('.nb-hc')?' hc-lens':'');
   button.className='nb-zoom';button.type='button';button.dataset.act='zoom';
   button.setAttribute('aria-label','Phóng to hình. '+label);
   button.setAttribute('aria-haspopup','dialog');button.title='Phóng to hình';
   svg.before(holder);holder.append(button);button.append(svg)
  }
 }
 function indexExamples(root){
  for(const block of root.querySelectorAll('[data-lesson] .noi-bai')){
   const id=block.closest('[data-lesson]').dataset.lesson;
   block.id='vd'+id;
   const entry=root.querySelector('[data-navunit="'+id+'"] .inside-toc');
   if(entry){
    const first=entry.querySelector('[data-jump="s'+id+'"]');
    if(first){first.dataset.jump='vd'+id;first.textContent='Ví dụ có lời giải';first.title=block.querySelector('h4')?.textContent||''}
    const second=entry.querySelector('[data-jump="example'+id+'"]');
    if(second)second.textContent='Thử đổi dữ kiện'
   }
   enlargeable(block);
   const refresh=()=>enlargeable(block);
   block.addEventListener('input',refresh);block.addEventListener('change',refresh)
  }
 }
 function bind(root,c){
  if(c==='PH1007')noiVatLy(root);
  if(c==='IM1023'&&typeof noiQuanLy==='function')noiQuanLy(root);
  if(c==='CH2111'&&typeof noiHuuCo==='function')noiHuuCo(root);
  for(const s of root.querySelectorAll('.noi-bai [data-nb]')){
   const box=s.closest('.noi-bai').querySelector('.nb-view'),show=figures[s.dataset.nb];
   let before=null;
   const change=()=>{if(s.value===before)return;before=s.value;const tag=s.closest('.nb-control')?.querySelector('.nb-reading');if(tag)tag.textContent=fmt(s.value);box.innerHTML=show(s.value)};
   s.onchange=s.oninput=change;
   change()
  }
  indexExamples(root)
 }
 return {lessons,add,render,bind,art,fig,p,ref,rect,trace,rule,tip,dot,txt,left,right,fmt,paper,ink,dim,green,wash,blue,fog,rust,tint,gold,wheat,line}
})();

