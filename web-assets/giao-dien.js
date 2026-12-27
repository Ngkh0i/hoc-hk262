/* Hiện ngay danh sách môn trong lúc trình duyệt nhận nội dung dài. */
(()=>{
 const html=document.documentElement,front=()=>/^(?:#(?:home|mon)?)?$/.test(location.hash);
 const mark=()=>{
  if(!document.getElementById('hk262-first')&&document.readyState==='complete')return;
  html.toggleAttribute('data-opening-lesson',!front())
 };
 mark();
 const change=()=>{
   if(!document.getElementById('hk262-first')){removeEventListener('hashchange',change);html.removeAttribute('data-opening-lesson');return}
   mark();
   if(location.hash==='#mon')document.getElementById('subjects')?.scrollIntoView()
 };
 addEventListener('hashchange',change);
 addEventListener('load',()=>{
   if(!document.getElementById('hk262-first')){removeEventListener('hashchange',change);html.removeAttribute('data-opening-lesson')}
   else if(document.getElementById('hk262-retry')){document.getElementById('hk262-retry').hidden=false;const wait=document.querySelector('.hk262-loading');if(wait)wait.hidden=true}
 },{once:true})
})();

/* Run before the first stylesheet, so a saved choice applies before the page is painted. */
(() => {
  const key = 'hk262:giao-dien';
  const modes = [['light', 'Sáng'], ['dark', 'Tối'], ['system', 'Theo thiết bị']];
  const root = document.documentElement;
  let choice = 'system';
  let group, compact;
  function apply(value) {
    choice = modes.some(([mode]) => mode === value) ? value : 'system';
    if (choice === 'system') delete root.dataset.uiMode;
    else root.dataset.uiMode = choice;
    if (compact) compact.value = choice;
    updatePicks();
    if (group) group.querySelectorAll('input').forEach(input => { input.checked = input.value === choice; });
  }
  function restore() {
    try { apply(localStorage.getItem(key)); } catch { apply(choice); }
  }
  function updatePicks(){
    const actual=choice==='system'?(window.matchMedia?.('(prefers-color-scheme: dark)')?.matches?'dark':'light'):choice;
    document.querySelectorAll('select[data-appearance]').forEach(sel=>{
      sel.value=choice;
      const cur=modes.find(([k])=>k===choice)?.[1];
      sel.title='Giao diện · '+cur+' · Đổi nền đọc';
      sel.setAttribute('aria-label','Giao diện · '+cur+'. Chọn nền sáng, tối hoặc theo thiết bị');
      sel.parentElement.dataset.actual=actual;
    });
  }
  function choose(event){
    apply(event.target.value);
    try{localStorage.setItem(key,choice)}catch{}
  }
  function addPick(host,icon){
    if(!host||host.querySelector('select[data-appearance]'))return;
    const frame=document.createElement('label');
    frame.className=icon?'reader-mode':'map-mode';
    if(icon)frame.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g class="mode-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></g><path class="mode-moon" d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/></svg>';
    else frame.append('Nền đọc');
    const element=document.createElement('select');
    element.setAttribute('data-appearance',icon?'reading':'page');
    for(const [value,text] of modes)element.add(new Option(text,value));
    element.addEventListener('change',choose);frame.append(element);
    host.append(frame);updatePicks();
  }
  window.hkThemeMount=()=>addPick(document.querySelector('.focus-bar')||document.querySelector('.reader-rail>.reader-font'),true);
  window.matchMedia?.('(prefers-color-scheme: dark)')?.addEventListener?.('change',updatePicks);
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.masthead-inner');
    document.querySelectorAll('[data-theme-host]').forEach(host=>addPick(host,false));
    window.hkThemeMount();
    if (!header) return;
    group = document.createElement('fieldset');
    group.className = 'theme-choice';
    const legend = document.createElement('legend');
    legend.textContent = 'Giao diện';
    group.append(legend);
    for (const [value, text] of modes) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      const caption = document.createElement('span');
      radio.type = 'radio';
      radio.name = 'reading-appearance';
      radio.value = value;
      radio.checked = value === choice;
      caption.textContent = text;
      label.append(radio,caption);
      group.append(label);
    }
    group.addEventListener('change', choose);
    header.append(group);
    if (header.closest('.front-masthead') && document.querySelector('main#noi-dung')) {
      compact = document.createElement('select');
      compact.setAttribute('aria-label','Nền sáng, tối hoặc theo thiết bị');
      compact.className = 'quick-theme';
      for (const [value, text] of modes) {
        const item = document.createElement('option');
        item.textContent = value === 'system' ? text : 'Nền ' + text.toLowerCase();
        item.value = value;
        compact.append(item);
      }
      compact.value = choice;
      compact.addEventListener('change', choose);
      header.append(compact);
    }
  }, {once:true});
})();

