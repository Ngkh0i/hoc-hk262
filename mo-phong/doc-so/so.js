'use strict';
(()=>{
 const {esc:e,fm,db}=SoLieu;
 const $=s=>document.querySelector(s),root=$('#phieu');
 const keys=Object.keys(db),letters=['A','B','C'],memory=new Map();
 let id,c,n,v,x,d,result,lesson,logkey,canStore=true;
 const faulty=new Set(),unsaved=new Set();
 function get(s){
  if(memory.has(s))return memory.get(s);
  try{
   const value=window.HK262Luu.read(s);
   if(value!=null&&!window.HK262Luu.valid(s,value)){faulty.add(s);return null}
   return value
  }catch{faulty.add(s);return null}
 }
 function put(s,value){
  memory.set(s,value);
  if(faulty.has(s))return;
  try{window.HK262Luu.write(s,value);unsaved.delete(s)}catch{unsaved.add(s)}
 }
 const path=(id,k=0)=>'#'+id+'/'+letters[k];
 const storeKey=(id,k)=>'hk262:docso:v1:'+id+':'+letters[k];
 const piece=()=>[d.mark,d.calc,d.judge,d.turn];
 const num=str=>{
  str=String(str??'').trim();
  if(!/^[-+−]?(?:[0-9]+(?:[.,][0-9]+)?|[.,][0-9]+)$/.test(str))return null;
  let z=Number(str.replace(',','.').replace('−','-'));
  return Number.isFinite(z)?z:null
 };
 function getState(){
  let s=get(logkey);
  if(s&&s.ver===1&&Number.isInteger(s.mark)&&s.mark>=-1&&s.mark<d.positions.length&&Number.isInteger(s.choice)&&s.choice>=-1&&s.choice<d.judge.values.length&&typeof s.calc==='string'&&typeof s.turn==='string'&&typeof s.note==='string')return s;
  return {ver:1,mark:-1,calc:'',choice:-1,turn:'',note:'',revealed:false,first:null}
 }
 const grading=()=>{
  const answers=[result.mark,num(result.calc),result.choice,num(result.turn)];
  return piece().map((q,j)=>{
   if('value' in q)return answers[j]===null?null:(q.dec===0?answers[j]===q.value:Number(Math.round(answers[j]*(10**q.dec)+1e-9)/(10**q.dec))===q.value);
   return answers[j]===-1?null:answers[j]===q.answer
  })
 }
 const tag=(s,label)=>'<span class="eyebrow">'+e(s)+(label?' · '+e(label):'')+'</span>';
 const count=xs=>xs.filter(v=>v===true).length;
 const step=(k,txt)=>'<span class="num" aria-hidden="true">'+k+'</span>'+e(txt);
 function saved(){
  const p=$('#save');
  canStore=!faulty.has(logkey)&&!unsaved.has(logkey);
  if(p&&faulty.has(logkey)){p.textContent='Bản lưu của phiếu này không đọc được. Phiếu gốc vẫn giữ nguyên. Hãy tải bản ghi mới trước khi rời trang.';return}
  if(p)p.textContent=canStore?'Đã lưu trên trình duyệt này.':'Đang giữ tạm trong trang này. Hãy in hoặc tải bản ghi trước khi đóng.'
 }
 function memo(){
  put(logkey,result);saved()
 }
 function table(){
  return '<table><caption>Số liệu của bộ '+letters[v]+'</caption><thead><tr>'+d.data.head.map(s=>'<th scope="col">'+e(s)+'</th>').join('')+'</tr></thead><tbody>'+d.data.rows.map((row,i)=>'<tr data-row="'+i+'">'+row.map((s,j)=>j?'<td>'+e(s)+'</td>':'<th scope="row">'+e(s)+'</th>').join('')+'</tr>').join('')+'</tbody></table>'
 }
 
 function slide(){
  const ix=result.mark,code=ix>=0?d.positions[ix]:['Chưa đặt thước','Chạm một hàng hoặc một cột trên hình, hoặc dùng phím mũi tên trên thước.'];
  $('#gauge').value=ix+1;
  $('#gauge').setAttribute('aria-valuetext',code.join('. '));
  $('#reading').innerHTML='<strong>'+e(code[0])+'</strong> '+e(code[1]);
  root.querySelectorAll('[data-sel]').forEach(el=>el.classList.toggle('active',+el.dataset.sel===ix));
  root.querySelectorAll('[data-row]').forEach(el=>el.classList.toggle('active',+el.dataset.row===ix))
 }
 function setCursor(ix){
  if(!Number.isInteger(ix)||ix< -1||ix>=d.positions.length||ix===result.mark)return;
  result.mark=ix;slide();update()
 }
 function sidebar(){
  return '<nav class="shelf noprint" aria-label="Phiếu theo tuần"><h2>Sổ đọc số liệu</h2><div class="tabtext">Chủ đề tự ôn theo tuần</div><ol>'+lesson.map(z=>{
   let i=c+'-'+z.n;
   let tries=letters.map((_,j)=>get(storeKey(i,j))),last=tries.findIndex(elt=>elt?.revealed!==true);
   let status=tries.filter(elt=>elt?.revealed).length;
   return '<li><a href="'+path(i,i===id?v:last>=0?last:0)+'"'+(i===id?' aria-current="page"':'')+'><small>Tuần '+z.w+(status?' · đã so '+status+'/3':'')+'</small>'+e(z.title)+'</a></li>'
  }).join('')+'</ol><p class="tabtext">Chọn bộ B hoặc C để tự thử với số liệu mới. Mỗi bộ lưu riêng.</p></nav>'
 }
 function choose(){
  return '<label for="variant">Bộ dữ liệu</label><select id="variant">'+letters.map((l,j)=>'<option value="'+j+'" '+(v===j?'selected':'')+'>'+l+(get(storeKey(id,j))?.revealed?' · đã so':'')+'</option>').join('')+'</select>'
 }
 function reading(){
  return '<section class="board"><h2 id="one">'+step(1,d.mark.text)+'</h2><figure><div class="stencil" id="board">'+d.fig+'</div><figcaption><input aria-labelledby="one" type="range" min="0" max="'+d.positions.length+'" id="gauge" step="1" value="0"><output id="reading" for="gauge" aria-live="polite"></output></figcaption></figure><details class="numbers"><summary>Bảng số liệu bằng chữ</summary><div>'+table()+'</div></details><p class="rule">'+e(d.guide)+'</p></section>'
 }
 function numBox(q,name,i){
  return '<div class="ask"><label for="'+name+'">'+step(i,q.text)+'</label><div class="field"><input id="'+name+'" autocomplete="off" inputmode="'+(q.dec?'decimal':'numeric')+'" maxlength="17" type="text" aria-describedby="'+name+'-unit" value="'+e(result[name])+'"><span id="'+name+'-unit">'+e(q.unit)+(q.dec?' · làm tròn đến '+q.dec+' chữ số sau dấu phẩy':'')+'</span></div></div>'
 }
 function form(){
  return '<form class="questions" id="questions" novalidate>'+numBox(d.calc,'calc',2)+'<fieldset class="ask choices"><legend>'+step(3,d.judge.text)+'</legend>'+d.judge.values.map((val,i)=>'<label><input type="radio" name="judge" value="'+i+'" '+(i===result.choice?'checked':'')+'><span>'+e(val)+'</span></label>').join('')+'</fieldset>'+numBox(d.turn,'turn',4)+'<div class="checkline"><button type="submit" class="primary" id="compare">Đối chiếu cả phiếu</button><span id="progress"></span></div><p class="tabtext" id="inputhelp" role="status"></p></form>'
 }
 function report(){
  const scores=grading(),total=count(scores),first=result.first,titles=['Đặt thước','Tính từ số liệu','Đọc kết luận','Đổi câu hỏi'];
  const values=[d.positions[result.mark]?.[0],result.calc+(result.calc?' '+d.calc.unit:''),d.judge.values[result.choice],result.turn+(result.turn?' '+d.turn.unit:'')];
  const refs=[d.positions[d.mark.answer][0],fm(d.calc.value)+' '+d.calc.unit,d.judge.values[d.judge.answer],fm(d.turn.value)+' '+d.turn.unit];
  return '<div class="report-top">'+tag(c+' · Tuần '+x.w+' · Đối chiếu bộ '+letters[v])+'<h2 id="rtitle" tabindex="-1">'+(total===4?'Đúng cả bốn ý':'Đúng '+total+'/4 ý')+'</h2><p>'+(first&&first.score!==total?'Lần đối chiếu đầu đúng '+first.score+'/4. ':'')+(total<4?'Xem lời giải dưới đây. Bạn có thể sửa ngay trên phiếu rồi so lại.':'Viết lại nhận xét bằng lời của bạn ở cuối phiếu.')+'</p></div><div class="review-grid">'+piece().map((q,j)=>{
    let state=scores[j],hint=j===2&&result.choice>=0?q.more[result.choice]:!state?q.hint:'';
    return '<article class="why '+(state?'ok':'again')+'"><h3>'+e((j+1)+'. '+titles[j])+' <span>'+(state?'Đúng':state===null?'Chưa trả lời':'Xem lại')+'</span></h3><p><span class="factline">Bạn ghi</span> '+e(values[j]||'Chưa có')+'</p>'+(state?'':'<p><span class="factline">Đáp án</span> '+e(refs[j])+'</p>')+'<p>'+e(hint?hint+' ':'')+e(q.why)+'</p></article>'
   }).join('')+'</div>'
 }
 function reference(){
  return '<div class="reference"><p>Nguồn khái niệm · <a href="'+e(d.ref[1])+'" target="_blank" rel="noopener noreferrer">'+e(d.ref[0])+'</a></p><p>Số liệu, mã hồ sơ và hình vẽ trong phiếu là ví dụ tự dựng cho bài học.</p></div>'
 }
 function handoff(){
  const later=lesson[n];
  return '<div class="handoff noprint"><div><span>Lưu phiếu này</span><span class="pair"><button type="button" class="aslink" id="dl">Tải bản ghi</button><button class="aslink" type="button" id="paper">In / PDF</button></span></div>'+
  (later?'<a href="'+path(c+'-'+later.n)+'" class="next"><small>Tiếp theo · Tuần '+later.w+'</small>'+e(later.title)+' →</a>':'<a class="next" href="../../index.html#mo-phong/'+c+'"><small>Hết chuỗi phiếu môn này</small>Trở về mô phỏng →</a>')+'</div>'
 }
 function noteArea(){
  return '<section class="end"><label for="note">'+step(5,'Tự viết kết luận')+'</label><p>'+e(d.note)+'</p><textarea id="note" rows="4" maxlength="4000" placeholder="Mình quan sát được… Dựa vào… Chưa đủ căn cứ để…">'+e(result.note)+'</textarea><p class="noprint tabtext" id="save" aria-live="polite"></p><p id="paper-note" class="paperonly"></p><div id="answer" hidden><h3>Đoạn tham khảo</h3><p>'+e(d.sample)+'</p><p class="tabtext">Tự so xem đoạn của bạn đã có đúng dữ kiện, mẫu số hoặc mốc so sánh và giới hạn của nhận xét chưa. Phần viết không tính điểm tự động.</p></div>'+reference()+handoff()+'</section>'
 }
 function update(save=true){
  const prs=grading().filter(s=>s!==null).length;
  if(save){
   result.revealed=false;
   memo()
  }
  $('#progress').textContent='Đã ghi '+prs+'/4 ý';
  $('#inputhelp').textContent=(result.calc&&num(result.calc)===null)||(result.turn&&num(result.turn)===null)?'Nhập số, có thể dùng dấu phẩy hoặc dấu chấm thập phân. Bỏ đơn vị vì phiếu đã ghi sẵn.':prs===4?(result.revealed?'Đã đối chiếu. Sửa bất kỳ ý nào để thử lại.':'Đã đủ bốn ý. Bạn có thể tự viết kết luận trước khi đối chiếu.'):'Có thể xem lời giải cả ở ý còn trống.';
  $('#solution').hidden=!result.revealed;
  $('#answer').hidden=!result.revealed;
  $('#solution').innerHTML=result.revealed?report():'';
  $('#compare').textContent=result.revealed?'Xem lại lời giải':result.first?'Đối chiếu lần nữa':'Đối chiếu cả phiếu'
 }
 function reveal(){
  if(!result.first)result.first={score:count(grading()),answers:[result.mark,result.calc,result.choice,result.turn]};
  result.revealed=true;
  memo();update(false);
  $('.shelf').outerHTML=sidebar();
  $('#variant').options[v].text=letters[v]+' · đã so';
  $('#rtitle').focus({preventScroll:true});$('#solution').scrollIntoView({block:'start'})
 }
 function download(){
  const a=document.createElement('a'),stamp=new Date().toLocaleString('vi-VN');
  const marks=[d.positions[result.mark]?.[0],result.calc+(result.calc?' '+d.calc.unit:''),d.judge.values[result.choice],result.turn+(result.turn?' '+d.turn.unit:'')];
  const text=[c+' · Tuần '+x.w+' · Phiếu '+n+' · Bộ '+letters[v],x.title,'Tải ngày '+stamp,'',d.intro,d.guide,'',...([d.data.head,...d.data.rows].map(row=>row.join('  |  '))),'',...piece().flatMap((q,i)=>[(i+1)+'. '+q.text,marks[i]||'(Bỏ trống)','']),'Tự viết kết luận',result.note||'(Chưa ghi)','',result.revealed?$('#solution').innerText+'\n\nĐoạn tham khảo\n'+d.sample:'Bản ghi trước khi đối chiếu.','',d.ref[0],d.ref[1],'Số liệu và mã giả lập để tự học.'];
  const url=URL.createObjectURL(new Blob(['\uFEFF'+text.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  a.href=url;a.download=c+'-tuan-'+x.w+'-'+letters[v]+'.txt';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1800)
 }
 function connect(){
  $('#variant').onchange=event=>location.hash=path(id,+event.target.value);
  $('#selectcase').onchange=event=>location.hash=path(event.target.value);
  $('#board').onclick=event=>{
   const g=event.target.closest('[data-sel]');if(g)setCursor(+g.dataset.sel)
  };
  $('#gauge').oninput=ev=>setCursor(+ev.target.value-1);
  $('#questions').oninput=ev=>{
   const ob=ev.target;
   if(ob.name==='judge')result.choice=+ob.value;
   else if(ob.id==='calc'||ob.id==='turn')result[ob.id]=ob.value;
   else return;
   update()
  };
  $('#questions').onsubmit=ev=>{ev.preventDefault();reveal()};
  $('#questions').onkeydown=ev=>{
   if(ev.key==='Enter'&&ev.target.id==='calc'){
    ev.preventDefault();$('.choices input:checked,.choices:not(:has(input:checked)) input').focus()
   }
  };
  $('#note').oninput=ev=>{
   result.note=ev.target.value;$('#paper-note').textContent=result.note;memo()
  };
  $('#paper-note').textContent=result.note;
  $('#paper').onclick=()=>window.print();
  $('#dl').onclick=download;
  slide();update(false);saved()
 }
 function openSheet(){
  if(location.hash==='#phieu'){root.focus();return}
  const [route,num]=location.hash.slice(1).split('/');
  id=keys.includes(route)?route:keys[0];[c,n]=id.split('-');n=+n;
  v=Math.max(0,letters.indexOf(num));lesson=phieuCuaMon(c);x=lesson[n-1];d=db[id](v);logkey=storeKey(id,v);
  result=getState();
  document.title=x.title+' · '+c+' · Sổ đọc số liệu';
  $('#mon').innerHTML=c+'<span> · '+e(PHIEU_TN[c].name)+'</span>';$('#mon').setAttribute('aria-label',c+' · '+PHIEU_TN[c].name);$('#mon').href='../../index.html#'+c;
  $('#tuan').innerHTML='<span>Lịch </span>tuần '+x.w;$('#tuan').href='../../index.html#lich/'+x.w;
  $('#danhmuc').href='../../index.html#mo-phong/'+c;
  let top='<header class="brief"><div>'+tag('Tuần '+x.w+' · Phiếu '+n+' / '+lesson.length,'Dữ liệu giả định')+'<h1>'+e(x.title)+'</h1><span class="paperonly">'+c+' · Bộ '+letters[v]+'</span></div><img src="../../web-assets/nhan/'+c+'.svg" alt="" width="92" height="92"></header>';
  let nav='<div class="links noprint"><div class="pick"><label for="selectcase">Phiếu</label><select id="selectcase">'+lesson.map(z=>'<option value="'+c+'-'+z.n+'" '+(z.n===n?'selected':'')+'>Tuần '+z.w+' · Phiếu '+z.n+'</option>').join('')+'</select></div><div>'+choose()+'</div><div class="web"><a href="../../index.html#'+c+'/'+x.sid+'">Đọc mục '+x.sid+'</a><a href="../hinh-dong/index.html#'+c+'-'+x.k+'">Mô hình liên quan</a></div></div>';
  root.innerHTML=top+'<div class="spread">'+sidebar()+'<article class="page">'+nav+'<p class="lead">'+e(d.intro)+'</p><div class="twocol">'+reading()+form()+'</div><section id="solution" hidden aria-labelledby="rtitle"></section>'+noteArea()+'</article></div>';
  connect();window.scrollTo(0,0);root.focus({preventScroll:true})
 }
 const fallback='#'+keys[0]+'/A';
 if(!location.hash||location.hash==='#phieu')history.replaceState(null,'',fallback);
 const skip=$('.skip');
 skip.onclick=event=>{event.preventDefault();root.focus();root.scrollIntoView()};
 let pop;
 window.addEventListener('beforeprint',()=>{pop=$('.numbers').open;$('.numbers').open=true});
 window.addEventListener('afterprint',()=>{if(pop===false)$('.numbers').open=false});
 window.addEventListener('hashchange',openSheet);
 openSheet()
})();
