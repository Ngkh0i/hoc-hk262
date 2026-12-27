'use strict';
(()=>{
const id=s=>document.getElementById(s), host=id('content'), root=document.documentElement;
const courses=window.CUOIKY, esc=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const pad=n=>('0'+n).slice(-2), num=n=>Number(n).toLocaleString('vi-VN'), path=()=>decodeURIComponent(location.hash.replace(/^#/,'')).split('/'), A=(href,name,cls='')=>'<a class="'+cls+'" href="'+esc(href)+'">'+esc(name)+'</a>';
const go=(s,name,cls)=>A('#'+s,name,cls), pick=(href,name,cls='')=>'<a class="'+cls+'" href="'+esc(href)+'" target="_blank" rel="noopener">'+esc(name)+' ↗</a>';
const note=(s,cl='')=>'<p class="'+cl+'">'+esc(s)+'</p>';
const qkey=(c,n)=>'hk262:ck1:'+c+':'+n, tracker=c=>'hk262:ck1:chuong:'+c;
let cached={},shadow={},shelf={},chseen={},current='',timer,watch,dirtyCopy=null,mode='',cour,questions=[],displaySet=[],fold=false,origin='',testNum=0,scrollTimer,renderSeq=0,freeze=false;
const holder=Object.create(null);
const isMc=()=>cour.format==='mc',isLab=()=>cour.format==='lab';
function raw(k){try{return localStorage.getItem(k)}catch{return null}}
function state(k){
 try{const v=JSON.parse(raw(k));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}
}
function error(s){
 id('alert').hidden=!s;
 id('alert').textContent=s||''
}
function store(k,v){
 if(freeze)return false;
 try{localStorage.setItem(k,JSON.stringify(v));return true}
 catch(e){error('Trình duyệt chưa lưu được thay đổi. Giữ thẻ này mở và tải bản nháp trước khi rời.');return false}
}
function paint(){
 const t=raw('hk262:giao-dien')||'system';root.dataset.mode=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');id('theme').value=['light','dark'].includes(t)?t:'system'
}
paint();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',paint);
id('theme').onchange=e=>{try{localStorage.setItem('hk262:giao-dien',e.target.value)}catch{}paint()};
if('scrollRestoration'in history)history.scrollRestoration='manual';
function getTest(n){
 if(!shelf[n]){
  shadow[n]=raw(qkey(current,n));
  const s=state(qkey(current,n));
  for(const k of ['p','grade','pin'])if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={};
  shelf[n]=s
 }
 return shelf[n]
}
function answered(v){return typeof v==='number'||typeof v==='string'&&v.trim().length>0}
function hasMark(c,n){
 const s=state(qkey(c,n));return Object.values(s.p||{}).filter(answered).length
}
const extended='SP1007-9';
const originalCode=c=>c===extended?'SP1007':c;
const showCode=c=>c===extended?'SP1007 · 9 chương':c;
function lawSwitch(c,tests=false){
 if(originalCode(c)!=='SP1007')return '';
 const nine=c===extended;
 const other=(nine?'SP1007':extended)+(tests?'/de':'');
 const pages=window.PHAPLUAT240;
 return '<div class="lawSwitch"><div class="row"><b>'+(nine?'9 chương · Đề cương HK251':'5 chương · Theo bài giảng đã lưu')+'</b>'+go(other,nine?'Đổi sang 5 chương':'Đổi sang 9 chương →')+'</div>'+
  note(nine?'Đã làm bản 5 chương? Trong từng đề, mở Hiển thị và chọn 12 câu bổ sung. Điểm phần này được lưu riêng trong đề.':'Bản 9 chương bổ sung Hiến pháp, hành chính, bảo hiểm và kinh doanh. Hai bản có 58 câu chung mỗi đề và lưu điểm độc lập.','sub')+
  pick('pdf/SP1007-9-240.pdf','In riêng 240 câu bổ sung và lời giải · '+pages.n+' tr.','pdf')+'</div>'
}
function helpers(c){
 let ans=isMc()?pick('pdf/'+c+'-tra-nhanh.pdf','Bảng dò 20 đề · 2 tr.','pdf'):'';
 return '<details class="source smalltools"><summary>Phiếu in'+(isMc()?' và bảng đáp án':'')+'</summary><div class="pdfs">'+
 pick('pdf/Phieu-'+cour.nq+'-cau.pdf',isMc()?'Phiếu trả lời 70 câu':'Phiếu tự chấm 30 câu','pdf')+ans+'</div></details>'
}
function originalChapters(c,ch){
 if(c!==extended)return pick('../#'+c+'/'+ch.n,'Bài giảng đầy đủ');
 const ns=[...new Set(ch.ss.filter(s=>s.base).map(s=>s.base.split('.')[0]))];
 return ns.length?ns.map(n=>pick('../#SP1007/'+n,'Bài giảng gốc · Ch. '+n)).join(''):go(extended+'/de','Luyện đề 9 chương')
}
function extraOnly(){return current===extended&&mode==='de'&&id('filter')?.value==='fresh'}
function freshBar(){
 if(current!==extended||mode!=='de')return;
 const k=extraOnly(),el=id('freshInfo');
 const sel=displaySet.filter(x=>x.q.fresh).map(stats);
 let score=sel.filter(o=>o.good).length,done=sel.filter(o=>o.done).length;
 el.hidden=!k;
 if(k){
  const groups=window.PHAPLUAT240.groups[testNum-1],t=getTest(testNum);
  el.innerHTML='<b>Phần bổ sung &nbsp; · &nbsp; '+done+'/12 đã làm'+(t.hot||t.done?' &nbsp; · &nbsp; '+score+' đúng':'')+'</b><br>'+pick('pdf/SP1007-9-240.pdf#page='+groups.de[0],'In đề · tr. '+groups.de.join('–'),'pdf')+' &nbsp; '+pick('pdf/SP1007-9-240.pdf#page='+groups.giai[0],'Giải · tr. '+groups.giai.join('–'),'pdf');
 }
 for(const i of ['grade','finish'])id(i).textContent=k?'Chấm 12 câu bổ sung':'Chấm và xem lời giải'
}

function stamp(c,sz=56){return '<img class="stamp" alt="" width="'+sz+'" height="'+sz+'" src="../web-assets/nhan/'+originalCode(c)+'.svg">'}
function pdf(c,type,chapter=0,custom=''){
 const d=courses[c].docs[type];if(!d)return '';
 const group=chapter>0?d.groups.find(t=>t[0]===chapter):null;
 let t=custom||({so:'Sổ ôn',de:'Tập đề',giai:'Lời giải'})[type];
 t+=group?' · tr. '+group[2]+'–'+group[3]:' · '+d.n+' tr.';
 return pick('pdf/'+c+'-'+type+'.pdf'+(type==='giai'?'?v='+window.CKVER:'')+(group?'#page='+group[2]:''),t,'pdf')
}
function pdfs(c,chapter=0,study=false){
 return '<div class="pdfs">'+(study||!chapter?pdf(c,'so',chapter):'')+(!study?pdf(c,'de',chapter,chapter?'Đề PDF':'')+pdf(c,'giai',chapter):'')+'</div>'
}
function load(c,type){
 const k=c+'-'+type;if(holder[k])return holder[k];
 holder[k]=new Promise((ok,no)=>{
  const f=document.createElement('script');f.src='data/'+c+(type==='book'?'-so':'')+'.js?v='+window.CKVER;
  const key=type==='book'?'ONSACH':'ONDE';
  f.onload=()=>{const v=window[key];if(!Array.isArray(v))return no(Error('data'));cached[k]=v;ok(v)};f.onerror=()=>{delete holder[k];no(Error('data'))};document.head.append(f)
 });return holder[k]
}
function sourceList(c){
 const d=courses[c];return '<details class="source"><summary>Nguồn và hình thức thi</summary>'+note(d.guide)+'<ul>'+d.source.map(([s,u])=>'<li>'+(u?pick(u,s):esc(s))+'</li>').join('')+'</ul></details>'
}
function home(){
 const cards=Object.entries(courses).filter(([k])=>k!==extended).map(([c,d])=>{
  const count=Array.from({length:d.nt},(_,i)=>hasMark(c,i+1)).reduce((x,y)=>x+y,0);
  const recent=state(tracker(c)),lab=d.format==='lab';
  return '<article class="course"><div class="row"><div class="grow"><span class="eyebrow">'+c+'     ·     '+(lab?'THÍ NGHIỆM':d.format==='mc'?'TRẮC NGHIỆM':'TỰ LUẬN')+'</span><h2>'+go(c,d.name)+'</h2></div>'+stamp(c,62)+'</div>'+
    (c==='SP1007'?'<p class="focus">5 chương · '+go(extended,'Mở bản 9 chương theo HK251 →','law-alt')+'</p>':note(d.hook,'focus'))+'<div class="sub">'+d.nch+(lab?' phần thực hành':' chương')+' &nbsp; · &nbsp; '+d.nss+' tiểu mục'+(lab?'':' &nbsp; · &nbsp; '+d.nt+' đề × '+d.nq+' câu')+'</div>'+
    '<div class="actions">'+go(c,recent.id?'Đọc tiếp '+recent.id:'Mở sổ ôn','primary')+(lab?'':go(c+'/de',count?'Làm tiếp · '+num(count)+' câu đã ghi':'Luyện đề','outline'))+'</div>'+
    pdfs(c)+'</article>'
 }).join('');
 return '<div class="home"><section class="intro"><span class="eyebrow">HỌC KỲ 262 &nbsp; / &nbsp; TÁM MÔN</span><h1>Ôn cuối kỳ</h1><p>Đọc phần cốt lõi theo chương, làm đề nâng cao rồi đối chiếu lời giải. Hai môn thí nghiệm có sơ đồ, lý do từng thao tác và phiếu ghi số liệu.</p></section><div class="coursegrid">'+cards+'</div><aside class="legal">'+
 note('Mỗi tệp PDF có mục lục bấm được. Khi muốn in một đề, mở Luyện đề và xem đúng khoảng trang bên dưới số đề. Các đề nền của HK262 vẫn ở mục Thi thử.')+
 note(window.CKNOTE.source)+note('Tiến độ được lưu trong trình duyệt này. Khi đã kết nối Sổ riêng, bấm Đồng bộ ngay trước khi đổi máy. Chỉ tự chấm bài tự luận sau khi đã viết lời giải của mình.')+'</aside></div>'
}
function lesson(t,c){return '../#'+c+'/'+t.split('.')[0]}
function titleSide(c,lower){
 return '<div class="sidehead">'+stamp(c,42)+'<div><div class="eyebrow">'+showCode(c)+'</div><strong>'+esc(cour.name)+'</strong></div></div>'+lower
}
window.esc=esc;
function table(p){
 if(p.viz&&typeof window.mkVisual==='function'){
  try{return '<div class="prompt">'+esc(p.p)+'</div>'+mkVisual([p.viz[0],p.cap,p.viz[1]])}catch{}
 }
 return '<div class="prompt">'+esc(p.p)+'</div>'+(p.tbl?'<div class="table"><table>'+(p.cap?'<caption>'+esc(p.cap)+'</caption>':'')+p.tbl.map((row,i)=>'<tr>'+row.map(v=>i?'<td>'+esc(v)+'</td>':'<th scope="col">'+esc(v)+'</th>').join('')+'</tr>').join('')+'</table></div>':'')
}
function labPage(c,l){
 return '<section class="lab"><h3>'+esc(l.title)+'</h3><p>'+esc(l.op)+'</p><figure><img src="hinh/'+c+'-'+l.n+'.svg" width="500" height="128" alt="'+esc(l.title)+'"></figure><h4>Thao tác và lý do</h4><ol class="procedure">'+l.how.map(([k,v])=>'<li><b>'+esc(k)+'</b>'+note(v)+'</li>').join('')+'</ol><div class="example"><b>Tự tính lại</b>'+note(l.ex)+'</div><p class="danger"><b>Điểm dễ sai</b> &nbsp; '+esc(l.trap)+'</p><p class="sub">Cột cần ghi trong phiếu &nbsp; · &nbsp; '+l.columns.map(esc).join(' &nbsp; / &nbsp; ')+'</p></section>'
}
function example(ex){
 return '<section class="worked"><div class="eyebrow">VẬN DỤNG &nbsp; / &nbsp; '+ex.id+'</div><h3>'+esc(ex.title)+'</h3>'+table(ex.data)+'<h4>'+esc(ex.ask)+'</h4><details><summary>Đối chiếu cách giải</summary><ol>'+ex.guide.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><h4>Khi đổi điều kiện</h4>'+ex.key.map(x=>note(x)).join('')+'</details></section>'
}
function sprint(c,b){
 const head='<div class="row"><span class="sub">Thử trả lời trước khi đọc dòng giải thích. Nhấn số mục để xem kỹ.</span>'+pdf(c,'so',100,'In riêng')+'</div>';
 return '<details id="sprint" class="sprint"><summary>Ôn gấp &nbsp; · &nbsp; '+b.length+' câu tự kiểm tra</summary>'+head+b.map(ch=>{
 const [q,x,y]=ch.quick;
 const name=c==='PH1007'?(ch.n===1?'Mở đầu':'Bài '+(ch.n-1)):(c==='CH2111'?'Bài ':'Chương ')+ch.n;
 return '<div class="fastrow"><h3><button type="button" data-fast="c'+ch.n+'">'+esc(name)+' ↘</button>'+esc(q)+'</h3>'+note(x)+'<p class="diff"><b>Nếu đổi đề</b> &nbsp; '+esc(y)+'</p></div>'
 }).join('')+'</details>'
}
function reading(c,b){
 const lab=isLab(),tr=state(tracker(c));
 const menu=b.map(d=>'<div class="chapterlink" data-c="'+d.n+'"><button class="chapbtn" data-jump="c'+d.n+'">'+esc(d.title.match(/^(Bài |Mở đầu)/)?d.title:d.n+'. '+d.title)+'</button><div class="sublinks">'+d.ss.map(s=>'<button data-jump="s'+s.id+'">'+esc(s.id+'  '+s.title)+'</button>').join('')+'</div></div>').join('');
 const left=titleSide(c,'<div class="actions">'+(lab?'':go(c+'/de','Luyện '+cour.nt+' đề','primary'))+A('../#'+originalCode(c),'Bài giảng','outline')+'</div>'+pdfs(c,0,true)+'<div id="where" class="sub" role="status">Mục lục</div><button type="button" class="chapbtn quicklink" data-fast="sprint">Ôn gấp theo '+(lab?'buổi':'chương')+' ↑</button><div class="navchap">'+menu+'</div>');
 const right='<header class="chaptertitle"><span class="eyebrow">'+(lab?'SỔ ÔN THÍ NGHIỆM':'SỔ ÔN CUỐI KỲ')+' &nbsp; / &nbsp; '+cour.nss+' TIỂU MỤC</span><h1>'+esc(cour.name)+'</h1>'+lawSwitch(c)+note(cour.hint,'lead')+note(cour.guide,'sub')+(lab?note(window.CKNOTE.lab,'sub'):'' )+sourceList(c)+'</header>'+sprint(c,b)+
  b.map(ch=>'<section class="chapter"><header class="chhead needle" id="c'+ch.n+'" data-id="" data-ch="'+ch.n+'"><div class="eyebrow">'+(lab?'THỰC HÀNH':'CHƯƠNG '+pad(ch.n))+'</div><h2>'+esc(ch.title)+'</h2><div class="actions">'+originalChapters(c,ch)+pdf(c,'so',ch.n,'Bản in')+'</div></header>'+
  (lab?labPage(c,ch.lab):'')+ch.ss.map(s=>'<section class="unit needle" id="s'+s.id+'" data-id="'+s.id+'" data-ch="'+ch.n+'"><h3><span>'+s.id+'</span>'+esc(s.title)+'</h3><p class="formula">'+esc(s.key)+'</p><dl>'+s.concept.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl><p><strong>Dấu hiệu phân biệt</strong> &nbsp; '+esc(s.care)+'</p><aside class="recall"><h4>'+esc(s.test[0])+'</h4><details><summary>Xem lời giải ngắn</summary>'+note(s.test[1])+'<p class="sub">Dễ nhầm với nhận định “'+esc(s.sample[0])+'”. '+esc(s.sample[1])+'</p></details></aside></section>').join('')+
  (lab?'':example(ch.example))+'</section>').join('')+
  '<div class="actions">'+(lab?pdf(c,'so'):go(c+'/de','Chuyển sang luyện đề →','primary'))+go('','Chọn môn khác')+'</div>';
 return '<div class="layout"><aside class="rail">'+left+'</aside><article class="reader">'+right+'</article></div>'
}
function observeReader(b,dest){
 const items=[...document.querySelectorAll('.needle')],rail=document.querySelector('.rail');
 let active='',raf=0;
 const work=()=>{
  if(!items[0]?.isConnected)return;
  raf=0;let p=items.filter(e=>e.getBoundingClientRect().top<=135).pop();
  const atEnd=document.documentElement.scrollHeight-innerHeight-scrollY<24;if(atEnd)p=items.at(-1);
  if(!p)p=items[0];if(active===p.id)return;active=p.id;
  for(const node of document.querySelectorAll('.chapterlink'))node.classList.toggle('here',node.dataset.c===p.dataset.ch);
  let now;
  for(const elem of document.querySelectorAll('[data-jump]')){elem.classList.toggle('here',elem.dataset.jump===p.id);if(elem.dataset.jump===p.id)now=elem}
  if(now&&rail){const y=now.getBoundingClientRect().top,top=rail.getBoundingClientRect().top;if(y>innerHeight-64||y<top+6)rail.scrollTop+=y-top-rail.clientHeight*.42}
  const n=atEnd?cour.nss:items.filter(e=>e.dataset.id&&e.getBoundingClientRect().top<=135).length;
  id('where').textContent=(p.dataset.id?'Đang đọc '+p.dataset.id:'Mục lục')+'  ·  '+Math.min(cour.nss,n)+' / '+cour.nss+' tiểu mục';
  if(p.dataset.id||scrollY>200)store(tracker(current),{id:p.dataset.id||'',at:p.id})
 };
 const onmove=()=>{if(!raf)raf=requestAnimationFrame(work)};
 let pos=dest&&id(dest);
 if(pos)pos.scrollIntoView({block:'start'});work();
 addEventListener('scroll',onmove,{passive:true});
 watch=()=>{removeEventListener('scroll',onmove);cancelAnimationFrame(raf)}
}
function overview(c,b){
 const d=cour,per=d.nq;
 let cards='';
 for(let start=1;start<=d.nt;start+=5){
  const group=Math.ceil(start/5);cards+='<section class="group"><div class="row"><h2>Cụm '+pad(group)+' <small>Đề '+pad(start)+' – '+pad(start+4)+'</small></h2>'+go(c+'/nhom/'+group+'/1','Ôn ngược theo chương →')+'</div><div class="examlist">';
  for(let j=start;j<start+5;j++){
   const test=getTest(j),ready=Object.values(test.p).filter(answered).length,summary=(test.done&&Number.isFinite(test.points))?(' · '+test.points+'/'+(per*(isMc()?1:3))+' điểm'):'';
   cards+='<div class="examrow"><a class="examname" href="#'+c+'/de/'+j+'"><strong>Đề '+pad(j)+'</strong><span>'+ (test.done?'Đã chữa':ready?'Đã làm '+ready+'/'+per:'Chưa bắt đầu')+summary+'</span><progress value="'+ready+'" max="'+per+'"></progress></a>'+pdfs(c,j)+'</div>'
  }
  cards+='</div></section>'
 }
 const menu=titleSide(c,'<div class="actions">'+go(c,'Mở sổ ôn','primary')+A('../#mock/'+originalCode(c),'40 đề nền','outline')+'</div><h4>In cả tập</h4>'+pdfs(c)+helpers(c)+note('Chọn riêng khoảng trang hiển thị ở từng đề khi mở hộp thoại in.','sub')+sourceList(c));
 return '<div class="layout"><aside class="rail">'+menu+'</aside><article class="reader"><div class="chaptertitle"><span class="eyebrow">'+showCode(c)+' &nbsp; / &nbsp; '+d.nt+' ĐỀ × '+per+' CÂU</span><h1>'+esc(d.label)+'</h1>'+lawSwitch(c,true)+note(d.guide,'lead')+note(isMc()?window.CKNOTE.mc:window.CKNOTE.wr)+note(window.CKNOTE.source,'sub')+'</div>'+cards+'</article></div>'
}

function qItem(rec,pos){
 const {q,n,j}=rec,key=n+'-'+j,s=getTest(n),choice=s.p[j],chosen=s.pin[j];
 const answer=isMc()?'<div class="choices">'+q.o.map((v,ix)=>'<label><input type="radio" name="t'+key+'" value="'+ix+'" '+(choice===ix?'checked':'')+'><b>'+'ABCD'[ix]+'.</b><span>'+esc(v)+'</span></label>').join('')+'</div>':
 '<label class="writing">Lời giải của bạn<textarea rows="4" maxlength="6500" placeholder="Nêu dữ kiện, lập luận và kết luận…" data-text>'+esc(choice||'')+'</textarea></label>';
 const grade=isMc()?'':'<label class="grade">Tự chấm <select data-grade aria-label="Tự chấm câu '+(j+1)+'"><option value="">Chưa chấm</option>'+[0,1,2,3].map(x=>'<option '+(s.grade[j]===x?'selected':'')+' value="'+x+'">'+x+' / 3</option>').join('')+'</select></label><p class="sub">Mỗi ý một điểm cho việc chọn đúng dữ kiện, giải thích được quan hệ và kết luận đúng phạm vi. Nếu câu có hai phần, hãy làm đủ cả hai.</p>';
 const sol=(isMc()?'<div class="solutionname">Đáp án '+'ABCD'[q.ans]+' &nbsp; · &nbsp; '+esc(q.o[q.ans])+'</div>':'')+
 '<dl>'+q.sol.map(([l,t])=>'<div><dt>'+esc(l)+'</dt><dd>'+esc(t)+'</dd></div>').join('')+'</dl>'+grade+
 '<div class="crumbs"><span>Ôn lại</span>'+q.refs.map(ref=>pick('./#'+current+'/s/'+ref,ref)).join('')+
 (q.src?'<span>Tình huống gốc &nbsp; '+q.src.map(([m,i])=>'Đề '+pad(m)+' câu '+pad(i)).join(' · ')+'</span>':'')+'</div>';
 return '<section class="question" id="qa'+pos+'" data-idx="'+pos+'"><div class="row"><div><span class="eyebrow">'+(mode==='nhom'?'ĐỀ '+pad(n)+' &nbsp; / &nbsp; ':'')+'CÂU '+pad(j+1)+'</span><span class="tag">'+(q.fresh?'* Bổ sung · ':'')+esc(q.tag)+'</span></div><button data-pin aria-pressed="'+!!chosen+'" aria-label="Đánh dấu câu '+(j+1)+'">'+(chosen?'★ Đã đánh dấu':'☆ Đánh dấu')+'</button></div>'+
 q.p.map(table).join('')+(q.ask?'<p class="ask">'+esc(q.ask)+'</p>':'')+answer+'<details class="solution" '+(s.done||q.fresh&&s.hot?'open':'')+'><summary>'+(isMc()?'Đối chiếu lời giải':'Xem bài mẫu và tự chấm')+'</summary><div class="explain">'+sol+'</div></details></section>'
}
function paper(c,b,all,n,chap){
 const group=mode==='nhom';questions=all;testNum=n;
 if(group){
  displaySet=[];for(let t=(n-1)*5+1;t<=n*5;t++)for(let j=0;j<cour.nq;j++){
   const q=all[t-1][j];if(q.refs.some(x=>Number(x.split('.')[0])===chap))displaySet.push({q,n:t,j})
  }
 }else displaySet=all[n-1].map((q,j)=>({q,n,j}));
 const title=group?'Cụm '+pad(n)+' · Chương '+chap:'Đề '+pad(n);
 const left=titleSide(c,go(c+'/de','← Danh sách đề','back')+
  (group?'<label class="label">Chương cần ôn<select id="chapter">'+b.map(obj=>'<option value="'+obj.n+'" '+(obj.n===chap?'selected':'')+'>'+esc(obj.n+'. '+obj.title)+'</option>').join('')+'</select></label>':'')+
  '<div class="panel"><div id="score"></div><progress id="prog" max="'+displaySet.length+'" value="0"></progress><div id="saved" class="sub" role="status"></div></div>'+
  '<label class="label">Hiển thị<select id="filter"><option value="all">Tất cả câu</option>'+(c===extended&&!group?'<option value="fresh">12 câu bổ sung</option>':'')+'<option value="missing">Chưa trả lời</option><option value="pin">Đã đánh dấu</option><option value="wrong">'+(isMc()?'Cần làm lại sau khi chấm':'Tự chấm dưới 3 điểm')+'</option></select></label>'+
  (c===extended&&!group?'<div class="smallfresh" id="freshInfo" hidden></div>':'')+'<div id="grid">'+displaySet.map((v,p)=>'<button data-jump="qa'+p+'" title="Đề '+v.n+', câu '+(v.j+1)+'">'+(group?v.n+'·'+(v.j+1):v.j+1)+'</button>').join('')+'</div>'+
  '<button class="primary full" id="grade">'+(isMc()?'Chấm và xem lời giải':'Mở bài mẫu để tự chấm')+'</button>'+
  '<div class="actions"><button id="saveCopy" class="quiet">Tải bản làm</button><button class="quiet" id="closeAll">Thu lời giải</button></div>'+
  (group?'':pdfs(c,n)));
 const right='<div class="paperhead"><div class="eyebrow">'+esc(cour.label)+' &nbsp; / &nbsp; '+displaySet.length+' CÂU</div><h1>'+title+'</h1>'+
 (group?note(b[chap-1].title,'lead')+note('Đang ôn ngược theo chương từ đề '+pad(n*5-4)+' đến '+pad(n*5)+'. Câu liên chương có thể xuất hiện ở nhiều chương. Câu trả lời và điểm tự chấm được dùng chung với đề gốc.','sub'):note(isMc()?window.CKNOTE.mc:window.CKNOTE.wr,'sub'))+
 (c===extended&&!group?note('Các câu có dấu * là 12 câu thay mới. Dùng mục Hiển thị bên trái để làm và chấm riêng phần bổ sung.','sub'):'')+'<div id="notice" role="status"></div></div>'+
 displaySet.map(qItem).join('')+'<div id="empty" hidden>Không có câu nào khớp bộ lọc. Đổi sang Tất cả câu để tiếp tục.</div>'+
 '<div class="after"><button id="finish" class="primary">'+(isMc()?'Chấm bài':'Xem hướng dẫn tự chấm')+'</button>'+
 ((!group&&n<cour.nt)?go(c+'/de/'+(n+1),'Đề kế tiếp →'):go(c+'/de','Về danh sách đề'))+'</div>';
 return '<div class="layout take"><aside class="rail">'+left+'</aside><article class="reader">'+right+'</article></div>'
}
function stats(v){
 const {n,j,q}=v,s=getTest(n),done=answered(s.p[j]);
 const checked=isMc()?s.done||fold||(q.fresh&&s.hot):typeof s.grade[j]==='number';
 const good=isMc()?s.p[j]===q.ans:s.grade[j]===3;
 return {done,checked,good,pin:!!s.pin[j],mark:checked?(isMc()?(good?1:0):s.grade[j]):0}
}
function summary(applyFilter=false){
 if(!id('grid'))return;
 const list=displaySet.map(stats);const n=list.length,done=list.filter(x=>x.done).length,checked=list.filter(x=>x.checked).length,pts=list.reduce((a,v)=>a+v.mark,0);
 id('score').textContent='Đã làm '+done+' / '+n+(checked?'  ·  '+(isMc()?pts+' đúng':pts+' / '+(checked*3)+' điểm'):'');
 id('prog').value=done;
 const f=id('filter').value;let visible=0;
 for(const [p,x]of list.entries()){
  const section=id('qa'+p),btn=id('grid').children[p];
  const mark=x.done?(x.checked?(x.good?'good':'retry'):'done'):(x.checked?'unanswered':'');
  const item=displaySet[p],stateLabel=!x.done?'Chưa trả lời':!x.checked?'Đã trả lời':isMc()?(x.good?'Đúng':'Sai'):'Tự chấm '+x.mark+' trên 3';
  const hint='Đề '+item.n+', câu '+(item.j+1)+' · '+stateLabel+(x.pin?' · Đã đánh dấu':'');
  const cls=mark+(x.pin?' pinned':'')+(btn.classList.contains('active')?' active':'');
  if(btn.className!==cls)btn.className=cls;
  if(btn.title!==hint){btn.title=hint;btn.setAttribute('aria-label',hint)}
  if(applyFilter){const ok=f==='all'||(f==='fresh'&&displaySet[p].q.fresh)||(f==='missing'&&!x.done)||(f==='pin'&&x.pin)||(f==='wrong'&&x.checked&&!x.good);
   section.hidden=!ok;btn.hidden=!ok}
  if(!section.hidden)visible++;
  if(isMc()){
   section.classList.toggle('graded',!!x.checked)
   if(x.checked)section.querySelectorAll('.choices label').forEach((l,i)=>{l.classList.toggle('right',displaySet[p].q.ans===i);l.classList.toggle('rejected',l.querySelector('input').checked&&i!==displaySet[p].q.ans)})
  }
 }
 id('empty').hidden=visible!==0;freshBar()
}
function holdChanges(){
  freeze=true;error('Có bản mới từ thẻ hoặc máy khác. Đã tạm dừng ghi để giữ cả hai bản. Tải bản làm nếu cần rồi tải lại trang.');
  host.querySelectorAll('textarea,input,[data-grade],[data-pin]').forEach(x=>x.disabled=true);
}
function saveOne(n,j){
 const s=getTest(n);let p=s.p,done=Object.keys(p).length;const pts=isMc()?questions[n-1].filter((q,k)=>q.ans===p[k]).length:Object.values(s.grade).reduce((v,u)=>v+u,0);
 if(!isMc())s.done=Object.keys(s.grade).length===cour.nq;
 if(s.done)s.points=pts;else delete s.points;
 if(Number.isInteger(j))s.where=j;
 const k=qkey(current,n);
 if(shadow[n]!==raw(k)){holdChanges();return}
 if(!store(k,s))return;
 shadow[n]=JSON.stringify(s);
 if(id('saved'))id('saved').textContent='Đã lưu trên máy · '+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})
}
function gradeAll(){
 if(freeze)return;
 if(extraOnly()){
  getTest(testNum).hot=true;saveOne(testNum);if(freeze)return;
  summary(true);
  for(let p=0;p<displaySet.length;p++)if(displaySet[p].q.fresh)id('qa'+p).querySelector('details.solution').open=true;
  const stats12=displaySet.filter(v=>v.q.fresh).map(stats);
  id('notice').textContent='Phần bổ sung có '+stats12.filter(o=>o.good).length+'/12 câu đúng, '+stats12.filter(o=>!o.done).length+' câu trống. Điểm cả đề chỉ tính khi bạn chấm đủ bộ.';
  id('notice').scrollIntoView({block:'start'});return
 }
 fold=true;
 if(mode==='de'&&isMc()){
  getTest(testNum).done=true;saveOne(testNum);
 }
 id('filter').value='all';summary(true);
 for(let p=0;p<displaySet.length;p++)id('qa'+p).querySelector('details.solution').open=true;
 const count=displaySet.map(stats).filter(v=>v.done).length;
 id('notice').textContent=isMc()?id('score').textContent+'. '+(count<displaySet.length?'Còn '+(displaySet.length-count)+' câu bỏ trống. ':'')+'Chọn bộ lọc “Cần làm lại” để xem phần sai và câu chưa trả lời.':'Đã mở lời giải. Đối chiếu từng bước rồi tự ghi 0 đến 3 điểm cho mỗi câu. Trang không tự đánh giá bài viết.';
 id('notice').scrollIntoView({block:'start'})
}
function bindPaper(n,focus){
 id('filter').onchange=()=>{id('notice').textContent='';summary(true);const el=host.querySelector('.question:not([hidden])');(el||id('empty')).scrollIntoView({block:'start'})};
 if(id('chapter'))id('chapter').onchange=e=>location.hash=current+'/nhom/'+n+'/'+e.target.value;
 id('grade').onclick=id('finish').onclick=gradeAll;
 id('closeAll').onclick=()=>{host.querySelectorAll('.solution').forEach(x=>x.open=false)};
 id('saveCopy').onclick=()=>{
  const lst=displaySet.filter(v=>!extraOnly()||v.q.fresh).map(v=>{const s=getTest(v.n),hit=s.p[v.j];return 'Đề '+v.n+' · Câu '+(v.j+1)+'\n'+v.q.p.map(p=>p.p+(p.cap?'\n'+p.cap:'')+(p.tbl?'\n'+p.tbl.map(u=>u.join('  |  ')).join('\n'):'')).join('\n')+'\n'+v.q.ask+'\n'+(isMc()?v.q.o.map((x,i)=>'ABCD'[i]+'. '+x).join('\n')+'\n':'')+'Bài làm  '+(answered(hit)?(isMc()?'ABCD'[hit]:hit):'—')+(!isMc()&&s.grade[v.j]!==undefined?'\nTự chấm  '+s.grade[v.j]+'/3':'')});
  const u=URL.createObjectURL(new Blob(['\uFEFF'+cour.name+' · HK262\n\n'+lst.join('\n\n')],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=u;link.download=current+'-'+mode+'-'+n+(id('chapter')?'-C'+id('chapter').value:'')+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(u),5000)
 };
 summary(true);
 const pos=focus?displaySet.findIndex(v=>v.j===focus-1):mode==='de'?getTest(n).where:undefined;
 if(pos>=0&&id('qa'+pos))id('qa'+pos).scrollIntoView({block:'start'});
 const buttons=[...id('grid').children],qs=[...document.querySelectorAll('.question')];
 const spy=new IntersectionObserver(data=>{
  const top=qs.findIndex(v=>!v.hidden&&v.getBoundingClientRect().bottom>119);
  if(top<0)return;
  buttons.forEach((b,i)=>b.classList.toggle('active',i===top));const b=buttons[top],grid=id('grid');
  if(b.offsetTop-grid.scrollTop>grid.clientHeight-21||b.offsetTop-grid.scrollTop<0)grid.scrollTop=b.offsetTop-30
 },{rootMargin:'-110px 0px -30% 0px',threshold:0});
 qs.forEach(el=>spy.observe(el));watch=()=>spy.disconnect()
}
function act(e){
 const el=e.target,block=el.closest('.question');if(!block||freeze)return;
 const record=displaySet[Number(block.dataset.idx)],{n,j}=record,s=getTest(n);
 if(el.matches('textarea[data-text]')){
  if(el.value.trim())s.p[j]=el.value;else delete s.p[j];
  delete s.grade[j];block.querySelector('[data-grade]').value='';
 }else if(el.matches('input[type=radio]'))s.p[j]=Number(el.value);
 else if(el.matches('[data-grade]')){
  if(!answered(s.p[j])&&el.value!==''){s.p[j]='[Đã làm trên giấy]';block.querySelector('textarea').placeholder='Đã làm trên giấy. Có thể ghi nhận xét tại đây.'}
  if(el.value==='')delete s.grade[j];else s.grade[j]=Number(el.value)
 }else if(el.matches('[data-pin]')){
  if(s.pin[j])delete s.pin[j];else s.pin[j]=true;
  el.setAttribute('aria-pressed',String(!!s.pin[j]));el.textContent=s.pin[j]?'★ Đã đánh dấu':'☆ Đánh dấu'
 }else return;
 saveOne(n,j);summary()
}
host.addEventListener('input',act);
host.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.hasAttribute('data-pin'))act({target:el});
 else if(el.dataset.fast){
   id('sprint').open=true;id(el.dataset.fast)?.scrollIntoView({block:'start'})
 }else if(el.dataset.jump)id(el.dataset.jump)?.scrollIntoView({block:'start'})
});
window.addEventListener('storage',e=>{
 if(e.key==='hk262:giao-dien'){paint();return}
 if(!e.key?.startsWith('hk262:ck1:')||e.key.startsWith('hk262:ck1:chuong:'))return;
 if(!id('grid')){if(!current||mode==='de')render();return}
 if(displaySet.some(v=>qkey(current,v.n)===e.key)){
  holdChanges();
 }
});
async function render(){
 if(watch){watch();watch=null}
 const seq=++renderSeq;const [c,what,num1,num2]=path(),n=parseInt(num1,10),t=Number(num2);
 current=Object.hasOwn(courses,c)?c:'';mode=what||'';shelf={};shadow={};fold=false;questions=[];displaySet=[];freeze=false;error('');
 window.scrollTo(0,0);id('breadcrumb').innerHTML='';host.setAttribute('aria-busy','true');
 try{
  if(!current){document.title='Ôn cuối kỳ · HK262';host.innerHTML=home();return}
  cour=courses[c];
  document.title=originalCode(c)+' · '+cour.name+' · Ôn cuối kỳ';
  id('breadcrumb').innerHTML=go(c,showCode(c))+'<span>/</span>'+A('../#'+originalCode(c),'Bài giảng')+(cour.nt?' <span>/</span> '+go(c+'/de','Bộ đề'):'');
  const test=cour.nt&&((mode==='de'&&n>=1&&n<=cour.nt)||(mode==='nhom'&&n>=1&&n<=cour.nt/5&&t>=1&&t<=cour.nch));
  host.innerHTML='<p>Đang mở '+esc(c)+'…</p>';
  const [b,all]=await Promise.all([load(c,'book'),test?load(c,'exams'):null]);
  if(seq!==renderSeq)return;window.ONSACH=b;if(all)window.ONDE=all;
  if(test){host.innerHTML=paper(c,b,all,n,t);bindPaper(n,mode==='de'&&t>=1&&t<=cour.nq?t:0)}
  else if(cour.nt&&mode==='de'){host.innerHTML=overview(c,b)}
  else{host.innerHTML=reading(c,b);if(mode==='gap')id('sprint').open=true;observeReader(b,mode==='gap'?'sprint':mode==='s'?'s'+num1:mode==='chuong'?'c'+n:state(tracker(c)).at)}
 }catch(e){
  host.innerHTML='<p>Chưa mở được phần này. Kiểm tra kết nối rồi tải lại. Các bản in vẫn có trong trang chọn môn.</p>'+go('','Về tám môn');console.error(e)
 }finally{if(seq===renderSeq)host.removeAttribute('aria-busy')}
}
addEventListener('hashchange',render);render()
})();
