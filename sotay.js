'use strict';
const el=id=>document.getElementById(id),main=el('noi-dung'), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), str=x=>esc(x).replace(/\n/g,'<br>'),norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const codes=Object.keys(META).filter(c=>DATA[c]),localKey='hk262:study-v1',timeKey='hk262:round',days=86400000,allq={},sections={},maps={};
const sumlist=codes.reduce((s,c)=>s+DATA[c].qs.length,0);
for(const c of codes){let d=DATA[c];sections[c]=d.ch.flatMap(ch=>ch.sections);maps[c]=Object.fromEntries(sections[c].map(s=>[s.id,s]));d.qs.forEach(q=>allq[q.id]=q)}
// Bản chuyển máy cá nhân vẫn đọc được dữ liệu HK262-1 của các mốc trước.
let chuyenDuLieu=false;
const khoHK=()=>window.HK262Luu;
function nhMap(r){return r!==null&&typeof r==='object'&&!Array.isArray(r)}
function nhTiepTuc(r){
 try{
  if(!nhMap(r)||r.rev!==3||!codes.includes(r.c)||typeof r.mode!=='string'||!Object.hasOwn(modes,r.mode)||r.ended)return null;
  const c=r.c,mode=r.mode,loop=mode==='loop',exam=mode==='exam',max=DATA[c].qs.length;
  const valid=id=>typeof id==='string'&&id.startsWith(c+'-')&&Object.hasOwn(allq,id);
  const list=ids=>Array.isArray(ids)&&ids.length>0&&ids.length<=max&&ids.every(valid)&&new Set(ids).size===ids.length;
  if(!list(r.order)||!Number.isSafeInteger(r.i)||r.i<0||r.i>=r.order.length)return null;
  const ids=r.ids??r.order;
  if(!list(ids)||!r.order.every(id=>ids.includes(id))||loop&&ids.length!==r.order.length)return null;
  const scope=r.scope??'all';
  if(typeof scope!=='string'||scope.length>120||!(scope==='all'||Object.hasOwn(maps[c],scope)||scope.split(',').every(n=>DATA[c].ch.some(t=>String(t.n)===n))))return null;
  const start=r.started,round=r.round,n=r.order.length,pack=r.pack?fixedPacks(c).find(p=>p.key===r.pack):null;
  if(!Number.isSafeInteger(start)||start<=0||start>=8.64e15||!Number.isSafeInteger(round)||round<1||round>1e9||!loop&&round!==1)return null;
  if(r.pack&&(!exam||!pack||pack.order.join('|')!==r.order.join('|')||pack.scope!==scope))return null;
  const minutes=r.minutes??0;
  if(!Number.isInteger(minutes)||minutes<0||minutes>360||!exam&&minutes||pack&&minutes!==pack.minutes||r.deadline!==(minutes?start+minutes*60000:0))return null;
  if(!nhMap(r.picks)||!(nhMap(r.pairs)||Array.isArray(r.pairs))||!Array.isArray(r.history)||r.history.length>1200||exam&&r.history.length)return null;
  const index=k=>/^(0|[1-9]\d*)$/.test(k)&&Number(k)<n;
  const picks={},pairs={};
  for(const [k,a]of Object.entries(r.pairs)){
   if(!index(k)||!nhPermutation(a)||pack&&pack.pairs[k].join('')!==a.join(''))return null;
   pairs[k]=a.slice()
  }
  if(!pairs[r.i]||pack&&Object.keys(pairs).length!==n)return null;
  for(const [k,x]of Object.entries(r.picks)){
   if(!index(k)||!Number.isInteger(x)||x<0||x>3||!pairs[k])return null;
   picks[k]=x
  }
  const oldN=r.oldN??0,oldOK=r.oldOK??0,oldMiss=r.oldMiss??[];
  if(!Number.isSafeInteger(oldN)||oldN<0||!Number.isSafeInteger(oldOK)||oldOK<0||oldOK>oldN||!Array.isArray(oldMiss)||oldMiss.length>max||!oldMiss.every(valid)||!loop&&(oldN||oldMiss.length))return null;
  const history=[];
  for(const h of r.history){
   if(!nhMap(h)||!valid(h.id)||!Number.isInteger(h.ans)||h.ans<0||h.ans>3||h.order!=null&&!nhPermutation(h.order)||h.ok!==(h.ans===0))return null;
   history.push({id:h.id,ans:h.ans,ok:h.ans===0,order:h.order?.slice()})
  }
  if(!exam){
   const done=r.i+Number(picks[r.i]!=null);
   if(Object.keys(picks).length!==done||(round-1)*n+done!==oldN+history.length||done>history.length)return null;
   for(let i=0;i<done;i++){
    const h=history[history.length-done+i];
    if(h.id!==r.order[i]||h.ans!==picks[i]||h.order&&h.order.join('')!==pairs[i].join(''))return null
   }
  }
  const v={rev:3,c,scope,mode,type:DATA[c].qs.some(q=>q.kind===r.type)?r.type:'all',ids:ids.slice(),order:r.order.slice(),count:n,minutes,deadline:r.deadline,started:start,round,i:r.i,picks,pairs,history};
  if(pack){v.pack=pack.key;v.pairs=pack.pairs.map(x=>x.slice())}
  if(oldN)Object.assign(v,{oldN,oldOK,oldMiss:[...new Set(oldMiss)]});
  return cleanRound(v)
 }catch{return null}
}
function nhMayCu(){
 const viTri={};
 for(const c of codes){const v=getPlace(c);if(v)viTri[c]={id:v.t.id,key:v.key}}
 const rounds=nhTiepTuc(saved);
 let tone;try{tone=localStorage.getItem('hk262:giao-dien')}catch{}
 return {v:1,at:Date.now(),viTri,rounds,skip:!!saved&&!rounds,size:load('hk262:size'),style:load('hk262:style'),tone}
}
// Chỉ lấy các mục ôn cuối kỳ đã biết. Sổ riêng dùng cùng miền và có các khóa khác.
const hkCuoiKy = (() => {
 const mon = {"IM1023": [20, 70, [3, 2, 5, 3, 3, 4, 4, 5, 4, 3]], "CH3469": [15, 30, [4, 4, 4, 4, 4, 4, 4, 4, 4]], "SP1035": [20, 70, [5, 5, 5, 5, 5, 6, 5]], "SP1007": [20, 70, [5, 7, 11, 8, 9]], "CH3359": [15, 30, [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]], "CH3399": [15, 30, [4, 4, 4, 4, 4, 4, 4, 4, 4]], "PH1007": [0, 0, [4, 3, 2, 2, 2, 2, 2, 3, 2, 3, 2, 2, 2, 2, 2]], "CH2111": [0, 0, [6, 10, 5, 5, 5, 5]], "SP1007-9": [20, 70, [4, 5, 2, 5, 5, 9, 11, 10, 9]]};
 const scope = new Map();
 for (const [c,[count,length,chapters]] of Object.entries(mon)) {
  scope.set('hk262:ck1:chuong:'+c,{c,chapters});
  for(let n=1;n<=count;n++)scope.set('hk262:ck1:'+c+':'+n,{c,length});
 }
 const isMap = v => v!==null && typeof v==='object' && !Array.isArray(v);
 const index = (v,max) => Number.isInteger(v) && v>=0 && v<max;
 const isKey = (x,max) => String(Number(x))===x && index(Number(x),max);
 function valid(k,v){
  const cfg=scope.get(k);
  if(!cfg||!isMap(v))return false;
  const {c,length,chapters}=cfg;
  if(!length){
   if(Object.keys(v).length!==2||typeof v.id!=='string'||typeof v.at!=='string')return false;
   if(!v.id)return /^c[1-9]\d?$/.test(v.at)&&Number(v.at.slice(1))<=chapters.length;
   if(!/^[1-9]\d?\.[1-9]\d?$/.test(v.id)||v.at!=='s'+v.id)return false;
   const [ch,num]=v.id.split('.').map(Number);
   return ch<=chapters.length&&num<=chapters[ch-1]
  }
  if(Object.keys(v).some(t=>!['p','grade','pin','done','hot','where','points'].includes(t)))return false;
  for(const t of ['p','grade','pin']){
   if(!isMap(v[t]))return false;
   for(const [id,x]of Object.entries(v[t])){
    if(!isKey(id,length))return false;
    if(t==='p'&&(length===70?!index(x,4):typeof x!=='string'||!x.trim()||x.length>6500))return false;
    if(t==='pin'&&x!==true)return false;
    if(t==='grade'&&(length!==30||!index(x,4)||!Object.hasOwn(v.p,id)))return false;
   }
  }
  if('where' in v&&!index(v.where,length))return false;
  if('hot' in v&&(c!=='SP1007-9'||typeof v.hot!=='boolean'))return false;
  if('done' in v&&typeof v.done!=='boolean')return false;
  if(length===30&&!!v.done!==(Object.keys(v.grade).length===length))return false;
  if(v.done){
   if(!index(v.points,length===30?91:71))return false;
   if(length===30&&v.points!==Object.values(v.grade).reduce((a,b)=>a+b,0))return false;
   if(length===70&&v.points>Object.keys(v.p).length)return false;
  }else if('points' in v)return false;
  return true
 }
 function pack(){
  const records={},skipped=[];
  for(const k of scope.keys()){
   try{
    const s=localStorage.getItem(k);
    if(s===null)continue;
    const v=JSON.parse(s);
    if(valid(k,v))records[k]=v;else skipped.push(k)
   }catch{skipped.push(k)}
  }
  return {v:1,records,skipped:skipped.length}
 }
 function restore(bundle,writes){
  if(bundle===undefined)return '';
  if(!isMap(bundle)||bundle.v!==1||!isMap(bundle.records))return 'Đã bỏ qua phần ôn cuối kỳ sai định dạng.';
  let add=0,keep=0,bad=0;
  for(const [k,v]of Object.entries(bundle.records)){
   if(!valid(k,v)){bad++;continue}
   const raw=localStorage.getItem(k),s=JSON.stringify(v);
   if(raw===null){writes.push([k,s,null]);add++}
   else if(raw!==s)keep++
  }
  return [add?'Đã nhập '+add+' mục ôn cuối kỳ.':'',keep?'Đã giữ '+keep+' mục ôn cuối kỳ trên máy này vì dữ liệu trong tệp khác với bản đang học. Tệp gốc vẫn chứa bản còn lại.':'',bad?'Bỏ qua '+bad+' mục ôn cuối kỳ sai định dạng.':'',bundle.skipped?'Một số mục ôn cuối kỳ không đọc được lúc xuất.':''].filter(Boolean).join(' ')
 }
 return {pack,restore}
})();