/* Các sổ HK262. Đọc đúng tên và kiểu đã biết. Không sao chép kho dữ liệu của trình duyệt. */
window.HK262Luu=(()=>{
 'use strict';
 const codes={"mo":["PH1007-1","CH3469-1","CH3469-2","CH3469-6","CH3469-7","CH3469-3","CH3469-4","CH3469-8","CH3469-9","CH3469-5","CH3469-10","CH3359-1","CH3359-2","CH3359-3","CH3359-4","CH3359-5","CH3359-6","CH3359-7","CH3359-8","CH3359-9","CH3359-10","CH3359-11","CH3359-12","CH3399-1","CH3399-2","CH3399-3","CH3399-4","CH3399-5","CH3399-6","CH3399-7","CH3399-8","CH3399-9","IM1023-1","IM1023-2","IM1023-3","IM1023-4","IM1023-5","IM1023-6","IM1023-7","IM1023-8","IM1023-9","IM1023-10","SP1035-1","SP1035-2","SP1035-3","SP1035-4","SP1035-5","SP1035-6","SP1035-7","SP1007-1","SP1007-2","SP1007-3","SP1007-4","SP1007-5"],"so":["CH3469-1","CH3469-2","CH3469-3","CH3469-4","CH3359-1","CH3359-2","CH3359-3","CH3359-4","CH3399-1","CH3399-2","CH3399-3","CH3399-4","CH3399-5","CH3399-6"],"ve":["gel-ba-cot","vet-sanger","dong-thuan","do-phu","ba-cay","hai-duong","doi-moc-anh","tach-tam","lat-mo","nhan-biet-be-mat","hemoglobin","hai-te-bao","cay-nguon","truc-roi","nhan-va-vach","cay-loai","giu-ai","dau-noi","mot-net-hai-cap","ba-lop","bo-ba","dung-som","cu-va-moi","the-kham","cap-allele","punnett","vuon-hoa","duong-phan-ung","cot-ba-kieu","thanh-chong","bo-the-la","vach-chuan","bon-o","bon-o-thieu","khoang","rao-nang-luong","ba-kien","dau-kiem","phan-chua-biet","ba-cap-nguon","nen-tin-hieu","bao-nuoc-gia","hai-ranh-gioi","dinh-muon","buoc-hien-thi","phan-roi","long-nhau","bon-lat-cat","o-noi","hai-moc-hoi","doc-thuan-nguoc","nhan-va-nha","tu-moc-dau","bien-tac-dong","doi-bien","vung-nang","duong-ke","hai-ngan","ma-sang","ba-nguong","dau-khoang","duong-anh","ma-va-dau","truoc-va-sau","ngay-ap-dung","lo-va-phan","in-them-luot","gia-theo-rui-ro","so-ngay-cho","kho-va-lit","kho-va-luong","bon-khung","hai-pha-mau","hieu-chinh-dinh","hieu-chinh-rong","thang-u-mg","phan-gop-u","hoi-sau-tha","ruot-vo-nuoc","lat-va-chu-vi","lat-co-dau-hoi","muc-toi","lat-va-canh","lat-cau","don-vi-tren-nhan","ba-ngan-khi","chia-tia","me-bot","truc-giay","ba-mau-truyen","cham-bong","san-phang","hai-thang-doc","nhan-dien-tu","bao-toan-carbon","khoi-luong-long-nhau","dong-qua-bien","bo-dem-cong","khoang-dong","bon-doan","hai-chi-so","khung-amino","hai-vo-nuoc","nhin-ky-hieu","ba-noi-khi","mach-va-nhanh","hai-goc-duong","carbon-khung","hai-thu-tu","qua-nua-dem","the-vi-ba-tang","the-vi-nguoc","ti-le-trong-nha","lich-hai-tuan","ngat-chuoi","ghe-va-phieu","ba-noi-bo-phieu","khung-va-muc","nguong-luat","nguong-hien-phap","cap-tinh","hai-lan-bau","moc-chuyen","ban-hop-nhat","du-don","trung-ca","thay-pin","nhom-khach","chot-du","chan-tuan","hai-loi","doan-in","in-gap","hai-chieu","gia-bo","vong-x","chuyen-tai","doi-co-cau","ke-trong","tren-tuyen","nhanh-gia","doi-nhanh","doi-lau","dong-ho-don","don-h","may-hai","buret-khuyet","ba-muc","chia-giot","ba-phan","phan-bo","ty-le-con","nhanh-asa","cong-electron","ba-ty-le","tin-hieu-nen","acetone-alpha","vong-alpha","nhanh-ethyl","doc-dinh","rao-xuc-tac","phan-ester","terp-x","dem-c-h","hai-chuan","khoang-alpha","tru-moc","hai-thang","chung-nhieu","doi-goc","tru-lo","truc-bac","thoi-gian-dem","lech-hai-may","quay-day","hao-hut","hai-dau","nhiet-noi-suy","vi-tri-bi","tung-giay","nua-khoang","nguon-chung","nghich-doc","hieu-dung","tia-noi","mat-anh-day","tieu-diem","cap-vat-anh","bac-am","nhan-bac","xung-bac","xung-tam-giac","suon-trai","suon-phai","hai-mep","anh-gap-doi","do-doc-log","bac-bon","mat-theo-doi","qua-cac-moc","tach-ket-cuc","nguon-khang-the","dong-p","hai-lan-gap","hai-nguon","tap-type","truc-phan-loai","nhom-con","nhan-vai-tro","ghep-ma","gap-be-mat","nhan-chong","hai-kich-thuoc","can-nguyen","type-b","phoi-hop","phan-loai-ho-so","thieu-mau","du-ket-qua","hai-uoc-luong","su-kien-nguoi","sau-tiem","nguy-co-nen","cung-diem","sach-va-phong-trao","ban-in-cuoc-hop","lo-lien-he","rap-thu","luong-va-xuong","ky-thuat-tang","tho-doc-lap","chia-khau","hai-giai-doan","phan-san-pham","chung-va-rieng","tiem-nang","quyen-va-viec","gui-y-kien","lich-gop-y","nhan-va-hieu","doi-tieu-chi","du-ho-so","doi-tac","ba-ben","hai-nghia-dan-toc","ba-dau-hieu","mot-nguoi","ngon-ngu-lop","ba-quan-he","hai-nhanh-gia-dinh","noi-chia-se","gia-dinh-va-cho-dua","duong-base","hai-ban","vong-doi","vong-gap","doan-bang","trung-binh","doc-pho","hai-pho"],"doi":[[45,46],[0,1],[2,3],[4,15],[5,43],[8,23],[9,10],[11,14],[12,39],[13,98],[19,20],[20,21],[22,96],[24,25],[26,27],[27,28],[29,95],[30,32],[32,33],[37,38],[34,44],[36,41],[42,97],[93,94],[101,102],[99,100],[108,109],[110,111],[113,114],[115,116],[31,103],[16,46],[35,5],[117,108],[112,111],[40,43],[17,18],[47,48],[49,50],[51,52],[53,54],[55,56],[57,58],[59,60],[61,62],[63,64],[65,66],[67,68],[69,70],[71,72],[73,74],[75,76],[104,77],[105,106],[78,85],[79,83],[80,82],[107,84],[86,89],[87,88],[81,90],[124,127],[125,144],[126,131],[128,129],[130,132],[133,137],[134,138],[135,140],[136,139],[141,145],[142,143],[146,147],[148,150],[149,165],[151,161],[152,158],[153,154],[155,164],[156,157],[159,160],[162,163],[166,167],[168,169],[170,171],[172,173],[174,175],[176,177],[178,179],[180,181],[182,183],[184,185],[186,187],[188,189],[190,191],[192,193],[194,195],[196,197],[198,218],[199,207],[200,222],[201,204],[202,212],[203,209],[205,215],[206,211],[208,210],[213,214],[216,217],[219,223],[220,221],[224,225],[226,227],[228,231],[230,229],[232,233],[234,235],[236,237],[238,239],[240,241],[242,243],[244,245],[246,247],[248,249],[250,251],[252,253],[254,255],[256,257],[258,259],[6,7],[91,92],[118,119],[120,121],[122,123]]},own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const names={ly:'Vật lý',hoa:'Hóa hữu cơ',mo:'Mô hình',so:'Phiếu đọc số',doi:'So hai hình',ve:'Vẽ trên hình'};
 const doc=new Map(),seen=new Map(),unsafe=new Set(),prefix='hk262:';
 const add=(name,kind,group=name,format=kind)=>doc.set(prefix+name,{kind,group,format});
 for(let j=1;j<=14;j++)add('ph1007:ban-do:2:'+j,'ly');
 const ch='CH2111:ban-4:';
 for(let j=1;j<=6;j++)for(const a of 'ABC'){
  const g='hh-'+j+a;
  add(ch+'ca-'+j+a,'hoa',g,'ca');
  add(ch+'tram-'+j+'-'+a,'hoa',g,'tram');
  add(ch+'tram-'+j+'-'+a+'-ve','hoa',g,'net');
 }
 for(const id of codes.mo)add('ve:v2:'+id,'mo');
 for(const id of codes.so)for(const a of 'ABC')add('docso:v1:'+id+':'+a,'so');
 for(const [a,b]of codes.doi)add('v1:hai-hinh:'+codes.ve[a]+'/'+codes.ve[b],'doi');
 for(const id of codes.ve)add('banve:1:'+id,'ve');
 const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
 const text=(x,n=40000)=>typeof x==='string'&&x.length<=n;
 const integer=(x,min=0,max=1e6)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<=16384);
 const pen=(p,chem=false)=>Array.isArray(p)&&p.length<=120&&p.every(v=>Array.isArray(v)&&v.length===2&&(chem?integer(v[0],0,3):typeof v[0]==='string'&&/^#[0-9a-f]{6}$/i.test(v[0]))&&Array.isArray(v[1])&&v[1].length>0&&v[1].length<=(chem?14000:1100)&&v[1].every(point));
 const values=o=>Object.values(o||{});
 function safe(o){
  let n=0;
  function visit(v,d=0){
   if(++n>1600000||d>15)return false;
   if(v==null||typeof v==='boolean'||Number.isFinite(v))return true;
   if(typeof v==='string')return text(v,120000)&&!v.includes('\u0000');
   if(Array.isArray(v))return v.length<=15000&&v.every(x=>visit(x,d+1));
   return plain(v)&&Object.keys(v).every(k=>k.length<=150&& !['constructor','__proto__','prototype','toJSON','toString','valueOf'].includes(k)&&visit(v[k],d+1))
  }
  return visit(o)&&JSON.stringify(o).length<=5*1024*1024;
 }
 function valid(k,r){
  if(!doc.has(k)||!safe(r))return false;
  const {format}=doc.get(k);
  if(format==='ve')return pen(r);
  if(!plain(r))return false;
  switch(format){
   case 'ly':return plain(r.c)&&text(r.notes)&&Array.isArray(r.rows)&&Array.isArray(r.answers)&&r.rows.every(z=>plain(z)&&Array.isArray(z.cells)&&z.cells.length<80&&plain(z.c)&&text(z.key,300)&&z.cells.every(c=>typeof c==='string'||Number.isFinite(c)))&&(!r.sk||plain(r.sk)&&(!r.sk.marks||Array.isArray(r.sk.marks)))&&(!r.editedFrom||plain(r.editedFrom)&&Array.isArray(r.editedFrom.rows));
   case 'ca':return integer(r.pos,0,1000)&&['log','assisted','errors','notes','ink','drafts'].every(a=>plain(r[a]))&&values(r.notes).every(t=>text(t))&&values(r.ink).every(t=>pen(t,true))&&(!r.sheet||plain(r.sheet)&&plain(r.sheet.entries)&&values(r.sheet.entries).every(t=>text(t,1400)));
   case 'tram':return integer(r.n,0,1000)&&integer(r.pos,0,1000)&&text(r.note,2500)&&Array.isArray(r.help)&&Array.isArray(r.errors)&&Array.isArray(r.views);
   case 'net':return Object.entries(r).every(([i,a])=>/^\d{1,3}$/.test(i)&&plain(a)&&pen(a.paths,true));
   case 'mo':return text(r.notes,6000)&&integer(r.idx,0,1000)&&plain(r.values)&&plain(r.drawings)&&plain(r.entries)&&plain(r.done)&&values(r.drawings).every(t=>pen(t))&&Array.isArray(r.pin)&&r.pin.every(point)&&values(r.snapshots).every(a=>Array.isArray(a)&&a.length<=4&&a.every(o=>plain(o)&&text(o.id)&&text(o.say)&&text(o.q)&&text(o.options)));
   case 'so':return r.ver===1&&integer(r.mark,-1,120)&&integer(r.choice,-1,120)&&text(r.calc)&&text(r.turn)&&text(r.note)&&(!r.first||plain(r.first)&&integer(r.first.score,0,4)&&Array.isArray(r.first.answers)&&r.first.answers.length===4);
   case 'doi':return ['nho','xem','hoc'].includes(r.mark)&&text(r.note,3500)
  }
  return false
 }
 const has=o=>o!=null&&(typeof o==='object'?values(o).some(has):!!o);
 function empty(k,r){
  switch(doc.get(k).format){
   case 'doi':return r.mark==='hoc'&&!r.note;
   case 'so':return !r.note&&!r.calc&&!r.turn&&!r.first&&!r.revealed&&r.mark<0&&r.choice<0;
   case 've':return !r.length;
   case 'net':return !Object.keys(r).length;
   case 'ca':return !r.pos&&!Object.keys(r.log).length&&!has(r.errors)&&!has(r.assisted)&&!has(r.notes)&&!has(r.ink)&&!has(r.drafts)&&!has(r.sheet?.entries);
   case 'tram':return !r.note&&!r.n&&!r.pos&&!has(r.help)&&!has(r.errors)&&!has(r.draft);
   case 'mo':return !r.idx&&!r.notes&&!r.markDone&&!r.pin.length&&!has(r.drawings)&&!Object.keys(r.entries).length&&!Object.keys(r.done).length&&!has(r.snapshots)&&!has(r.assists)&&!has(r.hintFor);
   case 'ly':return !r.notes&&!r.rows.length&&r.pre==null&&r.first==null&&r.post==null&&!r.checked&&!has(r.answers)&&!r.p&&!r.editedFrom&&!r.sk&&!has(r.probe?.entries)&&!has(r.exercise);
  }
  return false
 }
 // Thẻ đã mở trước đó không được tự ghi đè lên sổ vừa khôi phục.
 function read(k){
  const raw=localStorage.getItem(k);seen.set(k,raw);
  try{return raw==null?null:JSON.parse(raw)}catch(e){unsafe.add(k);throw e}
 }
 function write(k,v){
  if(unsafe.has(k))throw Error('corrupt');
  const raw=localStorage.getItem(k),next=v==null?null:JSON.stringify(v);
  if(seen.has(k)&&raw!==seen.get(k)&&raw!==next)throw Error('stale');
  if(raw!==next){
   if(next===null)localStorage.removeItem(k);else localStorage.setItem(k,next);
   if(localStorage.getItem(k)!==next)throw Error('quota')
  }
  seen.set(k,next)
 }
 function scan(kind){
  const rows=[],counts={},bad=[],raw=new Map();
  try{
   const keys=new Set();
   for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i),f=doc.get(k);if(f&&(!kind||f.kind===kind))keys.add(k)
   }
   for(const k of keys){
    const v=localStorage.getItem(k);if(v===null)continue;raw.set(k,v);
    try{
     const r=JSON.parse(v),f=doc.get(k);
     if(!valid(k,r))throw Error('shape');
     rows.push([k,r]);counts[f.kind]=(counts[f.kind]||0)+1
    }catch{bad.push(k)}
   }
   return {rows,counts,bad,raw}
  }catch{return {rows:[],counts:{},bad:[],raw:new Map(),blocked:true}}
 }
 function summary(z){
  if(z.blocked)return 'Không đọc được bộ nhớ của trình duyệt.';
  let a=Object.keys(names).filter(k=>z.counts[k]).map(k=>names[k]+' '+z.counts[k]);
  return (a.length?a.join(' · '):'Chưa thấy sổ riêng trên trang này.')+(z.bad.length?' Có '+z.bad.length+' bản ghi không đọc được.':'')
 }
 function pack(z=scan()){return {v:1,items:z.rows,skipped:z.bad.length,blocked:!!z.blocked}}
 function plan(incoming,kind){
  const changes=[],clashes=[],keys=new Set(),local=scan(kind),stats={bad:0,same:0,kept:0,added:0,prior:0};
  if(!incoming)return {changes,clashes,stats};
  if(incoming.v!==1||!Array.isArray(incoming.items)||incoming.items.length>doc.size)return {changes,clashes,stats:{...stats,bad:1}};
  stats.prior=integer(incoming.skipped)?incoming.skipped:0;
  const groups=new Map(),invalid=new Set();
  for(const item of incoming.items){
   const [k,r]=Array.isArray(item)?item:[],f=doc.get(k);
   if(!f||typeof k!=='string'){stats.bad++;continue}
   if(kind&&kind!==f.kind)continue;
   if(item.length!==2||keys.has(k)||!valid(k,r)){
    invalid.add(f.group);stats.bad++;continue
   }
   keys.add(k);if(!groups.has(f.group))groups.set(f.group,[]);
   groups.get(f.group).push([k,JSON.stringify(r),r])
  }
  const stored=new Map(local.rows);
  for(const [id,group]of groups){
   if(invalid.has(id)){stats.bad+=group.length;continue}
   const delta=group.filter(([k,s])=>JSON.stringify(stored.get(k))!==s);
   stats.same+=group.length-delta.length;
   if(!delta.length)continue;
   const prior=[...local.raw].filter(([k])=>doc.get(k).group===id);
   // Các trạm và nét vẽ của một bộ Hóa học luôn được xét cùng nhau.
   const collision=prior.some(([k])=>!stored.has(k)||(!empty(k,stored.get(k))&&(!keys.has(k)||delta.some(x=>x[0]===k))));
   if(collision){
    stats.kept+=delta.length;
    if(prior.every(([k])=>stored.has(k))&&group.some(([k,,r])=>!empty(k,r)))clashes.push({id,prior,group});
    continue
   }
   for(const [k,next]of delta)changes.push([k,next,local.raw.get(k)??null]);
   stats.added+=delta.length
  }
  return {changes,clashes,stats}
 }
 function commit(list){
  const originals=[],keys=new Set();
  for(const [k,s,prior]of list){
   if(keys.has(k)||localStorage.getItem(k)!==prior)throw Error('stale');keys.add(k)
  }
  try{
   for(const [k,s,prior]of list){
    if(prior===s)continue;
    if(s==null)localStorage.removeItem(k);else localStorage.setItem(k,s);
    originals.push([k,prior]);
    if(localStorage.getItem(k)!==s)throw Error('quota')
   }
  }catch(e){
   for(const [k,v]of originals.reverse())try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}
   throw e
  }
  for(const [k,s]of list){seen.set(k,s);unsafe.delete(k)}
 }
 function download(data,name){
  const a=document.createElement('a');
  a.download=name;a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 function report(plan){
  let z=plan.stats;
  return [z.added?'Đã nhập '+z.added+' bản ghi sổ.':'',z.same?z.same+' bản ghi đã giống nhau.':'',z.kept?'Giữ '+z.kept+' bản ghi ở máy này do khác nội dung.':'',z.bad?'Bỏ qua '+z.bad+' bản ghi sai định dạng.':'',z.prior?'Lúc xuất, có '+z.prior+' bản ghi chưa đọc được.':''].filter(Boolean).join(' ')
 }
 const unchanged=(key,raw)=>!unsafe.has(key)&&(!seen.has(key)||seen.get(key)===raw);
 return {scan,read,write,unchanged,pack,plan,commit,download,report,summary,valid,names,count:doc.size}
})();


