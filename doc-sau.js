'use strict';
function prose(t){
 return esc(t).replace(/\*\*([^*]+?)\*\*/g,'<strong>$1</strong>').replace(/{{([^{}]+?)}}([.,;:!?…](?=\s|$))?/g,'<span class="expression">$1$2</span>')
}
function lessonText(s){
 let m=s.more;
 if(!m)return '';
 return '<article class="argument"><h4>'+esc(m.title)+'</h4>'+m.pages.map(t=>'<p>'+prose(t)+'</p>').join('')+'</article>'
}
function docThem(c,s){
 return typeof DOC_THEM!=='undefined'?DOC_THEM[c]?.[s.id]:null
}
function docTinhHuong(c,s){
 const d=docThem(c,s);
 if(!d)return '';
 const source=d.url?'<a rel="noopener noreferrer" target="_blank" href="'+esc(d.url)+'">'+esc(d.cite)+' <span aria-hidden="true">↗</span></a>':esc(d.cite);
 return '<article class="argument bridge-example" id="example'+s.id+'"><h4>'+esc(d.title)+'</h4>'+d.pages.map(t=>'<p>'+prose(t)+'</p>').join('')+'<div class="reading-source"><b>Đọc thêm</b> · '+source+'</div><div class="check-example"><p><strong>Thử đổi dữ kiện</strong> · '+prose(d.ask[0])+'</p><details><summary>Đối chiếu cách giải thích</summary><p>'+prose(d.ask[1])+'</p></details></div></article>'
}
function oralText(s){
 let m=s.more;if(!m)return '';
 return '<div class="oral"><p class="tag">TỰ GIẢI THÍCH</p><h4>'+esc(m.ask[0])+'</h4><details><summary>Gợi ý trả lời</summary><p>'+prose(m.ask[1])+'</p></details></div>'
}
function extraName(word,r){
 return word&&!norm(r[0]).includes(norm(word))?'<div class="term-english" lang="en">'+esc(word)+'</div>':''
}
function quizDrawing(q){
 const [kind,...table]=q.art;
 const [h,...rows]=table;
 let body='';
 const number=t=>Number(t.replace(',','.'));
 if(kind==='t')body=deepTable({title:'Bảng số liệu của câu hỏi',tab:table});
 if(['s','c','p'].includes(kind)){
  body='<div class="quiz-units qu-'+kind+'" style="--qn:'+Math.min(table.length,kind==='s'?4:3)+'">'+table.map(([t,...x],i)=>'<div class="qu-cell" style="--shade:'+washes[i%4]+';--rim:'+colors[i%4]+'"><b>'+esc(t)+'</b>'+x.map(y=>'<div>'+esc(y)+'</div>').join('')+'</div>').join('')+'</div>'
 }
 if(['b','l'].includes(kind)){
  const ns=h.slice(1),lim=Math.max(...rows.flatMap(r=>r.slice(1).map(number)),1e-12);
  if(kind==='b'){
   body='<div class="qu-bars"><div class="qu-key"><strong>'+esc(h[0])+'</strong>'+ns.map((s,j)=>'<span><i style="--bar:'+colors[j%4]+'"></i>'+esc(s)+'</span>').join('')+'</div>'+rows.map(([tag,...row])=>'<div class="qu-barrow"><strong>'+esc(tag)+'</strong><div>'+row.map((t,j)=>'<div class="qu-bar" aria-label="'+esc(ns[j])+'"><span class="qu-meter"><b style="--bar:'+colors[j%4]+';width:'+(number(t)*100/lim)+'%"></b></span><span>'+esc(t)+'</span></div>').join('')+'</div></div>').join('')+'</div>';
  }
  if(kind==='l'){
   let at=j=>61+406*j/Math.max(rows.length-1,1),y=x=>187-153*number(x)/lim;
   let graph=seq(5,i=>line(61,187-i*38.25,467,187-i*38.25,1,true,1)+vt(52,192-i*38.25,vf(i*lim/4,4),1,14,'end'))+seq(rows.length,j=>tx(at(j),212,rows[j][0],14,true))+tx(264,242,h[0],15,true);
   graph+=ns.map((s,j)=>vplot(rows.map((r,k)=>[at(k),y(r[j+1])]),j,2.5,j%2)+rows.map((r,k)=>j%2?rect(at(k)-4,y(r[j+1])-4,8,8,j,colors[j],1):dot(at(k),y(r[j+1]),4.8,j)).join('')).join('');
   body='<div class="qu-key">'+ns.map((s,j)=>'<span><b style="color:'+colors[j%4]+'">'+(j%2?'■':'●')+'</b> '+esc(s)+'</span>').join('')+'</div><div class="plate-scroll"><svg role="img" aria-label="Đồ thị đường. Xem bảng giá trị bên dưới." viewBox="0 0 520 257">'+graph+'</svg></div><details class="qu-numbers"><summary>Bảng giá trị của đồ thị</summary>'+deepTable({title:'Số liệu đã vẽ',tab:table})+'</details>'
  }
 }
 return '<div class="quiz-drawing">'+body+(kind==='l'||kind==='t'?'<div class="zoom-drawer noprint">'+zoomLink(kind==='t'?'Phóng to bảng':'Phóng to đồ thị')+'</div>':'')+'</div>'
}

