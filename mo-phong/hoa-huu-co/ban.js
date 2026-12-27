/* CH2111 · Tự học cục bộ. Chỉ sử dụng phiên và dữ liệu mô phỏng của chính trang này. */
const BanHoc=(()=>{
'use strict';
const {sets,chapters,refs,groups,f}=Hoahoc, {esc}=BanVe.api;
const $=id=>document.getElementById(id);
const bank=chapters.map((c,i)=>sets.map((_,j)=>Hoahoc.make(i+1,j)));
const kindName={pick:'Nhận định',num:'Ghi số',dial:'Đọc thước',trace:'Vẽ mũi tên',panel:'Điều khiển cân'};
const html=(id,content)=>{$(id).innerHTML=content;};
const setText=(id,value)=>{$(id).textContent=value;};
const button=(label,key,classes='',extra='')=>`<button type="button" data-action="${key}" class="${classes}" ${extra}>${esc(label)}</button>`;
const mod=(label,key,classes='')=>`<button type="button" data-open="${key}" class="${classes}">${esc(label)}</button>`;
const source=id=>`<a href="${esc(refs[id][1])}" target="_blank" rel="noopener noreferrer">${esc(refs[id][0])} ↗</a>`;
const storageBase='hk262:CH2111:ban-4:';
const memory=new Map();
let unavailable=false;
function hhWarn(){
 const message=$('storage'),panel=$('popup');
 if(!$('hk-old-position')){const mark=document.createElement('span');mark.id='hk-old-position';mark.hidden=true;message.before(mark)}
 if(unavailable){
  setText('saved','Chưa lưu được thay đổi trên trình duyệt này');
  setText('storage','Bản mới chỉ giữ tạm trong thẻ này. Hãy tải sổ trước khi đóng hoặc tải lại trang.');
  if(panel.open){
   if(!panel.contains(message))$('pop-body').before(message)
  }else if(panel.contains(message))$('hk-old-position').after(message)
 }
}
function storage(name,value){
 const key=storageBase+name;
 if(value!==undefined)memory.set(key,value);
 try{
  if(value!==undefined)window.HK262Luu.write(key,value);
  else if(!memory.has(key)){let raw=window.HK262Luu.read(key);if(raw!==null)memory.set(key,raw);}
 }catch{
  unavailable=true;
  hhWarn();
 }
 return memory.get(key);
}
const clamp=(n,l,h,d=l)=>Number.isInteger(n)&&n>=l&&n<=h?n:d;
const range=(n,l,h)=>Math.min(h,Math.max(l,n));
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const answerSet=(c,b)=>{
 const code='ca-'+c+sets[b],n=bank[c-1][b].length;
 const x=obj(storage(code));
 const result={pos:clamp(x.pos,0,n-1),log:obj(x.log),assisted:obj(x.assisted),errors:obj(x.errors),notes:obj(x.notes),ink:obj(x.ink),drafts:obj(x.drafts),sheet:PhieuHH.safeSheet(x.sheet)};
 Object.keys(result.log).forEach(i=>{if(!bank[c-1][b][i]||typeof result.log[i]!=='string')delete result.log[i];});
 return result;
};
const records=chapters.map((_,i)=>sets.map((_,b)=>answerSet(i+1,b)));
const last=chapters.map((_,i)=>clamp(storage('serie'+(i+1)),0,2));
const save=()=>storage('ca-'+ch+sets[batch],record);
const count=x=>Object.keys(x.log).length;
const firstCount=x=>Object.keys(x.log).filter(i=>!(Array.isArray(x.errors[i]) && x.errors[i].some(e=>!e.prior))&&!x.assisted[i]).length;
const has=(x,i)=>Object.prototype.hasOwnProperty.call(x.log,i);
const phaseList=i=>steps.filter(y=>y.phase===i);
let ch=1,batch=0,course,steps,record,pos,step,current,modal='',timer=0;
let practice=false,scheduled=null,from='',arriving=false,firstRoute=true,emptyPrint=false;
const route=(chapter=ch,station=practice)=>PhieuHH.route(chapter,station,from);
function rememberStep(){
 if(practice||!current||current.done||has(record,pos))return;
 record.drafts[pos]={dial:current.dial,panel:current.panel,trace:current.trace.slice(),answer:current.answer,lookup:$('sds-lookup')?.value||''};
 save();
}
function recoverStep(){
 if(current.done||practice||!record.drafts[pos])return;
 const draft=obj(record.drafts[pos]);
 if(step.kind==='dial')current.dial=clamp(draft.dial,step.scale.min,step.scale.max,step.scale.start);
 if(step.kind==='panel')current.panel=clamp(draft.panel,0,3);
 if(step.kind==='trace'&&Array.isArray(draft.trace))current.trace=[...new Set(draft.trace.filter(n=>Number.isInteger(n)&&step.v.pts[n]))].slice(0,2);
 if(step.kind==='num'&&typeof draft.answer==='string')current.answer=draft.answer.slice(0,30);
}
let motion=storage('mouvement')!==false;
if(storage('mouvement')==null&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)motion=false;
function motionState(){
 const button=$('motion');button.setAttribute('aria-pressed',String(motion));
 button.textContent=motion?'Dừng chuyển động':'Bật chuyển động';
 document.documentElement.classList.toggle('calm',!motion);
 if(!motion)stopFilm();
 station.motionChanged();
}
function stateFor(target,ix,ignore=false){
 const done=!ignore&&has(record,ix);
 return {done,dial:target.kind==='dial'?(done?target.correct:target.scale.start):0,panel:target.kind==='panel'&&done?4:0,trace:target.kind==='trace'&&done?target.correct.slice():[],wrong:null,bad:'',answer:'',help:false,guide:false};
}
function start(){
 if($('popup').open)$('popup').close();
 const link=PhieuHH.locate(location.hash);
 const reloading=firstRoute&&window.performance?.getEntriesByType?.('navigation')?.[0]?.type==='reload';
 arriving=!reloading&&!!link.from&&!link.practice&&!scheduled&&(!practice||from!==link.from);
 firstRoute=false;
 ch=link.ch;practice=link.practice;from=link.from;
 const back=$('chuong-sach');
 if(back){back.setAttribute('href','../../index.html#CH2111/'+(from||ch));back.textContent=from?'← Mục '+from:'Chương '+ch;back.title=from?'Quay về đúng mục '+from:'Đọc chương '+ch;}
 batch=last[ch-1];useSet();
}
function useSet(){
 course=chapters[ch-1];steps=bank[ch-1][batch];record=records[ch-1][batch];
 document.title=`CH2111 · ${course.name} · ${practice?'Tự thao tác':'Mô phỏng'}`;
 let seek=scheduled;scheduled=null;
 if(arriving&&from&&!seek){
  const sub=Number(from.split('.')[1]);
  const target=steps.findIndex((s,i)=>s.sub===sub&&!has(record,i));
  const at=steps[record.pos]?.sub===sub?record.pos:target>=0?target:steps.findIndex(s=>s.sub===sub);
  if(at>=0)seek={ch,batch,index:at,anchor:true};
 }
 arriving=false;
 if(seek&&!practice&&seek.ch===ch&&seek.batch===batch)jump(seek.index,!seek.anchor,seek.retry);
 else jump(record.pos,false);
}
function goGuide(index,retry=false){
 closePanel();
 if(!practice)return jump(index,true,retry);
 scheduled={ch,batch,index,retry};location.hash=route(ch,false);
}
function jump(index,scroll=true,reset=false){
 pos=clamp(index,0,steps.length-1);record.pos=pos;step=steps[pos];
 current=stateFor(step,pos,reset);
 if(!reset)recoverStep();
 save();render();
 if(scroll){
  const head=$('step-head');
  head?.focus({preventScroll:true});
  const y=$('chapter').getBoundingClientRect().top;
  if(y<0||y>window.innerHeight*.37)$('chapter').scrollIntoView({block:'start'});
 }
}
function overview(){
 const n=count(record),total=steps.length;
 setText('title',`Bài ${ch} · ${course.name}`);
 const setKey=sets.map((s,j)=>button(s,'case-'+j,'case',`aria-label="Bộ số liệu ${s}" aria-pressed="${j===batch}"`)).join('');
 html('sets',`<span>Bộ số liệu</span>${setKey}`);
 const lesson=practice?station.counts(ch,batch):{n,total};
 setText('saved',unavailable?'Đang lưu tạm trong phiên':`Đã lưu trên máy này · ${lesson.n}/${lesson.total} bước`);
 html('routes',station.routes(ch,batch,practice,n,total));
 const list=chapters.map((c,i)=>{
 const j=last[i],rec=records[i][j],info=practice?station.counts(i+1,j):null,num=info?info.n:count(rec),all=info?info.total:bank[i][j].length;
 return `<a href="${route(i+1)}" ${i+1===ch?'aria-current="page"':''}><span class="serial">${i+1}</span><span><b>${esc(info?info.name:c.short)}</b><small>${sets[j]} · ${num}/${all}${num===all?' · Xong':''}</small><span class="meter"><i style="width:${num/all*100}%"></i></span></span></a>`;
 }).join('');
 const shortcuts=chapters.map((c,i)=>{
  const j=last[i],info=practice?station.counts(i+1,j):{name:c.short,n:count(records[i][j]),total:bank[i][j].length};
  return `<option value="${i+1}" ${i+1===ch?'selected':''}>${i+1}. ${esc(info.name)} · ${info.n}/${info.total}</option>`;
 }).join('');
 html('directory',`<div class="hh-choose"><label for="hh-lesson">Đổi bài</label><select id="hh-lesson">${shortcuts}</select>${mod('Chuẩn bị','prep','compact')}</div><div class="course-nav"><h2>${practice?'Các trạm':'Bàn thực hành'}</h2><nav aria-label="Chọn bài">${list}</nav><p class="tiny">Mỗi bộ A, B, C lưu riêng số liệu và sổ. Đổi bộ để luyện thêm.</p>${mod('Đọc trước buổi học','prep','textbutton')}</div>`);
 const phaseLinks=groups.map((g,i)=>{
 const set=phaseList(i),done=set.filter(t=>has(record,steps.indexOf(t))).length;
 return button(`${i+1}. ${g}`,'phase-'+i,'phase'+(done===set.length?' finished':''),`aria-pressed="${i===step.phase}" title="${done}/${set.length} bước"`);
 }).join('');
 const phaseChoices=groups.map((g,i)=>{
  const set=phaseList(i),done=set.filter(t=>has(record,steps.indexOf(t))).length;
  return `<option value="${i}" ${i===step.phase?'selected':''}>${esc(g)} · ${done}/${set.length}</option>`;
 }).join('');
 const choices=steps.map((s,i)=>`<option value="${i}" ${i===pos?'selected':''}>${has(record,i)?'✓ ':''}${i+1}. ${esc(s.title)}</option>`).join('');
 html('chapter',`<div class="goals"><p>${esc(course.aim)}</p>${mod('Chuẩn bị','prep','compact')}</div><div class="phases" role="group" aria-label="Giai đoạn">${phaseLinks}</div>
 <div class="steps"><label for="seek">Bước ${pos+1}/${total}</label><select id="hh-phase" aria-label="Chuyển giai đoạn">${phaseChoices}</select><select id="seek">${choices}</select>
 ${button('←','prev','arr',`aria-label="Lùi một bước" ${pos===0?'disabled':''}`)}
 ${button('→','forward','arr',`aria-label="Tiến một bước" ${pos+1===total?'disabled':''}`)}
 </div>`);
}
function table(v){
 if(!v.table?.length)return '';
 const row=(cells,head)=>'<tr>'+cells.map((cell,j)=>head?`<th scope="col">${esc(cell)}</th>`:`<td>${esc(cell)}</td>`).join('')+'</tr>';
 return `<div class="grid-table" tabindex="0" role="region" aria-label="Số liệu của bước"><table><thead>${row(v.table[0],true)}</thead><tbody>${v.table.slice(1).map(a=>row(a,false)).join('')}</tbody></table></div>`;
}
function describe(){
 const v=step.v,d=current.dial;
 switch(v.type){
 case 'bench':return 'Các lọ từ trái sang phải mang nhãn '+['E-12','M-38','T-27'].map((x,i)=>i===v.missing?'bị rách, không đọc được mã':x).join(', ')+'.';
 case 'ramp':return 'Nhận diện nguồn nguy, đánh giá người có thể bị ảnh hưởng, chọn biện pháp kiểm soát và chuẩn bị ứng phó. Đánh giá lại nếu thông tin thay đổi.';
 case 'sds':return 'Bảng đánh số 1 đến 16 theo hàng. Các mục đều có trong danh sách để chọn dưới câu hỏi.';
 case 'ld':return 'Ba thanh P, Q, R có độ dài theo LD₅₀. Đường nét đứt phân cách R do khác loài và đường tiếp xúc. Xem bảng số liệu bên dưới.';
 case 'glass':return 'Bình TC có một vạch ở cổ bình. Pipet TD có bầu giữa, một vạch ở thân. Cốc chỉ có vạch gần đúng.';
 case 'cylinder':return v.reading?`Đáy mặt khum cao hơn vạch ${Math.floor(v.v)} mL đúng ${Math.round((v.v%1)*5)} khoảng nhỏ.`:`Mắt đang ở vị trí ${step.scale.fmt(d).toLowerCase()}.`;
 case 'crack':return 'Có một đường nứt phân nhánh ở thành cốc, từ miệng cốc xuống phần tiếp xúc với chất lỏng.';
 case 'panel':return ['Cân chưa hiện số.','Chưa có bì trên cân. Màn hình hiện 0,000 g.','Bì đúng mã đã ở trên cân, tín hiệu tam giác.','Số chỉ đã ổn định, tín hiệu chấm tròn.','Ảnh cân đã được lưu.'][current.panel];
 case 'balance':return 'Bì '+v.batch+'. '+(v.state==='compare'?'Bì rỗng '+f(v.tare,3)+' g, cả bì '+f(v.gross,3)+' g.':'Màn hình hiện '+f(v.state==='tare'?v.tare:v.gross,3)+' g.');
 case 'density':return 'Khối lượng mẫu '+f(v.m,3)+' g, thể tích '+f(v.v,1)+' mL, cùng một mẫu và điều kiện.';
 case 'unc':return 'Hai phân bố đều, mỗi khoảng từ −r/2 tới r/2. Mỗi số cân có độ không đảm bảo chuẩn r/√12. Lấy căn tổng hai phương sai cho hiệu.';
 case 'assay':return 'Mẫu cân '+f(v.raw,3)+' g.'+(Number.isFinite(v.w)?' Tỷ phần khối lượng chất đích '+f(v.w*100,1)+' %.':' Chưa biết tỷ phần chất đích.')+(v.max?' Trần tính toán '+f(v.max,3)+' g.':'');
 case 'apparatus':return 'Hệ I có sinh hàn thẳng đứng, giọt ngưng tụ về bình ban đầu. Hệ II có sinh hàn nghiêng, giọt đi sang bình hứng khác.';
 case 'distill':return 'Trong pha lỏng, phần mol X là '+f(v.x)+'. Trong phần hơi cân bằng tương ứng, phần mol X là '+f(v.y)+'.';
 case 'steam':return 'Hai phần đóng góp vào áp suất hơi được nêu trong bảng. Khối lượng theo tỷ lệ bằng số phần mỗi chất nhân với khối lượng mol của nó.';
 case 'phase':return 'Lớp trên và lớp dưới cách nhau bằng một đường phân cách rõ. Bảng dưới hình cho biết khối lượng riêng của từng pha.';
 case 'partition':return `Pha hữu cơ ${v.org} mL chứa ${d} mmol. Pha nước ${v.water} mL chứa ${v.all-d} mmol. D hiện tại ${d===v.all?'chưa xác định':f(d*v.water/v.org/(v.all-d))}.`;
 case 'twice':return 'Ban đầu có 12 mmol X. Trong pha nước sau lần một còn 12q, sau lần hai còn 12q² mmol.';
 case 'wash':return 'Ảnh I có X chuyển sang pha khác. Ảnh II có tạp T rời pha đang giữ X. Ảnh III có các điểm W đang rời khỏi pha lỏng duy nhất trong hình.';
 case 'ion':return `K bằng ${v.K}. Trong pha nước có ${v.frac*8} phần HA và ${8-v.frac*8} phần A⁻.`;
 case 'solubility':return 'Nét ngang đánh dấu lượng X ban đầu là '+f(v.pure,1)+' g. Hai cột cạnh nhau của mỗi dung môi biểu diễn lượng X có thể tan ở hai trạng thái như trong bảng.';
 case 'filter':return v.solid?'Hạt tinh thể nằm trên màng. Chấm tròn nhỏ đi xuống cùng dịch mẹ.':'Hạt tạp lớn nằm trên màng. Chấm chất tan nhỏ đi xuống cùng dịch lọc.';
 case 'crystals':return v.miss?'Một số tinh thể vẫn bám trên thành vật chứa.':'Ban đầu có '+f(v.pure,1)+' g X, phần hòa tan khi nguội còn '+f(v.sink,1)+' g.';
 case 'capillary':{
 const temp=v.lo+d;return temp+' °C. '+(temp<v.start?'Chỉ thấy hạt rắn.':temp<v.end?'Có cả hạt rắn và vùng lỏng.':'Chỉ còn vùng lỏng, không thấy hạt rắn.');
 }
 case 'ledger':return 'Đầu vào chia thành ba nhánh gồm phần đã thu, phần hòa tan trong dịch mẹ và phần thiếu trong kiểm kê.';
 case 'range':return `Mẫu I có khoảng ${v.a}–${v.z} °C. Mẫu II có khoảng ${v.other}–${v.last} °C.`;
 case 'stoich':return `Có ${v.a} mmol khung ${v.name1} và ${v.ac} mmol khung ${v.name2}. Hệ số tương ứng 1 và ${v.coef}.`+(v.mono?' Đã đánh dấu '+v.mono+' mmol khung mỗi loại dành cho mono.':'');
 case 'tubes':return 'Ống I là mẫu trắng có màu nền nhạt. Ống II là chuẩn dương có màu tím rõ. Ống III là mẫu '+(v.weak?'tím nhẹ.':'ngang màu nền.');
 case 'apparatusZoom':return v.bath?'Đầu cảm biến nằm dưới mặt chất lỏng của bể, bên ngoài bình chứa mẫu.':'Hai khung trong bình có diện tích bằng nhau. Có 4 hạt ở khung trên và 14 hạt ở khung dưới.';
 case 'mechanism':return v.pts?'Các điểm có số theo thứ tự trong danh sách chọn bên cạnh. '+v.pts.map((txt,i)=>(i+1)+'. '+txt).join('. ')+'.':v.ch===6&&v.mode==='product'?'Hình bên trái có C=C trong vòng. Hình bên phải có C=C ở ngoài vòng.':v.ch===4&&v.mode==='product'?'Hai nhánh carbon ưu tiên nằm khác phía qua từng nối đôi ở cả hai bên của khung.':step.v.cap;
 case 'ice':{
 let x=v.fixed===undefined?d:v.fixed;
 return `Acid và alcohol còn mỗi chất ${v.n-x} mmol. Ester và nước mỗi chất ${x} mmol. Q ${x===v.n?'không xác định':f((x/(v.n-x))**2)}.`;
 }
 case 'fractions':return 'Theo thứ tự ba phân đoạn, tỷ phần ester là '+v.mix.join(' %, ')+' %.';
 case 'split':return `Acid ban đầu ${v.n} mmol. Ester hình thành ${v.x} mmol, ester thu xấp xỉ ${f(v.amount,3)} mmol.`;
 case 'kinetics':return 'Đường liền đạt gần mức giới hạn sớm hơn đường nét đứt. Hai mức giới hạn đều là '+v.x+' mmol.';
 case 'hydrate':return 'Một đơn vị terpin monohydrat gồm khung C₁₀H₂₀O₂ và một phân tử nước kết tinh. Sau biến đổi còn C₁₀H₁₈O cùng hai phân tử nước.';
 case 'gc':return 'Pic chuẩn ở '+v.tt+' phút, các pic mẫu I, II, III ở 2, 4 và 6 phút.'+(v.show?' Diện tích và hệ số trong bảng.':' Thước hiện tại '+f(d/2,1)+' phút.');
 default:return v.cap;
 }
}

function scene(){
 html('scene',BanVe.draw(step,current,'desk'));
 $('scene').classList.toggle('drawing',step.kind==='trace'&&!current.done);
 setText('caption',step.v.cap);setText('alt-text',describe());
}
function render(){
 overview();
 html('stepTitle',`<p class="kicker">${ch}.${step.sub} · ${esc(course.topics[step.sub-1])}</p>
 <h2 id="step-head" tabindex="-1">${esc(step.title)}</h2><p>${esc(step.lead)}</p>`);
 scene();
 html('bodydata',table(step.v));
 html('narrow',`<div class="instruments">${mod('Vẽ lại và đối chiếu','sketch','compact')}${mod('Tua mô hình','film','compact')}${mod('Ghi sổ','notes','compact')}</div>`);
 html('utility',`<div class="line-note"><span>${esc(course.pages)}</span>${mod('Xem nguồn','sources','textbutton')}</div>
 <div class="line-note"><span>${esc(course.haz)}</span>${mod('Tiến độ và luyện lại','progress','textbutton')}</div>`);
 response();feedback();help();
 station.show(ch,batch,practice);
}
function response(){
 html('local-dial','');
 if(step.kind==='dial'&&!current.done){
 const d=step.scale;
 html('local-dial',`<div class="reader"><label for="mobile-dial">${esc(step.q)}</label>
 <div class="tick">${button('−','minus','arr','aria-label="Giảm một nấc"')}<output id="mobile-readout" for="mobile-dial">${esc(d.fmt(current.dial))}</output>${button('+','plus','arr','aria-label="Tăng một nấc"')}</div>
 <input type="range" id="mobile-dial" min="${d.min}" max="${d.max}" step="1" value="${current.dial}" aria-valuetext="${esc(d.fmt(current.dial))}">
 ${button('Chốt số đọc','dial-check','primary wide')}<p id="mobile-bad" role="status"></p></div>`);
 }

 let out=`<p class="kicker">${kindName[step.kind]} · Bộ ${sets[batch]}</p><h3>${esc(step.q)}</h3>`;
 if(current.done){
 out+=`<div class="given"><small>Đã ghi trong sổ</small><strong>${esc(record.log[pos])}</strong></div>`;
 }else if(step.kind==='num'){
 out+=`<form id="number-form"><label class="tiny" for="entry">Nhập số, dùng dấu phẩy hoặc dấu chấm</label>
 <div class="numeric"><input id="entry" inputmode="decimal" type="text" autocomplete="off" placeholder="${f(0,step.dp)}" maxlength="30" value="${esc(current.answer)}"><b>${esc(step.unit)}</b></div>
 <span class="tiny">Làm tròn đến ${step.dp} chữ số sau dấu phẩy.</span>
 <button class="primary wide" type="submit">Kiểm tra số</button></form>`;
 }else if(step.kind==='pick'){
 if(step.choices.length>8){
 out+=`<p class="tiny">Chạm trực tiếp vào mục trên phiếu hoặc chọn trong danh sách.</p>
 <label for="sds-lookup">Mục SDS</label><select id="sds-lookup"><option value="">Chọn mục</option>${step.choices.map(x=>`<option value="${x.i}">${esc(x.label)}</option>`).sort((a,b)=>parseInt(a.split('>')[1])-parseInt(b.split('>')[1])).join('')}</select>${button('Kiểm tra','sds','primary wide')}`;
 }else out+=`<div class="answers">${step.order.map((a,j)=>`<button data-pick="${a.i}" type="button" class="option"><span>${'ABCD'[j]}</span>${esc(a.label)}</button>`).join('')}</div>`;
 }else if(step.kind==='dial'){
 let d=step.scale;
 out+=`<div class="reader"><label for="dial">Thước điều khiển</label>
 <div class="tick">${button('−','minus','arr','aria-label="Giảm một nấc"')}<output id="readout" for="dial">${esc(d.fmt(current.dial))}</output>${button('+','plus','arr','aria-label="Tăng một nấc"')}</div>
 <input type="range" id="dial" min="${d.min}" max="${d.max}" step="1" value="${current.dial}" aria-valuetext="${esc(d.fmt(current.dial))}">
 <div class="bounds"><small>${esc(d.fmt(d.min))}</small><small>${esc(d.fmt(d.max))}</small></div>${button('Chốt số đọc','dial-check','primary wide')}</div>`;
 }else if(step.kind==='trace'){
 out+=`<p class="tiny">Kéo từ điểm cho tới điểm nhận hoặc chọn hai điểm theo thứ tự.</p>
 <div class="trace-options">${step.v.pts.map((a,i)=>`<button type="button" data-trace="${i}" aria-pressed="false"><span>${i+1}</span>${esc(a)}</button>`).join('')}</div>
 <div class="trace-status"><output id="trace-out"></output>${button('Chọn lại','clear-trace','textbutton')}</div>${button('So mũi tên','trace-check','primary wide')}`;
 }else{
 out+=`<div id="panel-position" aria-live="polite"></div><div class="answers">${[2,4,1,0,3].map(i=>`<button class="option" type="button" data-panel="${i}">${esc(step.keys[i])}</button>`).join('')}</div>${button('Đặt lại cân','clear-panel','textbutton')}`;
 }
 html('response',out);
 if($('sds-lookup')&&!has(record,pos)){
  const choice=record.drafts[pos]?.lookup;
  if(typeof choice==='string'&&/^\d{1,2}$/.test(choice)&&step.choices[Number(choice)])$('sds-lookup').value=choice;
 }
 if(!current.done&&step.kind==='trace')traceState();
 if(!current.done&&step.kind==='panel')panelState();
}
function feedback(){
 if($('mobile-bad'))setText('mobile-bad',current.bad||'');
 const n=count(record),end=n===steps.length,finished=!!current.done;
 if(finished){
 html('feedback',`<div class="correct"><b>${end?'Đã hoàn tất bộ '+sets[batch]:'Giải thích'}</b><p>${esc(step.why)}</p></div>`);
 html('continue',`<div class="next">${end?button('Tự thao tác · '+station.counts(ch,batch).name+' →','tr-resume','primary wide'):button('Bước chưa làm tiếp theo →','next','primary wide')}${button('Thử lại bước này','repeat','textbutton')}${!end&&[1,2,3].includes(step.phase)&&steps[pos+1]?.phase!==step.phase?'<button type="button" data-open="notes" data-part="hh-after" class="textbutton">Đối chiếu sổ số liệu</button>':''}${end?mod('Xem và tải sổ','notes','textbutton')+mod('Đối chiếu tiến độ','progress','textbutton'):''}</div>`);
 }else{
 html('feedback',current.bad?`<div class="error"><b>Kiểm tra lại</b><p>${esc(current.bad)}</p></div>`:'');
 html('continue','');
 }
}
function help(){
 html('hint',current.done?'':`<div class="assists">${button(current.help?'Gấp gợi ý':'Gợi ý','hint','textbutton')}${button(current.guide?'Ẩn bài giải':'Xem cách giải','solution','textbutton')}</div>
 ${current.help?'<p>'+esc(step.hint)+'</p>':''}
 ${current.guide?'<p><b>'+esc(formatResult(step,step.correct))+'</b></p><p>'+esc(step.why)+'</p>':''}
 ${PhieuHH.guideTip(ch,step)}`);
}
function formatResult(t,value){
 switch(t.kind){
 case 'pick':return t.choices[value].label;
 case 'trace':return value.map(i=>t.v.pts[i]).join(' → ');
 case 'dial':return t.scale.fmt(value);
 case 'panel':return value.map(i=>t.keys[i]).join(' → ');
 default:return f(value,t.dp)+' '+t.unit;
 }
}
function assist(){
 if(!has(record,pos)){record.assisted[pos]=true;save();}
}
function attempt(value,ok,why=''){
 if(current.done)return;
 const answer=formatResult(step,value);
 current.bad=ok?'':why;
 if(ok){
  if(!has(record,pos))record.log[pos]=answer;
  delete record.drafts[pos];current.done=true;current.wrong=null;
  save();overview();scene();response();feedback();help();
  const action=$('continue').querySelector('button');
  if(action){action.focus({preventScroll:true});if(action.getBoundingClientRect().bottom>window.innerHeight)$('feedback').scrollIntoView({block:'nearest'});}
 }else{
  if(!Array.isArray(record.errors[pos]))record.errors[pos]=[];
  const collection=record.errors[pos];
  if(collection.length<16)collection.push({answer,why,prior:has(record,pos)});
  save();feedback();
 }
}
function choose(i){
 if(current.done||step.kind!=='pick'||!step.choices[i])return;
 current.wrong=i;
 $('response').querySelectorAll('[data-pick]').forEach(el=>el.classList.toggle('incorrect',Number(el.dataset.pick)===i));
 if(i!==0)scene();
 attempt(i,i===0,step.choices[i].wrong);
}
function readNumber(s){
 const value=s.trim().replace(/^−/,'-').replace(',','.');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value))return NaN;
 return Number(value);
}
function calculate(){
 if(current.done||step.kind!=='num')return;
 current.answer=$('entry').value;
 const v=readNumber(current.answer);
 if(!Number.isFinite(v)){current.bad='Nhập một số thập phân, bỏ đơn vị và dấu phân cách hàng nghìn. Ví dụ 0,875.';feedback();return;}
 const exact=step.correct,tol=.50000001*10**(-step.dp),err=v-exact;
 const rounds=Math.abs(err)<=tol&&f(v,step.dp)===f(exact,step.dp);
 let why='Hãy kiểm tra lại đơn vị và cơ sở tính. '+step.hint;
 const known=step.errors.find(([n])=>Math.abs(v-n)<=tol);
 if(known)why=known[1];
 else if(v<0)why='Đại lượng hỏi trong hồ sơ này phải không âm. Kiểm tra thứ tự lấy hiệu.';
 else if(v>0&&Math.abs(Math.log10(v/exact)-Math.round(Math.log10(v/exact)))<.002&&Math.abs(Math.log10(v/exact))>.9)why='Số đọc lệch gần một lũy thừa của 10. So đơn vị và vị trí dấu thập phân.';
 else if(Math.abs(err)<tol*8)why='Bạn đã rất gần. Giữ số gốc, chỉ làm tròn ở phép tính cuối tới '+step.dp+' chữ số sau dấu phẩy.';
 else if(step.v.type==='balance')why=step.v.state==='compare'?'Đối chiếu hai ảnh, trừ khối lượng bì.':'Chép nguyên số trên cân ảo, chưa thực hiện phép trừ.';
 attempt(v,rounds,why);
}
function setDial(value){
 if(current.done||step.kind!=='dial')return;
 const d=step.scale,n=range(value,d.min,d.max);
 current.dial=n;current.bad='';rememberStep();
 $('dial').value=n;$('dial').setAttribute('aria-valuetext',d.fmt(n));setText('readout',d.fmt(n));
 if($('mobile-dial')){$('mobile-dial').value=n;$('mobile-dial').setAttribute('aria-valuetext',d.fmt(n));setText('mobile-readout',d.fmt(n));}
 scene();feedback();
}
function panelState(){
 if(current.done)return;
 const completed=step.correct.slice(0,current.panel);
 const statuses=['Chưa kiểm tra mốc ban đầu.','Màn hình đã chỉ 0,000 g.','Bì đúng mã, số chỉ còn dao động.','Tín hiệu đã ổn định.'];
 setText('panel-position',`${current.panel}/4 · ${statuses[current.panel]}`);
 $('response').querySelectorAll('[data-panel]').forEach(el=>{el.disabled=completed.includes(Number(el.dataset.panel));});
}
function panelClick(i){
 if(current.done||step.kind!=='panel'||!step.keys[i])return;
 let expected=step.correct[current.panel];
 if(i===expected){
  current.panel++;current.bad='';
  if(current.panel===4){attempt(step.correct,true);return;}
  rememberStep();scene();panelState();feedback();
 }else{
  const why=i===4?'Mã bì không khớp. Đọc lại chữ trên phiếu và trên khay.':
  step.correct.slice(0,current.panel).includes(i)?'Mốc này đã được xác nhận. Hãy xem trạng thái tiếp theo.':
  ['Chỉ so tín hiệu sau khi đã chọn đúng bì.','Hãy xác nhận mốc không khi cân còn trống.','Cần chọn đúng bì trước khi xác nhận kết quả.','Cần đủ mốc ban đầu, bì đúng mã và số chỉ ổn định trước khi lưu.'][expected];
  attempt([i],false,why);
 }
}
function traceState(){
 const x=current.trace;
 $('response').querySelectorAll('[data-trace]').forEach(el=>el.setAttribute('aria-pressed',String(x.includes(Number(el.dataset.trace)))));
 setText('trace-out',x.length===0?'… → …':x.length===1?(x[0]+1)+' → …':x.map(n=>n+1).join(' → '));
}
function point(i,replace=false){
 if(current.done||step.kind!=='trace'||!step.v.pts[i])return;
 let x=current.trace;
 if(replace||x.length===2)x=[];
 if(x.length===1&&x[0]===i){current.bad='Đầu và đích của mũi tên phải khác nhau.';feedback();return;}
 current.trace=[...x,i];current.bad='';rememberStep();scene();traceState();feedback();
}
function testTrace(){
 if(current.done||step.kind!=='trace')return;
 const [a,b]=current.trace,[begin,end]=step.correct;
 if(current.trace.length!==2){current.bad='Chọn đủ hai điểm. Thứ tự quyết định chiều của mũi tên.';feedback();return;}
 const ok=a===begin&&b===end;
 let msg='Chưa khớp điểm đầu và đích. '+step.hint;
 if(a===end&&b===begin)msg='Bạn đã chọn đúng hai điểm nhưng mũi tên đang ngược chiều. Bắt đầu từ nơi đang có cặp electron.';
 else if(a===begin)msg='Đúng nơi xuất phát. Kiểm tra nơi nhận cặp electron. '+step.hint;
 else if(b===end)msg='Đã xác định được đích. Cặp electron bắt đầu ở đâu trước biến đổi?';
 attempt(current.trace,ok,msg);
}
const pointerCoords=(node,ev)=>{
 const matrix=node.getScreenCTM();
 if(!matrix)return null;
 const point=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(matrix.inverse());
 const max=node.viewBox.baseVal;
 return [Math.round(range(point.x,0,max.width)),Math.round(range(point.y,0,max.height))];
};
const linePath=points=>points.length?'M'+points.map(pt=>pt.join(' ')).join('L'):'';
let drawing=null;
function traceStart(e){
 if(step.kind!=='trace'||current.done||e.button>0||drawing)return;
 const svg=$('scene').querySelector('svg'),xy=pointerCoords(svg,e);if(!xy)return;
 const i=CoChe.closest(ch,step.v.mode,...xy);
 if(i<0)return;
 e.preventDefault();$('scene').setPointerCapture(e.pointerId);
 drawing={id:e.pointerId,svg,points:[xy],i};
 svg.insertAdjacentHTML('beforeend','<path id="drag-path" fill="none" stroke="#77449c" stroke-width="3.5" marker-end="url(#desk-pointV)"/>');
}
function traceMove(e){
 if(!drawing||drawing.id!==e.pointerId)return;
 const xy=pointerCoords(drawing.svg,e);if(!xy)return;
 drawing.points.push(xy);$('drag-path')?.setAttribute('d',linePath(drawing.points));
}
function traceEnd(e){
 if(!drawing||drawing.id!==e.pointerId)return;
 let {svg,points,i}=drawing;drawing=null;
 const xy=pointerCoords(svg,e);$('drag-path')?.remove();
 if(!xy||e.type==='pointercancel')return;
 const end=CoChe.closest(ch,step.v.mode,...xy);
 const click=Math.hypot(xy[0]-points[0][0],xy[1]-points[0][1])<12;
 if(click||end===i)point(i);
 else if(end===-1){point(i,true);current.bad='Nét vẽ chưa tới một điểm đích. Chọn dấu tròn để kết thúc.';feedback();}
 else{point(i,true);point(end);}
}
function sourcePanel(){
 return `<h3>Đối chiếu cho bài ${ch}</h3><p>${esc(course.pages)}</p>
 <p>Thứ tự bài theo ${source('plan')}, áp dụng từ HK261. Bản lưu đề cương năm 2023 và sổ tay 2020 có cách đánh số khác. Hãy ghép theo tên thí nghiệm.</p>
 <h3>Tài liệu của trường đã đối chiếu</h3>
 <ul><li>Lê Vũ Hà, Lê Xuân Tiến, Nguyễn Đăng Khoa và Lê Thị Hồng Nhan. <i>Student Manual, Organic Chemistry Lab</i>. ĐH Bách khoa TP.HCM, 01/2020. Bản <i>Course book</i> có 60 trang PDF, gồm phần kỹ thuật cơ bản và bốn bài tổng hợp đang học.</li>
 <li>Lê Xuân Tiến, Lê Vũ Hà và Lê Xuân Huy. <i>Tài liệu hướng dẫn thí nghiệm Hóa hữu cơ</i>, 08/2021, 55 trang. ${esc(PhieuHH.current(ch).ref)}</li>
 <li><i>Lab report template</i>, tr. 1–4. Trước buổi làm mục 1–5, sau buổi làm mục 6–7. Mẫu tiếng Việt sáu mục của kỳ cũ bắt đầu ngay bằng phản ứng. Đối chiếu mẫu đang dùng với giảng viên.</li>
 <li>Bộ môn Kỹ thuật Hóa hữu cơ. <i>Unit 1 – Introduction to organic synthesis laboratory</i>, 08/2023, tr. 9–13 và 113–117 về chuẩn bị, ghi sổ và sơ đồ công việc.</li>
 <li>Quy định học kỳ 1 năm 2023–2024 và bản đề cương lưu cùng năm chỉ để đối chiếu lịch sử. Chưa kiểm tra toàn văn giáo trình nội bộ 2023. Khi học thật, dùng quy định hiện hành và phiếu do cán bộ phụ trách phát.</li></ul>
 <h3>Tài liệu đọc thêm cho bài này</h3>
 <ul>${course.refs.map(id=>'<li>'+source(id)+'</li>').join('')}</ul>
 ${station.sources(ch,batch)}
 <h3>Phạm vi của hình và số liệu</h3>
 <p>Hình được dựng lại từ cấu trúc phân tử, chức năng thiết bị và mô hình toán. Các vùng tô màu không suy ra loại hóa chất. Tỷ lệ kích thước được điều chỉnh để đọc rõ. Mũi tên cong chỉ cặp electron khác với nét đứt mô tả dòng vật chất.</p>
 <p>Sổ đo, tên mã mẫu, kết quả nhận dạng, hiệu chuẩn, nhiệt độ quan sát, khối lượng và tỷ lệ là giả định tự học. Khối lượng mol dùng giá trị làm tròn ghi trong từng phiếu. Ghi đủ chữ số để kiểm tra phép tính, chỉ diễn giải độ chính xác trong giới hạn mô hình.</p>
 <p class="caution">${esc(course.haz)} Không dùng hình hay số liệu mô phỏng để vận hành thiết bị hoặc nộp báo cáo thực tập.</p>`;
}
function beforePanel(){
 return `<p class="lead">${esc(course.aim)}</p>${PhieuHH.introduction(ch)}
 <div class="equation">${esc(course.scheme)}</div><p>${esc(course.prep)}</p>
 ${PhieuHH.prep(ch)}
 <p>${esc(course.equipment)}</p>
 <h3>Tự kiểm trước buổi học</h3>
 <ul><li>Đối chiếu mã sản phẩm và nồng độ với SDS. Ghi mối nguy, khả năng tiếp xúc, biện pháp kiểm soát và kế hoạch ứng phó của phòng.</li>
 <li>Đọc phiếu buổi học, xác định điểm cần cán bộ hướng dẫn kiểm tra. Chuẩn bị kính bảo hộ, áo blouse dài tay và giày kín mũi theo đề cương.</li>
 <li>Ghi trước mã mẫu, tên dụng cụ, đơn vị và ô trống cho số gốc. Tách quan sát khỏi diễn giải.</li></ul>
 <p class="caution">${esc(course.haz)}</p>
 <h3>Sau khi hoàn tất</h3><p>${esc(course.after)}</p>
 <div class="tools">${mod('Soạn sổ trước buổi học','notes','primary')}${mod('Đọc tài liệu','sources')}</div>`;
}
function noteFields(printing){
 return PhieuHH.sections({ch,batch,course,record,steps,station,printing,clean:cleanPaths,merge:mergeSVG});
}
function summary(){
 const n=count(record),initial=firstCount(record),quiz=phaseList(4),wins=quiz.filter(t=>has(record,steps.indexOf(t))).length;
 return `<p class="equation">${n}/${steps.length} bước đã ghi · ${initial} đúng lần đầu không trợ giúp · Tự kiểm ${wins}/${quiz.length}</p>`;
}
function notebook(exporting=false){
 const actions=exporting?'':`<div class="tools hh-actions"><button type="button" class="compact" data-part="hh-2">Bảng chất</button><button type="button" class="compact" data-part="hh-4">Vẽ dụng cụ</button><button type="button" class="compact" data-part="hh-after">Số liệu</button></div><div class="tools">${button('Tải sổ HTML','download','primary')}${button('In sổ đã ghi','print')}${mod('Phiếu trắng 4 trang','blank')}${mod('Tiến độ','progress')}</div>`;
 const content=steps.map((s,i)=>{
 const done=has(record,i),errors=Array.isArray(record.errors[i])?record.errors[i]:[];
 const text=done?`<p><b>${esc(record.log[i])}</b> · ${esc(s.why)}</p>`:'<p>Chưa có bản ghi.</p>';
 const issue=errors.length?`<p class="issue"><b>Điểm từng nhầm</b> · ${esc(errors[0].answer)}. ${esc(errors[0].why)}</p>`:'';
 const saved=cleanPaths(record.ink[i]);
 const drawing=saved.length?`<div class="copied">${mergedDrawing(i,saved,'ink'+i)}</div>`:'';
 if(!done&&!errors.length&&!saved.length)return '';
 return `<section class="log-entry"><h4>${i+1}. ${esc(s.title)}${record.assisted[i]?' · Có trợ giúp':''}</h4><p class="tiny">${esc(s.q)}</p>${text}${issue}${drawing}${exporting?'':button('Về bước '+(i+1),'go-'+i,'textbutton')}</section>`;
 }).join('');
 return `<article class="notebook" ${exporting?'':'id="hh-top" tabindex="-1"'}><p class="kicker">CH2111 · Bài ${ch} · Bộ ${sets[batch]} · Mô phỏng</p><h2>${esc(course.name)}</h2>
 <p>Sổ tự học với số liệu giả định. Báo cáo thực tập phải dùng quan sát và số liệu do chính bạn ghi tại phòng thí nghiệm.</p>
 ${summary()}${actions}
 ${noteFields(exporting)}
 ${PhieuHH.title('hh-history','Nhật ký chi tiết · Có hướng dẫn')}${content||'<p>Nhật ký tự cập nhật khi bạn làm bài.</p>'}
 ${PhieuHH.title('hh-station','Hồ sơ trạm')}${station.report(ch,batch,exporting)||'<p>Chưa có bản ghi của trạm này. Mở chế độ Tự thao tác để bắt đầu.</p>'}
 ${PhieuHH.title('hh-sources','Tài liệu đối chiếu')}<p>${esc(course.pages)}</p>
 <p>${esc(PhieuHH.current(ch).ref)} Nguồn mẫu sổ · Lab report template tr. 1–4 và Unit 1 tr. 113–117.</p>
 <ul>${['plan',...course.refs].map(id=>'<li>'+source(id)+'</li>').join('')}</ul>
 </article>`;
}
function download(name,mime,body){
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob([body],{type:mime}));
 link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function exportNotes(){
 const head=`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CH2111 · ${esc(course.name)}</title><style>body{margin:2em auto;padding:0 1em;font:17px/1.6 "Segoe UI",sans-serif;max-width:49em;color:#32291f;background:#fff8ee}h2,h3,h4,a{color:#83421d}h2,h3{font-family:Cambria,serif}h2{font-size:2.1em}h4,p{margin:.5em 0}.tr-summary-pic{max-width:32em;margin:1em auto;break-inside:avoid}.notefield,.log-entry{padding-bottom:1em;border-bottom:1px solid #dabba4;break-inside:avoid}.writing,.equation{padding:.8em;background:white;white-space:pre-wrap;overflow-wrap:anywhere}.tiny{color:#634f42}.issue{color:#853a20}svg{width:100%;height:auto}a{overflow-wrap:anywhere}.hh-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6em;margin:.5em 0}.hh-cell b,.hh-cell span{display:block}.hh-cell{border-bottom:1px solid #dacbbc;overflow-wrap:anywhere;white-space:pre-wrap}.hh-cell b{font-size:.9em;color:#634f42}.hh-full{grid-column:1/-1}.hh-sketch{max-width:34em;margin:1em auto;break-inside:avoid}.hh-marker{margin-right:.5em}.hh-material{break-inside:avoid}.hh-data table{border-collapse:collapse;width:100%}caption{padding:.7em;font-weight:bold}tr{border-bottom:1px solid #dacbbc;break-inside:avoid}th,td{padding:.38em;text-align:left;font-size:.94em;overflow-wrap:anywhere}.hh-table-title{background:#f2e8db}.notefield{break-inside:auto}.writing{overflow-wrap:anywhere}.section-title{break-after:avoid}@media(max-width:530px){.hh-fields{grid-template-columns:1fr}}@media print{body{margin:0;font-size:10pt;background:white}}</style><body>`;
 download(`CH2111-bai-${ch}-bo-${sets[batch]}.html`,'text/html;charset=utf-8',head+notebook(true)+'</body></html>');
}
const colors=['#703c92','#a63322','#15457a','#185c52'];
let sketch={paths:[],redo:[],mode:'fade',color:0,cursor:[340,190],keyboard:false},pointerInk=null;
const validPair=(point,w,h)=>Array.isArray(point)&&point.length===2&&point.every(Number.isFinite)&&point[0]>=0&&point[0]<=w&&point[1]>=0&&point[1]<=h;
const cleanPaths=(value,w=680,h=390)=>Array.isArray(value)?value.filter(a=>Array.isArray(a)&&a.length===2&&Number.isInteger(a[0])&&colors[a[0]]&&Array.isArray(a[1])&&a[1].length&&a[1].every(point=>validPair(point,w,h))).slice(0,120):[];
function inkSVG(paths){
 return paths.map(([i,points])=>points.length<2?`<circle cx="${points[0][0]}" cy="${points[0][1]}" r="3" fill="${colors[i]}"/>`:
 `<path d="${linePath(points)}" fill="none" stroke="${colors[i]}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
}
function reference(ix,id){
 const t=steps[ix],st=stateFor(t,ix);
 st.done=false;
 if(t.kind==='trace'){st.guide=true;st.trace=[];}
 if(t.kind==='dial')st.dial=t.correct;
 if(t.kind==='panel')st.panel=4;
 return BanVe.draw(t,st,id);
}
function mergedDrawing(ix,paths,id='export'){
 return mergeSVG(reference(ix,id),paths);
}
function mergeSVG(svg,paths){
 const graph=svg.slice(0,svg.indexOf('</defs>')+7),body=svg.slice(graph.length,-6);
 return graph+`<g opacity=".46">${body}</g>`+inkSVG(paths)+'</svg>';
}
function beginSketch(kind=''){
 const work=kind==='gear'||kind==='flow';
 const frame=work?{...PhieuHH.drawing(ch,record,kind,save,cleanPaths),stem:'CH2111-'+ch+sets[batch]+'-'+kind}:practice?station.sketch():{
  width:680,height:390,title:step.title,paths:cleanPaths(record.ink[pos]),
  stem:`CH2111-${ch}${sets[batch]}-buoc-${pos+1}`,source:id=>reference(pos,id),
  commit:paths=>{record.ink[pos]=paths;save();}
 };
 const {width,height}=frame;
 sketch={frame,paths:frame.paths,redo:[],mode:'fade',color:0,cursor:[Math.floor(width/2),Math.floor(height/2)],keyboard:false};
 return `<p>${esc(frame.title)} · ${work?'Vẽ trực tiếp bằng bút, ngón tay hoặc chuột. Dùng bốn màu để phân biệt các vùng.':practice?'Bản vẽ giữ nguyên khung hình khi bắt đầu nét đầu tiên.':'Vẽ phần thay đổi lên lưới.'} Chọn <b>Đối chiếu</b> để so với mẫu. ${work?'Nét vẽ được lưu trong sổ, riêng theo bài và bộ.':'Nét vẽ được lưu trong sổ của bước này.'}</p>
 <div class="tools sketchtools">${button('Lưới trống','layer-grid')}${button('Mẫu mờ','layer-fade')}${button('Đối chiếu','layer-show')}
 <label for="color">Bút</label><select id="color"><option value="0">Tím</option><option value="1">Đỏ</option><option value="2">Lam</option><option value="3">Lục</option></select></div>
 <div id="pad" data-mode="fade"><div id="underlay">${frame.source('sketch')}</div>
 <svg id="paper" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" tabindex="0" role="application" aria-label="Bảng vẽ. Dùng phím mũi tên để di chuyển đầu bút, phím cách để đặt và nhấc bút."><g id="pen"></g><g id="target"></g></svg></div>
 <div class="tools">${button('Hoàn tác','undo')}${button('Làm lại','redo')}${button('Tải hình SVG','save-sketch')}${work?button('Về mục '+(kind==='gear'?5:4),'return-sheet','primary'):button('Xong','close','primary')}</div>
 <p id="ink-message" class="tiny" aria-live="polite"></p>
 <p>${work||practice?esc(frame.advice):step.kind==='trace'?'Kiểm tra nơi xuất phát, điểm đến và chiều mũi tên. Phần vẽ tự do để bạn đối chiếu. Trở về hình chính để kiểm tra cặp điểm tự động.':'Tự kiểm vị trí các bộ phận, chiều chuyển dịch, ký hiệu, thang đo và đơn vị. Nét tự do do bạn tự đối chiếu với hình mẫu.'}</p>
 <details><summary>Vẽ bằng bàn phím</summary><p>Đưa tiêu điểm vào bảng, dùng các phím mũi tên để di chuyển, giữ Shift để đi nhanh, nhấn phím cách để đặt hoặc nhấc bút. Bạn cũng có thể chọn các điểm có số trên hình cơ chế ở màn hình chính.</p></details>`;
}
function refreshSketch(keep=true,announce=true){
 const paths=sketch.paths;
 if(keep){
  sketch.frame.commit(paths);
 }
 html('pen',inkSVG(paths));
 $('pad').dataset.mode=sketch.mode;
 document.querySelectorAll('#pop-body [data-action^="layer-"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.action==='layer-'+sketch.mode)));
 if(announce)setText('ink-message',paths.length>=120?'Đã đủ 120 nét cho hình này. Hoàn tác nếu muốn sửa.':`${paths.length} nét · ${sketch.keyboard?'Đang vẽ bằng phím':'Dùng bút, ngón tay hoặc chuột'}`);
}
function inkPress(e){
 if(modal!=='sketch'||e.button>0||pointerInk||sketch.paths.length>=120)return;
 const xy=pointerCoords($('paper'),e);if(!xy)return;
 e.preventDefault();pointerInk=e.pointerId;$('paper').setPointerCapture(e.pointerId);
 sketch.keyboard=false;sketch.redo=[];sketch.paths.push([sketch.color,[xy]]);html('target','');refreshSketch(false);
}
function inkMove(e){
 if(modal!=='sketch'||pointerInk!==e.pointerId)return;
 const xy=pointerCoords($('paper'),e);if(!xy)return;
 const pts=sketch.paths.at(-1)[1],last=pts.at(-1);
 if(Math.hypot(last[0]-xy[0],last[1]-xy[1])<2)return;
 if(pts.length>=480)pts.splice(0,pts.length,...pts.filter((_,i)=>i%2===0));
 pts.push(xy);refreshSketch(false,false);
}
function drawCursor(){
 const [x,y]=sketch.cursor;
 html('target',`<circle cx="${x}" cy="${y}" r="7" stroke="${colors[sketch.color]}" stroke-width="2" fill="${sketch.keyboard?colors[sketch.color]:'none'}"/>`);
}
function keyInk(e){
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))return;
 e.preventDefault();
 if(e.key===' '){
 if(e.repeat)return;
 if(!sketch.keyboard&&sketch.paths.length>=120)return;
 sketch.keyboard=!sketch.keyboard;
 if(sketch.keyboard){sketch.redo=[];sketch.paths.push([sketch.color,[sketch.cursor.slice()]]);}
 }else{
 const d=e.shiftKey?16:4;
 const [x,y]=sketch.cursor;
 sketch.cursor=[range(x+(e.key==='ArrowLeft'?-d:e.key==='ArrowRight'?d:0),0,sketch.frame.width),range(y+(e.key==='ArrowUp'?-d:e.key==='ArrowDown'?d:0),0,sketch.frame.height)];
 if(sketch.keyboard)sketch.paths.at(-1)[1].push(sketch.cursor.slice());
 }
 drawCursor();refreshSketch(true,e.key===' ');
}
function bindSketch(){
 const pad=$('paper');
 pad.addEventListener('pointerdown',inkPress);pad.addEventListener('pointermove',inkMove);
 ['pointerup','pointercancel','lostpointercapture'].forEach(k=>pad.addEventListener(k,e=>{if(pointerInk===e.pointerId){pointerInk=null;refreshSketch();}}));
 pad.addEventListener('keydown',keyInk);pad.addEventListener('focus',drawCursor);pad.addEventListener('blur',()=>{if($('target'))html('target','');sketch.keyboard=false;});
 refreshSketch(false);
}
let film={frames:[],i:0};
function filmPanel(){
 const frames=[];
 steps.forEach((t,i)=>{
  const from=t.kind==='dial'?t.scale.min:0,until=t.kind==='dial'?t.scale.max:t.kind==='panel'?4:0;
  for(let v=from;v<=until;v++)frames.push({i,t,v});
 });
 const currentFrame=frames.findIndex(x=>x.i===pos&&x.v===(step.kind==='dial'?current.dial:step.kind==='panel'?current.panel:0));
 film={frames,i:Math.max(0,currentFrame)};
 return `<div class="filmrow"><h3 id="frame-title"></h3><output id="counter"></output></div>
 <div id="movie"></div>
 <div class="filmrow">${button('←','back-frame','arr','aria-label="Khung trước"')}<input id="scrub" type="range" min="0" max="${frames.length-1}" step="1" value="${film.i}" aria-label="Tua lại mô hình">${button('→','next-frame','arr','aria-label="Khung tiếp"')}</div>
 <div class="tools">${button('Chạy','play','primary')}${button('Tới đầu bước','start-frame')}${button('Bước sau','skip-frame')}${button('Làm bước đang xem','jump-frame')}</div>
 <p id="subtitle"></p><p class="tiny">Đây là phần xem lại. Hình có mũi tên mẫu, không tự đánh dấu hoàn thành. Dùng thanh trượt để dừng tại từng khung ảnh.</p>`;
}
function stopFilm(){
 if(timer){window.clearInterval(timer);timer=0;}

 const el=$('pop-body')?.querySelector('[data-action="play"]');if(el)el.textContent='Chạy';
}
function renderFilm(i){
 const cur=film.frames[range(i,0,film.frames.length-1)];if(!cur)return;
 film.i=range(i,0,film.frames.length-1);
 const {t,v}=cur,st=stateFor(t,cur.i,true);
 let label='';
 if(t.kind==='dial'){st.dial=v;label=' · '+t.scale.fmt(v);}
 if(t.kind==='trace'){st.guide=true;}
 if(t.kind==='panel'){st.panel=v;label=' · '+v+'/4';}
 setText('frame-title',`${cur.i+1}. ${t.title}${label}`);setText('counter',`${film.i+1}/${film.frames.length}`);
 $('scrub').value=film.i;html('movie',BanVe.draw(t,st,'film'));
 setText('subtitle',t.kind==='trace'?t.why:t.v.cap);
 if(film.i===film.frames.length-1)stopFilm();
}
function progressPanel(){
 const rows=records[ch-1].map((x,i)=>`<tr><td>${sets[i]}</td><td>${count(x)}/${steps.length}</td><td>${firstCount(x)}</td><td>${station.counts(ch,i).n}/${station.counts(ch,i).total}</td><td>${button(i===batch?'Đang học':'Mở bộ '+sets[i],'case-'+i,'compact',i===batch?'disabled':'')}</td></tr>`).join('');
 const list=steps.map((t,i)=>{
 const err=Array.isArray(record.errors[i])?record.errors[i]:[],done=has(record,i);
 const status=!done?'Chưa xong':err.length?'Đã sửa':record.assisted[i]?'Có trợ giúp':'Đã xong';
 return `<li>${button((i+1)+'. '+t.title,'go-'+i,'textbutton')}<small>${status}</small></li>`;
 }).join('');
 return `<p>Ba bộ dữ liệu riêng cho cùng bài. Bạn có thể đổi bộ để luyện thêm mà vẫn giữ đầy đủ ghi chú cũ.</p>
 <div class="grid-table"><table><thead><tr><th>Bộ</th><th>Hướng dẫn</th><th>Đúng ngay</th><th>Tự thao tác</th><th>Lượt</th></tr></thead><tbody>${rows}</tbody></table></div>
 <p class="tiny">Trong bài có hướng dẫn, “đúng ngay” là những bước đã qua lần đầu mà chưa trả lời sai hay mở gợi ý trong bước. Số này chỉ giúp tự theo dõi, không phải điểm thi.</p>
 <h3>Trạm · ${esc(station.counts(ch,batch).name)}</h3>
 <p class="tiny">Bộ ${sets[batch]} · ${station.counts(ch,batch).first} bước đúng ngay. Mở sổ để xem kết quả, ghi chú và hình đã vẽ.</p>
 <div class="tools">${button('Về trạm tự thao tác','tr-resume','compact')}${mod('Mở sổ','notes','compact')}</div>
 <h3>Có hướng dẫn · Bộ ${sets[batch]}</h3><ol class="review">${list}</ol>
 <div class="tools">${button('Ôn bước từng nhầm','review','primary')}${mod('Mở sổ','notes')}${button('Đặt lại phần có hướng dẫn','reset')}</div>`;
}
function openPanel(type,part){
 stopFilm();station.pause();pointerInk=null;modal=type;
 const names={blank:'Phiếu luyện viết tay',station:'Trạm tự thao tác · Hình phóng to',resetStation:'Làm lại trạm',zoom:'Hình phóng to',sketch:'Vẽ lại và đối chiếu',film:'Tua mô hình',notes:'Sổ thực tập',prep:'Trước buổi học',sources:'Nguồn và giới hạn',progress:'Tiến độ và luyện lại',confirm:'Đặt lại lượt học'};
 const panels={blank:()=>PhieuHH.preview(ch,course),station:station.zoom,resetStation:station.confirm,zoom:()=>`<p>${esc(step.title)}</p><div id="large">${BanVe.draw(step,current,'zoom')}</div><p>${esc(step.v.cap)}</p>${table(step.v)}<div class="tools">${mod('Vẽ lại và đối chiếu','sketch')}${button('Về thao tác','close','primary')}</div>`,
 sketch:()=>beginSketch(part),film:filmPanel,notes:notebook,prep:beforePanel,sources:sourcePanel,progress:progressPanel,
 confirm:()=>`<p>Ở bài ${ch}, bộ ${sets[batch]}, thao tác này xóa kết quả, nét vẽ của phần có hướng dẫn và toàn bộ ghi chú, bảng chất và hình trong sổ bảy mục. Trạm tự thao tác và các bộ khác được giữ nguyên.</p><div class="tools">${button('Giữ nguyên','close','primary')}${mod('Tải sổ trước','notes')}${button('Xác nhận xóa lượt này','confirm-reset')}</div>`};
 if(!panels[type])return;
 $('hh-menu')?.remove();
 if(type==='notes')$('close').insertAdjacentHTML('beforebegin',PhieuHH.menu());
 setText('pop-title',names[type]);html('pop-body',panels[type]());$('popup').dataset.modal=type;
 if(!$('popup').open)$('popup').showModal();
 if(unavailable)hhWarn();
 $('popup').scrollTop=0;$('close').focus({preventScroll:true});
 if(type==='film')renderFilm(film.i);
 if(type==='sketch')bindSketch();
 if(type==='notes'&&part)PhieuHH.focus(part);
}
function closePanel(){
 stopFilm();pointerInk=null;modal='';
 if($('popup').open)$('popup').close();
}
function act(key){
 if(!key)return;
 const n=Number(key.split('-').at(-1));
 if(key.startsWith('phase-')){
 const t=steps.findIndex((x,i)=>x.phase===n&&!has(record,i));
 return jump(t===-1?steps.findIndex(x=>x.phase===n):t);
 }
 if(key.startsWith('case-')){
 closePanel();batch=clamp(n,0,2);last[ch-1]=batch;storage('serie'+ch,batch);return useSet();
 }
 if(key.startsWith('go-'))return goGuide(n);
 if(key.startsWith('tr-log-'))return station.review(ch,batch,n);
 if(key.startsWith('layer-')){sketch.mode=key.slice(6);refreshSketch(false);return;}
 switch(key){
 case 'sds':{
  const value=$('sds-lookup').value;
  if(value===''){current.bad='Hãy chọn một mục trong danh sách.';feedback();}else choose(Number(value));
  break;
 }
 case 'prev':jump(Math.max(0,pos-1));break;
 case 'forward':jump(Math.min(steps.length-1,pos+1));break;
 case 'next':{
  let i=steps.findIndex((_,j)=>j>pos&&!has(record,j));
  if(i===-1)i=steps.findIndex((_,j)=>!has(record,j));
  if(i===-1)openPanel('notes');else jump(i);
  break;
 }
 case 'repeat':jump(pos,true,true);break;
 case 'plus':setDial(current.dial+1);break;
 case 'minus':setDial(current.dial-1);break;
 case 'dial-check':attempt(current.dial,current.dial===step.correct,current.dial<step.correct?step.scale.below:step.scale.above);break;
 case 'clear-trace':current.trace=[];current.bad='';rememberStep();traceState();scene();feedback();break;
 case 'trace-check':testTrace();break;
 case 'clear-panel':current.panel=0;current.bad='';rememberStep();panelState();scene();feedback();break;
 case 'hint':current.help=!current.help;assist();help();$('hint').querySelector('[data-action="hint"]').focus({preventScroll:true});break;
 case 'solution':current.guide=!current.guide;assist();help();scene();$('hint').querySelector('[data-action="solution"]').focus({preventScroll:true});break;
 case 'close':closePanel();break;
 case 'download':exportNotes();break;
 case 'add-chemical':if(modal==='notes'&&PhieuHH.addMaterial(record.sheet))save();break;
 case 'return-sheet':if(modal==='sketch'&&sketch.frame.notePart)openPanel('notes',sketch.frame.notePart);break;
 case 'print-empty':
 case 'print':
  emptyPrint=key==='print-empty';
  preparePrint();closePanel();window.print();break;
 case 'undo':
 case 'redo':{
 const [from,to]=key==='undo'?[sketch.paths,sketch.redo]:[sketch.redo,sketch.paths];
 if(from.length){sketch.keyboard=false;to.push(from.pop());refreshSketch();}
 break;
 }
 case 'save-sketch':download(sketch.frame.stem+'.svg','image/svg+xml;charset=utf-8',mergeSVG(sketch.frame.source('export'),sketch.paths));break;
 case 'tr-resume':
  closePanel();
  if(!practice)location.hash=route(ch,true);
  else $('tr-steps')?.scrollIntoView({block:'nearest'});
  break;
 case 'reset-practice':if(modal==='resetStation')station.reset();break;
 case 'reset':openPanel('confirm');break;
 case 'confirm-reset':
 if(modal==='confirm'){closePanel();records[ch-1][batch]={pos:0,log:{},assisted:{},errors:{},notes:{},ink:{},drafts:{},sheet:PhieuHH.safeSheet()};useSet();}
 break;
 case 'review':{
 const i=steps.findIndex((_,j)=>record.errors[j]?.length||record.assisted[j]);
 goGuide(i<0?steps.findIndex(x=>x.phase===4):i,true);
 break;
 }
 case 'back-frame':stopFilm();renderFilm(film.i-1);break;
 case 'next-frame':stopFilm();renderFilm(film.i+1);break;
 case 'jump-frame':closePanel();jump(film.frames[film.i].i);break;
 case 'start-frame':stopFilm();renderFilm(film.frames.findIndex(x=>x.i===film.frames[film.i].i));break;
 case 'skip-frame':{
 stopFilm();const i=film.frames.findIndex(x=>x.i>film.frames[film.i].i);
 renderFilm(i<0?0:i);break;
 }
 case 'play':
 if(timer){stopFilm();return;}
 if(film.i===film.frames.length-1)renderFilm(0);
 $('pop-body').querySelector('[data-action="play"]').textContent='Tạm dừng';
 timer=window.setInterval(()=>{if(modal==='film')renderFilm(film.i+1);else stopFilm();},2000);
 break;
 }
}
function click(e){
 const btn=e.target.closest('button,[data-pick],[data-panel]');
 if(!btn||btn.disabled)return;
 if($('popup').open&&!$('popup').contains(btn))return;
 const d=btn.dataset;
 if(d.open){openPanel(d.open,d.sheetDrawing||d.part);return;}
 if(d.part&&modal==='notes'){PhieuHH.focus(d.part);return;}
 if(d.probe!==undefined&&modal==='prep'){PhieuHH.probe(ch,Number(d.probe));return;}
 if(d.action){act(d.action);return;}
 if(btn.id==='motion'){motion=!motion;storage('mouvement',motion);motionState();return;}
 if(btn.id==='close'){closePanel();return;}
 if($('popup').open)return;
 if(d.pick!==undefined)choose(Number(d.pick));
 if(d.trace!==undefined)point(Number(d.trace));
 if(d.panel!==undefined)panelClick(Number(d.panel));
}
function input(e){
 const el=e.target;
 if(el.id==='dial'||el.id==='mobile-dial')setDial(Number(el.value));
 else if(el.id==='scrub'){stopFilm();renderFilm(Number(el.value));}
 else if(el.id==='entry'){current.answer=el.value;rememberStep();}
 else if(el.id==='sds-lookup')rememberStep();
 else if(modal==='notes'&&PhieuHH.edit(record.sheet,el))save();
 else if(el.dataset.note!==undefined&&modal==='notes'){record.notes[Number(el.dataset.note)]=el.value;save();}
}
function key(e){
 if(practice||e.altKey||e.metaKey||e.ctrlKey||$('popup').open||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
 if(e.key==='ArrowLeft'&&pos>0){e.preventDefault();jump(pos-1);}
 if(e.key==='ArrowRight'&&pos+1<steps.length){e.preventDefault();jump(pos+1);}
}
document.addEventListener('click',click);
document.addEventListener('input',input);
document.addEventListener('change',e=>{
 if(e.target.id==='hh-menu'){PhieuHH.focus(e.target.value);e.target.value='';}
 if(e.target.id==='hh-lesson')location.hash=route(clamp(Number(e.target.value),1,6,ch));
 if(e.target.id==='hh-phase')act('phase-'+clamp(Number(e.target.value),0,4,step.phase));
 if(e.target.id==='seek')jump(Number(e.target.value));
 if(e.target.id==='color')sketch.color=clamp(Number(e.target.value),0,3);
});
document.addEventListener('keydown',key);
document.addEventListener('submit',e=>{if(e.target.id==='number-form'){e.preventDefault();calculate();}});
$('scene').addEventListener('pointerdown',traceStart);
$('scene').addEventListener('pointermove',traceMove);
$('scene').addEventListener('pointerup',traceEnd);
$('scene').addEventListener('pointercancel',traceEnd);
$('popup').addEventListener('close',()=>{if(!$('popup').open){stopFilm();modal='';pointerInk=null;$('hh-menu')?.remove();html('pop-body','');}});
window.addEventListener('hashchange',start);
function preparePrint(){
 const empty=emptyPrint||modal==='blank';
 html('printable',empty?PhieuHH.blank(ch,course):notebook(true));
 $('printable').querySelectorAll('[id^="hh-"]').forEach(e=>e.removeAttribute('id'));
}
window.addEventListener('beforeprint',preparePrint);
window.addEventListener('afterprint',()=>{emptyPrint=false;html('printable','');});
$('popup').addEventListener('close',hhWarn);
window.addEventListener('pagehide',stopFilm);
const station=TuLuyen.create({route,storage,readNumber,motion:()=>motion,refresh:overview,goGuide,goCase:b=>act('case-'+b),closePanel,mergeSVG,cleanPaths});
document.querySelector('.skip').addEventListener('click',e=>{
 e.preventDefault();const target=$(practice?'tr-main':'buoc');
 target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
});
motionState();start();
return {readNumber,formatResult};
})();
