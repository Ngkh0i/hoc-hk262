'use strict';
/* Nội dung lịch riêng lấy từ dữ liệu trên thiết bị, tách khỏi bài đọc công khai. */
const READWEEK={
 IM1023:[1,1,2,3,4,5,6,7,7,8,8,9,10,'project','project'],
 CH3469:[1,'1,2',2,3,3,3,4,5,5,6,6,7,8,'8,9',9],
 CH3399:[1,2,3,3,3,4,5,5,5,6,7,7,8,8,9],
 SP1035:[1,1,2,2,3,3,4,4,5,6,6,7],
 SP1007:[1,1,2,2,3,3,3,4,4,5,5,5],
 PH1007:[1,2,3,4,5,6,7,8,9,10,11,12,13,'14,15','report'],
 CH2111:[1,2,3,4,5,6],
 CH3359:[1,2,3,4,5,6,7,8,8,9,10,10,11,12,'review']
};
const keHoach262=(()=>{
 const key='hk262:lich-rieng-v1',type='HK262-lich-1';
 const days=n=>n===8?'Chủ nhật':'Thứ '+n;
 const label=x=>days(x.d)+' · Tiết '+(x.a===x.b?x.a:x.a+'–'+x.b);
 const space=x=>[x.group,x.kind,x.room,x.cs&&'CS'+x.cs].filter(Boolean).map(esc).join(' · ');
 const range=a=>{let g=[];for(const x of a){if(g.length&&g.at(-1)[1]===x-1)g.at(-1)[1]=x;else g.push([x,x])}return g.map(([x,y])=>x===y?x:x+'–'+y).join(', ')};
 const stamp=n=>new Date(Date.UTC(2027,0,11)+(n-1)*604800000);
 const dayLabel=d=>String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0');
 const when=(w,d=2)=>new Date(stamp(w).getTime()+(d-2)*86400000),dates=w=>dayLabel(when(w))+' – '+dayLabel(when(w,8));
 const week=()=>Math.floor((Date.now()+7*3600000-stamp(1).getTime())/604800000)+1;
 const valid=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 function slots(s){
   const numbers=new Set();
   for(const part of s.trim().replace(/[–—]/g,'-').split(/[,;]/)){
     const m=part.match(/^\s*(\d{1,2})(?:\s*-\s*(\d{1,2}))?\s*$/);
     if(!m||!valid(+m[1],1,21)||!valid(+(m[2]||m[1]),+m[1],21))throw Error('week');
     for(let i=Number(m[1]);i<=Number(m[2]||m[1]);i++)numbers.add(i)
   }
   return [...numbers].sort((a,b)=>a-b)
 }
 function check(x){
   if(!x||!codes.includes(x.c)||!valid(x.d,2,8)||!valid(x.a,1,16)||!valid(x.b,x.a,16)||!['LT','TN','BT','Tự học'].includes(x.kind)||!valid(x.cs,0,2))throw Error('slot');
   if(!Array.isArray(x.weeks)||!x.weeks.length||x.weeks.length>21||x.weeks.some(w=>!valid(w,1,21)))throw Error('week');
   const clean=s=>{if(typeof s!=='string'||s.length>42||/[\u0000-\u001f<>]/.test(s))throw Error('text');return s.trim()};
   return {c:x.c,group:clean(x.group),d:x.d,a:x.a,b:x.b,room:clean(x.room),cs:x.cs,kind:x.kind,weeks:slots(x.weeks.join(','))}
 }
 function validate(obj){
   if(obj?.version!==type||!Array.isArray(obj.slots)||obj.slots.length>90)throw Error('type');
   const list=obj.slots.map(check).sort((a,b)=>a.d-b.d||a.a-b.a||a.weeks[0]-b.weeks[0]||a.c.localeCompare(b.c));
   if(new Set(list.map(x=>JSON.stringify(x))).size!==list.length)throw Error('dup');
   return list
 }
 function read(){
   const text=localStorage.getItem(key);
   return {text,list:text==null?[]:validate(JSON.parse(text))}
 }
 function card(c){
   let list;
   try{list=read().list.filter(x=>x.c===c)}catch{return ''}
   if(!list.length)return '';
   const n=week();
   return '<details class="guidebox slotshort"><summary>'+list.map(label).join(' · ')+'</summary>'+list.map(x=>'<p><b>'+space(x)+'</b><br>'+label(x)+' · Tuần '+range(x.weeks)+'</p>').join('')+link('lich/'+(valid(n,1,21)?n:'all'),'Xem lịch cá nhân →')+'</details>'
 }
 function suggest(x,w){
   const c=x.c,j=x.weeks.indexOf(w);
   if(x.kind==='TN'&&!['PH1007','CH2111'].includes(c)){
     const item=typeof phieuCuaMon==='function'?phieuCuaMon(c)[j]:null;
     return item?'<a href="'+esc(item.href)+'">Phiếu tự ôn '+esc(item.n)+' · '+esc(item.title)+'</a>':link(c,'Đọc và tự kiểm')
   }
   const order=READWEEK[c]?.[j];
   if(order==='project'||order==='review')return link('mock/'+c,'Ôn thi tổng hợp');
   if(order==='report')return link('de-viet/'+c,'Ôn báo cáo');
   return String(order??'').split(',').map(raw=>{
    const n=+raw,h=DATA[c].ch[n-1];
    if(!h)return link(c,'Mở mục lục môn');
    const text=['PH1007','CH2111'].includes(c)?h.title:'Chương '+n+' · '+h.title;
    return link(c+'/'+n,esc(text))+' &nbsp; '+link('tap/'+c+'/'+n,'Luyện')+(c==='PH1007'&&n>1?' · '+link('de-viet/'+c+'/b'+(n-1),'Đề báo cáo'):'')
   }).join('<br>')
 }
 function view(sel,noti='',undo=null){
   let snapshot,broken=false;
   try{snapshot=read()}catch{snapshot={text:null,list:[]};broken=true}
   const all=snapshot.list,now=week(),num=valid(+sel,1,21)?+sel:sel==='all'||!valid(now,1,21)?0:now;
   const url=num?'lich/'+num:'lich/all';
   const notice=broken?'Không đọc được lịch trên thiết bị này. Sổ đã dừng ghi để bảo vệ dữ liệu.':noti;
   const nav='<div class="wktools noprint"><div class="flex">'+(num?link('lich/all','Toàn kỳ','simple'):'')+(now!==num&&valid(now,1,21)?link('lich/'+now,'Tuần này','simple'):'')+
     '<label>Chọn tuần <select id="weekpick">'+option('all','Toàn kỳ',num||'all')+Array.from({length:21},(_,i)=>option(i+1,'Tuần '+(i+1)+' · '+dates(i+1),num)).join('')+'</select></label>'+btn('print','In lịch')+'</div>'+
     (num?'<div class="flex">'+(num>1?link('lich/'+(num-1),'← Trước','simple'):'')+(num<21?link('lich/'+(num+1),'Sau →','simple'):'')+'</div>':'')+'</div>';
   const rows=num?all.filter(x=>x.weeks.includes(num)):all;
   const summary='<section class="weeklist">'+Array.from({length:21},(_,i)=>{
      const w=i+1,items=all.filter(x=>x.weeks.includes(w));
      const what=items.length?items.length+' buổi'+(items.some(x=>x.kind==='TN')?' · Có TN':''):'Chưa xếp buổi';
      return '<a class="weeklink'+(w===now?' weeknow':'')+'" href="#lich/'+w+'"><b>Tuần '+w+'</b><span>'+dates(w)+'</span><small>'+what+'</small></a>'
    }).join('')+'</section>';
   const adjust=x=>'<button type="button" data-plan="'+all.indexOf(x)+'" class="simple noprint" aria-label="Sửa '+esc(x.c)+' '+label(x)+'">Sửa</button>';
   const table=!all.length?'':'<h2>Các buổi đã lưu</h2><div class="data-scroll"><table class="evidence calendar-table"><thead><tr><th>Ngày</th><th>Môn học</th><th>Nhóm và phòng</th><th>Tuần</th><th class="noprint">Lịch</th></tr></thead><tbody>'+all.map(x=>'<tr><th scope="row">'+days(x.d)+'<br><span class="mini">Tiết '+x.a+'–'+x.b+'</span></th><td>'+link(x.c,'<b>'+x.c+'</b> · '+esc(tname(x.c)))+'</td><td>'+space(x)+'</td><td>'+range(x.weeks)+'</td><td class="noprint">'+adjust(x)+'</td></tr>').join('')+'</tbody></table></div>';
   const daycards=!num?'':'<section class="byweek"><h2>Tuần '+num+' · '+dates(num)+'</h2>'+(!rows.length?'<p>Chưa có buổi học nào trong tuần này. '+link('tien-do','Xem phần cần ôn →')+'</p>':
    [...new Set(rows.map(x=>x.d))].map(d=>{
      const today=rows.filter(x=>x.d===d),clash=today.some((x,i)=>i&&x.a<=today[i-1].b),cross=new Set(today.map(x=>x.cs).filter(Boolean)).size>1;
      return '<article class="daycard"><div class="dayhead"><h3>'+days(d)+'</h3><b>'+dayLabel(when(num,d))+'</b></div><div>'+(clash?'<p class="warn">Có giờ học trùng nhau. Hãy đối chiếu lại các tiết.</p>':'')+(cross?'<p class="note">Có buổi ở hai cơ sở. Hãy tính thời gian di chuyển.</p>':'')+today.map(x=>'<div class="slotentry"><div class="mapline"><b>'+link(x.c,esc(tname(x.c)))+'</b><span class="tag">Tiết '+x.a+'–'+x.b+'</span></div><span class="mini">'+x.c+' · '+space(x)+'</span> '+adjust(x)+'<div class="prep">Gợi ý tự học &nbsp; '+suggest(x,num)+'</div></div>').join('')+'</div></article>'
    }).join(''))+'</section>';
   const tools=broken?'':'<div class="flex noprint plan-tools"><button class="btn" type="button" id="new-slot">Thêm buổi</button><label class="simple nh-load">Nhập lịch<input id="load-slot" type="file" accept=".json,application/json" aria-label="Nhập lịch từ tệp JSON"></label>'+(all.length?'<button class="simple" type="button" id="send-slot">Xuất lịch</button>':'')+'</div>';
   const intro=all.length?'Lịch riêng của bạn chỉ lưu trong trình duyệt này. Chọn tuần để xem phòng, tiết và gợi ý đọc bài.':'Tự xếp giờ học hoặc nhập tệp lịch HK262 của bạn. Lịch sẽ được lưu riêng trong trình duyệt này.';
   const info='<section class="box plan-end"><h2>Cách đọc lịch</h2><p>Tuần 1 lấy mốc thứ Hai 11/01/2027. Đây là sổ tự học. Hãy đối chiếu thời khóa biểu và thông báo của lớp khi có thay đổi. Mục đọc gợi ý đi theo thứ tự buổi.</p><p>LT là lý thuyết, TN là thí nghiệm, BT là bài tập. Để đổi máy, dùng <b>Xuất lịch</b> rồi <b>Nhập lịch</b> ở trình duyệt kia. Lịch được cất trong tệp riêng, tách khỏi điểm và ghi chú.</p><div class="source">'+ext('https://mybk.hcmut.edu.vn/','MyBK')+ext('https://fme.hcmut.edu.vn/ban-hanh-bieu-do-ke-hoach-hoc-tap-nam-hoc-2026-2027-cho-tat-ca-cac-bac-he-dao-tao-cua-truong.html','HCMUT · Kế hoạch năm học 2026–2027')+'</div></section>';
   display('<div class="calwrap">'+link('mon','← Các môn học','crumb')+hero('KẾ HOẠCH CÁ NHÂN','Lịch học theo tuần',intro)+tools+
    '<div id="plan-feedback" role="status" tabindex="-1">'+esc(notice)+(undo?' <button id="plan-undo" type="button" class="simple">Hoàn tác</button>':'')+'</div><div id="plan-editor"></div>'+nav+(num?daycards:summary+table)+info+'</div>','Lịch học'+(num?' · Tuần '+num:''));
   el('weekpick').onchange=e=>go('lich/'+e.target.value);
   if(broken)return;
   const feedback=s=>{const b=el('plan-feedback');b.textContent=s;b.focus()};
   const obj=slots=>({version:type,slots});
   function put(list,change){
     try{
       const checked=validate(obj(list)),text=JSON.stringify(obj(checked));
       if(localStorage.getItem(key)!==snapshot.text){feedback('Lịch đã đổi ở một thẻ khác. Hãy mở lại lịch trước khi lưu.');return}
       localStorage.setItem(key,text);
       if(localStorage.getItem(key)!==text)throw Error('quota');
       view(num||'all',change,change==='Đã hoàn tác.'?null:all);
       el('plan-feedback').focus({preventScroll:true})
     }catch(err){feedback(err.message==='dup'?'Buổi học này đã có trong lịch.':'Chưa ghi được lịch. Hãy kiểm tra dữ liệu và dung lượng trình duyệt.')}
   }
   if(undo)el('plan-undo').onclick=()=>put(undo,'Đã hoàn tác.');
   el('send-slot')?.addEventListener('click',()=>window.HK262Luu.download(obj(all),'Lich-HK262.json'));
   el('load-slot').onchange=async e=>{
     const node=e.target,f=node.files?.[0];if(!f)return;
     try{
       if(f.size>100000)throw Error();
       const incoming=validate(JSON.parse((await f.text()).replace(/^\uFEFF/,'')));
       if(!incoming.length||node!==el('load-slot'))throw Error('empty');
       if(all.length&&!window.confirm('Dùng '+incoming.length+' buổi từ tệp thay cho lịch đang có? Bạn có thể hoàn tác ngay sau khi nhập.'))return;
       put(incoming,'Đã nhập '+incoming.length+' buổi từ tệp lịch.')
     }catch{if(node===el('load-slot'))feedback('Không đọc được lịch HK262. Lịch cũ vẫn được giữ. Hãy chọn đúng tệp Lich-HK262.json.')}
     finally{node.value=''}
   };
   function editor(i=-1){
     const x=all[i]||{c:'IM1023',kind:'Tự học',d:2,a:1,b:2,room:'',group:'',cs:0,weeks:num?[num]:[1]};
     const opts=(arr,k,f=v=>v)=>arr.map(v=>option(v,esc(String(f(v))),k)).join('');
     const h=el('plan-editor');
     h.innerHTML='<form class="box plan-fields" id="slot-form"><h2>'+(i<0?'Thêm buổi học':'Sửa buổi học')+'</h2>'+
       '<label class="span2">Môn học<select name="c">'+opts(codes,x.c,v=>v+' · '+tname(v))+'</select></label><label>Loại buổi<select name="kind">'+opts(['Tự học','LT','TN','BT'],x.kind)+'</select></label><label>Thứ<select name="d">'+opts([2,3,4,5,6,7,8],x.d,days)+'</select></label>'+
       '<label>Từ tiết<input name="a" type="number" min="1" max="16" required value="'+x.a+'"></label><label>Đến tiết<input name="b" type="number" min="1" max="16" required value="'+x.b+'"></label>'+
       '<label class="span2">Tuần học (1–21)<input name="weeks" required maxlength="110" value="'+range(x.weeks)+'"><span class="mini">Ví dụ 1–3, 6–9, 11–15</span></label><label>Nhóm<input name="group" maxlength="42" value="'+esc(x.group)+'"></label><label class="span2">Phòng<input name="room" maxlength="42" value="'+esc(x.room)+'"></label><label>Cơ sở<select name="cs">'+opts([0,1,2],x.cs,v=>v?'CS'+v:'Để trống')+'</select></label>'+
       '<div class="flex"><button class="btn" type="submit">Lưu buổi</button><button type="button" class="simple" id="cancel-slot">Hủy</button>'+(i<0?'':'<button type="button" class="simple" id="remove-slot">Bỏ buổi</button>')+'</div></form>';
     const form=el('slot-form');
     el('cancel-slot').onclick=()=>{h.innerHTML='';el('new-slot').focus()};
     if(i>=0)el('remove-slot').onclick=()=>put(all.filter((x,j)=>j!==i),'Đã bỏ buổi học.');
     form.onsubmit=e=>{
       e.preventDefault();
       try{
         const v=Object.fromEntries(new FormData(form));
         for(const n of ['d','a','b','cs'])v[n]=Number(v[n]);
         v.weeks=slots(v.weeks);
         if(v.a>v.b){feedback('Tiết kết thúc phải bằng hoặc sau tiết bắt đầu.');return}
         const next=all.slice();next[i<0?next.length:i]=check(v);put(next,'Đã lưu buổi học trên thiết bị này.')
       }catch(err){feedback(err.message==='week'?'Nhập tuần từ 1 đến 21. Dùng dấu phẩy để tách các khoảng.':'Kiểm tra lại tên phòng và nhóm. Không dùng dấu < hoặc >.')}
     };
     h.scrollIntoView({block:'center'});form.elements.c.focus({preventScroll:true})
   }
   el('new-slot').onclick=()=>editor();
   for(const b of main.querySelectorAll('[data-plan]'))b.onclick=()=>editor(+b.dataset.plan)
 }
 return {card,view}
})();
function slotCard(c){return keHoach262.card(c)}
function timetable(sel){return keHoach262.view(sel)}
