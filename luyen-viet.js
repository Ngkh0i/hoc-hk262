'use strict';
function paperIndex(c){
 const own=WRITTEN[c]||[],canned=own.map(p=>({...p,id:c+'/'+p.key}));
 let ss=sections[c].filter(t=>t.day);
 if(ss.length===sections[c].length){
  for(let b=0;b<2;b++){
   let items=Array.from({length:5},(_,i)=>{
    let s=ss[Math.floor(ss.length*(2*i+b+.5)/10)],v=s.day;
    return {name:s.title,ref:[s.id],ask:v.rub[0],checks:v.rub.slice(1),sheet:v}
   });
   canned.push({key:'n'+b,id:c+'/n'+b,time:45,title:'Bài viết tổng hợp '+(b?'B':'A')+' · Năm tình huống',note:'Năm bài vận dụng lấy từ các tiểu mục khác nhau trong sổ tay, có kèm dữ kiện. Mỗi câu tối đa 2 điểm, chia đều ba ý.',items,unit:2/3})
  }
 }
 return canned
}
const paperPts=n=>String(Math.round(100*n)/100).replace('.',',');
function paperScore(p,r){
 let score=p.items.reduce((t,it,k)=>t+it.checks.filter((x,j)=>r?.checks?.[k]?.[j]).length*p.unit,0);
 return paperPts(score)+'/10'
}
function paperHome(c){
 const grp=paperIndex(c);
 let note=c==='CH3399'?'Đề cương 7.1 áp dụng từ HK261 ghi kiểm tra tự luận 50 phút chiếm 25%, thi tự luận 70 phút chiếm 50% và thí nghiệm 25%. Bốn đề đầu dùng thời lượng đó, phạm vi ôn và thang chấm do sổ tay đề xuất. Đối chiếu thông báo lớp HK262 trước khi thi.' :c==='CH3469'?'Bản đề cương đã đối chiếu ghi kiểm tra tự luận 50 phút chiếm 10%, thi tự luận 70 phút chiếm 50%, thí nghiệm 30% và bài tập lớn 10%. Bốn đề đầu do sổ tay soạn theo thời lượng đó. Phạm vi ôn và thang điểm mang tính gợi ý, cần đối chiếu thông báo HK262.':c==='PH1007'?'Bản đề cương đã đối chiếu ghi 50% quá trình thí nghiệm, 50% báo cáo cuối kỳ với thời lượng 50 phút. Mỗi đề báo cáo dưới đây dùng bảng số liệu giả định để tập trình bày và kiểm tra sai số. Hai bài cuối theo phương án A và B của buổi 14. Xem yêu cầu thực tế của lớp trước khi nộp báo cáo.':'Bài tập tự luyện có thang đối chiếu, thời lượng và cách chia điểm gợi ý. Các đề này không phải đề chính thức của trường.';
 display('<div class="center">'+crumb(c)+hero(c+' · LUYỆN VIẾT',c==='PH1007'?'Báo cáo thí nghiệm':'Đề tự luận',note)+
 '<div class="note">Chọn đề để xem phạm vi và cách làm. Khi bắt đầu có bấm giờ, đồng hồ vẫn chạy nếu bạn rời trang. Bài viết lưu trên trình duyệt và chỉ hiện hướng dẫn tự chấm khi kết thúc.</div>'+
 grp.map(p=>{
  let r=state.papers?.[p.id],status=r?.done?'Đã làm · Tự chấm '+paperScore(p,r):r?(r.end&&r.end<=Date.now()?'Hết giờ · Mở để đối chiếu':'Đang viết'):'Chưa làm';
  return '<section class="chaprow">'+tag(p.time+' PHÚT · '+p.items.length+' CÂU')+'<h2>'+link('de-viet/'+p.id,esc(p.title))+'</h2><p>'+esc(p.note)+'</p><div class="flex">'+link('de-viet/'+p.id,r?.done?'Xem bài':r?'Mở tiếp':'Mở đề','simple')+'<span class="mini">'+status+'</span></div></section>'
 }).join('')+'</div>','Đề tự luận · '+c)
}
function paperLink(c){
 return paperIndex(c).length?link('de-viet/'+c,(c==='PH1007'?'Báo cáo thí nghiệm':'Đề tự luận')+' · Bấm giờ và tự chấm'):''
}
function paperImport(x){
 if(!x||typeof x!=='object')return;
 for(let c of codes)for(let p of paperIndex(c)){
  let a=x[p.id]; if(!a||typeof a!=='object'||!Number.isFinite(a.at)||!Array.isArray(a.answers))continue;
  let current=state.papers?.[p.id];if(current&&current.update>= (a.update||a.at))continue;
  let answers=p.items.map((it,i)=>typeof a.answers[i]==='string'?a.answers[i]:'');
  (state.papers??={})[p.id]={answers,at:a.at,update:Number.isFinite(a.update)?a.update:a.at,done:!!a.done,end:Number.isFinite(a.end)?a.end:null,expired:!!a.expired,checks:p.items.map((it,i)=>it.checks.map((t,j)=>!!a.checks?.[i]?.[j]))}
 }
}
function onPaper(c,key,blank=false){
 const p=paperIndex(c).find(z=>z.key===key);if(!p)return paperHome(c);
 const full='de-viet/'+p.id,goBack=link('de-viet/'+c,'← Danh sách đề','crumb');
 let r=state.papers?.[p.id];
 function begin(timed){
  const at=Date.now();
  (state.papers??={})[p.id]={at,update:at,done:false,end:timed?at+p.time*60000:null,answers:p.items.map(()=>''),checks:p.items.map(it=>it.checks.map(()=>false))};
  save();render()
 }
 function submit(expired=false){
  if(!r||r.done)return;
  r.done=true;r.update=Date.now();r.expired=expired;save();render()
 }
 let head='<div class="center paperpage"><div class="row noprint">'+goBack+link(c,'Về môn học')+'</div>'+hero(c+' · '+p.time+' PHÚT · '+p.items.length+' CÂU',esc(p.title),esc(p.note));
 if(!r&&!blank){
  display(head+'<p>Đề tự biên soạn để luyện viết. Mỗi câu có các ý chấm độc lập. Bạn có thể in đề trống trước khi làm, hoặc mở bài không giới hạn thời gian.</p><ol class="paper-outline">'+p.items.map(it=>'<li>'+esc(it.name)+' · <b>'+paperPts(it.checks.length*p.unit)+' điểm</b></li>').join('')+'</ol><div class="flex">'+btn('timed','Bắt đầu '+p.time+' phút','btn','id="timed"')+btn('untimed','Làm không bấm giờ','simple','id="untimed"')+link(full+'/in','Mở bản in trống','simple')+'</div></div>',p.title);
  el('timed').onclick=()=>begin(true);el('untimed').onclick=()=>begin(false);return
 }
 if(!blank&&!r.done&&r.end&&r.end<=Date.now())return submit(true);
 const done=!!r?.done&&!blank,writing=!done&&!blank;
 function summary(){
  if(blank)return '<div class="flex noprint">'+btn('print','In đề trống','btn')+link(full,'Quay lại đề')+'</div>';
  if(writing)return '<div class="row paperclock noprint"><b id="writing-time" role="timer">Không bấm giờ</b><span class="mini" role="status" id="paper-state">'+r.answers.filter(x=>x.trim()).length+'/'+p.items.length+' câu đã viết</span>'+btn('reviewpaper','Kết thúc bài','simple','id="review-paper"')+'</div><div id="paper-confirm" class="noprint" aria-live="polite"></div>';
  return '<div class="note"><b>'+(r.expired?'Đã hết giờ':'Đã kết thúc bài')+'</b> · <span role="status" class="paper-result">Tự chấm '+paperScore(p,r)+'</span><p>Đối chiếu từng ý với bài đã viết. Chỉ đánh dấu ý giải thích đúng. Điểm tự cập nhật và lưu theo từng lần đánh dấu.</p></div><div class="flex noprint">'+btn('print','In bài và gợi ý')+link(full+'/in','In đề trống','simple')+'</div>'
 }
 let shared=p.sheet?'<section class="paperitem paper-source">'+tag('DỮ KIỆN DÙNG CHUNG')+'<h3>'+esc(p.sheet.title)+'</h3><p>'+str(p.sheet.problem)+'</p>'+deepTable(p.sheet)+'</section>':'';
 display(head+summary()+shared+p.items.map((it,k)=>{
  let block=tag('CÂU '+(k+1)+' · '+paperPts(it.checks.length*p.unit)+' ĐIỂM')+'<h3>'+esc(it.name)+'</h3>'+(it.sheet?'<p>'+esc(it.sheet.problem)+'</p>'+deepTable(it.sheet):'')+'<p>'+str(it.ask)+'</p>';
  if(writing)block+='<label for="write-'+k+'">Bài làm câu '+(k+1)+'</label><textarea id="write-'+k+'" data-response="'+k+'" spellcheck="true">'+esc(r.answers[k])+'</textarea>';
  if(done)block+='<div class="written-answer"><b>Bài đã viết</b><p>'+str(r.answers[k]||'Chưa viết câu này.')+'</p></div><h4>Gợi ý và các ý tự chấm</h4>'+it.checks.map((a,j)=>'<label class="rubrow"><input type="checkbox" data-score="'+k+'/'+j+'" '+(r.checks[k][j]?'checked':'')+'><span>'+esc(a)+'</span></label>').join('')+'<div class="mini">Xem lại '+it.ref.map(id=>link(c+'/'+id,'mục '+id)).join(' · ')+'</div>';
  return '<section class="paperitem">'+block+'</section>'
 }).join('')+(writing?'<p class="mini">Dùng nút Kết thúc bài ở thanh phía trên khi đã viết xong.</p>':'')+(done?'<div class="row"><h3 class="paper-result" role="status">Tự chấm '+paperScore(p,r)+'</h3>'+btn('againpaper','Làm lại đề','simple','id="again-paper"')+'</div><div id="paper-confirm" role="status"></div>':'')+'<div class="noprint">'+goBack+'</div></div>',p.title);
 if(blank)return;
 const recap=el('paper-confirm');
 if(done){
  main.querySelectorAll('[data-score]').forEach(b=>b.onchange=()=>{
   let [k,j]=b.dataset.score.split('/').map(Number);r.checks[k][j]=b.checked;r.update=Date.now();save();
   main.querySelectorAll('.paper-result').forEach(x=>x.textContent='Tự chấm '+paperScore(p,r))
  });
  el('again-paper').onclick=()=>{
   recap.innerHTML='<p>Thao tác này sẽ thay bài viết và điểm của lần làm trước. Nếu cần giữ bản cũ, hãy in hoặc xuất tiến độ trước.</p><div class="flex">'+btn('resetpaper','Xác nhận làm lại','simple','id="paper-reset"')+btn('keeppaper','Giữ bài cũ','simple','id="paper-cancel"')+'</div>';
   el('paper-reset').onclick=()=>{delete state.papers[p.id];save();render()};el('paper-cancel').onclick=()=>recap.innerHTML='';recap.scrollIntoView({block:'nearest'})
  };return
 }
 function refreshPaperClock(){
  if(!r.end)return;
  let sec=Math.ceil((r.end-Date.now())/1000);if(sec<=0){submit(true);return}
  let clock=el('writing-time');if(!clock)return;
  clock.textContent='Còn '+Math.floor(sec/60)+' phút '+String(sec%60).padStart(2,'0')+' giây';clock.classList.toggle('warn',sec<=300)
 }
 main.querySelectorAll('[data-response]').forEach(b=>b.oninput=()=>{
  if(r.done)return;
  if(r.end&&r.end<=Date.now())return submit(true);
  r.answers[+b.dataset.response]=b.value;r.update=Date.now();save();
  el('paper-state').textContent=r.answers.filter(x=>x.trim()).length+'/'+p.items.length+' câu đã viết'
 });
 el('review-paper').onclick=()=>{
  let n=r.answers.filter(x=>!x.trim()).length;
  recap.innerHTML='<div class="note">'+(n?'Còn '+n+' câu trống. ':'')+'Kết thúc để khóa bài và hiện gợi ý tự chấm?<div class="flex">'+btn('endpaper','Xác nhận kết thúc','btn','id="paper-save"')+btn('keeppaper','Viết tiếp','simple','id="paper-cancel"')+'</div></div>';
  el('paper-save').onclick=()=>submit(!!r.end&&r.end<=Date.now());el('paper-cancel').onclick=()=>recap.innerHTML='';recap.scrollIntoView({block:'center'})
 };
 if(r.end){timer=setInterval(refreshPaperClock,500);refreshPaperClock()}
}
