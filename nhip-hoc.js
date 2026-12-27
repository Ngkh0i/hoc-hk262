'use strict';
// Chỉ lưu vị trí của trang hiện tại trong lịch sử thẻ. Điểm thật vẫn thuộc sổ học tập.
let nhRoute='',nhLink=null;
function nhPoint(){
 try{const t=window.history?.state?.hk262;return t?.url===location.hash?t:null}catch{return null}
}
function nhSave(fields){
 try{
  const h=window.history;
  if(!h||!('state' in h)||location.hash!==nhRoute)return;
  h.replaceState({...h.state,hk262:{...nhPoint(),url:location.hash,...fields}},'')
 }catch{}
}
// Đổi địa chỉ khi chọn mục lục, giữ nút Quay lại cho nơi xuất phát.
function nhReadAnchor(next){
 if(next===location.hash||nhRoute!==location.hash)return;
 try{
  const h=window.history;
  h.replaceState({...h.state,hk262:{...nhPoint(),url:next}},'',next);
  nhRoute=location.hash
 }catch{}
}
function nhStart(){
 nhOpening++;
 nhRoute=location.hash;
 if(nhLink?.to===nhRoute)nhSave({prev:nhLink.prev,label:nhLink.label});
 nhLink=null;
}
function nhRewind(hash){
 if(hash===location.hash){nhSave({resume:null,review:null});return}
}
function nhScroll(box,dy=0){
 if(!box?.getBoundingClientRect||!window.requestAnimationFrame)return;
 const position=()=>{if(!box.isConnected)return;const top=box.getBoundingClientRect().top;window.scrollBy({top:top-Math.max(-4096,Math.min(4096,Number(dy)||0)),behavior:'instant'})};
 position();window.requestAnimationFrame(position)
}
function nhReverse(m){
 const item=x=>(x.n-1)*70+x.i;
 return {rev:MOCK_META[m.c].rev,rows:m.filtered.map(item),index:m.cur,picks:{...m.attempts},done:!!m.done}
}
function nhRecoverReverse(m){
 const p=nhPoint()?.review;
 if(p?.rev!==MOCK_META[m.c].rev||!Array.isArray(p.rows)||!p.rows.length||p.rows.length>m.all.length||!Number.isInteger(p.index)||p.index<0||p.index>=p.rows.length)return false;
 const idx=new Map(m.all.map(x=>[(x.n-1)*70+x.i,x]));
 const rows=p.rows.map(k=>idx.get(k));
 if(rows.includes(undefined)||new Set(rows).size!==rows.length)return false;
 m.filtered=rows;m.cur=p.index;m.done=p.done===true;
 for(const [ix,v]of Object.entries(p.picks||{})){
  if(!/^\d+$/.test(ix)||!rows[ix]||!isAnswer(v))continue;
  m.attempts[ix]=v;m.marked++;if(v===0)m.right++;
 }
 return true
}
// Một bản ghi cho đúng thẻ và đúng lượt lọc. Điểm thi không thuộc bản ghi này.
function nhRememberReview(m,resume=null){
 if(m?.kind==='reverse')nhSave({review:nhReverse(m),resume})
}
window.addEventListener?.('pagehide',()=>{
 const view=typeof mkScreen!=='undefined'&&mkScreen;
 if(view?.kind!=='reverse'||location.hash!==nhRoute)return;
 const top=el('mk-backward')?.getBoundingClientRect?.().top;
 nhRememberReview(view,Number.isFinite(top)?{dy:top}:null)
});
function nhResumeLink(){
 const h=nhPoint();
 if(h?.label==='Vận dụng tổng hợp'&&/^#(?:doc\/)?[A-Z]{2}\d{4}\/\d/.test(h.prev))return '<button type="button" class="read-reenter" data-act="reenter">← Vận dụng tổng hợp</button>';
 if(!h?.label||!/^#(?:nguoc\/|cham\/|ket-qua\/|phien$)/.test(h.prev))return '';
 return '<button type="button" class="read-reenter" data-act="reenter">← '+esc(h.label)+'</button>'
}
function nhCapture(e){
 if(e.defaultPrevented||e.button>0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||location.hash!==nhRoute)return;
 const a=e.target.closest?.('a[href^="#"]'),to=a?.getAttribute('href');
 if(to&&a?.classList.contains('nh-case-ref')&&!a.target&&/^#(?:doc\/)?[A-Z]{2}\d{4}\/\d/.test(to)){
  nhSave({caseAt:a.getBoundingClientRect().top});
  nhLink={to,prev:nhRoute,label:'Vận dụng tổng hợp'};return
 }
 if(!to||to===nhRoute||!/^#[A-Z]{2}\d{4}\/\d/.test(to)||a.target)return;
 const m=mkScreen;
 let label='',review,box,extra;
 if(m?.kind==='reverse'){
  label=m.done?'Kết quả ôn ngược':'Câu '+(m.cur+1)+' · Ôn ngược';box=el('mk-backward');review=nhReverse(m);
 }else if(m?.kind==='grade'){
  label='Chữa câu '+(m.cur+1);box=el('mk-exp');review={cur:m.cur,kind:el('mk-filter').value,at:m.r.at};
 }else if(location.hash.startsWith('#ket-qua/')){
  label='Kết quả luyện';box=a.closest('.reviewitem')||main;const all=[...main.querySelectorAll('.reviewitem')];
  extra={at:run?.at,open:all.map(x=>x.open),item:all.indexOf(box),filter:el('review-filter')?.value};
 }else if(location.hash==='#phien'&&run){
  label='Câu '+(run.i+1)+' · Bài luyện';box=main.querySelector('.answer')||main;extra={at:run.started,i:run.i,round:run.round}
 }
 if(!label||!box)return;
 const dy=box.getBoundingClientRect().top;
 nhSave({review,resume:{dy,...extra}});
 nhLink={to,prev:nhRoute,label}
}
function nhWake(box){
 const z=nhPoint()?.resume;
 if(!z)return;
 nhScroll(box,z.dy)
}
function nhWakeQuiz(o){
 const z=nhPoint()?.resume;if(z?.at!==o.started||z?.i!==o.i||z?.round!==o.round)return;
 nhWake(main.querySelector('.answer')||main);nhSave({resume:null})
}
function nhWakeResults(o,relist){
 const z=nhPoint()?.resume;if(!z||z.at!==o.at)return;
 const fl=el('review-filter');
 if(fl&&[...fl.options].some(t=>t.value===z.filter)){fl.value=z.filter;relist()}
 const list=[...main.querySelectorAll('.reviewitem')];
 if(z.open?.length===list.length)list.forEach((x,j)=>x.open=!!z.open[j]);
 nhWake(list[z.item]||main)
}
document.addEventListener('click',nhCapture,true);
function shortDrill(btnEl){
 const {code:c,scope}=btnEl.dataset;
 if(!DATA[c]||!maps[c][scope]&&!DATA[c].ch.some(x=>String(x.n)===scope))return;
 const ids=pool(c,scope).map(q=>q.id);
 if(!ids.length)return go('tap/'+c+'/'+scope);
 if(saved?.mode==='learn'&&saved.c===c&&saved.scope===scope&&saved.order?.length===ids.length&&saved.order.every(x=>ids.includes(x)))return go('phien');
 main.querySelector('.drill-alert')?.remove();
 if(saved){
  const box=document.createElement('div');box.className='drill-alert noprint';box.id='new-run';box.setAttribute('role','status');
  const strip=btnEl.closest('.reading-end,.actions,.quiz-hop,.practicechapter,.chaprow,.recall-action')||btnEl;
  strip.after(box)
 }
 beforeRun(()=>launch({c,scope,mode:'learn',type:'all',ids,count:ids.length,minutes:0},mixIds(ids)))
}
function drillAction(c,id,label,css='btn'){
 const isSaved=saved?.c===c&&saved.mode==='learn'&&saved.scope===id&&saved.order?.length===pool(c,id).length;
 return btn('drill',isSaved?'Luyện tiếp · '+(saved.i+1)+'/'+saved.order.length:label,css,'data-code="'+c+'" data-scope="'+esc(id)+'"')
}
function moreFromTests(c,id){
 if(!MOCK_META[c])return '';
 return '<p class="from-tests">'+link(mkReviewBase(c,1,id),'Thử câu về mục '+id+' trong đề 01–05 →')+' <span>Đổi cụm để luyện tiếp. Một số câu trong đề đã có ở phần luyện thường ngày.</span></p>'
}
function afterPractice(o){
 const c=o.c,s=o.scope;
 if(!s||o.pack||!maps[c][s]&&!DATA[c].ch.some(ch=>String(ch.n)===s))return '';
 const sid=maps[c][s],ch=DATA[c].ch[parseInt(s)-1],n=sections[c].indexOf(sid),next=sid?sections[c][n+1]:null;
 const header=sid?'Mục '+s+' · '+esc(sid.title):'Chương '+s+' · '+esc(ch.title);
 const a=sid?link(c+'/'+s,'Đọc lại mục '+s):link(c+'/'+s,'Đọc lại chương '+s);
 const b=sid&&parseInt(next?.id)===ch.n?link(c+'/'+next.id,'Đọc tiếp '+next.id+' · '+esc(next.title)+' →','drill-next'):link(c+'/'+ch.n+'/on-chuong','Ôn trọn chương '+ch.n+' →','drill-next');
 const ids=pool(c,s).map(q=>q.id),nDone=ids.filter(k=>state.q[k]?.n).length;
 const note=ids.length?'Trong các lần luyện, bạn đã thử '+nDone+'/'+ids.length+' câu riêng của '+(sid?'mục':'chương')+' này.':'';
 return '<div class="study-again noprint"><p><b>'+header+'</b></p><div class="row">'+a+b+'</div>'+(note?'<p class="mini">'+note+'</p>':'')+'</div>'
}

// Lưu mốc của riêng từng môn, tách khỏi dấu “đã học” do người đọc chủ động chọn.
function savePlace(c,ch,key){
 const id=key.match(/(\d+\.\d+)$/)?.[1]||(key==='reader-core'?ch.sections[0]:ch.sections.at(-1)).id;
 if(!maps[c][id])return;
 const now=c+'/'+id;
 if(state.last!==now){state.last=now;save()}
 put('hk262:vi-tri:'+c,{id,key})
}
function getPlace(c){
 const o=load('hk262:vi-tri:'+c),[last,id]=state.last.split('/');
 const sid=maps[c][o?.id]?.id||(last===c&&maps[c]?.[id]?.id);
 if(!sid)return null;
 const key=o?.key;
 const safe=typeof key==='string'&&(/^(?:reader-core|van-dung|nang-cao|on-chuong)$/.test(key)||/^(?:s|vd|example|image|album|case|try)\d+\.\d+$/.test(key)&&key.endsWith(sid));
 return {t:maps[c][sid],key:safe?key:'s'+sid,p:c+'/'+sid+(safe&&key!=='s'+sid?'/'+key:'')}
}
// Giữ cùng hàng chữ khi đổi phông. Với hình lớn, giữ nguyên phần hình trong khung.
function keepPassage(layout){
 const body=layout.querySelector('.reader-content'),box=body.getBoundingClientRect();
 if(box.top>=window.innerHeight*.4)return ()=>{};
 const header=[...body.querySelectorAll('[data-lesson]>h3,.chapter-core>h3')].find(e=>{const top=e.getBoundingClientRect().top;return top>=0&&top<Math.min(200,window.innerHeight*.34)});
 if(header){
  const orig=header.getBoundingClientRect().top;
  return ()=>{const diff=header.getBoundingClientRect().top-orig;if(Math.abs(diff)>.49)window.scrollBy({top:diff,behavior:'instant'})}
 }
 const x=box.left+box.width*.36,y=Math.min(185,window.innerHeight*.28);
 const node=document.elementFromPoint(x,y);
 if(!node||!body.contains(node))return ()=>{};
 let r;
 try{
  if(document.caretPositionFromPoint){
   const pos=document.caretPositionFromPoint(x,y);
   if(pos?.offsetNode?.nodeType===3){r=document.createRange();r.setStart(pos.offsetNode,pos.offset);r.collapse(true)}
  }else if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y)
 }catch{}
 const line=r?.getBoundingClientRect();
 const useLine=line?.height&&Math.abs(line.top-y)<65;
 const host=node.closest('h2,h3,h4,p,figure,.art-sequence,.chapter-subsection,.shelf')||node;
 const orig=host.getBoundingClientRect(),ratio=(y-orig.top)/Math.max(orig.height,1);
 return ()=>{
  if(!host.isConnected)return;
  const now=host.getBoundingClientRect(),diff=useLine?r.getBoundingClientRect().top-line.top:now.top+ratio*now.height-y;
  if(Math.abs(diff)>.49)window.scrollBy({top:diff,behavior:'instant'})
 }
}


// Ảnh của câu luyện và dữ liệu đề chỉ cần khi thật sự mở một lượt.
// Nhiều thao tác liên tiếp dùng chung một lần đọc tệp. Đổi trang hủy ý định cũ.
let nhOpening=0;
const nhFiles=new Map();
function nhArtReady(){
 return typeof HINH_BAI!=='undefined'&&typeof HINH_KEM!=='undefined'
}
function nhDataReady(c){
 if(!c)return true;
 const prev=mkPatch(c)?.archiveRev,bank=MOCK_BANK[c];
 return bank?.rev===MOCK_META[c].rev&&(!prev||bank.archiveRev===prev&&Array.isArray(bank.archive))
}
function nhFile(url,check){
 if(check())return Promise.resolve();
 if(!url)return Promise.reject(new Error('Thiếu đường dẫn'));
 if(nhFiles.has(url))return nhFiles.get(url);
 const job=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   function failed(){script.remove();reject(new Error('Chưa đọc được '+url))}
   script.onload=()=>check()?resolve():failed();
   script.onerror=failed;script.src=url;
   document.head.appendChild(script)
 }).finally(()=>nhFiles.delete(url));
 nhFiles.set(url,job);return job
}
function nhAsk(c,ready,back){
 const serial=++nhOpening,at=location.hash;
 if(nhArtReady()&&nhDataReady(c))return ready();
 const live=()=>serial===nhOpening&&at===location.hash;
 const jobs=[];
 if(!nhArtReady()){
  const ref=el('art-defer')?.content?.querySelector('script')?.getAttribute('src');
  jobs.push(nhFile(ref,nhArtReady))
 }
 if(c&&!nhDataReady(c)){
  const rev=MOCK_META[c].rev,h=mkPatch(c)?.archiveRev;
  jobs.push(nhFile('de-thi/'+c+'.js?v='+rev+(h?'-'+h:''),()=>nhDataReady(c)))
 }
 display('<div class="center nh-load" role="status"><p>Đang mở câu hỏi và hình minh họa…</p></div>','Mở câu hỏi');
 Promise.all(jobs).then(()=>{if(live())ready()},()=>{
  if(!live())return;
  const names=(!nhArtReady()?['hinh-kem.js']:[]).concat(c&&!nhDataReady(c)?['de-thi/'+c+'.js']:[]).join(' và ');
  display('<div class="center nh-load" role="alert"><h1>Chưa mở được câu hỏi</h1><p>Kiểm tra tệp '+esc(names||'dữ liệu')+' trong thư mục HK262. Nếu bạn dùng bản ZIP, hãy giải nén cả thư mục rồi mở index.html.</p><p>Bài đang làm vẫn được giữ. Đồng hồ của bài đã mở vẫn chạy.</p><div class="flex"><button type="button" class="btn" id="nh-retry">Thử lại</button><button type="button" class="simple" id="nh-stop">Trở về</button></div></div>','Mở câu hỏi');
  el('nh-retry').onclick=()=>{if(live())nhAsk(c,ready,back)};
  el('nh-stop').onclick=()=>{if(live())back()}
 })
}

// Giữ danh sách gốc cho bàn phím và cảm ứng. Tên dài tự ngắt dòng trên mặt ô.
function nhLabels(root){
 if(!document.createElement||!root.querySelectorAll)return;
 for(const field of root.querySelectorAll('#scope,#mk-fast-s,#mk-s,#mk-mode,#mk-level,#type,#mode,#chapter-select,#mk-skip')){
  if(!field.parentNode||!field.options||field.closest?.('.nh-select'))continue;
  const box=document.createElement('span'),text=document.createElement('span');
  box.className='nh-select nh-'+field.id;text.className='nh-select-label';text.setAttribute('aria-hidden','true');
  const show=()=>{text.textContent=field.options[field.selectedIndex]?.textContent.trim()||''};
  field.parentNode.insertBefore(box,field);
  box.append(field,text);show();
  field.addEventListener('input',show);field.addEventListener('change',show)
 }
}

