'use strict';
function esc(x){return String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')}
(function(){
 const $=s=>document.getElementById(s),items=new Map(MAU.map(x=>[x.id,x]));
 const all=CAPMAU.map(([a,b,title,q,r,g],i)=>({id:a+'/'+b,i,l:items.get(a),r:items.get(b),title,q,ans:r,hint:g}));
 const key='hk262:v1:hai-hinh:',rows=new Map();
 let persisted=true,cur=null,shown=[];
 for(const t of all){
   let state={note:'',mark:'hoc'};
   try{
    const z=window.HK262Luu.read(key+t.id);
    if(z&&['nho','xem','hoc'].includes(z.mark)&&typeof z.note==='string')state={mark:z.mark,note:z.note.slice(0,3500)};
   }catch{persisted=false}
   rows.set(t.id,state)
 }
 const state=t=>rows.get(t.id),mark=t=>state(t).mark;
 const courses={CH3359:'Công nghệ lên men',CH3469:'Công nghệ gen',CH3399:'Sản xuất vaccine',CH2111:'Thí nghiệm Hóa hữu cơ',PH1007:'Thí nghiệm Vật lý',IM1023:'Quản lý sản xuất',SP1035:'CNXH khoa học',SP1007:'Pháp luật Việt Nam'};
 const match=t=>!$('mon').value||t.l.c===$('mon').value||t.r.c===$('mon').value;
 for(const [k,name] of Object.entries(courses)){
  if(all.some(t=>t.l.c===k||t.r.c===k))$('mon').add(new Option(name,k))
 }
 const group=()=>all.filter(t=>match(t)&&($('loc').value==='tat-ca'||mark(t)===$('loc').value));
 function save(){
  let s=state(cur);s.note=$('nhap').value;
  try{window.HK262Luu.write(key+cur.id,s);persisted=true}catch{persisted=false}
  indication();$('bai-in').textContent=s.note;
 }
 function indication(){
   $('giu').textContent=(persisted?'Lưu riêng trên trình duyệt này.':'Không ghi được vào bộ nhớ, chỉ giữ khi đang mở trang.')+' '+$('nhap').value.length+' / 3.500 ký tự.';
 }
 function result(){
   const s=mark(cur),left=all.filter(x=>mark(x)==='xem').length,known=all.filter(x=>mark(x)==='nho').length;
   $('xem').setAttribute('aria-pressed',String(s==='xem'));$('nho').setAttribute('aria-pressed',String(s==='nho'));
   $('ketqua').textContent='Bài này '+({nho:'đã giải thích được',xem:'cần xem lại',hoc:'chưa tự đánh giá'})[s]+'. Toàn bộ có '+known+' cặp đã giải thích, '+left+' cặp cần xem lại. Chọn lại nút đang sáng để bỏ đánh dấu.';
 }
 function sync(){
   shown=group();
   let outside=cur&&!shown.includes(cur);
   $('chon').replaceChildren();
   if(outside)$('chon').add(new Option('Vừa đổi nhóm · '+cur.title,cur.id));
   shown.forEach(t=>$('chon').add(new Option(String(t.i+1).padStart(2,'0')+' · '+t.title,t.id)));
   $('chon').disabled=!cur;$('chon').value=cur?cur.id:'';
   let j=shown.indexOf(cur),prev=outside?shown.length-1:j-1,next=j+1;
   $('so').textContent=(outside?'–':j+1)+' / '+shown.length;
   $('truoc').disabled=prev<0;$('sau').disabled=$('tiep').disabled=next>=shown.length;
   $('truoc').onclick=()=>go(shown[prev]);$('tiep').onclick=$('sau').onclick=()=>go(shown[next]);
   if(cur)result()
 }
 function pane(id,t){
   let el=$(id),a=id.toUpperCase();
   el.className='';
   el.innerHTML='<h2 id="ten-'+id+'">'+a+' · '+esc(t.t)+'</h2><div class="thao"><a href="../index.html#'+t.c+'/'+t.s+'">'+t.c+' · '+t.s+'</a><a href="index.html#'+t.id+'">Vẽ lại '+a+' →</a><button type="button" aria-pressed="false">Che hình '+a+'</button></div>'+mkVisual(t.v);
   let b=el.querySelector('button'),pic=el.querySelector('.mk-pic'),alt=el.querySelector('.mk-alt');
   b.onclick=()=>{
    const hide=el.classList.toggle('an-hinh');
    b.setAttribute('aria-pressed',String(hide));b.textContent=(hide?'Hiện hình ':'Che hình ')+a;
    pic.setAttribute('aria-hidden',String(hide));
    if(alt){alt.open=false;alt.hidden=hide}
   };
   const dims=pic.querySelector('svg').getAttribute('viewBox').split(/\s+/).map(Number);
   return dims[3]/dims[2]
 }
 function view(t){
   cur=t;$('het').hidden=!!t;$('bai').hidden=!t;sync();
   if(!t)return;
   $('nhan').textContent='Đọc hai hình  /  Bài '+(t.i+1);
   $('ten').textContent=t.title;document.title=t.title+' · Đọc hai hình';
   $('banve').href='index.html#'+t.l.id;
   $('nhan-dan').src='../web-assets/nhan/'+t.l.c+'.svg';
   $('cau').textContent=t.q;$('buoc').textContent=t.hint;$('dap').textContent=t.ans;$('mo').open=false;
   $('nhap').value=state(t).note;$('bai-in').textContent=state(t).note;indication();
   const ratio=Math.max(pane('a',t.l),pane('b',t.r));
   $('bai').style.setProperty('--ah','clamp(14rem, '+Math.round(44*ratio)+'vw, 27rem)');
 }
 function fromHash(){
   let id=location.hash.slice(1);
   if(['bai','nhap'].includes(id)&&cur)return;
   let t=all.find(t=>t.id===id)||all.find(t=>t.l.id===id||t.r.id===id)||all[0];
   if(!match(t))$('mon').value='';
   if(!group().includes(t))$('loc').value='tat-ca';
   let again=!!cur;view(t);if(again){$('bai').focus({preventScroll:true});$('bai').scrollIntoView({block:'start'})}
 }
 function go(t){
   if(!t||location.hash.slice(1)===t.id){view(t);return}
   location.hash=t.id
 }
 $('chon').onchange=()=>go(all.find(t=>t.id===$('chon').value));
 $('mon').onchange=$('loc').onchange=()=>{let ls=group();if(ls.includes(cur))sync();else go(ls[0])};
 $('layhet').onclick=()=>{$('mon').value='';$('loc').value='tat-ca';go(all[0]);$('loc').focus()};
 $('nhap').oninput=save;
 $('in').onclick=()=>window.print();
 for(const code of ['nho','xem'])$(code).onclick=()=>{state(cur).mark=mark(cur)===code?'hoc':code;save();sync()};
 window.addEventListener('hashchange',fromHash);
 fromHash()
})();
