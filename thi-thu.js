'use strict';
const mockGroups=[
 ['Đọc đúng câu hỏi','Xác định đối tượng, đơn vị, thuật ngữ và giả thiết trước khi chọn.'],
 ['Phân biệt ý gần nhau','Thử chỉ ra một chi tiết khiến đáp án gần đúng bị loại.'],
 ['Từ ví dụ sang quy tắc','Nhìn bảng, nhận ra mối quan hệ rồi phát biểu thành lời.'],
 ['Vận dụng nhiều bước','Giữ cùng cơ sở so sánh khi nối các bước của một bài.'],
 ['Đổi chiều suy luận','Đi từ kết quả trở lại điều kiện. Kiểm tra có nghiệm thứ hai hay không.'],
 ['Thiếu và thừa dữ kiện','Tìm thông tin quyết định. Dựng hai tình huống nếu kết luận chưa duy nhất.'],
 ['Nối các chương','Chuyển mạch giữa khái niệm, dữ liệu và tình huống áp dụng.'],
 ['Biện luận tổng hợp','Thử phản ví dụ, giới hạn của mô hình và những trường hợp loại trừ.']
];
const mockLevels=['','Nhận diện','Phân biệt','Vận dụng','Suy ngược','Biện luận'];
const mockNumber=n=>String(n).padStart(2,'0'),packNo=n=>Math.ceil(+n/5);
const mockRange=g=>g&&g!=='all'?'Đề '+mockNumber((g-1)*5+1)+'–'+mockNumber(g*5):'Đề 01–40';
const newMask=()=>'.'.repeat(70),markMask=()=>'0'.repeat(70);
const replaceAt=(t,i,s)=>t.slice(0,i)+s+t.slice(i+1);
const tally=(mask,needle)=>[...mask].filter(x=>x===needle).length;
const mkScore=r=>r?tally(r.p,'0'):0;
const mkLabel=n=>'Đề '+mockNumber(n);
const mkPct=n=>(n*10/70).toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:2});
const mkDate=v=>new Date(v).toLocaleString('vi-VN',{day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'});
const mkAction=(a,t,cl='simple',attr='')=>'<button type="button" data-mock="'+a+'" class="'+cl+'" '+attr+'>'+t+'</button>';
const mkLink=(p,t,cl='')=>link(p,t,cl);
const mkMinute=x=>String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');
const mkReviewBase=(c,g='all',s='all',f='tat-ca',d='all')=>'nguoc/'+c+'/'+g+'/'+s+'/'+f+'/'+d;
function mockPaths(c,skipMain=false){
 if(!MOCK_META[c])return '';
 return pathGroup('Thi thử',[
  !skipMain&&['mock/'+c,'40 đề · 70 câu mỗi đề','bio-paper'],
  ['mock/'+c+'/cum','8 cụm tăng dần'],
  [mkReviewBase(c),'Ôn ngược theo chương'],
  [mkReviewBase(c,'all','all','tat-ca',2),'Nhận biết và phân biệt'],
  [mkReviewBase(c,'all','all','can-on'),'Câu sai và còn ngờ'],
  ['mock/'+c+'/thong-ke','Bảng điểm từng đề']
 ])
}
function mockLink(c,n,pos){
 if(!MOCK_META[c]||pos==='before')return '';
 const url=mkReviewBase(c,'all',n);
 if(pos==='rail')return link(url,'Câu thi chương '+n);
 return '<aside class="case-phase noprint"><h3>Từ đề thi về chương '+n+'</h3><p>Chọn một cụm năm đề, thử lại câu của chương này hoặc mở riêng những chỗ còn vướng.</p><div class="flex">'+link(url,'Ôn ngược từng câu','simple')+link(mkReviewBase(c,'all',n,'can-on'),'Sai, bỏ trống và còn ngờ','simple')+link('mock/'+c,'40 đề thi thử')+'</div></aside>'
}
const mkLayout=c=>MOCK_META[c].layout||MOCK_META[c].rev;
// Accept only editorial revisions verified against every old slot and its button order.
function mkPatch(c){
 const patch=typeof MOCK_CHANGES==='undefined'?null:MOCK_CHANGES[c];
 return patch?.current===mkLayout(c)?patch:null
}
function mkVersion(c,rev){
 const base=mkPatch(c);
 if(!base)return null;
 if(rev==null||base.previous===rev||base.rev===rev)return base;
 return base.alternates?.find(x=>x.previous===rev||x.rev===rev)||null
}
function mkCarry(c,entry){
 if(!entry||entry.rev===mkLayout(c))return entry;
 const patch=entry.rev&&mkVersion(c,entry.rev);
 if(!patch||!entry.t||typeof entry.t!=='object')return entry;
 const migrated={rev:mkLayout(c),t:{}};
 for(let n=1;n<=40;n++){
  const u=entry.t[n];if(!u||typeof u!=='object')continue;
  const r=migrated.t[n]={...u},mask=mkEditedMask(c,n,entry.rev);
  for(const k of ['first','last','now'])if(u[k]&&typeof u[k]==='object'){
   const prev=u[k],p=prev.p,prior={},old=[...mask];
   for(let i=0;i<70;i++){
    const base=prev.old?.[i]==='1'?mkVersion(c,prev.prior?.[i]):null;
    const version=base?.edits?.[n]?.[i]?base:mask[i]==='1'?patch:null;
    const changed=!!version&&(k!=='now'||p?.[i]!=='.');
    old[i]=changed?'1':'0';
    if(changed&&version!==mkPatch(c))prior[i]=version.previous
   }
   r[k]={...prev,old:old.join(''),prior}
  }
 }
 return migrated
}
function mkEditedMask(c,n,rev){
 const list=mkVersion(c,rev)?.edits?.[n];
 return Array.from({length:70},(_,i)=>list?.[i]?'1':'0').join('')
}
function mkRememberEdit(c,n,a,b){
 if(!a||!b||typeof b.old!=='string'||!/^([01]{70})$/.test(b.old))return;
 const prior={};
 a.old=[...b.old].map((bit,i)=>{
   if(bit==='0')return bit;
   const source=mkVersion(c,b.prior?.[i]);
   if(!source?.edits?.[n]?.[i])return '0';
   if(source!==mkPatch(c))prior[i]=source.previous;
   return '1'
 }).join('');
 if(Object.keys(prior).length)a.prior=prior
}
function mkRevisions(w){
 return w?.old?tally(w.old,'1'):0
}
function mkOldVisual(v){
 if(v[0]==='art')return quizDrawing({art:v[1]});
 if(v[0]==='sach')return hinhTuSach(v);
 return mkVisual(v)
}
function mkEditNote(c,n,o,w,exam=false){
 const i=o.i;
 if(w?.old?.[i]!=='1')return '';
 const stored=mkVersion(c,w.prior?.[i])?.edits?.[n]?.[i];
 const old=Array.isArray(stored)?stored:MOCK_BANK[c]?.archive?.[stored];
 if(!old)return '';
 const chosen=w.p[i],v=chosen==='.'?-1:+chosen,j=o.order.indexOf(v);
 const reason=old[0]!==o.q.q||old[1].some((t,k)=>o.q.a[k]!==t)?'Câu hỏi hoặc phương án đã được biên tập.':old[2]?.[0]==='bang'?'Đã biên tập phần dẫn của bảng dữ kiện.':'Đã cập nhật hình hoặc lời giải.';
 const msg=exam?'Vị trí đã chọn vẫn được giữ. Chọn lại một phương án để xác nhận theo bản hiện tại.':'Điểm cũ được giữ nguyên. Phần chữa bài dùng bản hiện tại.';
 const oldChoice=v<0?'Bạn đã để trống.':'Bạn đã chọn '+('ABCD'[j])+'. '+prose(old[1][v]);
 const lis=o.order.map((k,z)=>'<li'+(k===v?' class="mk-past-choice"':'')+'><b>'+('ABCD'[z])+'.</b> '+prose(old[1][k])+(k===v?' <strong>· Đã chọn</strong>':'')+'</li>').join('');
 return '<aside class="mk-past" '+(exam?'id="mk-past"':'')+'><b>'+reason+'</b><p>'+msg+'</p><p>'+oldChoice+'</p><details><summary>Xem câu trước khi sửa</summary>'+(old[2]?mkOldVisual(old[2]):'')+'<p>'+prose(old[0])+'</p><ul>'+lis+'</ul></details></aside>'
}
function mkEditJump(w,exam=false){
 const k=mkRevisions(w);if(!k)return '';
 return '<div class="mk-past mk-past-jump"><strong>'+k+' câu đã biên tập'+(exam?' từ lúc bạn chọn':' sau lượt nộp này')+'</strong><p>'+(exam?'Kiểm tra các vị trí sau trước khi nộp.':'Mở từng câu để đối chiếu lựa chọn ban đầu. Điểm của lượt này giữ nguyên.')+'</p><div class="flex">'+[...w.old].map((b,i)=>b==='1'?mkAction(exam?'move':'grade-move','Câu '+(i+1),'simple','data-i="'+i+'"'):'').join('')+'</div></div>'
}
function mkSlot(c){
 const rev=mkLayout(c);
 state.mock??={};
 if(state.mock[c])state.mock[c]=mkCarry(c,state.mock[c]);
 if(state.mock[c]&&state.mock[c].rev!==rev){
  if(Object.keys(state.mock[c].t||{}).length){
   state.mockHistory??={};
   state.mockHistory[c]??={};
   state.mockHistory[c][String(state.mock[c].rev)]=state.mock[c];
  }
  delete state.mock[c];
 }
 if(!state.mock[c])state.mock[c]={rev,t:{}};
 return state.mock[c].t
}
function mkItem(c,n){return mkSlot(c)[n]??={count:0,best:0,at:0}}
function mkDone(c,n,end=false,now=Date.now()){
 const record=mkItem(c,n),w=record.now;
 if(!w)return;
 const elapsed=Math.max(0,Math.round(((w.stop&&w.stop<now?w.stop:now)-w.start)/1000));
 const r={p:w.p,m:w.m,start:w.start,at:w.stop&&end?w.stop:now,elapsed,mins:w.mins,expired:end};
 mkRememberEdit(c,n,r,w);
 record.first??=r;
 record.count++;record.best=Math.max(record.best,mkScore(r));
 record.last=r;record.at=now;delete record.now;delete record.review;
 save()
}
function mkExpire(c){
 const now=Date.now();
 for(const [k,o]of Object.entries(mkSlot(c))){
  if(o.now?.stop&&now>=o.now.stop)mkDone(c,+k,true,now)
 }
}
function mkTotals(c){
 mkExpire(c);
 const t=Object.values(mkSlot(c)),submitted=t.filter(o=>o.last),sum=(key)=>submitted.reduce((a,r)=>a+mkScore(r[key]),0),n=submitted.length;
 return {n,pending:t.filter(o=>o.now).length,count:t.reduce((a,o)=>a+o.count,0),total:n*70,ans:sum('last'),first:sum('first'),mark:submitted.reduce((a,r)=>a+tally(r.last.m,'1'),0),blank:submitted.reduce((a,r)=>a+tally(r.last.p,'.'),0)}
}
function mockNews(c){
 if(!MOCK_META[c])return '';
 const r=mkTotals(c);
 return '<p class="mini mock-news">'+link('mock/'+c,'Thi thử')+' · Đã làm '+r.n+'/40 đề'+(r.pending?' · '+r.pending+' đang làm':'')+(r.n?' · '+r.ans+'/'+r.total+' câu đúng ở lượt gần nhất của từng đề · '+link(mkReviewBase(c,'all','all','can-on'),'Ôn chỗ còn vướng'):'')+'</p>'
}
function mockImport(data){
 const dayOk=v=>Number.isSafeInteger(v)&&v>0&&v<8640000000000000;
 const masks=o=>o&&typeof o.p==='string'&&/^[.0-3]{70}$/.test(o.p)&&typeof o.m==='string'&&/^[01]{70}$/.test(o.m);
 const minutes=[0,60,70,90,105,120,150];
 function result(w){
  if(!masks(w)||!dayOk(w.start)||!dayOk(w.at)||w.start>w.at||!minutes.includes(w.mins)||!Number.isSafeInteger(w.elapsed)||w.elapsed<0||w.elapsed>1e10)return;
  return {p:w.p,m:w.m,start:w.start,at:w.at,elapsed:w.elapsed,mins:w.mins,expired:!!w.expired}
 }
 for(const c of codes){
  if(!MOCK_META[c])continue;
  const incoming=mkCarry(c,data.mock?.[c]);
  if(!MOCK_META[c]||!incoming||incoming.rev!==mkLayout(c)||!incoming.t)continue;
  const target=mkSlot(c);
  for(let n=1;n<=40;n++){
   const r=incoming.t[n];
   if(!r||!dayOk(r.at)||r.at<=(target[n]?.at||0)||target[n]?.now)continue;
   const last=result(r.last),first=result(r.first)||last;
   if(!last&&!r.now&&!r.review&&!r.pins)continue;
   const row={at:r.at,count:last&&Number.isSafeInteger(r.count)&&r.count>0?Math.min(r.count,1e6):last?1:0,best:Math.max(mkScore(first),mkScore(last),Number.isInteger(r.best)&&r.best<=70?r.best:0)};
   if(last){row.last=last;row.first=first;mkRememberEdit(c,n,row.last,r.last);mkRememberEdit(c,n,row.first,r.first||r.last)}
   if(masks(r.now)&&dayOk(r.now.start)&&minutes.includes(r.now.mins)&&Number.isInteger(r.now.i)&&r.now.i>=0&&r.now.i<70){
    let w=r.now;
    row.now={p:w.p,m:w.m,start:w.start,stop:w.mins?w.start+w.mins*60000:0,mins:w.mins,i:w.i};mkRememberEdit(c,n,row.now,w)
   }
   if(typeof r.review==='string'&&/^[.?0-3]{70}$/.test(r.review))row.review=r.review;
   if(typeof r.pins==='string'&&/^[01]{70}$/.test(r.pins))row.pins=r.pins;
   if(row.last||row.now||row.review||row.pins)target[n]=row
  }
  mkExpire(c)
 }
}
function mkQuestion(c,n,i){
 const v=MOCK_BANK[c].tests[n-1][i];
 let [s,order,d,question,a,exp,reason,other,f,viz]=v;
 const q=v.length===3?allq[s]:{id:c+'-thu-'+n+'-'+i,s,q:question,a,exp,r:reason,other,f,viz};
 return {q,order:[...order].map(Number),d,n,i,anchor:v.length===3}
}
function mkDashboard(){
 const list=codes.filter(k=>MOCK_META[k]);
 let body=link('mon','← Các môn học','crumb')+hero('THI THỬ · HK262','Làm đề và ôn ngược','Mỗi môn có 40 đề, mỗi đề 70 câu. Mở môn để xem đủ 8 cụm, hoặc vào thẳng đề tiếp theo.');
 body+='<div class="mock-courses">'+list.map(c=>{
   const res=mkTotals(c),current=mkPending(c),s=mockNumber(current.n);
   const where=current.busy?'lam-de/'+c+'/'+current.n:current.n?'mock/'+c+'/'+current.n:'mock/'+c+'/thong-ke';
   const btn=current.busy?'Tiếp đề '+s:current.n?'Mở đề '+s:'Xem điểm';
   let txt=res.n||res.pending?'Đã nộp '+res.n+'/40 đề'+(res.pending?' · Đang làm '+res.pending:''):(DATA[c].ch.length+' chương · '+sections[c].length+' mục');
   return '<section>'+subjectStamp(c)+'<p class="tag">'+c+'</p><h2>'+link('mock/'+c,esc(tname(c))+' →')+'</h2><p class="mini mock-news">'+txt+'</p><div class="flex">'+link(where,btn,'btn')+link(mkReviewBase(c),'Ôn theo chương')+'</div></section>'
 }).join('')+'</div>';
 display('<div class="mock-lobby mock-home">'+body+'</div>','Thi thử')
}
function mkTop(c,where){
 const links=[['mock/'+c,'40 đề','mock'],[mkReviewBase(c),'Ôn ngược','reverse'],['mock/'+c+'/thong-ke','Bảng điểm','sheet'],['mock','Đổi môn','all']];
 return '<nav class="mock-trail noprint" aria-label="Thi thử">'+link(c,'← '+c)+links.filter(x=>where!==x[2]&&!(where==='mock'&&x[2]==='reverse')).map(([path,text])=>link(path,text)).join('')+'</nav>'
}
function mkPending(c){
 const data=mkSlot(c),open=Object.keys(data).filter(k=>data[k].now).sort((a,b)=>data[b].at-data[a].at);
 return {n:open.length?+open[0]:MOCK_META[c].sets.find(t=>!data[t.n]?.last)?.n,busy:open.length>0}
}
function canReview(r){
 return !!(r?.last&&(mkScore(r.last)!==70||r.last.m.includes('1'))||r?.pins?.includes('1'))
}
function mkScopeOptions(c,s){
 return option('all','Tất cả chương',s)+DATA[c].ch.map(ch=>'<optgroup label="Chương '+ch.n+'">'+option(ch.n,'Chương '+ch.n+' · '+ch.title,s)+ch.sections.map(x=>option(x.id,x.id+' · '+x.title,s)).join('')+'</optgroup>').join('')
}
function mkGroupOptions(g){
 return option('all','Tất cả 40 đề',g)+mockGroups.map((u,h)=>option(h+1,'Cụm '+(h+1)+' · '+mockRange(h+1),g)).join('')
}
function mkRoutes(c,totals){
 const {n,busy}=mkPending(c),g=n?packNo(n):1,subjects=mkScopeOptions(c,'all');
 const go=busy?link('lam-de/'+c+'/'+n,'Tiếp tục đề '+mockNumber(n),'btn'):n?link('mock/'+c+'/'+n,'Mở đề '+mockNumber(n)+' →','btn'):link('mock/'+c+'/thong-ke','Xem điểm 40 đề','btn');
 const help=busy?'Mở đúng câu đang làm. Đồng hồ của đề có giới hạn vẫn chạy.':n?'Chọn thời gian, làm trọn 70 câu rồi chữa từng câu.':'Bạn đã nộp đủ bộ đề. Có thể chọn bên dưới để làm lại.';
 const progress='<div class="mk-forward">'+go+'<span class="mini">Đã nộp '+totals.n+'/40 đề'+(totals.pending?' · Đang làm '+totals.pending:'')+'</span></div>';
 const redos=Object.values(mkSlot(c)).some(canReview)?link(mkReviewBase(c,'all','all','can-on'),'Câu còn vướng'):'';
 const pick='<div class="mk-quick"><select aria-label="Cụm đề để ôn ngược" id="mk-fast-g">'+mkGroupOptions(g)+'</select><select aria-label="Chương hoặc tiểu mục để ôn ngược" id="mk-fast-s">'+subjects+'</select>'+link(mkReviewBase(c,g),'Ôn ngay →','simple mk-in')+'</div>';
 return '<div class="mock-ways"><div><h2>Làm từng đề</h2><p>'+help+'</p>'+progress+'</div><div><h2>Ôn ngược theo chương</h2><p>Gom câu từ 5 đề cùng cụm hoặc cả 40 đề. Điểm thi được giữ nguyên.</p>'+pick+(redos?'<div class="mini">'+redos+'</div>':'')+'</div></div>'
}
function hookRoutes(c){
 const g=el('mk-fast-g'),s=el('mk-fast-s'),jump=el('mk-skip');
 if(g&&s)g.onchange=s.onchange=()=>{main.querySelector('.mk-in').href='#'+mkReviewBase(c,g.value,s.value)};
 if(jump)jump.onchange=()=>{
   const dest=el('cum-thi-'+jump.value);if(!dest)return;
   dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'});jump.value='';jump.dispatchEvent(new Event('input'))
 }
}
function mkMetrics(c){
 const stats=mkTotals(c);
 return '<div class="mock-metrics">'+[
  [stats.n+' / 40','Đề đã nộp'],[stats.pending,'Đang làm'],[stats.n?mkPct(stats.first/stats.n)+'/10':'—','Trung bình lượt đầu'],[stats.n?mkPct(stats.ans/stats.n)+'/10':'—','Trung bình lượt mới']
 ].map(([n,v])=>'<div><b>'+n+'</b><span>'+v+'</span></div>').join('')+'</div>'
}
function mkGoal(c,n){
 const grade=MOCK_META[c].sets[n-1];
 return '<div class="mk-levels" aria-label="Phân bổ mức tư duy">'+grade.levels.map((count,j)=>'<span>'+mockLevels[j+1]+' <b>'+count+'</b></span>').join('')+'</div>'
}
function mkTable(c,g){
 const numbers=Array.from({length:g?5:40},(_,i)=>i+(g?(g-1)*5:0)+1);
 return '<div class="mock-scroll"><table class="mock-table"><caption>'+mockRange(g)+' · Thang 10</caption><thead><tr><th>Đề</th><th>Lượt đầu</th><th>Mới nhất</th><th>Cao nhất</th><th>Số lượt</th><th>Xem lại</th></tr></thead><tbody>'+numbers.map(n=>{
  const r=mkSlot(c)[n];
  return '<tr><th scope="row">'+link('mock/'+c+'/'+n,mkLabel(n))+'</th>'+(r?.last?'<td>'+mkPct(mkScore(r.first))+'</td><td>'+mkPct(mkScore(r.last))+'</td><td>'+mkPct(r.best)+'</td><td>'+r.count+'</td><td>'+link('cham/'+c+'/'+n,'Chữa bài')+'</td>':'<td colspan="5">'+(r?.now?link('lam-de/'+c+'/'+n,'Tiếp tục làm'):'Chưa nộp')+'</td>')+'</tr>'
 }).join('')+'</tbody></table></div>'
}
function mkPapers(c,pick){
 const data=mkSlot(c),totals=mkTotals(c),sheet=pick==='thong-ke';
 let header=mkTop(c,sheet?'sheet':'mock')+hero(c+' · Thi thử',sheet?'Kết quả từng đề':tname(c),sheet?'Bảng điểm giữ lượt đầu, lượt mới nhất, điểm cao nhất và tổng số lần làm từng đề.':'40 đề tăng dần độ khó. Mỗi đề có 70 câu, bao quát '+DATA[c].ch.length+' chương và '+sections[c].length+' tiểu mục.');
 if(sheet)return display('<div class="mock-lobby">'+header+mkMetrics(c)+'<div class="flex">'+link(mkReviewBase(c,'all','all','can-on'),'Ôn câu sai, bỏ trống và đánh dấu','btn')+link('mock/'+c,'Chọn đề','simple')+'</div>'+mkTable(c)+'</div>',c+' · Bảng điểm');
 const directions=mkRoutes(c,totals);
 const jump='<label class="mock-groups">Đi tới cụm <select id="mk-skip"><option value="">Chọn trong 8 cụm</option>'+mockGroups.map(([name],j)=>option(j+1,mockRange(j+1)+' · '+name)).join('')+'</select></label>';
 let content=mockGroups.map(([name,goal],j)=>{
  const g=j+1,sets=MOCK_META[c].sets.slice(j*5,j*5+5),count=sets.filter(o=>data[o.n]?.last).length;
  return '<section id="cum-thi-'+g+'" class="mock-group"><div class="row"><p class="tag">Cụm '+g+' · '+mockRange(g)+'</p><span class="mini">'+count+'/5 đề đã nộp</span></div><h2>'+esc(name)+'</h2><p>'+esc(goal)+'</p><div class="mock-tiles">'+sets.map(s=>{
   const n=s.n,r=data[n],st=r?.now?('Đang làm · '+(70-tally(r.now.p,'.'))+'/70'):r?.last?(mkScore(r.last)+'/70 đúng'):'Chưa làm';
   return '<a class="mk-tile '+(r?.now?'working':r?.last?'graded':'')+'" href="#mock/'+c+'/'+n+'"><b>'+mkLabel(n)+'</b><span>'+st+'</span><small>Mức '+(s.d/70).toFixed(2).replace('.',',')+'/5</small></a>'
  }).join('')+'</div><div class="row"><div class="flex">'+link(mkReviewBase(c,g),'Ôn ngược cụm '+g+' · 350 câu','simple')+(sets.some(x=>canReview(data[x.n]))?link(mkReviewBase(c,g,'all','can-on'),'Câu cần ôn'):'')+'</div><details><summary>Lọc theo chương</summary><div class="mk-subject-opts">'+DATA[c].ch.map((ch,idx)=>link(mkReviewBase(c,g,ch.n),ch.n+'. '+esc(ch.title)+' · '+sets.reduce((v,o)=>v+o.byCh[idx],0))).join('')+'</div></details></div></section>'
 }).join('');
 const chain='<details class="mk-count-note"><summary>Cách tính số câu và độ khó</summary><p>Trong 40 đề, mỗi câu có một vị trí cố định. Có 560 câu lấy từ phần luyện thường ngày và 2.240 câu bổ sung thuộc '+MOCK_META[c].families.toLocaleString('vi-VN')+' họ tình huống. Mỗi đề gồm 14 câu ôn và 56 câu bổ sung. Câu cùng họ thay đổi điều kiện, dữ kiện hoặc hướng hỏi và được xếp ở các đề khác nhau.</p><p>Mỗi câu được gán mức 1 đến 5 theo thao tác tư duy. Mức đề là trung bình của 70 mức, tăng theo thứ tự đề. Đây là dự kiến khi biên soạn, chưa được hiệu chuẩn bằng điểm của sinh viên. Đề dùng để tự học, không đại diện cấu trúc đề chính thức.</p></details>';
 display('<div class="mock-lobby mock-index">'+header+directions+'<div class="mk-index-line">'+jump+chain+'</div>'+content+'</div>',c+' · Thi thử');
 hookRoutes(c);
 if(pick==='cum')el('cum-thi-1').scrollIntoView({block:'start'})
}
function mkIntro(c,n){
 const r=mkItem(c,n),g=packNo(n),d=MOCK_META[c].sets[n-1];
 let o=mkTop(c)+hero(c+' · Cụm '+g+' · '+mockGroups[g-1][0],mkLabel(n)+' · 70 câu',mockGroups[g-1][1]);
 if(r.last)o+='<section class="mk-recent"><p>Lượt gần nhất được '+mkScore(r.last)+'/70 · '+mkPct(mkScore(r.last))+'/10 · '+mkDate(r.last.at)+'</p><div class="flex">'+link('cham/'+c+'/'+n,'Xem lời giải','btn')+link('cham/'+c+'/'+n+'/dau','Lượt đầu')+'</div></section>';
 if(r.now){
   if(mkRevisions(r.now))o+='<p class="mk-past">'+mkRevisions(r.now)+' câu đã chọn có bản sửa. Mở phiếu trả lời trong bài để xem từng câu.</p>';
   o+='<section class="panel"><h2>Đã chọn '+(70-tally(r.now.p,'.'))+' / 70 câu</h2><p>'+(r.now.stop?'Đồng hồ vẫn chạy. Kết thúc vào '+mkDate(r.now.stop)+'.':'Bạn chọn làm không giới hạn thời gian.')+'</p>'+link('lam-de/'+c+'/'+n,'Tiếp tục làm bài','btn')+'</section>'
 }else{
   o+='<div class="mock-config"><label>Thời gian luyện<select id="mk-mins">'+[90,70,60,105,120,150,0].map(x=>option(x,x?x+' phút':'Không giới hạn',90)).join('')+'</select></label>'+mkAction('start',r.last?'Làm lại đề này':'Bắt đầu làm bài','btn')+'</div><p class="mini">Tính giờ từ lúc bấm bắt đầu. Đóng trang vẫn tính giờ. Có thể sửa lựa chọn trước khi nộp. Thời lượng tự luyện do bạn chọn.'+(r.last?' Lần làm lại giữ bài đầu và điểm cao nhất. Khi nộp, phần chữa của lượt mới nhất sẽ chuyển sang bài vừa làm.':'')+'</p>'
 }
 o+='<div class="flex">'+link('in-de/'+c+'/'+n,'Bản in trống','simple')+link(mkReviewBase(c,g),'Ôn ngược '+mockRange(g))+'</div><h2>Bố cục đề</h2>'+mkGoal(c,n)+'<p class="mini">'+d.cross+' câu nối hai chương · '+d.byCh.length+' chương · '+sections[c].length+' tiểu mục · Mức dự kiến '+(d.d/70).toFixed(2).replace('.',',')+'/5</p><ol class="mk-distribution">'+DATA[c].ch.map((ch,i)=>'<li><span>'+esc(ch.title)+'</span> <b>'+d.byCh[i]+' câu</b></li>').join('')+'</ol>';
 display('<div class="mock-lobby center mock-intro">'+o+'</div>',c+' · '+mkLabel(n))
}
let mkScreen=null,mkTicket=0;
function mkOpen(c,n,mins){
 if(![0,60,70,90,105,120,150].includes(mins))return;
 if(!nhArtReady()||!nhDataReady(c))return nhAsk(c,()=>mkOpen(c,n,mins),render);
 const record=mkItem(c,n),now=Date.now();
 if(!record.now){
  record.now={p:newMask(),m:markMask(),i:0,start:now,stop:mins?now+60000*mins:0,mins};
  record.at=now;save()
 }
 go('lam-de/'+c+'/'+n)
}
function mkChoice(qt,ans,reveal=false,printing=false,historic=false){
 const {q,order}=qt;
 const opts=order.map((key,j)=>{
  const letter='ABCD'[j],choice=+ans===key;
  const answer='<b class="mk-letter">'+letter+'</b><span>'+prose(q.a[key])+'</span>';
  if(printing&&!reveal)return '<div class="mk-print-opt">'+answer+'</div>';
  if(reveal){
    const full=q.r?.[key]||q.detail?.[key]||q.phanTich?.[key]||'';
    // Một số đáp án có cùng lời dẫn với phần lập luận ngay dưới bốn lựa chọn.
    const msg=key===0 && full && (q.exp||'').trimStart().startsWith(full.trim()) ? '' : full;
    const chosen=historic?'Vị trí bạn đã chọn':'Bạn chọn';
    const flag=key===0?'Đáp án đúng'+(choice?' · '+chosen:''):choice?chosen:'';
    return '<li class="mk-reviewed '+(key===0?'good':choice?'bad':'')+'"><div>'+answer+'</div>'+(flag?'<b class="mk-comment">'+flag+'</b>':'')+(msg?'<p>'+prose(msg)+'</p>':'')+'</li>'
  }
  return mkAction('answer',answer,'mk-opt'+(choice?' selected':''),'data-k="'+key+'" aria-pressed="'+choice+'" aria-keyshortcuts="'+(j+1)+'"')
 }).join('');
 return '<div class="mk-question">'+(q.viz?mkVisual(q.viz):stem(q))+'<div class="question">'+prose(q.q)+'</div>'+(reveal?'<ol class="mk-checks">'+opts+'</ol>':'<div class="mk-options">'+opts+'</div>')+(reveal?'<div class="mk-why"><h3>'+(printing?'Lập luận':(ans==null||+ans<0)?'Chưa chọn':+ans===0?'Bạn đã chọn đúng':'Xem lại lập luận')+'</h3><p>'+prose(q.exp)+'</p><p class="mini">'+refs(q.id.split('-')[0],q)+'</p></div>':'')+'</div>'
}

// Chỉ một ô của phiếu nằm trong thứ tự Tab. Các phím mũi tên đi giữa các ô.
function mkGridKeys(e){
 const current=e.target.closest?.('.mk-cell');if(!current)return false;
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return false;
 const container=current.closest('.mk-grid'),cells=container.querySelectorAll('.mk-cell'),i=+current.dataset.i;
 const cols=getComputedStyle(container).gridTemplateColumns.split(' ').length;
 const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols,Home:-i,End:cells.length-1-i}[e.key];
 const next=cells[i+d];e.preventDefault();
 if(next){current.tabIndex=-1;next.tabIndex=0;next.focus()}
 return true
}
function mkGridOpen(){
 const pref=load('hk262:grid-open');
 return pref===true||pref===null&&!window.matchMedia?.('(max-width:53rem)').matches
}
function mkLegend(){
 return '<p class="mini">Nét đậm là câu đang xem. Nền màu là đã chọn. Dấu ★ là còn ngờ.</p>'
}
function mkGrid(r,i,kind='move',isTest=true){
 return '<div class="mk-grid" role="group" aria-label="Chọn câu bằng phím mũi tên rồi nhấn Enter">'+Array.from(r.p,(x,index)=>{
  const starred=r.m[index]==='1',blank=x==='.',result=blank?'Bỏ trống':x==='0'?'Đúng':'Sai',mark=isTest?(blank?'Chưa chọn':'Đã chọn'):result;
  const marker=isTest||blank?'':'<span class="mk-result-mark" aria-hidden="true">'+(x==='0'?'✓':'×')+'</span>';
  return mkAction(kind,String(index+1)+marker+(starred?'<i aria-hidden="true">★</i>':''),'mk-cell '+(blank?'blank':isTest?'filled':x==='0'?'good':'bad')+(starred?' mk-starred':''),'data-i="'+index+'" tabindex="'+(i===index||i<0&&index===0?0:-1)+'" aria-label="Câu '+(index+1)+' · '+mark+(starred?' · Đánh dấu':'')+'"'+(i===index?' aria-current="step"':''))
 }).join('')+'</div>'
}
function mkExamPaint(c,n){
 clearInterval(timer);
 const record=mkItem(c,n),w=record.now;
 if(!w)return record.last?mkGrades(c,n):mkIntro(c,n);
 if(w.stop&&w.stop<=Date.now())return mkSubmit(c,n,true);
 const i=w.i,qt=mkQuestion(c,n,i),mark=w.m[i]==='1',count=70-tally(w.p,'.');
 mkScreen={c,n,kind:'exam',qt};
 const left='<aside class="mk-exam-rail"><p class="tag">'+c+' · '+mkLabel(n)+'</p><h2>'+esc(tname(c))+'</h2><p>Đã chọn <b id="mk-count">'+count+'/70</b></p><div id="mk-pace">'+bar(count,70)+'</div><p class="mini" id="mk-star-count">'+tally(w.m,'1')+' câu còn ngờ</p><p class="mini">Phím 1–4 chọn phương án. ← → chuyển câu. Phím D đánh dấu.</p><p>'+link('mock/'+c+'/'+n,'Lưu và về trang đề')+'</p><p class="mini">'+(w.stop?'Rời trang vẫn tính giờ.':'Không giới hạn thời gian.')+'</p></aside>';
 const nav='<aside class="mk-exam-nav" id="mk-numbers"><details id="mk-grid-wrap"'+(mkGridOpen()?' open':'')+'><summary>Phiếu trả lời <span id="mk-grid-tally">'+count+'/70</span></summary><div id="mk-cells">'+mkGrid(w,i)+'</div>'+mkLegend()+'</details><div class="flex">'+mkAction('blank','Câu trống')+mkAction('starred','Câu đánh dấu')+'</div><p id="mk-warn" role="status"></p>'+mkAction('submit','Nộp bài','btn')+'<div id="mk-draft-edits">'+mkEditJump(w,true)+'</div></aside>';
 const content='<article class="mk-exam-paper"><header class="mk-paper-head"><h1 id="mk-title">Câu '+(i+1)+' <small>/ 70</small></h1><strong class="mk-time" id="mk-clock" role="timer">'+(w.stop?mkMinute(Math.ceil((w.stop-Date.now())/1000)):'Tự do')+'</strong>'+mkAction('flag',(mark?'★ Đã đánh dấu':'☆ Đánh dấu'),'simple','aria-pressed="'+mark+'" id="mk-flag"')+'</header>'+
 '<div class="mk-mobile-bar">'+link('mock/'+c+'/'+n,'← '+c+' · '+mkLabel(n))+''+mkAction('grid','Phiếu trả lời','simple')+'</div>'+
 mkEditNote(c,n,qt,w,true)+mkChoice(qt,w.p[i]==='.'?-1:+w.p[i])+'<div class="mk-exam-actions">'+mkAction('prev','← Trước','simple',i===0?'disabled':'')+mkAction('clear','Bỏ chọn','simple','id="mk-clear" '+(w.p[i]==='.'?'disabled':''))+mkAction(i<69?'next':'submit',i<69?'Câu sau →':'Nộp bài','btn')+'</div><p class="mini mk-saved" id="mk-saved" role="status">Bạn có thể đổi đáp án trước khi nộp.</p></article>';
 const dialog='<dialog class="mk-confirm" id="mk-confirm" aria-labelledby="mk-confirm-title"><h2 id="mk-confirm-title">Nộp '+mkLabel(n).toLowerCase()+'?</h2><p id="mk-confirm-text"></p><div class="flex">'+mkAction('stay','Kiểm tra tiếp','simple','autofocus')+mkAction('accept','Chấm 70 câu','btn')+'</div></dialog>';
 display('<div class="mk-exam">'+left+content+nav+'</div>'+dialog,c+' · '+mkLabel(n)+' · Câu '+(i+1));
 const panel=el('mk-grid-wrap');
 if(panel)panel.addEventListener?.('toggle',()=>{if(panel.isConnected)put('hk262:grid-open',panel.open)});
 if(w.stop){timer=setInterval(()=>mkTick(c,n),500);mkTick(c,n)}
}
function mkTick(c,n){
 const w=mkItem(c,n).now;
 if(!w?.stop||!el('mk-clock'))return;
 const sec=Math.ceil((w.stop-Date.now())/1000);
 if(sec<=0)return mkSubmit(c,n,true);
 el('mk-clock').textContent=mkMinute(sec);
 el('mk-clock').classList.toggle('warn',sec<=300);
}
function mkSubmit(c,n,expired=false){
 clearInterval(timer);
 if(el('mk-confirm')?.open)el('mk-confirm').close();
 mkDone(c,n,expired);
 mkScreen=null;go('cham/'+c+'/'+n)
}
function mkTestAction(act,b){
 const {c,n}=mkScreen,o=mkItem(c,n),w=o.now;
 if(!w)return;
 if(w.stop&&Date.now()>=w.stop)return mkSubmit(c,n,true);
 if(act==='grid'){el('mk-grid-wrap').open=true;el('mk-numbers').scrollIntoView({block:'start'});return}
 const i=w.i;
 if(act==='submit'){
  el('mk-confirm-text').textContent='Đã chọn '+(70-tally(w.p,'.'))+'/70 câu. Còn '+tally(w.p,'.')+' câu trống và '+tally(w.m,'1')+' câu đánh dấu. Câu trống không có điểm.'+(mkRevisions(w)?' Có '+mkRevisions(w)+' câu đã sửa mà bạn chưa chọn lại. Nếu nộp, hệ thống giữ vị trí đã chọn.':'');
  el('mk-confirm').showModal();return
 }
 if(act==='stay'){el('mk-confirm').close();return}
 if(act==='accept')return mkSubmit(c,n);
 if(act==='answer'||act==='clear'||act==='flag'){
  let msg='';
  if(act==='flag'){
   const now=w.m[i]!=='1';w.m=replaceAt(w.m,i,now?'1':'0');
   el('mk-flag').textContent=now?'★ Đã đánh dấu':'☆ Đánh dấu';el('mk-flag').setAttribute('aria-pressed',String(now));
   msg=now?'Đã đánh dấu câu này.':'Đã bỏ đánh dấu.'
  }else{
   const k=act==='clear'?'.':String(b.dataset.k);
   if(!/^[.0-3]$/.test(k))return;
   w.p=replaceAt(w.p,i,k);
   if(w.old?.[i]==='1'){if(w.prior)delete w.prior[i];w.old=replaceAt(w.old,i,'0');el('mk-past')?.remove();el('mk-draft-edits').innerHTML=mkEditJump(w,true)}
   for(const v of main.querySelectorAll('.mk-opt')){const yes=v.dataset.k===k;v.classList.toggle('selected',yes);v.setAttribute('aria-pressed',String(yes))}
   const clear=el('mk-clear'),returnFocus=clear===document.activeElement;
   clear.disabled=k==='.';
   if(returnFocus&&clear.disabled)main.focus({preventScroll:true});
   msg=k==='.'?'Đã bỏ lựa chọn.':'Đã chọn '+('ABCD'[mkScreen.qt.order.indexOf(+k)])+' cho câu '+(i+1)+'.'
  }
  o.at=Date.now();save();
  el('mk-count').textContent=(70-tally(w.p,'.'))+'/70';
  el('mk-pace').innerHTML=bar(70-tally(w.p,'.'),70);
  el('mk-star-count').textContent=tally(w.m,'1')+' câu còn ngờ';
  el('mk-grid-tally').textContent=(70-tally(w.p,'.'))+'/70';
  el('mk-cells').innerHTML=mkGrid(w,i);
  el('mk-warn').textContent='';el('mk-saved').textContent=msg;return
 }
 let dest=act==='move'?+b.dataset.i:act==='next'?i+1:act==='prev'?i-1:i;
 if(act==='blank'||act==='starred'){
  let skip=act==='blank'?w.p:w.m,match=act==='blank'?'.':'1';
  const back=skip.indexOf(match);
  if(back<0){el('mk-warn').textContent=act==='blank'?'Đã chọn đủ 70 câu.':'Không có câu đánh dấu.';return}
  dest=skip.indexOf(match,i+1);if(dest<0)dest=back
 }
 if(!Number.isInteger(dest)||dest<0||dest>69)return;
 w.i=dest;o.at=Date.now();save();mkExamPaint(c,n)
}
function mkPrint(c,n,solved=false){
 const title=c+' · '+mkLabel(n),items=Array.from({length:70},(_,i)=>mkQuestion(c,n,i));
 let action='<div class="noprint">'+mkTop(c)+link('mock/'+c+'/'+n,'← Về trang đề','crumb')+'<p class="flex">'+mkAction('print','In hoặc lưu PDF','btn')+(solved?link('in-de/'+c+'/'+n,'Đề trống'):mkSlot(c)[n]?.last?link('in-de/'+c+'/'+n+'/giai','Lời giải riêng'):'')+'</p></div>';
 const html=items.map((o,i)=>'<article class="mk-print-row"><h3>Câu '+(i+1)+(solved?' · '+('ABCD'[o.order.indexOf(0)]):'')+'</h3>'+mkChoice(o,-1,solved,true)+'</article>').join('');
 let answers=solved?'<div class="mk-keys">'+items.map((o,i)=>'<span>'+(i+1)+'. '+('ABCD'[o.order.indexOf(0)])+'</span>').join('')+'</div>':'<p>Họ và tên .......................................... Ngày làm ..............................</p><div class="mk-keys">'+items.map((o,i)=>'<span>'+(i+1)+'. ____</span>').join('')+'</div>';
 display('<div class="mk-print">'+action+hero(title+(solved?' · Đáp án và lời giải':' · 70 câu'),tname(c),'Đề tự luyện HK262. Mỗi câu chọn một phương án tốt nhất.')+answers+html+'</div>',title)
}
const mkViewKinds=[
 ['tat-ca','Tất cả'],['can-on','Sai, bỏ trống hoặc đánh dấu'],['sai','Đã chọn sai'],['trong','Bỏ trống'],['dau','Đánh dấu'],['dung','Đã chọn đúng'],['chua','Thuộc đề chưa nộp'],['cap-nhat','Câu đã sửa sau lượt nộp'],['sua','Ôn riêng chưa đúng'],['luyen','Ôn riêng đã đúng'],['chua-thu','Chưa thử riêng'],['noi','Liên chương']
];
function mkMatches(row,pins,review,idx,q,f){
 const ans=row?.p?.[idx],star=pins?.[idx]==='1'||row?.m?.[idx]==='1',redo=review?.[idx];
 switch(f){
  case 'cap-nhat':return row?.old?.[idx]==='1';
  case 'can-on':return star||ans!=null&&ans!=='0';
  case 'sai':return ans!=null&&ans!=='.'&&ans!=='0';
  case 'trong':return ans==='.';
  case 'dau':return star;
  case 'dung':return ans==='0';
  case 'chua':return ans==null;
  case 'sua':return !!redo&&redo!=='.'&&redo!=='0';
  case 'luyen':return redo==='0';
  case 'chua-thu':return !redo||redo==='.';
  case 'noi':return !!q.other;
  default:return true
 }
}
function mkGradedItems(c,n,first=false){
 const o=mkSlot(c)[n],row=first?o?.first:o?.last;
 return Array.from({length:70},(_,i)=>{
  const qt=mkQuestion(c,n,i),ans=row?.p[i];
  return {...qt,ans:ans==null?null:ans==='.'?-1:+ans,star:row?.m[i]==='1'}
 })
}
function mkCounts(a){
 const sit=a.filter(x=>x.ans!=null),right=sit.filter(x=>x.ans===0).length,blank=sit.filter(x=>x.ans===-1).length;
 return {total:a.length,submitted:sit.length,right,blank,wrong:sit.length-right-blank,flag:sit.filter(x=>x.star).length}
}
function mkByChapter(c,items,g='all',jump=false){
 let rows=DATA[c].ch.map(ch=>{
   const list=items.filter(a=>a.q.s.split('.')[0]===String(ch.n));
   const b=mkCounts(list),label=ch.n+'. '+esc(ch.title);
   let sub=ch.sections.map(s=>{
    let r=mkCounts(list.filter(a=>a.q.s===s.id));
    return '<li><div>'+link(c+'/'+s.id,esc(s.id+' '+s.title))+'<p class="mini">'+r.right+'/'+r.submitted+' đúng trong đề đã nộp · '+r.total+' câu trong phạm vi</p></div>'+link(mkReviewBase(c,g,s.id),'Ôn mục')+'</li>'
   }).join('');
   return '<div class="mk-ch-row"><details><summary>'+label+'</summary><ul>'+sub+'</ul></details><span>'+b.right+'/'+b.submitted+' đúng</span><span>'+b.total+' câu</span>'+link(mkReviewBase(c,g,ch.n),jump?'Ôn cụm':'Ôn ngay')+'</div>'
 }).join('');
 return '<div class="mk-by-ch">'+rows+'</div>'
}
function mkGrades(c,n,which){
 const first=which==='dau',o=mkItem(c,n),r=first?o.first:o.last;
 if(!r)return mkIntro(c,n);
 const items=mkGradedItems(c,n,first),counts=mkCounts(items),g=packNo(n),code='cham/'+c+'/'+n;
 let zone=mkTop(c)+hero(c+' · '+mkLabel(n)+' · '+(first?'Lượt đầu':'Lượt mới nhất'),counts.right+'/70 câu đúng · '+mkPct(counts.right)+'/10',(r.expired?'Hết thời gian · ':'Đã nộp · ')+mkDate(r.at)+' · '+mkMinute(r.elapsed)+' (phút và giây)');
 zone+='<div class="mock-metrics">'+[[counts.wrong,'Chọn sai'],[counts.blank,'Để trống'],[counts.flag,'Đánh dấu'],[o.count,'Lượt làm']].map(([k,x])=>'<div><b>'+k+'</b><span>'+x+'</span></div>').join('')+'</div>';
 zone+='<div class="flex noprint">'+link('mock/'+c+'/'+n,'Làm lại','simple')+(n<40?link('mock/'+c+'/'+(n+1),'Đề tiếp theo →','btn'):'')+(o.count>1?link(code+(first?'':'/dau'),first?'Xem lượt mới':'Xem lượt đầu'):'')+link('in-de/'+c+'/'+n+'/giai','In lời giải')+'</div>';
 zone+=mkEditJump(r);
 zone+='<details class="mk-summary by-unit"><summary>Điểm từng chương và câu ôn trong cụm '+g+'</summary><p class="mini">Mở tên chương để xem từng tiểu mục. Ôn cụm sẽ gom thêm bốn đề cùng nhóm. Mỗi câu tính vào chương chính một lần.</p>'+mkByChapter(c,items,g,true)+'</details>';
 const start=items.find(x=>x.ans!==0)?.i||0;
 zone+='<div class="mk-answer-sheet"><div class="row"><h2>Chữa bài</h2><label>Lọc câu <select id="mk-filter">'+mkViewKinds.slice(0,6).concat(mkRevisions(r)?[['cap-nhat','Câu đã biên tập']]:[]).map(([k,t])=>option(k,t,'tat-ca')).join('')+'</select></label></div><details class="grade-grid"><summary>Phiếu trả lời · 70 câu</summary><p class="mini">✓ đúng, × sai, nét đứt là bỏ trống. ★ là câu đã đánh dấu khi thi.</p><div id="mk-cells">'+mkGrid(r,start,'grade-move',false)+'</div></details><div id="mk-exp"></div></div>';
 display('<div class="mock-lobby mock-grade">'+zone+'</div>',c+' · Kết quả '+mkLabel(n));
 mkScreen={c,n,first,kind:'grade',cur:start,r,items,filtered:items};
 el('mk-filter').onchange=()=>{
  const a=mkScreen,choice=el('mk-filter').value;
  a.filtered=a.items.filter(t=>mkMatches(r,null,null,t.i,t.q,choice));
  mkCorrection(a.filtered[0]?.i??-1,false)
 };
 const prev=nhPoint()?.review,fl=el('mk-filter');
 if(prev&&prev.at===r.at&&items[prev.cur]&&[...fl.options].some(a=>a.value===prev.kind)){
  fl.value=prev.kind;mkScreen.filtered=items.filter(x=>mkMatches(r,null,null,x.i,x.q,prev.kind));
  if(mkScreen.filtered.includes(items[prev.cur])){mkCorrection(prev.cur,false);nhWake(el('mk-exp'));return}
  fl.value='tat-ca';mkScreen.filtered=items
 }
 mkCorrection(start,false)
}
function mkCorrection(i,focus=true){
 const a=mkScreen,{c,n,items,r}=a;a.cur=i;
 el('mk-cells').innerHTML=mkGrid(r,i,'grade-move',false);
 let text='<div class="flex">'+mkAction('grade-prev','← Trước','simple',a.filtered[0]?.i===i?'disabled':'')+mkAction('grade-next','Câu sau →','simple',a.filtered.at(-1)?.i===i?'disabled':'')+'</div>';
 const x=items[i],pos=a.filtered.findIndex(o=>o.i===i);
 if(!x){el('mk-exp').innerHTML='<p role="status">Không có câu thuộc nhóm này. Chọn bộ lọc khác để tiếp tục.</p>';return}
 let info='<div class="row"><h3>Câu '+(i+1)+' · '+(x.ans<0?'Bỏ trống':x.ans===0?'Đúng':'Chưa đúng')+'</h3><span class="mini">'+(pos+1)+' trên '+a.filtered.length+' câu đang xem</span></div>';
 let ref=link(mkReviewBase(c,packNo(n),x.q.s),'Ôn cụm theo mục '+x.q.s,'simple');
 el('mk-exp').innerHTML=info+text+mkEditNote(c,n,x,r)+mkChoice(x,x.ans,true,false,r.old?.[i]==='1')+'<div class="row noprint">'+ref+text+'</div>';
 if(focus)el('mk-exp').scrollIntoView({block:'start'})
}
function mkReverse(c,g,s='all',f='tat-ca',d='all'){
 if(!/^[1-8]$/.test(g))g='all';
 if(s!=='all'&&!maps[c][s]&&!DATA[c].ch.some(x=>String(x.n)===s))s='all';
 if(!mkViewKinds.some(([key])=>key===f))f='tat-ca';
 if(!/^[1-5]$/.test(d))d='all';
 const tests=MOCK_META[c].sets.filter(x=>g==='all'||packNo(x.n)===+g);
 let all=tests.flatMap(u=>mkGradedItems(c,u.n)),t=mkSlot(c);
 const scope=all.filter(x=>{
  if(s!=='all'&&x.q.s!==s&&x.q.s.split('.')[0]!==s)return false;
  return d==='all'||x.d===+d
 });
 const filtered=scope.filter(x=>{
  const o=t[x.n];
  return mkMatches(o?.last,o?.pins,o?.review,x.i,x.q,f)
 });
 const sectionPos=Object.fromEntries(sections[c].map((u,j)=>[u.id,j]));
 filtered.sort((a,b)=>sectionPos[a.q.s]-sectionPos[b.q.s]||a.n-b.n||a.i-b.i);
 mkScreen={kind:'reverse',c,g,s,f,d,filtered,all,available:scope.length,cur:0,marked:0,right:0,revealed:false,attempts:{}};
 const form='<form class="mk-filter" id="mk-reverse"><label>Cụm đề<select id="mk-scope">'+mkGroupOptions(g)+'</select></label><label>Chương và tiểu mục<select id="mk-s">'+mkScopeOptions(c,s)+'</select></label><label>Trạng thái<select id="mk-mode">'+mkViewKinds.filter(([k])=>k!=='cap-nhat'||f===k||all.some(x=>t[x.n]?.last?.old?.[x.i]==='1')).map(([k,t])=>option(k,t,f)).join('')+'</select></label><label>Mức tư duy<select id="mk-level">'+option('all','Tất cả mức',d)+mockLevels.slice(1).map((k,j)=>option(j+1,k,d)).join('')+'</select></label><button type="submit" class="btn">Lọc câu</button></form>';
 const active=[s==='all'?'Tất cả chương':maps[c][s]?'Mục '+s:'Chương '+s,f==='tat-ca'?'':mkViewKinds.find(k=>k[0]===f)?.[1],d==='all'?'':mockLevels[+d]].filter(Boolean).map(esc).join(' · ');
 const expanded=!filtered.length||g==='all'&&s==='all'&&f==='tat-ca'&&d==='all'||!window.matchMedia?.('(max-width:53rem)').matches;
 const filters='<details class="mk-reselect"'+(expanded?' open':'')+'><summary><span>'+active+'</span> <b>Đổi bộ lọc</b></summary>'+form+'</details>';
 let body=mkTop(c,'reverse')+hero(c+' · '+esc(tname(c)),'Ôn ngược · '+mockRange(g),'Ôn lần lượt từng mục. Bạn có thể thử trước khi thi. Kết quả ôn và điểm thi được lưu riêng.')+filters;
 body+='<details class="mk-summary"><summary>Xem phân bố '+all.length+' câu và kết quả từng chương</summary><p class="mini">Thống kê theo lượt nộp mới nhất của mỗi đề thuộc phạm vi này. Đề đang làm chưa ảnh hưởng kết quả. Câu liên chương tính vào chương chính.</p>'+mkByChapter(c,all,g)+'</details>';
 body+='<div id="mk-backward" tabindex="-1" role="group" aria-label="Câu ôn ngược"></div>';
 display('<div class="mock-lobby mock-reverse">'+body+'</div>',c+' · Ôn ngược');
 el('mk-reverse').onsubmit=e=>{
  e.preventDefault();
  const url=mkReviewBase(c,el('mk-scope').value,el('mk-s').value,el('mk-mode').value,el('mk-level').value);
  if(location.hash!=='#'+url)nhSave({review:nhReverse(mkScreen),resume:{dy:el('mk-backward').getBoundingClientRect?.().top||0}});
  nhRewind('#'+url);go(url)
 };
 const resumed=nhRecoverReverse(mkScreen);
 const back=resumed&&nhPoint()?.resume;
 if(mkScreen.done)mkReviewAction('end-review');
 else mkReversePaint(false,true);
 if(back)nhWake(el('mk-backward'));
 else if(resumed)el('mk-backward').scrollIntoView({block:'start'})

}
function mkChapterReturn(c,s){
 if(s==='all')return '';
 const n=s.split('.')[0];
 return link(c+'/'+n+'/on-chuong','Về chương '+n,'simple')
}
function mkReversePaint(focus=true,opening=false){
 const a=mkScreen,{c,g,s,f,d,filtered,cur}=a,total=filtered.length,x=filtered[cur];
 const slot=mkSlot(c),box=el('mk-backward');
 a.done=false;nhRememberReview(a,opening?nhPoint()?.resume:null);
 if(!x){
  let title='Chưa có câu phù hợp bộ lọc',tip='Bạn có thể đổi trạng thái hoặc mức tư duy để mở rộng phạm vi.';
  const where=s==='all'?'':maps[c][s]?' của mục '+s:' của chương '+s;
  if(f==='chua-thu'&&a.available){
   title='Bạn đã thử đủ '+a.available+' câu'+where+(g==='all'?'':' trong cụm này')+'.';
   tip='Bạn có thể xem lại câu chưa đúng hoặc chuyển sang cụm khác.';
  }else if(f==='sua'&&a.available){
   title='Không còn câu ôn sai trong phạm vi đã chọn.';
   tip='Chọn “Chưa thử riêng” để tìm những câu còn lại.';
  }else if(['sai','dung','trong','cap-nhat','can-on'].includes(f)&&!mkCounts(a.all).submitted){
   tip='Chọn “Tất cả” hoặc “Thuộc đề chưa nộp” để luyện trước. Điểm thi chỉ tính sau khi nộp trọn đề.';
  }
  const wrong=f!=='sua'&&a.all.some(z=>(s==='all'||z.q.s===s||z.q.s.split('.')[0]===s)&&(d==='all'||z.d===+d)&&mkMatches(null,null,slot[z.n]?.review,z.i,z.q,'sua'));
  box.innerHTML='<h2>'+esc(title)+'</h2><p>'+tip+'</p><div class="flex">'+(wrong?link(mkReviewBase(c,g,s,'sua',d),'Câu tự ôn còn sai','simple'):'')+link(mkReviewBase(c,g,s),'Bỏ lọc trạng thái và mức','simple')+mkChapterReturn(c,s)+link('mock/'+c,'Làm đề','btn')+'</div>';
  return
 }
 const rec=slot[x.n],v=a.attempts[cur],seen=v!=null,flag=rec?.pins?.[x.i]==='1';
 const picker='<div class="row mk-walk"><div class="mk-jump"><h2><label>Câu <input aria-label="Đến câu số" type="number" min="1" max="'+total+'" inputmode="numeric" value="'+(cur+1)+'" id="mk-which"></label> / '+total+'</h2>'+mkAction('jump-review','Đi','mk-go')+'</div><span class="mini">Đã thử '+a.marked+' · Đúng '+a.right+'</span></div>';
 const key=x.q.s,origin=mkLabel(x.n)+' · Câu '+(x.i+1);
 let intro='<article class="mk-retry"><div class="row"><span class="tag">'+esc(origin)+' · '+mockLevels[x.d]+'</span>'+mkAction('pin',flag?'★ Đã lưu ôn':'☆ Lưu ôn','simple','aria-pressed="'+flag+'"')+'</div><h3>'+esc(key+' · '+maps[c][key].title)+'</h3>';
 if(rec?.now)intro+='<p class="mini">Câu này nằm trong đề bạn đang làm. Để giữ điều kiện thi thử, có thể '+link('lam-de/'+c+'/'+x.n,'trở lại bài thi')+' trước khi xem lời giải.</p>';
 const old=x.ans==null?'Chưa nộp đề này':x.ans===-1?'Bỏ trống ở lượt thi gần nhất':x.ans===0?'Đúng ở lượt thi gần nhất':'Sai ở lượt thi gần nhất';
 const step='<div class="flex">'+mkAction('review-prev','← Trước','simple',cur===0?'disabled':'')+(cur+1<total?mkAction('review-next','Câu sau →','btn'):mkAction('end-review','Kết thúc lượt','btn'))+'</div>';
 let response=seen?'<p class="mini">'+old+(x.star?' · Đã đánh dấu trong đề':'')+'</p>':'';
 if(seen)response+=mkEditNote(c,x.n,x,rec?.last);
 const cursor='<div class="mk-direction">'+step+'</div>';
 box.innerHTML='<div class="mk-position">'+picker+cursor+'</div>'+bar(a.marked,total)+intro+mkChoice(x,seen?v:-1,seen)+response+'<div class="row">'+(seen?mkAction('retry','Tự trả lời lại'):mkAction('hint','Tôi chưa biết'))+step+'</div></article><p class="mini mk-step-help">1–4 chọn đáp án · ← → chuyển câu · Enter đi tiếp sau khi trả lời · D lưu ôn. Danh sách giữ nguyên đến khi lọc lại. ★ gồm câu lưu ôn và câu đánh dấu lúc thi.</p>';
 el('mk-which').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();mkReviewAction('jump-review')}};
 box.setAttribute('aria-label','Câu ôn ngược '+(cur+1)+' trên '+total);
 const checks=seen&&box.querySelector('.mk-checks');
 if(checks){
  checks.tabIndex=-1;
  checks.setAttribute('aria-label',v===0?'Bạn đã chọn đúng':v<0?'Xem lời giải':'Câu trả lời chưa đúng')
 }
 if(focus){
  box.focus({preventScroll:true});
  box.scrollIntoView({block:'start'})
 }
}
function mkReviewAction(act,b){
 const a=mkScreen,{c,cur,filtered,g,s,d}=a,x=filtered[cur];
 if(!x)return;
 const rec=mkItem(c,x.n),attempt=a.attempts[cur];
 if(act==='pin'){
  const pins=rec.pins||markMask();rec.pins=replaceAt(pins,x.i,pins[x.i]==='1'?'0':'1');rec.at=Date.now();save();
  // Nút lưu, phương án và lời giải đều được tạo mới khi đổi dấu sao.
  const prev=document.activeElement;
  const keep=prev.matches('.mk-opt')?'.mk-opt[data-k="'+prev.dataset.k+'"]':prev.matches('.mk-checks')?'.mk-checks':'[data-mock="pin"]';
  mkReversePaint(false);
  if(!prev.isConnected)el('mk-backward').querySelector(keep)?.focus({preventScroll:true});
  return
 }
 if(act==='review-prev'||act==='review-next'||act==='jump-review'){
  const next=act==='jump-review'?Number(el('mk-which').value)-1:cur+(act==='review-next'?1:-1);
  if(Number.isInteger(next)&&next>=0&&next<filtered.length){a.cur=next;mkReversePaint()}
  return
 }
 if(act==='end-review'){
  const mark=mkCounts(filtered);
  a.done=true;nhRememberReview(a,nhPoint()?.resume);
  const score=mark.submitted?'<p class="mini">Khi thi, bạn đã có '+mark.right+' câu đúng trên '+mark.submitted+' câu thuộc đề đã nộp trong danh sách này.</p>':'';
  const back=mkChapterReturn(c,s)||link('mock/'+c,'Về 40 đề','simple');
  const fix=filtered.some(z=>mkMatches(null,null,mkSlot(c)[z.n]?.review,z.i,z.q,'sua'));
  const retry=!fix?'':a.f==='sua'?mkAction('refilter','Lọc lại câu còn sai','btn'):link(mkReviewBase(c,g,s,'sua',d),'Câu tự ôn còn sai','btn');
  el('mk-backward').innerHTML='<section class="panel"><h2>Đã thử '+a.marked+'/'+filtered.length+' câu</h2><p>'+a.right+' đúng trong số đã thử ở lượt này. Điểm thi vẫn được giữ riêng.</p>'+score+'<div class="flex">'+mkAction('continue-review','Xem lại lượt ôn','simple')+back+retry+'</div></section>';
  const box=el('mk-backward');
  box.setAttribute('aria-label','Kết quả lượt ôn');
  box.focus({preventScroll:true});
  box.scrollIntoView({block:'start'});return
 }
 if(act==='continue-review')return mkReversePaint();
 if(act==='refilter'){nhRewind(location.hash);return render()}
 if(act==='retry'&&attempt!=null){
  a.marked--;if(attempt===0)a.right--;delete a.attempts[cur];mkReversePaint();return
 }
 if((act==='answer'||act==='hint')&&attempt==null){
  const k=act==='hint'?-1:+b.dataset.k;if(!isAnswer(k))return;
  a.attempts[cur]=k;a.marked++;if(k===0)a.right++;
  rec.review=replaceAt(rec.review||newMask(),x.i,k<0?'?':String(k));
  rec.at=Date.now();save();mkReversePaint(false);
  const checks=el('mk-backward').querySelector('.mk-checks');
  checks?.focus({preventScroll:true});
  checks?.scrollIntoView({block:'start'})
 }
}
function mkOnPage(c,p,a,b,parts){
 mkExpire(c);
 if(p==='mock'&&!/^([1-9]|[1-3]\d|40)$/.test(a))return mkPapers(c,a);
 if(p==='nguoc')return mkReverse(c,a,b,parts[4],parts[5]);
 if(!/^([1-9]|[1-3]\d|40)$/.test(a))return mkPapers(c);
 let n=+a;
 if(p==='mock'){mkScreen={kind:'ready',c,n};return mkIntro(c,n)}
 if(p==='in-de')return mkPrint(c,n,b==='giai'&&!!mkSlot(c)[n]?.last);
 if(p==='lam-de'){
  if(!mkSlot(c)[n]?.now){if(mkSlot(c)[n]?.last)return mkGrades(c,n);mkScreen={kind:'ready',c,n};return mkIntro(c,n)}
  return mkExamPaint(c,n)
 }
 if(p==='cham'){if(!mkSlot(c)[n]?.last)mkScreen={kind:'ready',c,n};return mkGrades(c,n,b)}
}
function mkRoute(c,p,a,b){
 const ticket=++mkTicket,parts=location.hash.slice(1).split('/');
 if(!c||!MOCK_META[c])return mkDashboard();
 const show=()=>{if(ticket===mkTicket)mkOnPage(c,p,a,b,parts)};
 if(p==='mock')return show();
 return nhAsk(c,show,()=>go('mock/'+c))
}
function mkResetPage(){
 mkScreen=null;mkTicket++
}
function mkHandle(act,b){
 if(act==='reload')return render();
 if(act==='print')return window.print();
 if(act==='go-group')return el('cum-thi-'+b.dataset.group)?.scrollIntoView({block:'start'});
 const a=mkScreen;
 if(!a)return;
 if(act==='start'&&a.kind==='ready')return mkOpen(a.c,a.n,+el('mk-mins').value);
 if(a.kind==='exam')return mkTestAction(act,b);
 if(a.kind==='reverse')return mkReviewAction(act,b);
 if(a.kind==='grade'){
  if(act==='grade-move'){
   const index=+b.dataset.i;
   if(!a.filtered.some(x=>x.i===index)){a.filtered=a.items;el('mk-filter').value='tat-ca'}
   return mkCorrection(index)
  }
  const j=a.filtered.findIndex(x=>x.i===a.cur),next=j+(act==='grade-prev'?-1:1);
  if(a.filtered[next])mkCorrection(a.filtered[next].i)
 }
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-mock]');if(button&&!button.disabled)mkHandle(button.dataset.mock,button)
});
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||e.target.isContentEditable)return;
 if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&mkGridKeys(e))return;
 const inQuestion=e.target===main||e.target.matches?.('#noi-dung .mk-opt,#mk-flag,#mk-clear,#mk-backward,#mk-backward .mk-checks,#mk-backward [data-mock="pin"]');
 if(!inQuestion)return;
 const a=mkScreen;if(!a||!['exam','reverse'].includes(a.kind)||e.ctrlKey||e.metaKey||e.altKey||e.repeat||/INPUT|SELECT|TEXTAREA|SUMMARY/.test(e.target.tagName)||main.querySelector('dialog[open]'))return;
 const qt=a.qt||a.filtered?.[a.cur];
 if(!qt)return;
 if(a.kind==='reverse'&&!el('mk-which'))return;
 const key=e.key;
 if(/^[1-4]$/.test(key)){e.preventDefault();mkHandle('answer',{dataset:{k:qt.order[+key-1]}});return}
 if(key==='Enter'&&a.kind==='reverse'&&a.attempts[a.cur]!=null&&!e.target.closest?.('button,a,[contenteditable]')){
  e.preventDefault();mkHandle(a.cur+1<a.filtered.length?'review-next':'end-review');return
 }
 if(key==='ArrowRight'||key==='ArrowLeft'){e.preventDefault();mkHandle((a.kind==='exam'?'':'review-')+(key==='ArrowRight'?'next':'prev'));return}
 if(key==='d'||key==='D'){e.preventDefault();mkHandle(a.kind==='exam'?'flag':'pin')}
});
