'use strict';
(()=>{
const {lessons,W,H,txt,dot,line,poly,num,group,colors,dash,esc,prose,cap,dec,at}=Ve;
const $=id=>document.getElementById(id),html=(id,v)=>$(id).innerHTML=v,set=(id,v)=>$(id).textContent=v;
const link=(u,label)=>'<a href="'+esc(u)+'">'+esc(label)+'</a>';
const btn=(key,t,cl='',extra='')=>'<button type="button" data-act="'+key+'" '+extra+' class="'+cl+'">'+esc(t)+'</button>';
const base='../../index.html#',storeKey='hk262:ve:v2:',soft=window.matchMedia?.('(prefers-reduced-motion: reduce)'),cache={};
let m,c,s,idx=0,tau=1,aid=0,playing=false,pen=null,view='move',preview='full',scale=1,wide=false,drag=null,attempt=0,refocus=false,notSaved=false;
const say=v=>set('announce',v);
function panStatus(){
 const a=$('scroll-zone'),gap=a.scrollWidth-a.clientWidth;
 $('pan').hidden=gap<=1;
 if(gap<=1)return;
 $('pan-x').value=Math.round(1000*a.scrollLeft/gap);
 $('pan-left').disabled=a.scrollLeft<=1;
 $('pan-right').disabled=a.scrollLeft>=gap-1
}
function panTo(x){
 const a=$('scroll-zone'),gap=a.scrollWidth-a.clientWidth;
 a.scrollLeft=cap(x,0,gap);panStatus()
}
function miniTools(){
 if(!$('pen-bar'))return;
 let mark=view==='mark';
 $('pen-bar').hidden=view==='move';
 $('quickcheck').hidden=!mark;
 $('quickcheck').disabled=!mark||s.pin.length!==m.sketch?.pins.length;
 $('quickundo').disabled=!(mark?s.pin.length:pen?.path?.length);
 set('observe',mark?'Rời mốc':'Thôi vẽ');
 set('swapLayer',preview==='empty'?'Xem mẫu':preview==='full'?'Mẫu mờ':'Ẩn mẫu');
 set('pen-live',(mark?'':(view==='line'?'Thước · ':'Bút · '))+$('pen-message').textContent)
}

function store(){
 if(!m)return;
 cache[m.id]=s;
 try{window.HK262Luu.write(storeKey+m.id,s)}
 catch{notSaved=true;html('storage','Trình duyệt không lưu được. Hãy xuất sổ trước khi rời trang.')}
}
function restore(){
 let raw=cache[m.id];
 try{if(!raw)raw=window.HK262Luu.read(storeKey+m.id)}catch{notSaved=true}
 raw=raw||{};
 const list=rows=>Object.fromEntries(m.steps.map((item,j)=>[j,rows?.[j]]).filter(x=>x[1]!==undefined));
 s={values:{},idx:0,done:{},assists:{},entries:{},drawings:{},notes:'',pin:[],markDone:false};
 s.notes=typeof raw.notes==='string'?raw.notes.substring(0,6000):'';
 s.drawings=list(raw.drawings);
 s.done=list(raw.done);s.entries=list(raw.entries);s.assists=list(raw.assists);
 s.snapshots=list(raw.snapshots);s.hintFor=list(raw.hintFor);
 for(const k of Object.keys(s.snapshots)){
  let a=s.snapshots[k];s.snapshots[k]=Array.isArray(a)?a.filter(r=>r&&typeof r.id==='string'&&typeof r.q==='string'&&typeof r.say==='string'&&typeof r.options==='string').slice(0,4):[]
 }
 s.idx=idx=cap(Math.trunc(+raw.idx)||0,0,m.steps.length-1);
 s.pin=Array.isArray(raw.pin)?raw.pin.slice(0,m.sketch?.pins?.length||0).filter(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)).map(([x,y])=>[cap(x,0,W),cap(y,0,H)]):[];
 s.markDone=!!raw.markDone;
 c=s.values;
 for(const a of m.controls||[]){
  const [key,label,lo,hi,step,init]=a;
  c[key]=Number.isFinite(raw.values?.[key])?bound(a,raw.values[key]):Array.isArray(lo)?hi:init
 }
}
function bound([k,label,lo,hi,step],v){
 return Array.isArray(lo)?cap(Math.round(v),0,lo.length-1):+cap(lo+Math.round((v-lo)/step)*step,lo,hi).toFixed(6)
}
const active=()=>m.steps[idx];
// Dấu hoàn thành cũ được giữ. Chỉ xác nhận tình huống hiện tại nếu khớp lượt đã chấm.
let lastTest='',incorrect='';
function evidence(q){
 const wanted=q.key?[q.key,c[q.key],q.value,...Object.keys(q.require||{}).map(k=>[k,c[k],q.require[k]])]:null;
 return JSON.stringify([q.q,q.choices,q.ans,q.tol,q.unit,wanted,q.why])
}
function records(j){return s.snapshots[j]||[]}
function matches(j,id=evidence(at(m.steps[j].check,j,c))){
 return !(j===idx&&incorrect===id)&&records(j).some(r=>r.id===id)
}
function phaseMark(j){
 if(s.done[j])return matches(j)?' ✓':' ↺';
 return s.assists[j]?' ·':''
}
function testHeading(){
 if(incorrect&&incorrect===lastTest)return 'Cần thử lại';
 if(matches(idx,lastTest))return '✓ Đã tự kiểm đúng';
 if(s.hintFor[idx]===lastTest)return 'Đã mở lời giải';
 if(s.done[idx])return records(idx).length?'Đã đúng với dữ kiện trước. Thử lại với dữ kiện này':'Sổ cũ đã ghi đúng. Hãy kiểm lại với dữ kiện này';
 return 'Tự kiểm'
}
function dataSummary(){
 return (m.controls||[]).map(([k,name,lo,hi,step,init,unit])=>{
  const shown=Array.isArray(lo)?lo[c[k]]:dec(c[k],String(step).split('.')[1]?.length||0)+(unit?' '+unit:'');
  return name+' '+shown
 }).join(' · ')
}
function rememberTest(check,given){
 const id=evidence(check),options=dataSummary();
 const latest={id,q:check.q,say:given,options,at:Date.now()};
 const hist=records(idx).filter(x=>x.id!==id||x.options!==options);
 if(!hist.length&&!records(idx).length&&s.done[idx]&&typeof s.entries[idx]==='string')hist.push({id:'',q:'Sổ cũ chưa lưu câu hỏi và dữ kiện.',say:s.entries[idx],options:''});
 s.snapshots[idx]=[latest,...hist].slice(0,4)
}
function reportLine(j){
 const hist=records(j);
 if(hist.length){
  const row=r=>'<p>'+prose(r.q)+'</p>'+(r.options?'<p class="small">'+esc(r.options)+'</p>':'')+'<p><b>Đã trả lời đúng</b> · '+esc(r.say)+(Number.isFinite(r.at)?' · '+esc(new Date(r.at).toLocaleString('vi-VN')):'')+'</p>';
  const now=matches(j);
  return '<p class="small">'+(now?'Đã đúng với dữ kiện hiện tại.':'Dữ kiện hiện tại cần được kiểm lại.')+'</p>'+hist.map(row).join('')
 }
 return '<p>'+(s.done[j]?'Sổ cũ ghi đúng · '+esc(s.entries[j]||'')+'. Chưa lưu dữ kiện lúc trả lời.':s.assists[j]?'Đã mở lời giải, cần tự làm lại.':'Chưa tự kiểm xong.')+'</p>'
}
const total=()=>m.steps.length;
function pause(){
 if(aid)cancelAnimationFrame(aid);
 aid=0;playing=false;
 if($('play'))syncFilm()
}
function syncFilm(){
 set('play',playing?'Tạm dừng':soft?.matches?'Xem cuối pha':tau>=1?'Phát lại pha':'Chạy');
 $('slider').value=Math.round(1000*tau);
 set('filmValue',Math.floor(tau*100)+'%');
 $('prev').disabled=idx===0;$('next').disabled=idx===total()-1;
 $('left').disabled=view==='mark'||tau<=0;$('right').disabled=view==='mark'||tau>=1;
 $('slider').setAttribute('aria-valuetext','Pha '+(idx+1)+', '+Math.round(100*tau)+' phần trăm')
}
function play(){
 if(playing)return pause();
 if(soft?.matches){tau=1;paint();say('Chế độ giảm chuyển động. Đã chuyển tới cuối pha.');return}
 if(tau>=1)tau=0;
 let last=performance.now();playing=true;
 function tick(time){
  if(!playing)return;
  const dt=cap(time-last,0,110);
  if(dt<1000/40){aid=requestAnimationFrame(tick);return}
  last=time;
  tau=cap(tau+dt*(+$('speed').value)/(active().duration||m.duration||4200));
  paint();
  if(tau>=1){
   const toNext=$('continuous').checked&&idx<total()-1;
   pause();say('Đã đến cuối pha '+(idx+1)+'.');
   if(toNext){phase(idx+1,false,0);play()}
  }else aid=requestAnimationFrame(tick)
 }
 syncFilm();aid=requestAnimationFrame(tick)
}
function controls(){
 html('adjustments',(m.controls||[]).map(([k,name,lo,hi,step,initial,unit])=>{
  const head='<div class="control"><div class="control-title"><label for="ct-'+k+'">'+esc(name)+'</label>';
  if(Array.isArray(lo))return head+'</div><select id="ct-'+k+'" data-param="'+k+'">'+lo.map((v,i)=>'<option value="'+i+'" '+(c[k]===i?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></div>';
  const decs=String(step).split('.')[1]?.length||0;
  return head+'<output for="ct-'+k+'" id="read-'+k+'">'+dec(c[k],decs)+(unit?' '+esc(unit):'')+'</output></div><div class="adjust">'+btn('less','−','secondary','data-name="'+k+'" aria-label="Giảm '+esc(name)+'"')+'<input type="range" data-param="'+k+'" id="ct-'+k+'" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+c[k]+'">'+btn('more','+','secondary','data-name="'+k+'" aria-label="Tăng '+esc(name)+'"')+'</div></div>'
 }).join(''));
}
function setParam(k,v,ending=true){
 if(view==='mark')return;
 const item=m.controls.find(a=>a[0]===k);if(!item||!Number.isFinite(v))return;
 pause();
 c[k]=bound(item,v);$('ct-'+k).value=c[k];
 if($('read-'+k))set('read-'+k,dec(c[k],String(item[4]).split('.')[1]?.length||0)+(item[6]?' '+item[6]:''));
 paint();
 if(ending){store();exercise()}
  else if(evidence(quizData())!==lastTest)exercise()
}
function directions(){
 const nav=Object.values(lessons).filter(v=>v.code===m.code).sort((a,b)=>a.n-b.n||a.k-b.k);
 html('book-chapters',nav.map(v=>'<li><a href="#'+esc(v.id)+'" '+(v===m?'aria-current="page"':'')+'>'+v.n+' · '+esc(v.label)+'</a></li>').join(''));
 html('phases',m.steps.map((item,i)=>'<li>'+btn('phase',(i+1)+'. '+item.name+phaseMark(i) ,'side','data-i="'+i+'" '+(i===idx?'aria-current="step"':''))+'</li>').join(''));
 const done=Object.values(s.done).filter(Boolean).length;
 set('progress-text',done+'/'+total()+' pha đã từng trả lời đúng');
 $('progress').value=done;
 html('chapter-pick',m.steps.map((a,i)=>'<option value="'+i+'" '+(i===idx?'selected':'')+'>'+(i+1)+'. '+esc(a.name)+phaseMark(i)+'</option>').join(''))
}
function shell(){
 const note=esc(m.label);
 $('home').href=base+'mo-phong/'+m.code;
 $('back').href=base+m.code+'/'+(m.sec||m.n);
 set('back',m.sec?'Đọc mục '+m.sec:'Đọc chương '+m.n);
 document.title=m.label+' · '+m.code+' · HK262';
 html('main',`<header class="spread-h"><div><p class="tag">${m.code} · Chương ${m.n} · Mô hình ${m.k}</p><h1>${note}</h1><p class="goal">${prose(m.goal)}</p></div><img src="../../web-assets/nhan/${m.code}.svg" alt="" width="88" height="88"></header>
 <div class="worktable">
 <aside class="shelf"><h2>Tiến trình</h2><p class="small" id="progress-text"></p><progress id="progress" max="${total()}" value="0"></progress>
 <ol id="phases"></ol><label class="small-screen">Chọn pha<select id="chapter-pick"></select></label>
 <details><summary>Mô hình của môn</summary><ol id="book-chapters"></ol></details>
 <p class="weak">✓ Đã tự kiểm đúng. ↺ Cần kiểm lại. Dấu · cho biết bạn đã xem lời giải. Sổ giữ tối đa bốn lượt đúng với dữ kiện khác nhau ở mỗi pha.</p>
 ${link(base+'mo-phong/'+m.code,'Tất cả mô phỏng của môn')}</aside>
 <section id="san" tabindex="-1"><p class="tag" id="phase-no"></p><h2 id="phase-title"></h2><p id="lead"></p>
 <div id="board"><div class="brush"><label><input id="labels" type="checkbox" checked> Chú thích</label><div>${btn('minus','−','secondary','aria-label="Thu nhỏ hình" id="minus"')}<output id="mag">100%</output>${btn('plus','+','secondary','aria-label="Phóng to hình" id="plus"')}</div>
 ${btn('expand','Mở rộng','secondary','id="expand" aria-pressed="false"')}</div>
 <div id="pen-bar" hidden>
 <p id="pen-live"></p>
 <div class="controls">${btn('quickundo','↶ Lùi','secondary','id="quickundo" aria-label="Hoàn tác ngay trên hình"')}${btn('quickcheck','So mốc','primary','id="quickcheck" aria-label="So mốc trên hình"')}${btn('layer','Đổi lớp','secondary','id="swapLayer"')}${btn('observe','Thôi vẽ','secondary','id="observe"')}</div></div>
 <div class="pan controls" id="pan" hidden>${btn('pan-left','←','secondary','aria-label="Xem phía trái" id="pan-left"')}<span>Vị trí khung</span><input type="range" id="pan-x" min="0" max="1000" step="1" value="500" aria-label="Vị trí khung phóng lớn">${btn('pan-right','→','secondary','aria-label="Xem phía phải" id="pan-right"')}</div>
 <div id="scroll-zone"><div id="sheet">
 <div id="surface"><canvas id="model" width="1680" height="1040" hidden></canvas><svg id="stage" viewBox="0 0 840 520" role="img"></svg></div>
 <svg id="marks" viewBox="0 0 840 520" aria-hidden="true"></svg><svg id="ink" viewBox="0 0 840 520" role="application" aria-label="Lưới vẽ"></svg></div></div>
 <div class="film"><div class="controls">${btn('play','Chạy','primary','id="play"')}${btn('left','−5%','secondary','id="left" aria-label="Lùi năm phần trăm"')}${btn('right','+5%','secondary','id="right" aria-label="Tiến năm phần trăm"')}
 <select id="speed" aria-label="Tốc độ phát"><option value="0.25">0,25×</option><option value="0.5">0,5×</option><option value="1" selected>1×</option><option value="1.5">1,5×</option><option value="2">2×</option></select>
 <label><input id="continuous" type="checkbox"> Liên tục</label></div>
 <div class="barfilm"><input type="range" id="slider" aria-label="Diễn tiến của pha" min="0" max="1000" value="1000"><output id="filmValue">100%</output></div></div>
 <div id="look" class="caption"></div></div>
 <div id="adjustments"></div><div class="controls endbar">${btn('reset','Trả thông số ban đầu','plain')}<button type="button" class="plain" data-to="sources">Nguồn và giới hạn</button></div>
 <details id="drawbox"><summary>Tự vẽ lại và chồng hình</summary>
 <p id="pen-help"></p><div class="controls choice-mode">${[['move','Quan sát'],['pen','Bút vẽ'],['line','Đường thẳng'],['mark','Dựng mốc']].map(([k,t])=>btn('tool',t,'secondary','data-tool="'+k+'"')).join('')}</div>
 <div class="controls"><label>Lớp hình <select id="preview"><option value="full">Chồng mẫu</option><option value="ghost">Mẫu mờ</option><option value="empty">Lưới trống</option></select></label><label>Màu bút <select id="color">${colors.map((c,i)=>'<option value="'+i+'">'+['Đỏ','Lam','Lục','Tím','Mực','Vàng'][i]+'</option>').join('')}</select></label>
 ${btn('undo','Hoàn tác','secondary')}${btn('redo','Vẽ lại nét','secondary')}${btn('clear','Xóa nét','secondary')}${btn('up','Lên hình ↑','primary')}</div>
 <p id="pen-message" class="mini" role="status"></p><p class="weak">Dùng chuột, cảm ứng hoặc bàn phím trên lưới. Phím mũi tên di chuyển, giữ Shift để đi xa, phím cách đặt hoặc nhấc bút. Chọn Quan sát để tương tác với mô hình.</p>
 <div id="pinsbox"></div></details>
 <div class="controls endbar">${btn('prev','← Pha trước','secondary','id="prev"')}${btn('next','Pha sau →','primary','id="next"')}</div></section>
 <aside id="coach"><div id="quiz"></div><details id="notes"><summary>Sổ quan sát</summary><label for="note">Điều thấy được, phép tính và giới hạn</label><textarea rows="7" id="note" maxlength="6000" placeholder="Mình đo được gì? Cần thêm thông tin nào?"></textarea></details>
 <p id="storage" class="weak"></p><button type="button" data-to="report" class="secondary">Mở sổ và xuất báo cáo</button>
 <p class="weak">${prose(m.limit)}</p>${link(base+m.code+'/'+m.n+'/nang-cao','Bài nâng cao chương '+m.n)}</aside>
 </div>`);
 $('note').value=s.notes;set('storage',notSaved?'Hãy xuất sổ trước khi rời trang.':'Tự lưu riêng trên trình duyệt này.');
 pen=new NetVe({board:$('ink'),w:W,h:H,updated:(p,full)=>{s.drawings[idx]=p;store();set('pen-message',full?'Đã đủ 120 nét. Hãy hoàn tác một nét.':p.length+' nét · Lưu theo từng pha.');miniTools()},mark:addMark});
 controls();bindBoard();
 phase(idx,false)
}

function phase(i,autoFocus=true,u=1){
 pause();idx=s.idx=cap(i,0,total()-1);tau=u;attempt=0;drag=null;lastTest='';incorrect='';
 const item=active();
 set('phase-no','Pha '+(idx+1)+' / '+total());set('phase-title',item.name);
 html('lead',prose(item.lead));
 set('pen-help',item.draw||m.draw||'Giữ lại những phần cần thiết để giải thích hình. Vẽ khi lớp mẫu đã ẩn, sau đó chọn Chồng mẫu và tìm ít nhất một điểm cần sửa.');
 $('stage').setAttribute('aria-label',item.name+'. '+item.lead);
 pen.load(s.drawings[idx]);tool('move');updatePins(false);directions();paint();exercise();store();
 if(autoFocus){$('san').focus({preventScroll:true});$('san').scrollIntoView({block:'start'})}
}
function paint(){
 const v=m.scene(idx,c,tau,$('labels').checked,$('model'))||{};
 $('model').hidden=!v.canvas;
 html('stage',v.svg||'');
 $('surface').style.touchAction=m.drag||m.point?'pan-y':'auto';
 html('look',prose(v.look||active().look||''));
 syncFilm()
}
function quizData(){return at(active().check,idx,c)}
function exercise(){
 const check=quizData(),id=evidence(check);
 if(id!==lastTest){lastTest=id;incorrect='';attempt=0}
 directions();
 let sub=check.choices?'<div class="guess">'+[0,1,2].map(j=>(j+idx+Math.floor(idx/2)+m.k)%3).map(v=>btn('pick',check.choices[v],'option','data-num="'+v+'"')).join('')+'</div>':
 check.key?btn('check','Kiểm tra trên hình','primary'):'<form id="calc"><label>Kết quả '+esc(check.unit)+'<input id="result" type="text" inputmode="decimal" autocomplete="off" required></label><button type="submit" class="primary">Kiểm tra</button></form>';
 html('quiz','<div class="quizhead">'+testHeading()+' · Pha '+(idx+1)+'</div><h2>'+prose(check.q)+'</h2>'+sub+'<div id="answer" role="status"></div><div class="controls">'+btn('hint','Xem phân tích','plain')+(idx+1<total()?btn('next','Pha tiếp →','plain'):btn('report','Xem sổ','plain'))+'</div>')
}
function verify(v,help=false){
 pause();const check=quizData();let ok=false,given='',fix='';
 if(help){
  s.hintFor[idx]=evidence(check);incorrect='';
  if(!s.done[idx])s.assists[idx]=true
 }else if(check.choices){
  given=check.choices[v];ok=v===0;
  if(!ok)fix=check.wrong?.[v-1]||'Xem lại dấu hiệu được nêu trong đề. Có điều kiện nào đang bị bỏ qua?';
 }else if(check.key){
  const a=m.controls.find(t=>t[0]===check.key);
  const mismatches=Object.keys(check.require||{}).filter(k=>c[k]!==check.require[k]);
  ok=!mismatches.length&&Math.abs(c[check.key]-check.value)<=check.tol+1e-8;
  given=a[1]+' · '+(Array.isArray(a[2])?a[2][c[check.key]]:String(c[check.key]).replace('.',','));
  fix=mismatches.length?'Còn thông số cần đặt đúng như đề yêu cầu. '+mismatches.map(k=>m.controls.find(x=>x[0]===k)[1]).join(', ')+'.':'Bạn đang chọn '+given+'. '+(check.nudge||'Thử thay đổi thông số trên hình rồi kiểm tra lại.');
 }else{
  const input=String(v).trim().replace(',','.');
  if(!/^[-+]?\d*\.?\d+(e[+-]?\d+)?$/i.test(input)||!Number.isFinite(+input)){set('answer','Ghi một số, có thể dùng dấu phẩy thập phân.');return}
  given=String(v).trim()+' '+check.unit;ok=Math.abs(+input-check.ans)<=check.tol+1e-9;
  fix=check.nudge||'Kiểm tra đơn vị, mẫu số và chỗ làm tròn. Đề cho phép lệch '+String(check.tol).replace('.',',')+' '+check.unit+'.'
 }
 lastTest=evidence(check);incorrect=ok||help?'':lastTest;
 attempt+=Number(!ok&&!help);
 if(ok){
  rememberTest(check,given);delete s.hintFor[idx];
  s.done[idx]=true;delete s.assists[idx];s.entries[idx]=given;
 }
 directions();store();
 document.querySelector('#quiz .quizhead').textContent=testHeading()+' · Pha '+(idx+1);
 if(ok||help){
  html('answer','<div class="explain"><b>'+(ok?'Đúng.':'Cách đọc.')+'</b> '+prose(check.why)+'</div>');
 }else html('answer','<div class="notice"><b>Thử lại.</b> '+prose(fix)+(attempt>=2?' Bạn có thể mở phân tích rồi tự trả lời lại.':'')+'</div>');
 $('answer').scrollIntoView({block:'nearest'})
}
function zoom(v){
 scale=cap(v,1,3.5);$('sheet').style.width=100*scale+'%';set('mag',Math.round(100*scale)+'%');
 $('minus').disabled=scale===1;$('plus').disabled=scale>=3.5;
 panTo(($('scroll-zone').scrollWidth-$('scroll-zone').clientWidth)/2)
}
function tool(t){
 if(t==='mark'&&m.sketch&&idx!==m.sketch.phase){
  phase(m.sketch.phase,false);$('drawbox').open=true
 }
 if(t!=='move')pause();
 view=t;pen.set(t);
 if(t==='mark'){
  tau=1;
  if(m.sketch?.values)Object.assign(c,m.sketch.values);
  controls();paint();store();exercise()
 }
 for(const b of document.querySelectorAll('#adjustments button,#adjustments select,#adjustments input,#slider,#speed,#continuous'))b.disabled=t==='mark';
 syncFilm()
 for(const b of document.querySelectorAll('[data-tool]')){
  b.hidden=b.dataset.tool==='mark'&&!m.sketch;b.setAttribute('aria-pressed',String(b.dataset.tool===view))
 }
 set('pen-message',pen.path.length+' nét · '+(t==='move'?'Đang quan sát.':t==='mark'?'Đặt mốc theo thứ tự ghi dưới hình.':'Đang vẽ trực tiếp trên hình.'));
 showPreview(t==='move'||t==='mark'?'full':$('preview').value)
}
function showPreview(p){
 preview=p;$('preview').value=p;$('surface').style.opacity=p==='empty'?'0':p==='ghost'?'.24':'1';
 $('sheet').classList.toggle('showgrid',p!=='full');
 updatePins(false);miniTools()
}
function addMark(xy){
 if(!m.sketch||idx!==m.sketch.phase)return;
 if(s.pin.length===m.sketch.pins.length){set('pen-message','Đã đủ mốc. Bấm So mốc hoặc lùi để sửa.');miniTools();return}
 s.pin.push(xy);s.markDone=false;updatePins(false);store()
}
function updatePins(show=false){
 const z=m.sketch;
 if(!z||idx!==z.phase){html('marks','');html('pinsbox',z?'<p class="mini">Bài tự dựng mốc dùng hình ở pha '+(z.phase+1)+'. Chọn Dựng mốc để đi tới đó.</p>':'');return}
 const pts=z.pins,p=s.pin,full=p.length===pts.length;
 let trace=p.length>1&&z.connect!==false?poly(p,'#7a3f6b',3):'';
 trace+=p.map(([x,y],i)=>num(x,y,i+1,'#784981',12)).join('');
 const err=p.map(([x,y],i)=>Math.hypot(x-pts[i][1],y-pts[i][2])),ok=full&&err.every((v,i)=>v<=pts[i][3]);
 if(show&&full){
  trace+=pts.map(([n,x,y,r],i)=>dot(x,y,r,'#13867811','#11806f',2,dash)+dot(x,y,4,'#007461','#fff',1)+line(x,y,p[i][0],p[i][1],'#196b60',1.8,dash)).join('');
  if(z.connect!==false)trace+=poly(pts.map(([n,x,y])=>[x,y]),'#1a775a',3,dash);
  s.markDone=ok;store()
 }
 if(view!=='mark')trace='';
 html('marks',trace);
 const instruct=!full?'Mốc '+(p.length+1)+' / '+pts.length+' · '+pts[p.length][0]:'Đã đặt đủ '+pts.length+' mốc.';
 if(view==='mark'){
  set('pen-message',show&&full?(ok?'✓ Tất cả mốc đều khớp.':('Cần sửa mốc '+err.map((v,j)=>v>pts[j][3]?j+1:0).filter(Boolean).join(', ')+'. Xem vòng xanh.')):instruct);
  miniTools()
 }
 html('pinsbox','<h3>Dựng lại bằng '+pts.length+' mốc</h3><p>'+esc(z.prompt)+'</p><ol>'+pts.map(([n,x,y,r],i)=>'<li>'+esc(n)+(show&&full?' · '+(err[i]<=r?'Khớp':(p[i][0]<x-r/2?'Dịch phải ':p[i][0]>x+r/2?'Dịch trái ':'')+(p[i][1]<y-r/2?'dịch xuống':p[i][1]>y+r/2?'dịch lên':'')):i<p.length?' · Đã đặt':'')+'</li>').join('')+'</ol><div class="controls">'+btn('checkPins','So mốc','primary',full?'':'disabled')+btn('undoPin','Bỏ mốc cuối','secondary',p.length?'':'disabled')+btn('restartPins','Dựng lại','secondary')+'</div><p class="mini">'+(show&&full?(ok?'✓ Các mốc nằm trong vùng chấp nhận. ':'Vòng nét đứt là vùng đối chiếu. ')+esc(z.answer):s.markDone?'✓ Đã dựng đúng các mốc.':'Tím là vị trí bạn đặt. Dung sai chỉ để dễ chạm trên màn hình.')+'</p>');
}
function point(e){
 const r=$('stage').getBoundingClientRect();
 return {x:cap((e.clientX-r.x)/r.width)*W,y:cap((e.clientY-r.y)/r.height)*H}
}
function bindBoard(){
 const sheet=$('surface');
 sheet.addEventListener('pointerdown',e=>{
  if(view!=='move'||e.button!==0||!m.drag||e.target.closest('[data-change]'))return;
  let xy=point(e),q=m.drag(xy,c,idx);if(!q)return;
  pause();drag={fn:q,id:e.pointerId};
  sheet.setPointerCapture(e.pointerId);
 });
 sheet.addEventListener('pointermove',e=>{
  if(drag&&e.pointerId===drag.id){const vals=drag.fn(point(e));if(vals)for(const [k,v]of Object.entries(vals))setParam(k,v,false)}
 });
 const end=e=>{if(drag&&e.pointerId===drag.id){drag=null;store();exercise()}};
 for(const nm of ['pointerup','pointercancel','lostpointercapture'])sheet.addEventListener(nm,end);
 sheet.addEventListener('click',e=>{
  if(view!=='move')return;
  const b=e.target.closest('[data-change]');
  if(b){setParam(b.dataset.change,+b.dataset.next);return}
  const vals=m.point?.(point(e),c,idx);if(vals)for(const [k,v]of Object.entries(vals))setParam(k,v)
 });
 $('drawbox').ontoggle=e=>{if(e.currentTarget.isConnected&&!e.currentTarget.open&&view!=='move')tool('move')};
 $('chapter-pick').onchange=e=>phase(+e.target.value);
 $('slider').oninput=e=>{tau=+e.target.value/1000;pause();paint()};
 $('labels').onchange=paint;
 $('pan-x').oninput=e=>{const a=$('scroll-zone');panTo((a.scrollWidth-a.clientWidth)*e.target.value/1000)};
 $('scroll-zone').onscroll=panStatus;
 $('ink').addEventListener('keydown',e=>{
  if(e.key.startsWith('Arrow')&&scale>1){
   const a=$('scroll-zone'),gap=a.clientWidth,px=pen.cursor[0]/W*a.scrollWidth-a.scrollLeft;
   if(px<25||px>gap-25)panTo(a.scrollLeft+px-gap/2)
  }
 });
 $('preview').onchange=e=>showPreview(e.target.value);
 $('color').onchange=e=>pen.color=colors[+e.target.value];
 $('note').oninput=()=>{s.notes=$('note').value;store()};
 zoom(1)
}
function report(){
 const rows=m.steps.map((r,j)=>'<li><h3>'+esc(r.name)+'</h3><p>'+prose(r.lead)+'</p>'+reportLine(j)+'</li>').join('');
 const drawings=m.steps.map((r,j)=>{
  const data=s.drawings[j];if(!Array.isArray(data)||!data.length)return '';
  const temp=new NetVe({board:document.createElementNS('http://www.w3.org/2000/svg','svg')});
  temp.load(data);const lines=NetVe.render(temp.path);temp.dispose();
  return '<figure><svg viewBox="0 0 840 520" xmlns="http://www.w3.org/2000/svg">'+lines+'</svg><figcaption>Nét vẽ của tôi · '+esc(r.name)+'</figcaption></figure>'
 }).join('');
 return '<p>'+m.code+' · Mô hình tự học · '+esc(new Date().toLocaleDateString('vi-VN'))+'</p><h2>'+esc(m.label)+'</h2><p>'+prose(m.goal)+'</p><p>'+prose(m.limit)+'</p><ol>'+rows+'</ol>'+(m.sketch?'<p>Dựng hình · '+(s.markDone?'Các mốc đã khớp.':'Chưa khớp đủ mốc.')+'</p>':'')+'<h3>Ghi chú cá nhân</h3><p style="white-space:pre-wrap">'+esc(s.notes||'Chưa nhập ghi chú.')+'</p>'+drawings+refs()
}
function refs(){
 return '<h3>Cơ sở của mô hình</h3><p>'+prose(m.source)+'</p><ul>'+m.refs.map(([name,url])=>'<li>'+(url?'<a target="_blank" rel="noreferrer" href="'+esc(url)+'">'+esc(name)+'</a>':esc(name))+'</li>').join('')+'</ul>'
}
function openDialog(which){
 pause();
 if(which==='report'){
  html('report-content',report()+'<div class="noprint controls">'+btn('download','Lưu sổ HTML','primary')+btn('print','In báo cáo','secondary')+'</div>')
 }else html('ref-content',refs()+'<h3>Giới hạn</h3><p>'+prose(m.limit)+'</p><p>'+link(base+'nguon/'+m.code,'Nguồn học phần')+'</p>');
 $(which).showModal();$(which).scrollTop=0
}
function download(){
 const source='<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Sổ '+esc(m.label)+'</title><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{max-width:48rem;margin:2rem auto;padding:1rem;line-height:1.6;font-family:system-ui,Arial,sans-serif;color:#362b25}svg{width:100%;border:1px solid #ad9b89}h2,h3{font-family:Cambria,serif}figure,li{break-inside:avoid}p{overflow-wrap:anywhere}</style></head><body>'+report()+'</body></html>';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([source],{type:'text/html;charset=utf-8'}));a.download='So-mo-phong-'+m.id+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function action(key,b){
 switch(key){
 case 'play':if(view!=='move')tool('move');return play();
 case 'left':case 'right':pause();tau=cap((Math.round(tau*1000)+(key==='left'?-50:50))/1000);return paint();
 case 'phase':return phase(+b.dataset.i);
 case 'prev':return phase(idx-1);
 case 'next':return phase(idx+1);
 case 'more':case 'less':{
  const k=b.dataset.name,a=m.controls.find(x=>x[0]===k);
  return setParam(k,c[k]+a[4]*(key==='more'?1:-1))
 }
 case 'observe':tool('move');return;
 case 'layer':showPreview(preview==='empty'?'full':preview==='full'?'ghost':'empty');return;
 case 'quickundo':action(view==='mark'?'undoPin':'undo');return;
 case 'quickcheck':return updatePins(true);
 case 'pan-left':case 'pan-right':{let a=$('scroll-zone');return panTo(a.scrollLeft+a.clientWidth*.62*(key==='pan-left'?-1:1))}
 case 'minus':case 'plus':return zoom(scale+(key==='plus'?.5:-.5));
 case 'expand':
  wide=!wide;document.body.classList.toggle('wide',wide);b.textContent=wide?'Thu gọn':'Mở rộng';b.setAttribute('aria-pressed',String(wide));$('san').scrollIntoView();panStatus();return;
 case 'reset':
  pause();tool('move');tau=1;
  for(const [k,name,lo,hi,step,value]of m.controls||[])c[k]=Array.isArray(lo)?hi:value;
  controls();paint();exercise();store();return;
 case 'pick':return verify(+b.dataset.num);
 case 'check':return verify();
 case 'hint':return verify(undefined,true);
 case 'tool':tool(b.dataset.tool);$('board').scrollIntoView({block:'start'});if(view!=='move')$('ink').focus({preventScroll:true});return;
 case 'undo':case 'redo':pen.undo(key==='redo');return;
 case 'clear':pen.clear();return;
 case 'up':$('board').scrollIntoView({block:'start'});return;
 case 'checkPins':if(view!=='mark')tool('mark');updatePins(true);return;
 case 'undoPin':s.pin.pop();s.markDone=false;updatePins(false);store();return;
 case 'restartPins':s.pin=[];s.markDone=false;tool('mark');updatePins(false);store();return;
 case 'report':return openDialog('report');
 case 'download':return download();
 case 'print':return window.print()
 }
}
function start(){
 const token=location.hash.slice(1);
 if(m&&token==='san')return;
 if(playing)pause();
 for(const dlg of document.querySelectorAll('dialog[open]'))dlg.close();
 if(pen)pen.dispose();
 m=Object.hasOwn(lessons,token)?lessons[token]:Object.values(lessons)[0];
 document.body.classList.remove('wide');scale=1;view='move';preview='full';wide=false;
 restore();shell();window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const l=e.target.closest('[data-to]');if(l){e.preventDefault();openDialog(l.dataset.to);return}
 const b=e.target.closest('button[data-act]');if(b&&!b.disabled)action(b.dataset.act,b)
});
document.addEventListener('input',e=>{const k=e.target.dataset.param;if(k)setParam(k,Number(e.target.value))});
document.addEventListener('submit',e=>{if(e.target.id==='calc'){e.preventDefault();verify($('result').value)}});
document.querySelector('.skip').onclick=e=>{e.preventDefault();$('san').focus();$('san').scrollIntoView()};
window.addEventListener('hashchange',start);window.addEventListener('resize',()=>{if($('scroll-zone'))panStatus()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
start();
})();