function nhBanSao(){
 const vault=khoHK(),z=vault.scan(),memo=nhMayCu();
 const record={version:'HK262-1',data:state,continue262:memo,books262:vault.pack(z),final262:hkCuoiKy.pack()};
 vault.download(record,'Tien-do-HK262.json');
 const t=el('status');
 if(t)t.textContent='Đã tạo tệp cá nhân gồm tiến độ 8 môn'+(memo.rounds?', phiên '+memo.rounds.c+' đang làm':'')+' và '+z.rows.length+' bản ghi sổ. Có '+Object.keys(record.final262.records).length+' mục ôn cuối kỳ.'+(record.final262.skipped?' '+record.final262.skipped+' mục ôn cuối kỳ chưa đọc được. Hãy giữ nguyên dữ liệu của trình duyệt.':'')+(memo.skip?' Phiên đang làm không tương thích. Hãy kết thúc phiên ở máy này.':'')+(z.blocked||z.bad.length?' '+vault.summary(z):'')+' Cất tệp riêng ở nơi bạn có thể tìm lại.'
}
function nhHopLe(co){
 if(!co||typeof co!=='string')return false;
 const [c,t,...du]=co.split('/');return !du.length&&codes.includes(c)&&Object.hasOwn(maps[c],t)
}
function nhDocTiep(d,ops){
 const x=d.data,more=d.continue262?.v===1?d.continue262:null;
 const lookup=(k,v)=>{const a=localStorage.getItem(k);if(a===null)ops.push([k,v,null])};
 let picked=false,where=0,msg='',theme=false;
 if(!nhHopLe(state.last)&&nhHopLe(x.last))state.last=x.last;
 if(!more)return {picked,msg,theme};
 for(const c of codes){
  const x=more.viTri?.[c],k='hk262:vi-tri:'+c;
  if(!x||typeof x.id!=='string'||!Object.hasOwn(maps[c],x.id))continue;
  const key=typeof x.key==='string'&&(/^(reader-core|van-dung|nang-cao|on-chuong)$/.test(x.key)||['s','vd','example','image','album','case','try'].some(t=>x.key===t+x.id))?x.key:'s'+x.id;
  const before=localStorage.getItem(k);
  if(before!==null)continue;
  ops.push([k,JSON.stringify({id:x.id,key}),null]);where++
 }
 if(where)msg+=' Đã khôi phục vị trí đọc của '+where+' môn.';
 if(['small','normal','large'].includes(more.size))lookup('hk262:size',JSON.stringify(more.size));
 if(['so','muc','giay'].includes(more.style))lookup('hk262:style',JSON.stringify(more.style));
 if(['light','dark','system'].includes(more.tone)&&localStorage.getItem('hk262:giao-dien')===null){lookup('hk262:giao-dien',more.tone);theme=true}
 if(more.rounds){
  const v=nhTiepTuc(more.rounds),raw=localStorage.getItem(timeKey);
  if(!v)msg+=' Bỏ qua phiên đang làm có dữ liệu không hợp lệ.';
  else if(saved||raw!==null)msg+=' Đã giữ phiên luyện đang làm ở máy này.';
  else if((state.recent?.[v.c]?.at||0)>=v.started)msg+=' Không mở lại phiên đã có lượt kết thúc mới hơn.';
  else{
   ops.push([timeKey,JSON.stringify(v),null]);picked=v;
   msg+=' Đã khôi phục '+v.c+' ở câu '+(v.i+1)+'/'+v.order.length+'.'+(v.deadline?' Giờ nộp giữ nguyên theo lần bắt đầu.':'')
  }
 }else if(more.skip)msg+=' Tệp gốc chưa lưu được phiên đang làm.';
 return {picked,msg,theme}
}
function nhSoChuyen(){
 const source=khoHK()?.scan?.(),desc=source?khoHK().summary(source):'';
 return '<section class="nh-transfer noprint" aria-labelledby="hk-di-chuyen"><div class="nh-transfer-head"><h2 id="hk-di-chuyen">Chuyển tiến độ</h2>'+
 '<div class="nh-transfer-file">'+btn('download','Xuất tiến độ','btn')+
 '<label class="simple nh-load">Nhập từ JSON<input type="file" id="upload" accept=".json,application/json" aria-label="Nhập tiến độ từ JSON"></label></div></div>'+
 '<p class="mini">Tệp sao lưu gồm 8 môn và phần <a href="on-cuoi-ky/">Ôn cuối kỳ</a>. Khi đổi máy, có thể nhập tệp hoặc dùng <a href="/so-hoc/">Sổ học cá nhân</a> nếu đã kết nối. Lịch học có tệp riêng ở <a href="#lich">Lịch học</a>.</p>'+
 '<details><summary>Những sổ được lưu cùng tiến độ</summary><p>'+esc(desc)+'</p>'+
 '<p>Trước khi xuất, hãy lưu phần đang viết và đóng các thẻ học khác. Nếu thiếu sổ, mở trang của sổ đó và dùng mục Sao lưu cuối trang. Phiếu HTML tách riêng không nằm trong tệp này.</p>'+
 '<p>Khi nhập, ghi chú và bản nháp được gộp. Kết quả từng câu ưu tiên số lượt luyện, sau đó xét thời gian. Bài đang làm, vị trí đọc và sổ đã ghi ở máy này được giữ nếu có khác biệt. Với phần ôn cuối kỳ, chỉ nhập đề và vị trí đọc còn trống. Nếu hai bản của một đề khác nhau, máy này giữ nguyên toàn bộ đề. Hãy cất cả hai tệp. Đồng hồ bài thi vẫn chạy.</p></details>'+
 '<div id="status" role="status" tabindex="-1"></div></section>'
}
function nhThongBao(text){
 const t=el('status');if(!t)return;
 t.textContent=text;t.focus({preventScroll:true});t.scrollIntoView({block:'nearest'})
}