(()=>{
 const vault=window.HK262Luu;if(!vault||typeof document==='undefined')return;
 const kind=[['/mo-phong/vat-ly/','ly'],['/mo-phong/hoa-huu-co/','hoa'],['/mo-phong/hinh-dong/','mo'],['/mo-phong/doc-so/','so'],['/kho-chung/so-hinh.html','doi'],['/kho-chung/index.html','ve']].find(([path])=>(location.pathname||'').endsWith(path.endsWith('/')?path+'index.html':path))?.[1];
 if(!kind)return;
 window.addEventListener('DOMContentLoaded',()=>{
  const sheet=document.createElement('style');sheet.textContent="\n.hk-so-rieng{display:block;position:relative;clear:both;box-sizing:border-box;max-width:min(68rem,calc(100% - 3rem));margin:1rem auto 2rem;padding:.7rem 0;color:var(--ink,#312924);background:transparent;font:400 .94rem/1.6 'Segoe UI',system-ui,sans-serif;border:0;border-top:1px solid var(--line,#988f86);text-align:left}\n.hk-so-rieng>summary{font:600 .94rem/1.55 'Segoe UI',system-ui,sans-serif;color:inherit;cursor:pointer;width:fit-content}\n.hk-so-rieng>p{font-size:.95rem;line-height:1.55;margin:.55rem 0;color:inherit}\n.hk-so-file{display:flex;align-items:center;gap:1.1rem;flex-wrap:wrap}\n.hk-so-file input{display:inline-block;margin:0 .4rem;max-width:20rem;padding:.3rem;font-size:.9rem}\n.hk-so-rieng button{cursor:pointer}\n[data-ui-mode=\"dark\"] .hk-so-rieng{color:var(--ink,#f0e6d6)}\n@media print{.hk-so-rieng{display:none!important}}\n";document.head.append(sheet);
  const box=document.createElement('details');box.className='hk-so-rieng noprint';
  box.innerHTML='<summary>Sao lưu · '+vault.names[kind]+'</summary><p>Tệp tiến độ ở trang chính đã gồm các sổ mà trình duyệt cho phép đọc. Dùng mục này khi muốn giữ riêng sổ tại đây. Hãy đóng những thẻ khác đang mở cùng sổ.</p><div class="hk-so-file"><button type="button">Xuất sổ riêng</button><label>Nhập sổ từ JSON <input type="file" accept=".json,application/json"></label></div><p role="status"></p>';
  const status=box.querySelector('[role=status]'),input=box.querySelector('input');
  const inform=txt=>{status.textContent=txt};
  box.addEventListener('toggle',()=>{if(box.open&&!status.textContent)inform(vault.summary(vault.scan(kind)))});
  box.querySelector('button').addEventListener('click',()=>{
   const z=vault.scan(kind);
   if(z.blocked||!z.rows.length)return inform(vault.summary(z));
   vault.download({version:'HK262-so-1',books262:vault.pack(z)},'HK262-so-'+kind+'.json');
   inform('Đã tạo tệp cá nhân. '+vault.summary(z))
  });
  input.onchange=async()=>{
   try{
    const file=input.files[0];if(!file)return;if(file.size>40*1024*1024)throw Error('bad');
    const d=JSON.parse(await file.text());
    if(!['HK262-1','HK262-so-1'].includes(d?.version)||d.books262?.v!==1)throw Error('bad');
    const z=vault.plan(d.books262,kind);
    vault.commit(z.changes);
    inform(vault.report(z)||'Không có dữ liệu của sổ này trong tệp.');
    if(z.stats.added){
     const refresh=document.createElement('button');refresh.type='button';refresh.textContent='Tải lại để mở sổ vừa nhập';
     refresh.addEventListener('click',()=>location.reload());status.append(' ',refresh)
    }
   }catch(e){inform(e.name==='QuotaExceededError'?'Không đủ bộ nhớ để nhập. Hãy giữ tệp gốc.':'Chưa nhập được sổ. Hãy kiểm tra tệp và quyền lưu, rồi tải lại trang.')}
   finally{input.value=''}
  };
  document.body.append(box)
 },{once:true})
})();