function zoomLink(title='Phóng to'){
 return btn('zoom',title,'simple noprint zoom-link','aria-haspopup="dialog"')
}
function openVisual(b,fromSide=null){
 let target=fromSide||b.closest('.nb-window,figure, .quiz-drawing');
 if(!target||main.querySelector('dialog.picdesk'))return;
 let modal=document.createElement('dialog'),anchor=document.createElement('div');
 const style=getComputedStyle(target),startY=window.scrollY,startX=window.scrollX;
 anchor.setAttribute('aria-hidden','true');anchor.className='pic-spacer';
 anchor.style.height=target.getBoundingClientRect().height+'px';
 anchor.style.marginTop=style.marginTop;anchor.style.marginBottom=style.marginBottom;
 modal.className='picdesk';modal.setAttribute('aria-label','Xem hình phóng to');
 modal.innerHTML='<div class="picbar"><div class="picscale" aria-label="Mức phóng">'+['Vừa khung','Lớn','Rất lớn'].map((txt,i)=>'<button type="button" data-mag="'+i+'" class="tab" aria-pressed="'+(i===1)+'">'+txt+'</button>').join('')+'</div><button type="button" class="btn" data-close autofocus>Đóng ×</button></div><div class="mini pic-hint">Có thể cuộn ngang trong hình lớn hoặc chọn Vừa khung để xem toàn bộ.</div><div class="picview" data-scale="1"></div>';
 const wasHidden=target.hidden;
 if(wasHidden)anchor.hidden=true;
 target.before(anchor);main.append(modal);
 target.hidden=false;
 let view=modal.querySelector('.picview');view.append(target);
 const self=!fromSide&&b.matches('button.mk-pic,button.nb-zoom');
 if(self){b.title='Thu lại';b.setAttribute('aria-label','Thu lại hình');b.removeAttribute('aria-haspopup')}
 const label=self?target.querySelector('svg')?.getAttribute('aria-label'):'';
 const close=()=>{if(modal.open)modal.close()};
 modal.addEventListener('close',()=>{if(anchor.isConnected){if(self){b.title='Phóng to hình';b.setAttribute('aria-label','Phóng to hình. '+label);b.setAttribute('aria-haspopup','dialog')}target.hidden=wasHidden;anchor.replaceWith(target);b.focus({preventScroll:true});window.scrollTo({top:startY,left:startX,behavior:'instant'})}modal.remove()},{once:true});
 modal.onclick=e=>{
   if(e.target===modal||e.target.closest('[data-close]')||(self&&b.contains(e.target)))return close();
   let chosen=e.target.closest('[data-mag]');if(!chosen)return;
   view.dataset.scale=chosen.dataset.mag;
   modal.querySelectorAll('[data-mag]').forEach(el=>el.setAttribute('aria-pressed',String(el===chosen)));
 };
 modal.showModal()
}
let printClosed=[];
function preparePrint(){
 if(!printClosed.length){
   printClosed=[...main.querySelectorAll('details:not([open])')].filter(d=>!d.closest('.noprint'));
   printClosed.forEach(d=>d.open=true);
 }
}
function resetPrint(){printClosed.forEach(d=>d.open=false);printClosed=[]}
window.addEventListener('beforeprint',preparePrint);
window.addEventListener('afterprint',resetPrint);