function load(k){try{return window.HK262Luu?window.HK262Luu.read(k):JSON.parse(localStorage.getItem(k))}catch{return null}}
let state=load(localKey)||{q:{},read:{},notes:{},last:''},saved=load(timeKey),run=null;
function put(k,v){try{if(window.HK262Luu)return window.HK262Luu.write(k,v);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch{if(!el('nosave'))main.insertAdjacentHTML('beforebegin','<p class="wrap warn" id="nosave">Thay đổi ở thẻ này chưa được lưu. Hãy xuất tiến độ trước khi tải lại hoặc đóng trang. Kiểm tra cả thẻ đang mở ở nơi khác và dung lượng của trình duyệt.</p>')}}
function save(){if(!chuyenDuLieu)put(localKey,state)}
function setRun(v){run=v;saved=v;put(timeKey,v)}
function go(path){if(location.hash==='#'+path)render();else location.hash=path}
const link=(p,t,cl='')=>'<a href="#'+esc(p)+'" class="'+cl+'">'+t+'</a>',btn=(a,t,cl='simple',extra='')=>'<button type="button" class="'+cl+'" data-act="'+a+'" '+extra+'>'+t+'</button>',tag=t=>'<p class="tag">'+t+'</p>',ext=(url,t)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(t)+' ↗</a>',tname=c=>META[c][0],label=(c,s)=>c+' · '+s.id+' '+s.title;
function display(html,title){if(typeof detachReader==='function')detachReader();main.innerHTML=html;applyStyle();nhLabels(main);document.title=title+' · HK262';window.scrollTo(0,0);main.focus({preventScroll:true})}
function crumb(c){return '<div class="row noprint">'+link(c,'← '+tname(c),'crumb')+link('luyen/'+c,'Luyện tập →','crumb')+'</div>'}
function bar(a,b){return '<div class="progressline"><i style="width:'+Math.round(100*a/Math.max(1,b))+'%"></i></div>'}
function stats(c){
 let d=DATA[c],ss=sections[c],read=ss.filter(s=>state.read[c+'/'+s.id]).length,done=d.qs.filter(q=>state.q[q.id]?.n),pass=done.filter(q=>state.q[q.id].ok).length;
 return bar(read,ss.length)+'<p class="mini">Đã học '+read+'/'+ss.length+' mục · Đã làm '+done.length+'/'+d.qs.length+' câu · Còn sai '+(done.length-pass)+'</p>'
}
function hero(top,t,sub){return '<header class="hero">'+tag(top)+'<h1>'+t+'</h1>'+(sub?'<p class="lead">'+sub+'</p>':'')+'</header>'}
function icon(c){return '<svg aria-hidden="true" class="front-icon" viewBox="0 0 42 42" width="42" height="42" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+META[c][3]+'"/></svg>'}
function resume(){
 let [c,id]=state.last.split('/'),s=maps[c]?.[id];
 return s||saved?'<section class="note"><div class="row"><b>Tiếp tục học</b>'+(s?link(getPlace(c)?.p||c+'/'+id,label(c,s)):'')+(saved?link('phien','Tiếp tục làm bài · '+saved.c,'simple'):'')+'</div></section>':''
}
function home(jump){
 display('<div class="front-home"><header class="front-spread"><div class="front-copy"><img class="book-stamp" alt="" src="web-assets/so-but.svg" width="135" height="135"><h1>Hôm nay<br><em>học gì?</em></h1><p>Đi từ một tình huống đến kiến thức nền, luyện từng mục rồi thử nối các chương.</p><div class="front-actions">'+link('mon','Chọn môn học <span>↓</span>','front-primary')+link('mo-phong','Mô phỏng <span>→</span>','front-secondary')+(Object.keys(MOCK_META).length?link('mock','Thi thử','front-secondary'):link('tien-do','Ôn câu sai','front-secondary'))+'</div></div><figure class="front-specimen"><div class="front-view"><div class="front-slide"><img src="web-assets/nam-men-masur.jpg" width="960" height="960" alt="Ảnh hiển vi tế bào nấm men với chồi nối qua cổ hẹp."><span class="front-pin" aria-hidden="true"><i></i><b>Cổ chồi</b></span></div></div><figcaption><div><em>Saccharomyces cerevisiae</em> '+ext("https://commons.wikimedia.org/wiki/File:S_cerevisiae_under_DIC_microscopy.jpg","Ảnh Masur")+'</div>'+link(DATA.CH3359?'CH3359/3':'tra','Xem bài về vi sinh vật →','front-specimen-link')+'</figcaption></figure></header>'+resume()+'<section class="front-subjects" id="subjects"><div class="row"><h2>Học kỳ 262</h2><p class="mini">'+codes.length+' môn · '+codes.reduce((n,c)=>n+DATA[c].ch.length,0)+' chương · '+sumlist.toLocaleString('vi-VN')+' câu ôn</p>'+stampControl()+'</div><div class="front-course-grid" tabindex="-1" role="group" aria-label="Danh sách môn học">'+codes.map(c=>{
 let [name,tc,blurb]=META[c],d=DATA[c];return '<article class="front-course"><div class="front-course-head">'+subjectStamp(c,true)+'<b>'+c+'</b><span class="front-count">'+tc+' TC · '+d.ch.length+' chương</span></div><h3>'+link(c,name+'&nbsp;→')+'</h3><p>'+blurb+'</p><nav>'+link(chapterStart(c)[0],chapterStart(c)[1])+link('luyen/'+c,'Luyện tập')+(MOCK_META[c]?link('mock/'+c,'Thi thử'):'')+'</nav></article>'}).join('')+'</div></section></div>','Hôm nay học gì?');
 if(jump){
  el('subjects').scrollIntoView();
  main.querySelector('.front-course-grid')?.focus?.({preventScroll:true})
 }
}
function src(c){let [note,...a]=SRC[c];return '<div class="source"><p>'+esc(note)+'</p>'+a.map(([t,u])=>u?ext(u,t):'<span class="web-ref-note">'+esc(t)+'</span>').join('')+'</div>'}
function topic(r,i,t){
 let [name,def,ex,err,fix]=r;
 return '<article class="topic"><h4>'+esc(name)+'</h4>'+extraName(t?.more?.gloss[i],r)+'<p class="definition">'+esc(def)+'.</p><div class="case"><b>Ví dụ</b> · '+esc(ex).replace(/[.?!]$/,'')+'.</div><details class="danger"><summary>Thử sửa câu sai</summary><p>“'+esc(err)+'.”</p><details><summary>Xem cách sửa</summary><p>'+esc(fix)+'.</p></details></details></article>'
}
const modes={learn:'Ôn có giải thích',loop:'Vô tận',exam:'Thi thử',cross:'Liên chương',wrong:'Ôn câu sai',star:'Còn phân vân',due:'Đến hạn ôn',fresh:'Câu chưa làm',adaptive:'Ưu tiên ôn'};
saved=cleanRound(saved);
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function option(v,t,p){return '<option value="'+esc(v)+'" '+(String(p)===String(v)?'selected':'')+'>'+esc(t)+'</option>'}
let timer;
function search(c){
 display('<div class="center">'+hero('TRA CỨU','Kho kiến thức nền','Gõ từ khóa có hoặc không dấu. Chọn tên khái niệm để về đúng tiểu mục và xem tình huống.')+'<div class="filter"><input type="search" id="keyword" aria-label="Từ khóa" placeholder="Ví dụ · phân phối, điện trở…"><select id="subject" aria-label="Môn học">'+option('all','Tất cả môn')+codes.map(x=>option(x,tname(x),c)).join('')+'</select></div><div id="matches"></div></div>','Kho kiến thức nền');
 function refresh(){let v=norm(el('keyword').value.trim()),sub=el('subject').value,a=[];
 for(let k of codes){if(sub!=='all'&&k!==sub)continue;
 for(let s of sections[k])for(let r of s.rows){
 let idx=norm([r[0],r[1],s.title,r[2],r[4],s.more?.gloss[s.rows.indexOf(r)]||'',k].join(' ')).indexOf(v);
 if(idx>=0)a.push([idx,k,s,r])
 }}
 a.sort((x,y)=>x[0]-y[0]);let limit=60;
 el('matches').innerHTML='<p class="mini">'+a.length+' kết quả'+(a.length>limit?' · Hiển thị 60 mục đầu. Thêm từ khóa để thu hẹp.':'')+'</p>'+a.slice(0,limit).map(([,k,s,r])=>'<div class="chaprow"><p class="mini">'+esc(label(k,s))+'</p><h3>'+link(k+'/'+s.id,esc(r[0]))+'</h3>'+extraName(s.more?.gloss[s.rows.indexOf(r)],r)+esc(r[1])+'.</div>').join('')
 }
 el('keyword').oninput=refresh;el('subject').onchange=refresh;refresh()
}
function progress(code){
 let list=code?[code]:codes;
 display('<div class="center">'+hero('LƯU TRÊN TRÌNH DUYỆT','Tiến độ ôn tập','Câu sai quay lại ngay. Sau những ngày bạn trả lời đúng liên tiếp, lịch ôn lần lượt là 1, 3, 7, 14 rồi 30 ngày. Làm lại đúng trong cùng ngày không tăng thêm một bậc.')+resume()+nhSoChuyen()+list.map(c=>'<section class="panel"><h2>'+link(c,tname(c))+'</h2>'+stats(c)+recallMeter(c)+mockNews(c)+testLog(c)+scoreHistory(c)+'<div class="flex">'+['wrong','star','due','fresh'].map(m=>link('tap/'+c+'/all/'+m,modes[m]+' · '+pool(c,'all',m,'all').length,'simple')).join('')+link('viet/'+c+'/all/due','Tự luận đến hạn · '+sections[c].filter(s=>state.essay?.[c+'/'+s.id]?.due<=Date.now()).length,'simple')+'</div>'+sections[c].filter(s=>state.notes[c+'/'+s.id]).map(s=>'<div class="note">'+link(c+'/'+s.id,s.id+' '+s.title)+'<p>'+str(state.notes[c+'/'+s.id])+'</p></div>').join('')+'</section>').join('')+
 '</div>','Tiến độ');
 el('upload').onchange=async e=>{
  const input=e.target,file=input.files?.[0];
  if(!file)return;
  input.disabled=true;
  let previous;
  try{
   if(file.size>40*1024*1024)throw Error('format');
   const d=JSON.parse(await file.text());
   if(input!==el('upload'))return;
   const vault=khoHK(),x=d?.data,part=d?.version==='HK262-so-1';
   if(part){
    if(d.books262?.v!==1)throw Error('format');
    const p=vault.plan(d.books262);vault.commit(p.changes);progress(code);
    nhThongBao(vault.report(p)||'Không có sổ phù hợp trong tệp.');return
   }
   if(d?.version!=='HK262-1'||!nhMap(x)||!['q','read','notes','mock','recent','papers','essay','recall','tests','scores'].some(k=>nhMap(x[k])))throw Error('format');
   if(['q','read','notes','mock','recent','papers','essay','recall','tests','scores'].some(k=>x[k]!=null&&!nhMap(x[k])))throw Error('format');
   const addr=localStorage.getItem(localKey);
   if(!vault.unchanged(localKey,addr))throw Error('stale');
   previous=state;state=JSON.parse(JSON.stringify(previous));chuyenDuLieu=true;
 for(let id in x.q){let v=x.q[id];if(!Object.hasOwn(allq,id)||!v||!Number.isSafeInteger(v.n||0)||(v.n||0)<0)continue;
 let old=state.q[id]||{},better=(v.n||0)>(old.n||0)||(v.n||0)===(old.n||0)&&(v.at||0)>(old.at||0);
 let merge=better||!state.q[id]?{n:v.n||0,ok:!!v.ok,ans:isAnswer(v.ans)?v.ans:undefined,at:Number.isFinite(v.at)?v.at:0,streak:Math.min(5,Math.max(0,Math.floor(+v.streak||0))),due:v.n&&Number.isFinite(v.due)?v.due:undefined}:old;
 let starAt=Number.isFinite(v.starAt)?v.starAt:0;
 merge.star=starAt>(old.starAt||0)?!!v.star:old.starAt?!!old.star:!!(v.star||old.star);merge.starAt=Math.max(starAt,old.starAt||0);state.q[id]=merge}
 for(let c of codes)for(let s of sections[c]){let key=c+'/'+s.id;if(x.read?.[key])state.read[key]=true;
 let old=x.essay?.[key];if(old&&typeof old==='object'){let now=freeRecord(key),draft=typeof old.text==='string'?old.text:'';
 if(Number.isFinite(old.at)&&old.at>=(now.at||0)&&Array.isArray(old.flags)){
 let flags=old.flags.slice(0,3).map(Boolean);Object.assign(now,{flags,n:Math.max(1,Math.trunc(+old.n||1)),score:flags.filter(Boolean).length,streak:Math.min(5,Math.max(0,Math.trunc(+old.streak||0))),at:old.at,due:+old.due||0})}
 if(draft&&!now.text?.includes(draft))now.text=[now.text,draft].filter(Boolean).join('\n')}
 let a=x.notes?.[key];if(typeof a==='string'&&a&&!state.notes[key]?.includes(a))state.notes[key]=[state.notes[key],a].filter(Boolean).join('\n')}
   importRecall(x);mockImport(x);paperImport(x.papers);mergePractice(x);
   const book=vault.plan(d.books262),writes=book.changes.slice(),resume=nhDocTiep(d,writes),finalMsg=hkCuoiKy.restore(d.final262,writes);
   writes.push([localKey,JSON.stringify(state),addr]);
   vault.commit(writes);
   previous=null;chuyenDuLieu=false;
   if(resume.picked){saved=resume.picked;run=null}
   if(resume.theme)try{window.dispatchEvent(new StorageEvent('storage',{key:'hk262:giao-dien'}))}catch{}
   progress(code);
   nhThongBao(['Đã nhập dữ liệu phù hợp.',resume.msg.trim(),finalMsg,vault.report(book)].filter(Boolean).join(' '))
  }catch(err){
   if(previous)state=previous;
   chuyenDuLieu=false;
   nhThongBao(err.message==='stale'?'Có bản học mới hơn ở thẻ khác. Hãy giữ bản hiện tại rồi tải lại trang trước khi nhập.':
    err.name==='QuotaExceededError'||err.message==='quota'?'Không đủ chỗ lưu. Chưa chuyển dữ liệu, hãy giữ tệp và thử ở hồ sơ trình duyệt còn trống.':
    err.name==='SecurityError'?'Trình duyệt chưa cho phép lưu. Hãy giữ tệp và mở lại trong hồ sơ cho phép lưu.':'Không đọc được tệp tiến độ HK262. Dữ liệu hiện có được giữ lại.')
  }finally{input.disabled=false;input.value='';chuyenDuLieu=false}
 }
}
function sources(c){
 display('<div class="center">'+hero('THƯ MỤC ĐỌC','Đề cương và học liệu','Các lớp cũ giúp xác định phạm vi ôn tập. Lịch, thứ tự thực hành, thang điểm và nội dung thi cần đối chiếu thông báo của lớp HK262. Mục BK-LMS dành cho người đã được ghi danh. Các bài học ở đây mở trực tiếp.')+'<div class="art-refer"><a href="nguon-hinh.html'+(c?'?mon='+c:'')+'">Tra nguồn từng hình →</a><small>Lọc theo môn, tiểu mục hoặc tên hình.</small></div>'+(c?[c]:codes).map(k=>'<section class="box"><h2>'+link(k,k+' · '+tname(k))+'</h2>'+(k==='IM1023'&&typeof CauNoiIM262!=='undefined'?CauNoiIM262.index():'')+src(k)+'<details><summary>Đối chiếu từng chương</summary>'+DATA[k].ch.map(ch=>'<p>'+link(k+'/'+ch.n,ch.n+'. '+esc(ch.title))+'<br>'+esc(ch.ref)+'</p>').join('')+'</details></section>').join('')+
 '<p>Giao diện kế thừa '+ext('https://github.com/Ngkh0i/on-thi-sinh-hoc/tree/69467b31ed722444d3c46b58abb7554d6b8ae053','Sổ tay ba môn Sinh')+'. Ảnh hiển vi trang đầu của '+ext('https://commons.wikimedia.org/wiki/File:S_cerevisiae_under_DIC_microscopy.jpg','Masur · Wikimedia Commons')+'. Bài viết, số liệu giả định và câu hỏi phục vụ tự học. Không kèm bản sao slide riêng.</p></div>','Nguồn')
}
function help(){
 display('<div class="center">'+hero('SỔ TỰ HỌC','Một lượt học 25 phút','Đọc trọn mạch của chương. Khi dừng giữa chừng, thử giải thích bằng lời của mình vì sao phương án dễ nhầm nhất lại sai.')+
 '<ol><li><b>5 phút</b> · Đọc tình huống mở chương. Dự đoán trước khi xem hình có chú thích.</li><li><b>10 phút</b> · Kéo dọc bài đọc. Mục lục sáng ở phần đang xem. Đối chiếu các hình, giải thích vì sao một chi tiết làm thay đổi kết luận.</li><li><b>7 phút</b> · Đóng lời giải, vẽ lại từ trí nhớ và thử câu ở phần vừa đọc. Khi học hết chương, làm bài nâng cao và thử thay một điều kiện.</li><li><b>3 phút</b> · Ghi lại điều dễ nhầm. Trở về đúng mục và tự giải lại vào buổi sau.</li></ol><h2>Học chương và ôn riêng</h2><p>Mục sáng cho biết bạn đang đọc tới đâu. Hãy tự đánh dấu khi đã giải thích được ý đó. Đọc tiếp xuống dưới để thấy phần sau phát triển từ phần trước. Dùng mục lục để nhảy thẳng tới chỗ cần xem lại. Các câu tự nhớ, bài tính, mô hình và câu trắc nghiệm giúp kiểm tra từng kỹ năng khác nhau.</p><p>Trong phiên luyện, phím 1–4 chọn đáp án và Enter chuyển câu sau khi chấm. Vòng vô tận có thể đưa một câu trở lại. Số câu ôn tính theo mã đề bài, mỗi mã chỉ tính một lần dù đổi thứ tự lựa chọn hay gặp lại. Bài tự luận được tính riêng.</p><h2>Thi thử theo hai chiều</h2><p><b>Chiều xuôi.</b> Chọn môn và làm từ đề 01 đến 40. Mỗi đề có 70 câu, gồm 14 câu từ ngân hàng ôn và 56 câu bổ sung. Một bộ có 2.800 câu, gồm 560 câu đã có và 2.240 câu riêng. Mỗi đề đi qua mọi tiểu mục. Mức tư duy được xếp tăng dần theo tổng điểm phân loại từ 1 đến 5 của các câu. Đây là cách soạn đề để luyện tập, độ khó thực tế còn phụ thuộc người học.</p><p>Bạn có thể hẹn giờ hoặc làm tự do. Trong khi thi, phím 1–4 chọn đáp án, ← → chuyển câu, D đánh dấu. Hãy thử tự giải hết trước khi nộp. Khi chữa, đọc lập luận cho từng phương án rồi quay lại đoạn liên quan nếu vẫn còn phân vân.</p><p><b>Chiều ngược.</b> Chọn một trong tám cụm, mỗi cụm 5 đề và 350 câu. Lọc theo chương hoặc tiểu mục, theo mức tư duy và trạng thái. Muốn luyện nhận biết tinh tế, chọn mức Phân biệt. Muốn tự kiểm tra sau khi chữa, chọn Đã chọn sai và giải lại. Lượt ôn được ghi riêng, điểm thi giữ nguyên. Gỡ bộ lọc để xem toàn bộ cụm.</p><p>Ví dụ, ở cụm 01–05 môn Thí nghiệm Vật lý, chọn chương 8 rồi thu hẹp còn mục 8.3 để luyện công suất. Chọn Lọc câu, sửa từng nhận định và nêu điều kiện áp dụng công thức.</p><div class="flex">'+link('mock','Chọn đề thi thử','btn')+link('nguoc/PH1007/1/8.3/tat-ca/all','Thử ôn ngược mục 8.3','simple')+'</div><h2>Đọc đúng số câu</h2><p>Số câu thi thử đã bao gồm phần lấy từ ngân hàng ôn. Khi tính số câu khác nhau, chỉ cộng 2.240 câu bổ sung của mỗi môn vào số câu ôn. Các bộ luyện ngắn và bài thi thử đều dùng cho tự học, không phải đề chính thức của trường.</p><h2>Đề tự luận</h2><p>Trong trang môn, mở Đề tự luận rồi chọn bấm giờ hoặc viết không giới hạn. Bài bấm giờ dùng giờ kết thúc cố định kể cả khi đóng trang. Hết giờ, mở lại đúng đề để đối chiếu từng ý. Bản in trống tách riêng khỏi lời giải. Điểm do bạn tự chấm và chỉ dùng cho ôn tập.</p><h2>Lưu tiến độ</h2><p>Phần luyện hằng ngày giữ một phiên đang làm trên bản mở. Mỗi đề trong bộ 40 đề còn giữ riêng bài thi dở, điểm lượt đầu, điểm lượt mới nhất và điểm cao nhất. Dùng một thẻ trình duyệt cho một phiên. Tạm dừng rồi mở lại bằng nút tiếp tục. Mỗi môn có bản xem lại phiên gần nhất và lần làm mới nhất của mỗi đề cố định. Vòng vô tận thống kê cả phiên nhưng giữ lời giải chi tiết tối đa 1.200 lượt gần nhất. Đồng hồ thi vẫn chạy khi rời trang. </p><h2>Ôn sát ngày thi</h2><p>Vào <a href="on-cuoi-ky/">Ôn cuối kỳ</a> để tự kiểm tra từng chương. Các đề mới nằm ở đây và lưu riêng với 40 đề nền. Có thể làm lần lượt hoặc lọc theo chương trong mỗi cụm năm đề. Bên dưới mỗi lời giải có đường dẫn quay về tiểu mục tương ứng. Với bài viết, tự chấm mỗi câu từ 0 đến 3 điểm.</p><p>Để in, mở sổ ôn hoặc chọn tệp đề và tệp lời giải riêng. Khi in từng đề trong PDF nguyên tập, nhập đúng khoảng trang ghi cạnh liên kết. Hai môn thí nghiệm có sơ đồ, lý do từng thao tác và phiếu ghi số liệu.</p><h2>Học lại ở lần mở sau</h2><p>Đánh dấu trang này trong trình duyệt. Khi quay lại cùng hồ sơ trình duyệt, chọn bài đọc gần nhất hoặc tiếp tục đề đang làm. Hãy dùng cửa sổ thông thường để giữ dữ liệu sau khi đóng.</p><p>Để đồng bộ với kho riêng, mở ứng dụng Sổ học cá nhân trên máy Windows, bấm <b>Kết nối máy này</b> trong thẻ vừa mở và chờ nhận dữ liệu. Mỗi lần đổi máy, bấm <b>Sổ riêng → Đồng bộ ngay</b> rồi đợi xác nhận. Xem cách kết nối tại <a href="/so-hoc/">Sổ học</a>. Các trang học công khai vẫn dùng được khi chưa kết nối.</p><p>Bản HTML mở từ ổ đĩa, ứng dụng ngoại tuyến và từng hồ sơ trình duyệt có vùng nhớ riêng. Để chuyển thủ công, vào <a href="#tien-do">Tiến độ</a>, chọn <b>Xuất tiến độ</b>, rồi dùng <b>Nhập từ JSON</b> ở máy kia. Tệp chứa ghi chú riêng, hãy giữ cho mình. Bạn cũng có thể nhập lịch học riêng ở <a href="#lich">Lịch học</a>. Mở sổ là học được ngay, kể cả khi chưa có lịch.</p><div class="flex">'+link('mon','Chọn môn','btn')+link('tien-do','Xuất hoặc nhập tiến độ')+'</div></div>','Cách học')
}
function render(){
 clearInterval(timer);let [p,c,a,b]=location.hash.slice(1).split('/');if(!codes.includes(c))c=null;
 if(p==='noi-dung'){main.focus();return}
 nhStart();mkResetPage();
 cleanReader(codes.includes(p)?p:c||(p==='phien'?saved?.c:null));
 if(['mock','lam-de','cham','in-de','nguoc'].includes(p))return mkRoute(c,p,a,b);
 if(p==='chuong'&&c||p==='luyen'&&c)return course(c,p);
 if(p==='nho'&&c)return recallPage(c,a,b);
 if(p==='the'&&c)return flashReader(c,a);
 if(codes.includes(p)){let path=location.hash.slice(1).split('/')[1];return path?read(p,path):course(p)}
 if(p==='doc'&&c)return read(c,a||sections[c].find(s=>!state.read[c+'/'+s.id])?.id||'1.1',true);
 if(p==='doi-hinh'&&c)return comparePictures(c,a,b);
 if(p==='tranh'&&c)return artBrowser(c,a,b,location.hash.split('/')[4]);
 if(p==='hinh'&&c)return gallery(c,a);
 if(p==='mo-phong')return sceneShelf(c);
 if(p==='lich')return timetable(location.hash.split('/')[1]);
 if(p==='tap'&&c)return picker(c,a,b);
 if((p==='phien'&&saved||p==='thi'&&c&&['in','dap-an'].includes(b)||p==='ket-qua'&&c)&&!nhArtReady())return nhAsk(null,render,()=>go(c||saved?.c||'mon'));
 if(p==='thi'&&c)return packDetail(c,a,b);
 if(p==='ket-qua'&&c)return replay(c,a);
 if(p==='de-viet'&&c)return onPaper(c,a,b==='in');
 if(p==='phien'&&saved){run=saved;return quiz()}
 if(c&&(p==='tay'||p==='viet'))return collection(c,a,p,b);
 if(p==='tra')return search(c);
 if(p==='tien-do')return progress(c);
 if(p==='nguon')return sources(c);
 if(p==='huong-dan')return help();
 home(p==='mon')
}
main.addEventListener('input',e=>{if(e.target.type==='range'&&e.target.dataset.u!=null)return changePlate(e.target,'vslide');if(e.target.dataset.free){freeRecord(e.target.dataset.free).text=e.target.value;save()}if(e.target.dataset.note){state.notes[e.target.dataset.note]=e.target.value;save()}});
main.addEventListener('click',e=>{
 let piece=e.target.closest('.plate-content [data-pick]');
 if(piece) {
   const parent=piece.closest('[data-plate]'),k=piece.dataset.pick,n=piece.dataset.value;
   const option=parent.querySelector('button[data-act="vchoose"][data-u="'+k+'"][data-val="'+n+'"]');
   if(option){
     const showAll=parent.querySelector('button[data-act="vchoose"][data-u="0"][data-val="3"]');
     if(showAll&&showAll.getAttribute('aria-pressed')!=='true')changePlate(showAll,'vchoose');
     const reset=parent.querySelector('button[data-act="vchoose"][data-u="'+k+'"][data-val="0"]');
     changePlate(option.getAttribute('aria-pressed')==='true'&&reset?reset:option,'vchoose');
     return
   }
 }

 let b=e.target.closest('button[data-act]');if(!b)return;
 let {act,p,i,k,code}=b.dataset;
 if(act==='print'){preparePrint();return window.print()}
 if(act==='zoom')return openVisual(b);
 if(act==='done'){state.read[p]=!state.read[p];save();b.textContent=state.read[p]?'✓ Đã học':'Đánh dấu đã học';b.setAttribute('aria-pressed',String(state.read[p]));let meter=main.querySelector('.liveStats');if(meter)meter.innerHTML=stats(p.split('/')[0]);return}
 if(act==='flip'){let [c,id]=p.split('/'),v=maps[c][id].rows[i],back=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(back));b.innerHTML='<small>'+(back?'Đối chiếu':'Thẻ '+(+i+1))+'</small>'+esc(back?v[0]+' · '+v[1]:v[2]);return}
 if(act==='visual')return turnFig(b);
 if(['vchoose','vreset'].includes(act))return changePlate(b,act);
 if(act==='daystep')return daystep(b);
 if(act==='markfree'||act==='clearfree')return freeAction(b,act==='clearfree');
 if(act==='drill')return shortDrill(b);
 if(act==='reenter'&&nhPoint()?.prev)return window.history.back();
 if(act==='start')return start(code);
 if(act==='download')return nhBanSao();
 quizEvent(b);
});
window.addEventListener('hashchange',render);
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()});
document.addEventListener('keydown',e=>{
 if(!run||run.ended||location.hash!=='#phien'||e.ctrlKey||e.altKey||e.metaKey||e.repeat||main.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.defaultPrevented||e.isComposing||e.target.isContentEditable)return;
 if(e.target!==main&&!e.target.matches?.('#noi-dung .study-quiz button[data-act="pick"]'))return;
 if(/^[1-4]$/.test(e.key)){e.preventDefault();pick(run.pairs[run.i][+e.key-1]);return}
 if(e.key==='Enter'&&e.target===main&&run.mode!=='exam'&&run.picks[run.i]!=null){e.preventDefault();next()}
 if(run.mode==='exam'){ // Vùng câu hoặc phương án đang nhận phím.
  if(e.key==='ArrowRight'&&run.i<run.order.length-1){e.preventDefault();next()}
  if(e.key==='ArrowLeft'&&run.i>0){e.preventDefault();run.i--;quiz()}
 }
});
render()
