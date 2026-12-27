'use strict';
function deepTable(v,step=-1){
 const [header,...rows]=v.tab;
 return '<div class="data-scroll" role="region" aria-label="'+esc(v.title)+'" tabindex="0"><table class="evidence"><thead><tr>'+header.map(s=>'<th scope="col">'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr class="'+(step===i?'sel':'')+'">'+r.map((s,j)=>j?'<td>'+esc(s)+'</td>':'<th scope="row">'+esc(s)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function hinhTuSach([kind,caption,arr]){
 const rows=arr.map(([path,key])=>{
  const f=artDeck(path).find(el=>el[0]===key);
  if(!f)return '';
  const [id,rot,,alt]=f,[file,w,h,cat,book]=artSource(f);
  return '<div class="hinh-kem-anh"><div class="art-surface" style="--ratio:'+(rot%180?h/w:w/h)+'">'+imgTag(f,false,true)+'</div><div class="hinh-kem-nguon">'+esc(book||cat)+' · <a href="nguon-hinh.html#'+esc(id)+'" target="_blank" rel="noopener noreferrer">Nguồn hình</a></div></div>';
 });
 return '<figure class="hinh-kem artwork"><figcaption><span>'+esc(caption)+'</span>'+zoomLink()+'</figcaption><div class="hinh-kem-hang '+(arr.length>1?'doi':'')+'">'+rows.join('')+'</div></figure>'
}
function stem(q){
 if(typeof HINH_KEM!=='undefined'&&Object.hasOwn(HINH_KEM,q.id)){
   const [key,label]=HINH_KEM[q.id],v=HINH_BAI[key];
   if(v && q.q===label)return v[0]==='sach'?hinhTuSach(v):mkVisual(v)
 }
 if(q.art)return quizDrawing(q);if(!q.stimulus)return '';
 let t=maps[q.id.split('-')[0]][q.s],d=t.day;
 return '<div class="stem"><p>'+esc(d.quiz??d.problem)+'</p>'+deepTable({...d,title:'Bảng dữ kiện của mục '+t.id})+'</div>'
}
function keycard(d){
 return '<div class="rule"><small>GHI NHỚ</small><p class="keyline">'+esc(d.key)+'</p><p>'+esc(d.care)+'</p></div>'
}
function puzzle(t,show=true){
 let d=t.day;if(!d)return '';
 const lines=typeof evidenceSteps==='undefined'?null:evidenceSteps.get(d);
 return '<article class="investigate"><div class="tag">VÍ DỤ GIẢI TỪNG BƯỚC · '+t.id+'</div><h4>'+esc(d.title)+'</h4><p>'+esc(d.problem)+'</p>'+deepTable(d)+
 '<div class="flex stepnav noprint">'+['Bước 1','Bước 2','Bước 3','Xem cả bài'].map((a,i)=>btn('daystep',a,'tab','data-i="'+i+'" data-rows="'+(i===3?'':(lines?.[i]||[i+1]).join(','))+'" aria-pressed="false"')).join('')+'</div><div class="response" aria-live="polite"><p class="mini noprint">Thử giải trước. Chọn một bước để thấy các dòng cần đọc cùng nhau.</p>'+d.guide.map((p,i)=>'<p class="dayline folded"><b>'+(i+1)+'</b><span><small class="row-guide">'+(lines?.[i]?.length?'Đọc dòng '+lines[i].join(', '):'Đối chiếu dữ kiện')+'</small>'+esc(p)+'</span></p>').join('')+'</div>'+(show?keycard(d):'')+'</article>'
}
function daystep(b){
 let item=b.closest('.investigate'),idx=+b.dataset.i;
 item.querySelectorAll('.stepnav button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 const rows=new Set((b.dataset.rows||'').split(',').filter(Boolean).map(Number));
 item.querySelectorAll('tbody tr').forEach((x,k)=>x.classList.toggle('sel',rows.has(k+1)));
 item.querySelectorAll('.dayline').forEach((x,k)=>x.classList.toggle('folded',idx!==3&&k!==idx));item.querySelector('.response .mini').hidden=true
}
function rubric(c,t,standalone=false){
 let d=t.day;if(!d)return '';
 let p=c+'/'+t.id,rec=state.essay?.[p]||{},n=rec.n||0;
 return '<article class="essay" data-essay="'+p+'"><div class="row">'+tag('TỰ LUẬN · '+t.id)+'<span class="mini last-mark">'+(n?'Lần gần nhất · '+rec.score+'/3 ý':'Chưa tự chấm')+'</span></div><h4>'+esc(d.rub[0])+'</h4>'+
 '<label class="mini noprint">Câu trả lời của bạn<textarea data-free="'+p+'" placeholder="Nêu kết luận, căn cứ và điều kiện cần lưu ý…">'+esc(rec.text||'')+'</textarea></label><details class="judge"><summary>Đối chiếu 3 ý và tự chấm</summary><p class="mini noprint">Đánh dấu các ý bạn đã giải thích đúng trước khi xem gợi ý. Mỗi ý tính 1 điểm tự ôn.</p>'+d.rub.slice(1).map((x,i)=>'<label class="rubrow"><input type="checkbox" data-check="'+i+'" '+(rec.flags?.[i]?'checked':'')+'><span>'+esc(x)+'</span></label>').join('')+'<div class="flex noprint">'+btn('markfree','Lưu tự chấm','btn')+btn('clearfree','Thử lại','simple')+'</div><p class="mini essay-result" role="status"></p></details>'+(standalone?'<div class="flex">'+link(p,'Đọc mục '+t.id)+link('tap/'+p,'Trắc nghiệm')+'</div>':'')+'</article>'
}
function freeRecord(p){let e=state.essay??={};return e[p]??={}}
function freeAction(b,clear=false){
 let zone=b.closest('.essay'),item=freeRecord(zone.dataset.essay),boxes=Array.from(zone.querySelectorAll('[data-check]')),result=zone.querySelector('.essay-result'),last=zone.querySelector('.last-mark');
 if(clear){
  if(!b.dataset.sure&&zone.querySelector('[data-free]').value){b.dataset.sure=1;b.textContent='Xóa bản nháp và làm lại';return}
  boxes.forEach(x=>x.checked=false);item.flags=[];item.text='';zone.querySelector('[data-free]').value='';b.textContent='Thử lại';delete b.dataset.sure;result.textContent='';zone.querySelector('.judge').open=false;zone.querySelector('[data-free]').focus()
 }else{
  item.flags=boxes.map(x=>x.checked);item.text=zone.querySelector('[data-free]').value;
  let score=item.flags.filter(Boolean).length,firstToday=!item.at||new Date(item.at).toLocaleDateString('vi-VN')!==new Date().toLocaleDateString('vi-VN');
  let count=score===3?Math.min(5,Math.max(1,(item.streak||0)+Number(firstToday))):0;
  let delta=[0,1,3,7,14,30][count];item.streak=count;item.score=score;item.n=(item.n||0)+Number(firstToday);item.at=Date.now();item.due=item.at+delta*days;
  last.textContent='Lần gần nhất · '+score+'/3 ý';result.textContent='Đã lưu '+score+'/3 ý. '+(delta?'Ôn lại sau '+delta+' ngày.':'Có thể ôn lại ngay trong mục Tự luận.');
  let rb=zone.querySelector('[data-act="clearfree"]');rb.textContent='Thử lại';delete rb.dataset.sure;
 }
 save()
}
function chapterMenu(c,n,skipAll=false){
 return '<select aria-label="Chương" id="deep-chap">'+(skipAll?'':option('all','Tất cả chương',n))+DATA[c].ch.map(ch=>option(ch.n,'Chương '+ch.n+' · '+ch.title,n)).join('')+'</select>'
}
function collection(c,n='all',kind='tay',filter='all'){
 let targeted=filter.startsWith('@')?filter.slice(1):null;if(targeted)filter='all';
 let essays=kind==='viet',title=essays?'Tự luận và tự chấm':'Ý chốt và công thức',copy=essays?'Đọc bảng, tự giải thích bằng lời rồi mở ba ý đối chiếu. Bạn có thể ghi nháp ngay tại đây.':'Nhìn lại ý chính, điều kiện áp dụng và ví dụ từng bước của mỗi tiểu mục. Tìm theo từ khóa ngay trong sổ tay.',chs=DATA[c].ch.filter(ch=>n==='all'||ch.n===+n);
 let count=0,items=chs.map(ch=>{
 let section=ch.sections.filter(s=>{
 if(!s.day||(targeted&&s.id!==targeted))return false;
 let v=state.essay?.[c+'/'+s.id];
 return !essays||filter==='all'||filter==='due'&&v?.due<=Date.now()||filter==='fresh'&&!v?.n||filter==='partial'&&v?.n&&v.score<3
 });
 if(!section.length)return '';
 count+=section.length;
 return '<section class="sheet"><h2>'+link(c+'/'+ch.n,ch.n+' · '+esc(ch.title))+'</h2>'+section.map(s=>'<article class="sheet-item"><h3>'+link(c+'/'+s.id,s.id+' · '+esc(s.title))+'</h3>'+(essays?puzzle(s,false)+rubric(c,s,true):keycard(s.day)+'<details><summary>Giải thích từ ví dụ · '+esc(s.day.title)+'</summary>'+puzzle(s,false)+'</details><div class="flex">'+link('tap/'+c+'/'+s.id,'Luyện tiểu mục')+link('viet/'+c+'/'+ch.n+'/@'+s.id,'Viết tự luận')+'</div>')+'</article>').join('')+'</section>'
 }).join('');
 display('<div class="center">'+crumb(c)+hero(c+' · '+tname(c),title,copy)+'<div class="filter noprint">'+chapterMenu(c,n)+(essays?'<select id="deep-mode" aria-label="Tình trạng">'+[['all','Tất cả bài'],['fresh','Chưa tự chấm'],['partial','Dưới 3 ý'],['due','Đến hạn ôn']].map(a=>option(a[0],a[1],filter)).join('')+'</select>':'<input id="deep-key" type="search" aria-label="Tìm trong sổ tay" placeholder="Tìm theo từ khóa…">')+btn('print','In')+'</div><div class="mini" id="deep-count">'+count+' '+(essays?'bài tự luận':'tiểu mục')+'</div>'+items+(!count?'<div class="note">Chưa có bài phù hợp. '+link(kind+'/'+c,'Xem tất cả')+'</div>':'')+'</div>',title+' · '+c)
 let change=()=>go(kind+'/'+c+'/'+el('deep-chap').value+'/'+(el('deep-mode')?.value||'all'));el('deep-chap').onchange=change;
 if(essays)el('deep-mode').onchange=change;
 else el('deep-key').oninput=e=>{let x=norm(e.target.value.trim()),hits=0;main.querySelectorAll('.sheet-item').forEach(a=>{let ok=norm(a.textContent).includes(x);a.hidden=!ok;if(ok)hits++});main.querySelectorAll('.sheet').forEach(b=>b.hidden=!b.querySelector('.sheet-item:not([hidden])'));el('deep-count').textContent=hits+' tiểu mục'}
}
function deepLinks(c,n='all'){
 return link('tay/'+c+'/'+n,'Ý chốt và công thức')+link('viet/'+c+'/'+n,'Tự luận và tự chấm')
}
