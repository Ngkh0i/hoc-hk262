/* Trạm CH2111. Mỗi bài và bộ có tiến độ riêng, độc lập với sổ hướng dẫn. */
const TuLuyen=(()=>{
'use strict';
const {f,lit}=BaiTram,{esc}=BanVe.api;
const el=id=>document.getElementById(id);
const set=(id,value)=>{if(el(id))el(id).innerHTML=value;};
const txt=(id,value)=>{if(el(id))el(id).textContent=value;};
const kindNames={meter:'Đọc hình',pick:'Chọn nhận định',dose:'Điều khiển mô hình',calc:'Ghi số liệu'};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const integer=(v,a,b,fallback=a)=>Number.isInteger(v)&&v>=a&&v<=b?v:fallback;
const clean=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const array=v=>Array.isArray(v)?v:[];
const tag=(label,action,classes='',extra='')=>`<button type="button" data-tr="${action}" class="${classes}" ${extra}>${esc(label)}</button>`;
const modal=(label,name,classes='compact')=>`<button type="button" data-open="${name}" class="${classes}">${esc(label)}</button>`;
const action=(label,key,classes='compact')=>`<button type="button" data-action="${key}" class="${classes}">${esc(label)}</button>`;
const fmt=(q,n)=>q.kind==='pick'?q.options[n][0]:q.kind==='calc'?f(n,q.dp)+(q.unit?' '+q.unit:''):q.format(n);
const state=(q,data,done=false)=>{
 const x=obj(data);
 let value=q.start||0;
 if(q.kind==='meter'){
  const n=integer(x.value,q.lo,q.hi,q.start);
  if((n-q.lo)%(q.increment||1)===0)value=n;
 }
 if(q.kind==='dose'&&Number.isInteger(x.value)&&(x.value-q.start)%5===0)value=integer(x.value,q.start,q.correct+50,q.start);
 const before=q.kind==='dose'&&Number.isInteger(x.before)&&x.before>=q.start&&x.before<value&&(x.before-q.start)%5===0?x.before:null;
 return {value:done?q.correct:value,before,done,spin:false,fine:x.fine===true,yaw:integer(x.yaw,-180,180,0),pitch:integer(x.pitch,-80,80,0),raw:clean(x.raw,26),retry:false};
};
const snapshot=s=>({value:s.value,before:s.before,fine:s.fine,yaw:s.yaw,pitch:s.pitch,raw:s.raw});
const direct=(d,i)=>d.ch===3&&i<2||d.ch===4&&i===0||d.ch===5&&i===2||d.ch===6&&i===0;
const spinModel=(d,i)=>d.ch===4&&i!==4;
function result(q,v){
 if(q.kind==='pick')return {pass:v===q.correct,reason:q.options[v]?.[1]||q.hint};
 if(q.kind==='meter')return {pass:Math.abs(v-q.correct)<=(q.tol||0),reason:v<q.correct?q.below:q.above};
 if(q.kind==='dose')return {pass:v===q.correct,reason:v>q.correct?'Đáy đã qua dải lục. Đặt lại khung rồi đổi sang nấc nhỏ sớm hơn.':'Mặt khum còn cao hơn đích. Hãy quan sát cả thân ống và phần thang phóng to.'};
 const tol=q.tolerance??(.50000001*10**(-q.dp)),diff=Math.abs(q.correct-v);
 if(diff<=tol&&(q.tolerance!==undefined||f(v,q.dp)===f(q.correct,q.dp)))return {pass:true};
 const known=q.errors.find(([x])=>Math.abs(x-v)<=tol);
 let reason=q.hint;
 if(known)reason=known[1];
 else if(v<0&&q.correct>=0)reason='Kết quả ở bước này không thể âm. '+q.hint;
 else if(diff<tol*8)reason='Số vừa nhập gần kết quả. Giữ nguyên số liệu đầu bài đến phép tính cuối rồi làm tròn. '+q.hint;
 return {pass:false,reason};
}
function reading(q,v,first){
 if(!q.tol&&!q.tolerance||!Number.isFinite(v)||!result(q,v).pass)return '';
 const own=fmt(q,v),fixed=fmt(q,q.correct);
 const previous=Number.isFinite(first)&&fmt(q,first)!==own?'Lần đầu đọc '+esc(fmt(q,first))+'. ':'';
 if(own===fixed&&!previous)return '';
 return `<p class="tiny">${previous}Bạn đọc ${esc(own)}, trong phạm vi ±0,01 mL của hình. Để dùng chung dữ liệu ở bước sau, sổ ghi mốc quy chiếu ${esc(fixed)}.</p>`;
}
function create({route,storage,readNumber,motion,refresh,goGuide,goCase,closePanel,mergeSVG,cleanPaths}){
 const bank=Array.from({length:6},(_,u)=>[0,1,2].map(b=>BaiTram.make(u+1,b)));
 const records=new Map();
 const get=(ch,b)=>bank[ch-1][b];
 const key=d=>'tram-'+d.ch+'-'+d.code;
 const sketches=d=>key(d)+'-ve';
 const read=(d,reset=false)=>{
  const id=key(d);
  if(!reset&&records.has(id))return records.get(id);
  const x=reset?{}:obj(storage(id)),tasks=d.tasks;
  const n=integer(x.n,0,tasks.length);
  const r={n,pos:integer(x.pos,0,Math.min(n,tasks.length-1)),note:clean(x.note,2500),
   draft:n===tasks.length?{}:snapshot(state(tasks[n],x.draft)),
   help:tasks.map((_,j)=>integer(array(x.help)[j],0,2)),
   initialReadings:tasks.map((_,j)=>j<n&&Number.isFinite(array(x.initialReadings)[j])?x.initialReadings[j]:null),
   readings:tasks.map((_,j)=>j<n&&Number.isFinite(array(x.readings)[j])?x.readings[j]:null),
   errors:tasks.map((_,j)=>array(array(x.errors)[j]).slice(0,5).map(row=>({
    answer:clean(row?.answer,130),reason:clean(row?.reason,420)
   })).filter(e=>e.answer&&e.reason)),
   views:tasks.map((q,j)=>j<n?snapshot(state(q,array(x.views)[j],true)):null)};
  records.set(id,r);return r;
 };
 const counts=(ch,b)=>{
  const d=get(ch,b),r=read(d);
  const first=d.tasks.filter((_,j)=>j<r.n&&!r.errors[j].length&&!r.help[j]).length;
  return {n:r.n,total:d.tasks.length,first,name:d.name};
 };
 let d,r,i,q,s,active=false,play=0,drop=0,pointer=null,paused=true;
 const save=()=>storage(key(d),r);
 const remember=()=>{
  if(i===r.n)r.draft=snapshot(s);
  else if(s.done&&i<r.n)r.views[i]=snapshot(s);
  save();
 };
 const sources=(ch,b)=>{
  const t=get(ch,b);
  const links=t.refs.map(key=>{
   const [name,href]=lit[key];
   return `<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a></li>`;
  }).join('');
  return `<h3>Tự thao tác · ${esc(t.name)}</h3><p>${esc(t.note)}</p><ul>${links}</ul>`;
 };
 function routes(ch,b,practice,done,total){
  const info=counts(ch,b);
  return `<a href="${route(ch,false)}" ${practice?'':'aria-current="page"'}><b>Có hướng dẫn</b><small>${done}/${total}</small></a>
  <a href="${route(ch,true)}" ${practice?'aria-current="page"':''}><b>Tự thao tác</b><span>${esc(info.name)}</span><small>${info.n}/${info.total}</small></a>`;
 }
 const stepNames=[
  ['Độ chia','Mốc đầu','Khóa ảo','Mốc cuối','Thể tích','Độ lệch'],
  ['Co khối','Có lỏng','Hết rắn','Độ lệch','Hiệu chính','Độ rộng','Định danh'],
  ['Phenol','Ester','Xuất phát','Mặt trước','Tâm vết','Tính Rf','Kết luận'],
  ['Carbonyl','Cánh I','Cánh II','Đổi số','Orbital p','Góc nhìn','Giới hạn'],
  ['Thứ tự','Đo lớp','Ghép pha','Khối lượng','Ester','So lượng','Thu hồi'],
  ['Tìm pic','Nền','Cận trái','Cận phải','Diện tích','Khối lượng','Tỷ phần','Trùng pic']
 ];
 function steps(){
  const n=d.tasks.length;
  const row=d.tasks.map((t,j)=>tag((j<r.n?'✓ ':'')+(j+1),'step-'+j,'tr-step',
    `title="${esc(t.name)}" aria-label="Bước ${j+1}. ${esc(t.name)}${j<r.n?', đã xong':j>r.n?', chưa mở':''}" ${j===i?'aria-current="step"':''} ${j>r.n?'disabled':''}`
  ).replace('</button>','<small>'+stepNames[d.ch-1][j]+'</small></button>')).join('');
  return `<nav id="tr-steps" aria-label="Các bước tự thao tác"><span>Bước ${i+1}/${n}</span><div class="tr-row">${row}</div><span class="tr-count">${r.n} đã ghi</span></nav>`;
 }
 function caption(){
  if(s.done)return 'Đã ghi kết quả vào sổ của bộ '+d.code+'.';
  if(q.kind==='meter')return ({time:'Kéo trên trục thời gian hoặc di chuyển từng khung.',twist:'Kéo thùy tím trên hình tròn hoặc kéo dọc đồ thị.',peak:'Chạm đồ thị rồi kéo đường tím sang hai bên.'})[q.axis]||'Chạm thang chia rồi kéo đường tím. Dùng nút − và + để chỉnh từng nấc.';
  if(q.kind==='dose')return 'Chọn nấc rồi chạm vào tay khóa màu lục.';
  if(spinModel(d,i))return 'Kéo cả phân tử để đổi góc nhìn. Dùng các nút để xoay từng 15°.';
  if(direct(d,i))return 'Chạm vị trí trên hình hoặc chọn câu trả lời tương ứng.';
  return d.ch===4?'Quả cầu màu xám biểu diễn C, màu trắng là H, màu đỏ là O.':'Hình minh họa từ bộ số liệu giả định '+d.code+'.';
 }
 function board(){
  const mode=spinModel(d,i)?'rotate':q.kind==='meter'&&!s.done?'drag':'look';
  const controls=mode==='rotate'?`<div class="tr-spin" role="group" aria-label="Góc nhìn phân tử">
   ${[['←','left','Xoay trái'],['→','right','Xoay phải'],['↑','up','Nghiêng lên'],['↓','down','Nghiêng xuống']].map(([a,b,c])=>tag(a,b,'arr',`aria-label="${c} 15 độ" title="${c}"`)).join('')}
   ${tag('Góc đầu','home','compact')}${tag('Xoay đều','play','compact','id="tr-play" aria-pressed="false"')}
  </div>`:'';
  return `<section class="board tr-board" aria-label="Mô hình tương tác">
   <header><p class="kicker">Trạm ${d.ch} · ${esc(d.name)}</p><h2 id="tr-head" tabindex="-1">${esc(q.name)}</h2><p>${esc(q.lead)}</p></header>
   <figure><div id="tr-image" data-mode="${mode}" data-locked="${s.done}" dir="ltr"></div>
   <div class="figline"><figcaption>${esc(caption())}</figcaption>${modal('Phóng to','station','zoom')}</div></figure>
   ${controls}
   <details id="tr-alt"><summary>Mô tả hình bằng chữ</summary><p id="tr-description"></p></details>
   <div class="instruments">${modal('Vẽ lại và đối chiếu','sketch')}${modal('Ghi sổ','notes')}${tag('Ôn bước có hướng dẫn','guide','compact')}</div>
  </section>`;
 }
 function tools(){
  if(q.kind==='meter')return `<div class="reader"><label for="tr-slider">${esc(q.label)}</label>
   <div class="tick">${tag('−','minus','arr','aria-label="Giảm một nấc"')}<output id="tr-out" for="tr-slider"></output>${tag('+','plus','arr','aria-label="Tăng một nấc"')}</div>
   <input id="tr-slider" type="range" min="${q.lo}" max="${q.hi}" step="${q.increment||1}" value="${s.value}">
   <div class="bounds"><small>${esc(q.format(q.lo))}</small><small>${esc(q.format(q.hi))}</small></div>
   ${q.play?tag('Tua tự động','play','compact wide','id="tr-play" aria-pressed="false"'):''}
   ${tag('Chốt số đọc','check','primary wide')}</div>`;
  if(q.kind==='dose')return `<div class="reader">
   <div class="tr-pair" role="group" aria-label="Độ mở khóa ảo">${tag('0,50 mL','coarse','compact','title="Nấc lớn"')}${tag('0,05 mL','fine','compact','title="Nấc nhỏ"')}</div>
   <div id="tr-dose-note" aria-live="polite"></div><div class="tr-pair">${tag('Mở một lần','pulse','compact')}${tag('Mở ba lần','triple','compact')}</div>
   <p class="tiny" id="hh-pulses"></p>${tag('Chốt vị trí','check','primary wide')}
   <div class="hh-back">${tag('Lùi lượt vừa rồi','undoPulse','textbutton')}${tag('Về đầu','rewind','textbutton')}</div></div>`;
  if(q.kind==='pick')return `<div class="answers">${q.options.map(([label],index)=>`<button type="button" class="option" data-xpick="${index}"><span>${'ABCD'[index]}</span>${esc(label)}</button>`).join('')}</div>`;
  return `<form id="tr-form">
   <label class="tiny" for="tr-number">Nhập số, dùng dấu phẩy hoặc dấu chấm</label>
   <div class="numeric">${d.ch===2&&i===3?tag('±','sign','arr','aria-label="Đổi dấu của số nhập"'):''}
    <input id="tr-number" type="text" inputmode="decimal" spellcheck="false" maxlength="26" placeholder="${f(0,q.dp)}" autocomplete="off" value="${esc(s.raw)}">
    ${q.unit?'<b>'+esc(q.unit)+'</b>':''}</div>
   <span class="tiny">Làm tròn đến ${q.dp} chữ số sau dấu phẩy.</span>
   <button type="submit" class="primary wide">Kiểm tra số</button></form>`;
 }
 function guide(){
  const kind=direct(d,i)?'Chọn trên hình':kindNames[q.kind],last=i===d.tasks.length-1;
  const other=[1,2].map(n=>(d.b+n)%3).find(b=>read(get(d.ch,b)).n<d.tasks.length);
  const cont=last?tag('Đổi dữ kiện ↓','explore','primary wide'):tag('Bước tiếp theo →','next','primary wide');
  const trial=last?modal('Xem và tải sổ','notes','textbutton')+(other!=null?tag('Thử bộ '+'ABC'[other],'case-'+other,'textbutton'):''):'';
  const completed=`<div class="given"><small>Đã ghi trong sổ</small><strong>${esc(fmt(q,q.correct))}</strong>${reading(q,r.readings[i],r.initialReadings[i])}</div>
   <div class="correct" role="status"><b>${last?'Đã xong trạm · Bộ '+d.code:'Giải thích'}</b><p>${esc(q.why)}</p></div>
   <div class="next">${cont}${trial}${tag('Thử lại bước này','retry','textbutton')}</div>`;
  const tryAgain=s.retry?tag('Về kết quả đã ghi','cancel','textbutton'):'';
  const live=`${tools()}<div id="tr-error" aria-live="polite"></div>
   <div class="tr-help"><div class="assists">
    ${tag('Gợi ý','hint','textbutton','aria-controls="tr-hint" aria-expanded="false"')}${tag('Xem cách giải','solve','textbutton','aria-controls="tr-solve" aria-expanded="false"')}</div>
    <p id="tr-hint" hidden>${esc(q.hint)}</p><div id="tr-solve" hidden><b>${esc(fmt(q,q.correct))}</b><p>${esc(q.why)}</p></div>${tryAgain}${PhieuHH.stationTip(d.ch)}
   </div>`;
  return `<aside class="guide" id="tr-main" tabindex="-1" aria-label="Thao tác và phản hồi">
   <p class="kicker">${kind} · Bộ ${d.code}${s.retry?' · Luyện lại':''}</p>
   <h3>${esc(q.q)}</h3>${s.done?completed:live}</aside>`;
 }
function footer(){
  return `<div class="tr-bottom">
   <details id="tr-writing"><summary>Ghi chú của trạm</summary>
    <label for="tr-notes">Bạn đã quan sát được gì và điểm nào còn cần kiểm tra?</label>
    <textarea id="tr-notes" rows="3" maxlength="2500" placeholder="Viết nhận xét của bạn…">${esc(r.note)}</textarea>
    <p class="tiny">Lưu riêng theo từng trạm và bộ. Sổ thực tập có cả ghi chú này.</p>
   </details>
   <div class="line-note"><span>${esc(d.note)}</span>${modal('Xem nguồn','sources','textbutton')}</div>
   <div class="line-note"><span>Chỉ dùng để luyện đọc dữ liệu. Kết quả trạm được lưu riêng với bài có hướng dẫn.</span>
    <div>${modal('Tiến độ','progress','textbutton')}${modal('Làm lại trạm','resetStation','textbutton')}</div></div>
   </div>`;
 }
 function render(focus=false){
  const writeOpen=el('tr-writing')?.open,altOpen=el('tr-alt')?.open;
  const explore=s.done&&i===d.tasks.length-1;
  set('station',`${steps()}<div class="tr-grid">${board()}${guide()}</div>${explore?KhaoSat.panel(d):''}${footer()}`);
  if(explore)KhaoSat.bind(d);
  if(writeOpen)el('tr-writing').open=true;
  if(altOpen)el('tr-alt').open=true;
  paint();motionChanged();
  if(focus){
   el('tr-head').focus({preventScroll:true});
   const node=el('tr-steps');
   const y=node.getBoundingClientRect().top;
   if(y<0||y>window.innerHeight*.27)node.scrollIntoView({block:'start'});
  }
 }
 const control=key=>el('station').querySelector('[data-tr="'+key+'"]');
 function paint(){
  if(!active||!el('tr-image'))return;
  set('tr-image',VeTram.draw(d,i,s));
  txt('tr-description',VeTram.description(d,i,s));
  if(s.done)return;
  if(q.kind==='meter'){
   const label=q.format(s.value);
   txt('tr-out',label);el('tr-slider').value=s.value;
   el('tr-slider').setAttribute('aria-valuetext',label);
   control('minus').disabled=s.value<=q.lo;
   control('plus').disabled=s.value>=q.hi;
  }
  if(q.kind==='dose'){
   const over=s.value>q.correct;
   control('pulse').disabled=over;
   control('triple').disabled=over;
   control('undoPulse').disabled=!Number.isFinite(s.before);
   txt('hh-pulses',s.fine?'Ba lần chuyển tối đa 3 × 0,05 = 0,15 mL.':'Ba lần chuyển tối đa 3 × 0,50 = 1,50 mL.');
   control('check').disabled=over;
   control('coarse').setAttribute('aria-pressed',String(!s.fine));
   control('fine').setAttribute('aria-pressed',String(s.fine));
   control('rewind').disabled=s.value===q.start;
   txt('tr-dose-note',over?'Đã qua đích. Lùi lượt vừa rồi hoặc về đầu.':(s.fine?'Nấc nhỏ':'Nấc lớn')+' · '+(s.value===q.start?'Khung đầu':'Quan sát mặt nước'));
   el('tr-dose-note').classList.toggle('issue',over);
  }
 }
 function updatePlayer(){
  const btn=el('tr-play');
  if(!btn)return;
  btn.hidden=!motion();
  btn.setAttribute('aria-pressed',String(!!play));
  btn.textContent=play?'Tạm dừng':q.play?'Tua tự động':'Xoay đều';
 }
 function pause(){
  if(play){window.clearInterval(play);play=0;if(active)remember();}
  if(drop){window.clearTimeout(drop);drop=0;s.spin=false;if(active)paint();}
  paused=true;pointer=null;updatePlayer();
 }
 function motionChanged(){
  if(!motion())pause();
  updatePlayer();
 }
 function change(j,opts={}){
  if(!active||!Number.isInteger(j)||j<0||j>=d.tasks.length||j>r.n)return;
  pause();
  i=j;q=d.tasks[j];r.pos=j;
  const passed=j<r.n&&!opts.retry;
  s=state(q,passed?r.views[j]:j===r.n?r.draft:null,passed);
  s.retry=!!opts.retry;
  save();render(opts.focus!==false);
 }
 function show(ch,b,practice){
  pause();active=practice;
  el('station').hidden=!practice;
  el('guided').hidden=practice;
  if(!practice){set('station','');return;}
  d=get(ch,b);r=read(d);change(r.pos,{focus:false});
 }
 function playMotion(){
  if(play||!motion()){pause();return;}
  if(!q.play&&!spinModel(d,i))return;
  if(q.play&&s.value===q.hi)s.value=q.lo;
  paused=false;
  play=window.setInterval(()=>{
   if(!active||paused||!motion()||document.hidden||el('popup').open){pause();return;}
   if(q.play){
    s.value=Math.min(q.hi,s.value+1);set('tr-error','');paint();
    if(s.value>=q.hi)pause();
   }else turn(s.yaw+2,s.pitch,false);
  },q.play?600:65);
  updatePlayer();
 }
 function turn(yaw,pitch,persist=true){
  s.yaw=(Math.round(yaw)+540)%360-180;
  s.pitch=clamp(Math.round(pitch),-80,80);
  paint();if(persist)remember();
 }
 function meter(n,persist=true){
  const old=s.value;
  s.value=clamp(n,q.lo,q.hi);
  if(s.value!==old){set('tr-error','');paint();}
  if(persist)remember();
 }
 function error(message,answer){
  if(answer&&i===r.n){
   const list=r.errors[i];
   if(list.length<5&&!list.some(x=>x.answer===answer))list.push({answer,reason:message});
   remember();
  }
  set('tr-error',`<div class="error"><b>Kiểm tra lại</b><p>${esc(message)}</p></div>`);
 }
 function submit(v){
  if(s.done)return;
  pause();
  const outcome=result(q,v);
  if(!outcome.pass){
   if(q.kind==='pick')el('tr-main').querySelectorAll('[data-xpick]').forEach(btn=>btn.classList.toggle('incorrect',Number(btn.dataset.xpick)===v));
   error(outcome.reason,fmt(q,v));return;
  }
  if(i===r.n){r.readings[i]=v;r.initialReadings[i]=v;r.n++;r.draft={};}
  else if(s.retry&&(q.tol||q.tolerance)){
   if(!Number.isFinite(r.initialReadings[i]))r.initialReadings[i]=r.readings[i];
   r.readings[i]=v;
  }
  s.done=true;s.retry=false;
  s.value=q.correct;
  r.views[i]=snapshot(s);save();
  refresh();render();
  const next=el('tr-main').querySelector('.next button');
  next?.focus({preventScroll:true});
  const box=el('tr-main').querySelector('.correct');
  if(next&&next.getBoundingClientRect().bottom>window.innerHeight||box.getBoundingClientRect().top<0)el('tr-main').scrollIntoView({block:'nearest'});
 }
 function pulse(fine,repeats=1){
  if(s.done||q.kind!=='dose')return;
  pause();set('tr-error','');
  if(fine!==undefined)s.fine=fine;
  else{
   if(s.value>q.correct)return;
   s.before=s.value;
   for(let k=0;k<repeats&&s.value<=q.correct;k++)s.value+=s.fine?5:50;
   if(motion()){
    s.spin=true;
    drop=window.setTimeout(()=>{s.spin=false;drop=0;paint();},390);
   }
   if(s.value>q.correct)error('Mặt nước đã xuống dưới dải đích. Lùi lượt vừa rồi, thử một lần hoặc đổi sang nấc nhỏ sớm hơn.',q.format(s.value));
  }
  paint();remember();
 }
 function help(solution){
  const btn=control(solution?'solve':'hint'),panel=el(solution?'tr-solve':'tr-hint');
  const show=panel.hidden;
  panel.hidden=!show;btn.setAttribute('aria-expanded',String(show));
  btn.textContent=solution?(show?'Ẩn cách giải':'Xem cách giải'):(show?'Gấp gợi ý':'Gợi ý');
  if(show&&i===r.n){r.help[i]=Math.max(r.help[i],solution?2:1);save();}
 }
 function act(k){
  if(k.startsWith('step-'))return change(Number(k.slice(5)));
  if(k.startsWith('case-'))return goCase(Number(k.slice(5)));
  if(k!=='play')pause();
  switch(k){
   case 'explore':
    el('ks-title').focus({preventScroll:true});el('ks').scrollIntoView({block:'start'});break;
   case 'guide':return goGuide((PhieuHH.current(d.ch).stationGuides[i]||d.guide)-1);
   case 'play':return playMotion();
   case 'next':return change(i+1);
   case 'retry':return change(i,{retry:true});
   case 'cancel':return change(i);
   case 'left':return turn(s.yaw-15,s.pitch);
   case 'right':return turn(s.yaw+15,s.pitch);
   case 'up':return turn(s.yaw,s.pitch-15);
   case 'down':return turn(s.yaw,s.pitch+15);
   case 'home':return turn(0,0);
   case 'minus':return meter(s.value-(q.increment||1));
   case 'plus':return meter(s.value+(q.increment||1));
   case 'coarse':return pulse(false);
   case 'fine':return pulse(true);
   case 'pulse':return pulse();
   case 'triple':return pulse(undefined,3);
   case 'undoPulse':
    if(q.kind!=='dose'||s.done||!Number.isFinite(s.before))return;
    s.value=s.before;s.before=null;set('tr-error','');paint();return remember();
   case 'rewind':s.value=q.start;s.before=null;s.fine=false;set('tr-error','');paint();return remember();
   case 'check':return submit(s.value);
   case 'hint':return help(false);
   case 'solve':return help(true);
   case 'sign':{
    const v=el('tr-number');v.value=v.value.startsWith('-')?v.value.slice(1):('-'+v.value.replace(/^\+/, '')).slice(0,26);s.raw=v.value;remember();v.focus();break;
   }
  }
 }
 const point=(node,e)=>{
  const rect=node.getBoundingClientRect();
  return [(e.clientX-rect.left)*720/rect.width,(e.clientY-rect.top)*460/rect.height];
 };
 function press(e){
  if(e.button>0||pointer||!active||el('popup').open)return;
  const img=e.target.closest('#tr-image');
  if(!img||img.dataset.mode==='look'||e.target.closest('[data-xpick]')&&!s.done)return;
  pause();
  const [x,y]=point(img.querySelector('svg'),e);
  pointer={id:e.pointerId,mode:img.dataset.mode,x,y,yaw:s.yaw,pitch:s.pitch};
  e.preventDefault();img.setPointerCapture(e.pointerId);
  if(pointer.mode==='drag')meter(VeTram.cursor(d,i,x,y),false);
 }
 function drag(e){
  if(!pointer||pointer.id!==e.pointerId)return;
  const [x,y]=point(el('tr-image').querySelector('svg'),e);
  if(pointer.mode==='rotate')turn(pointer.yaw+.48*(x-pointer.x),pointer.pitch+.43*(y-pointer.y),false);
  else meter(VeTram.cursor(d,i,x,y),false);
 }
 function release(e){
  if(!pointer||pointer.id!==e.pointerId)return;
  if(e.type==='pointerup')drag(e);
  pointer=null;remember();
 }
 const host=el('station');
 host.addEventListener('pointerdown',press);
 host.addEventListener('pointermove',drag);
 ['pointerup','pointercancel','lostpointercapture'].forEach(type=>host.addEventListener(type,release));
 host.addEventListener('click',e=>{
  if(!active||el('popup').open)return;
  const b=e.target.closest('[data-xpick],[data-tr],[data-xdose]');
  if(!b||b.disabled)return;
  if(b.dataset.tr)return act(b.dataset.tr);
  if(b.dataset.xpick!==undefined&&q.kind==='pick'&&!s.done)return submit(Number(b.dataset.xpick));
  if(b.dataset.xdose)return pulse();
 });
 host.addEventListener('input',e=>{
  if(!active||el('popup').open)return;
  const field=e.target;
  if(field.id==='tr-slider'){pause();meter(Number(field.value));}
  if(field.id==='tr-number'){s.raw=field.value;set('tr-error','');remember();}
  if(field.id==='tr-notes'){r.note=field.value;save();}
 });
 host.addEventListener('submit',e=>{
  if(e.target.id!=='tr-form')return;
  e.preventDefault();
  if(!active||s.done||el('popup').open)return;
  s.raw=el('tr-number').value;
  const v=readNumber(s.raw);
  if(!Number.isFinite(v))return error('Chỉ nhập một số thập phân, bỏ đơn vị. Có thể dùng dấu phẩy hoặc dấu chấm.');
  submit(v);
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
 window.addEventListener('pagehide',pause);
function loadDrawing(t,j){
  const item=obj(obj(storage(sketches(t)))[j]),paths=cleanPaths(item.paths,720,460);
  const saved=state(t.tasks[j],item,item.done===true);
  return {saved,paths};
 }
 function sketch(){
  const current=d,index=i,{paths,saved}=loadDrawing(current,index),view=paths.length?saved:{...s,spin:false};
  const id=sketches(current);
  const commit=paths=>{
   const store=obj(storage(id));
   if(paths.length)store[index]={...snapshot(view),done:view.done,paths};
   else delete store[index];
   storage(id,store);
  };
  return {title:q.name,paths,width:720,height:460,
   stem:'CH2111-tram-'+current.ch+current.code+'-buoc-'+(index+1),
   source:key=>VeTram.draw(current,index,view,key),commit,
   advice:[
    'Ghi chiều tăng của thang và vẽ nét ngang tiếp xúc đúng đáy mặt khum.',
    'Khoanh hạt rắn hoặc vùng lỏng làm bằng chứng cho mốc quan sát.',
    index<2?'Đánh dấu O gắn trực tiếp với vòng và hai carbon của các nhóm carbonyl nếu có.':'Kẻ đường xuất phát, vết và mặt trước. Thêm hai đoạn thẳng dùng tính Rf.',
    index===4?'Vẽ hai trục p bằng hai màu. So với góc đang xem.':'Dùng một màu cho mỗi cánh, đánh dấu C=O và vị trí các nhánh ưu tiên.',
    'Ghi mốc phân lớp và vẽ đường nối mỗi lớp với đúng hồ sơ.',
    'Vẽ đường nền, đánh dấu hai chân pic và tô vùng tính diện tích.'
   ][current.ch-1]};
 }
 function report(ch,b,exporting){
  const t=get(ch,b),row=read(t),info=counts(ch,b);
  const hasProgress=row.n||row.errors.some(list=>list.length)||row.note||Object.keys(obj(storage(sketches(t)))).length;
  if(!hasProgress)return '';
  const suffix=exporting?'tr-print-':'tr-book-';
  const parts=t.tasks.map((q,j)=>{
   const passed=j<row.n,mistakes=row.errors[j],{paths,saved}=loadDrawing(t,j);
   if(!passed&&!mistakes.length&&!paths.length)return '';
   const explanation=passed?`<p><b>${esc(fmt(q,q.correct))}</b> · ${esc(q.why)}</p>`:'<p>Chưa chốt kết quả.</p>';
   const previous=mistakes[0]?`<p class="issue">Lần đầu cần sửa · ${esc(mistakes[0].answer)}. ${esc(mistakes[0].reason)}</p>`:'';
   const ink=paths.length?`<div class="copied">${mergeSVG(VeTram.draw(t,j,saved,suffix+'ink-'+j),paths)}</div>`:'';
   const label=row.help[j]===2?' · Đã xem cách giải':row.help[j]===1?' · Có gợi ý':'';
   return `<section class="log-entry tr-entry"><h4>${j+1}. ${esc(q.name)}${label}</h4><p class="tiny">${esc(q.q)}</p>${explanation}${reading(q,row.readings[j],row.initialReadings[j])}${previous}${ink}
    ${exporting?'':action('Đến bước '+(j+1)+' của trạm','tr-log-'+j,'textbutton')}</section>`;
  }).join('');
  const j=Math.max(row.n-1,0),frame=state(t.tasks[j],row.views[j],true);
  const picture=row.n?`<div class="tr-summary-pic"><div class="copied">${VeTram.draw(t,j,frame,suffix+'last')}</div><p class="tiny">Hình ở lần chốt gần nhất · ${esc(t.tasks[j].name)}</p></div>`:'';
  const notes=row.note?`<h4>Nhận xét của bạn</h4><div class="writing">${esc(row.note)}</div>`:'';
  return `<h3 class="section-title">Trạm tự thao tác · ${esc(t.name)}</h3>
   <p class="equation">${row.n}/${info.total} bước đã ghi · ${info.first} đúng ngay khi chưa dùng gợi ý hay xem cách giải</p>
   ${picture}${notes}${parts}${sources(ch,b)}`;
 }
 function zoom(){
  return `<h3>${esc(q.name)}</h3>
   <div class="tr-enlarged" tabindex="0" role="region" aria-label="Hình phóng to, cuộn ngang nếu cần">${VeTram.draw(d,i,s,'tr-zoom')}</div>
   <p class="tiny">Hình dừng ở vị trí đang quan sát. Có thể cuộn ngang nếu màn hình hẹp.</p>
   <div class="tools">${modal('Vẽ lại và đối chiếu','sketch')}${action('Về thao tác','close','primary')}</div>`;
 }
 function confirm(){
  return `<p>Đặt lại trạm <b>${esc(d.name)}</b> của bài ${d.ch}, bộ ${d.code} sẽ xóa các bước tự thao tác, hình tự vẽ ở trạm và ghi chú riêng của trạm. Bài có hướng dẫn, sổ bảy mục và các bộ khác vẫn giữ nguyên.</p>
    <div class="tools">${action('Giữ nguyên','close','primary')}${modal('Tải sổ trước','notes')}${action('Xác nhận làm lại trạm','reset-practice')}</div>`;
 }
 function reset(){
  if(!active)return;
  closePanel();pause();r=read(d,true);storage(sketches(d),{});
  change(0);refresh();
 }
 function review(ch,b,j){
  const t=get(ch,b),row=read(t);
  if(j<0||j>=t.tasks.length||j>row.n)return;
  closePanel();row.pos=j;storage(key(t),row);
  if(active)change(j);else location.hash=route(ch,true);
 }
 function entries(ch,b,indices){
  const data=get(ch,b),row=read(data);
  return indices.map(n=>{
   const j=n-1,t=data.tasks[j],v=row.readings[j];
   const own=Number.isFinite(v)&&t.kind!=='pick'&&fmt(t,v)!==fmt(t,t.correct);
   const value=j<row.n?fmt(t,t.correct)+(own?' · Bạn đọc '+fmt(t,v):''):j===row.n?'Chưa chốt':'Chưa mở';
   return [n,t.name,value,true,j>row.n];
  });
 }
 return {show,counts,routes,sources,entries,report,sketch,zoom,confirm,reset,review,pause,motionChanged};
}
return {create,result};
})();
