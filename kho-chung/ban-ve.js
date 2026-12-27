'use strict';
function esc(x){return String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')}
function khoVe(items,one=false){
 const $=id=>document.getElementById(id),inputs=[...document.querySelectorAll('[data-pen]')];
 const str=x=>x.toLowerCase().replaceAll('đ','d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 let can,cur,paper,w,h,stack=[],mode='move',tapes={},hasSave=true;
 const save=(type,text,filename)=>{
   const a=document.createElement('a'),u=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));
   a.download=filename;a.href=u;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),8e3);
 };
 function msg(full){
  $('lui').disabled=!can.path.length;$('tien').disabled=!can.redoStack.length;$('xoa').disabled=!can.path.length;
  $('trangthai').textContent=(full?'Đã đủ 120 nét. Hãy lưu hoặc xóa bớt. ':can.path.length+' nét. ')+(one?'Nét chỉ giữ khi đang mở phiếu. ':hasSave?'Đã lưu trên trình duyệt này. ':'Chỉ giữ khi đang mở trang. ')+(mode==='move'?'Chọn bút để đánh dấu.':'Dùng nút Xem để cuộn trên hình.');
 }
 function keep(path,full=false){
  tapes[cur.id]=path.slice();
  if(!one)try{
   const k='hk262:banve:1:'+cur.id;window.HK262Luu.write(k,path.length?path:null);hasSave=true;
   try{sessionStorage.removeItem(k)}catch{}
  }catch{hasSave=false}
  msg(full)
 }
 function write(modeName,focus=false){
  mode=modeName;
  inputs.forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.pen===mode)));
  can.set(mode);if(focus&&mode!=='move')paper.focus({preventScroll:true});msg()
 }
 const opacity=v=>{
   $('opacity').value=String(v);$('mucdo').textContent=v+'%';
   let orig=$('khunghinh').querySelector('.stage>svg');orig.style.opacity=v/100;
   if(+v===0){orig.setAttribute('aria-hidden','true');$('khunghinh').querySelector('details').open=false}
   else orig.removeAttribute('aria-hidden')
 };
 function tool(typ){
  if(typ==='blank'){opacity(0);write('draw',true);$('goiy').open=false}
  if(typ==='compare'){opacity(40);write('move')}
  if(typ==='full'){opacity(100);write('move')}
 }
 function list(){
  if(one)return;
  let q=str($('tim').value).trim().split(/\s+/),f=$('nhom').value;
  stack=items.filter(x=>{let v=str([x.t,x.id.replaceAll('-',' '),x.k,x.c,x.s,x.p,x.r,x.g,x.v[1],x.kw||''].join(' '));return (!f||x.k===f||x.c===f)&&q.every(k=>v.includes(k))});
  let last='',out='';
  for(let x of stack){
   if(x.k!==last){last=x.k;out+='<h3>'+esc(x.k)+'</h3>'}
   out+='<a href="#'+x.id+'" '+(cur===x?'aria-current="page"':'')+'><small>'+String(items.indexOf(x)+1).padStart(2,'0')+'</small>'+esc(x.t)+'</a>';
  }
  $('danhsach').innerHTML=out||'<p>Không có hình khớp.</p><button id="reset" type="button">Xóa bộ lọc</button>';
  $('soluong').textContent=stack.length+' / '+items.length+' hình';
  const i=stack.indexOf(cur);
  $('vithu').textContent=i<0?'Ngoài bộ lọc':(i+1)+' / '+stack.length;
  $('truoc').disabled=i<=0;$('sau').disabled=i+1>=stack.length;
  if($('reset'))$('reset').onclick=()=>{$('tim').value='';$('nhom').value='';list();$('tim').focus()};
 }
 function view(advance=false){
  let old=cur,x=items.find(o=>o.id===location.hash.slice(1))||cur||items[0];
  if(!one&&location.hash&&!items.some(o=>o.id===location.hash.slice(1))&&cur)return;
  if(can){can.commit();tapes[cur.id]=can.path.slice();can.dispose()}
  cur=x;
  document.title=x.t+(one?' · Tự học':' · Bàn vẽ HK262');
  $('ten').textContent=x.t;$('tag').textContent=x.k+'  /  '+x.c+' · '+x.s;
  $('de').textContent=x.p;$('mach').textContent=x.g;
  $('loigiai').textContent=x.r;$('goiy').open=false;
  if(!one){
   $('decal').src='../web-assets/nhan/'+x.c+'.svg';
   $('baihoc').href='../index.html#'+x.c+'/'+x.s;$('baihoc').textContent='Đọc tiểu mục '+x.s+' →';
   $('luyen').href='../index.html#nguoc/'+x.c+'/all/'+x.s+'/tat-ca/all';$('luyen').textContent='Ôn câu hỏi mục '+x.s+' →';
   let cmp=CAPMAU.find(pair=>pair[0]===x.id||pair[1]===x.id);
   $('doc-cap').href='so-hinh.html'+(cmp?'#'+cmp[0]+'/'+cmp[1]:'');
   $('doc-cap').textContent=cmp?'Đọc hai hình · '+cmp[2]+' →':'Đọc hai hình →';
   $('phim').hidden=!x.m;
   if(x.m){
    const tn=x.m.startsWith('tn');
    $('phim').textContent=tn?'Mở thí nghiệm '+Number(x.m.slice(2))+' →':'Xem mô hình cùng chương →';
    $('phim').href=tn?'../mo-phong/'+(x.c==='CH2111'?'hoa-huu-co':'vat-ly')+'/index.html#'+x.m.slice(2):'../mo-phong/hinh-dong/index.html#'+x.c+'-'+x.m
   }
   list();
  }
  const box=$('khunghinh');box.innerHTML=mkVisual(x.v);box.classList.remove('zoom');
  $('zoom').setAttribute('aria-pressed','false');$('zoom').textContent='Phóng to';
  let orig=box.querySelector('.mk-pic>svg'),host=orig.parentNode,stage=document.createElement('div');
  let [, ,width,height]=orig.getAttribute('viewBox').trim().split(/\s+/).map(Number);
  w=width;h=height;
  stage.className='stage';stage.style.setProperty('--ar',w+' / '+h);
  stage.style.setProperty('--szer',Math.min(735,Math.max(400,w*1.48),560*w/h)+'px');
  stage.style.setProperty('--lon',Math.max(630,w*1.9)+'px');
  host.appendChild(stage);stage.appendChild(orig);host.tabIndex=0;host.setAttribute('aria-label','Vùng xem và cuộn hình');
  paper=document.createElementNS('http://www.w3.org/2000/svg','svg');paper.id='giay';paper.setAttribute('viewBox','0 0 '+(2*w)+' '+(2*h));
  paper.setAttribute('role','application');
  stage.appendChild(paper);
  can=new NetVe({board:paper,w:2*w,h:2*h,stroke:$('mau').value,updated:keep});
  let seen=tapes[x.id];
  if(!one&&!seen)try{
   const k='hk262:banve:1:'+x.id;
   seen=window.HK262Luu.read(k);
   if(seen==null){
    seen=JSON.parse(sessionStorage.getItem(k)||'[]');
    if(seen?.length&&window.HK262Luu.valid(k,seen)){window.HK262Luu.write(k,seen);sessionStorage.removeItem(k)}
   }
   hasSave=true;
  }catch{hasSave=false}
  can.load(seen);write('move');opacity(100);
  if(!one){
   let link=$('danhsach').querySelector('[aria-current]');
   if(link&&!window.matchMedia('(max-width:49rem)').matches){let pane=$('dau-muc'),r=link.getBoundingClientRect(),a=pane.getBoundingClientRect();if(r.bottom>a.bottom||r.top<a.top)pane.scrollTop+=r.top-a.top-Math.min(230,a.height*.4)}
   if(window.matchMedia('(max-width:49rem)').matches)$('muc').open=false;
  }
  if(advance&&old){$('ban').focus({preventScroll:true});$('ban').scrollIntoView({block:'start'})}
 }
 function exportPic(){
  can.commit();
  let clone=$('khunghinh').querySelector('.stage>svg').cloneNode(true);
  const op=Number($('opacity').value)/100;
  clone.removeAttribute('aria-hidden');clone.removeAttribute('style');
  clone.setAttribute('x','0');clone.setAttribute('y','0');clone.setAttribute('width',w);clone.setAttribute('height',h);
  let alt=op?cur.v[1]:'Bản tự vẽ · '+cur.t;
  let inner=op?'<g opacity="'+op+'">'+new XMLSerializer().serializeToString(clone)+'</g>':'';
  let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+(2*w)+'" height="'+(2*h)+'"><title>'+esc(cur.t)+'</title><desc>'+esc(alt)+'</desc><rect width="100%" height="100%" fill="#fffefa"/>'+inner+'<g transform="scale(.5)">'+NetVe.render(can.path)+'</g></svg>';
  save('image/svg+xml',s,cur.id+(can.path.length?'-tu-ve':'')+'.svg')
 }
 inputs.forEach(btn=>{btn.onclick=()=>write(btn.dataset.pen,true)});
 $('tudung').onclick=()=>tool('blank');$('hien').onclick=()=>tool('full');$('sanh').onclick=()=>tool('compare');
 $('opacity').oninput=e=>opacity(Number(e.target.value));$('mau').oninput=e=>can.color=e.target.value;
 $('lui').onclick=()=>can.undo();$('tien').onclick=()=>can.undo(true);$('xoa').onclick=()=>{can.commit();can.clear()};
 $('zoom').onclick=()=>{let yes=$('khunghinh').classList.toggle('zoom');$('zoom').textContent=yes?'Thu nhỏ':'Phóng to';$('zoom').setAttribute('aria-pressed',String(yes))};
 $('in').onclick=()=>window.print();$('luu').onclick=exportPic;
 if(!one){
  const mobile=matchMedia('(max-width:49rem)');
  $('muc').open=!mobile.matches;
  mobile.addEventListener('change',e=>$('muc').open=!e.matches);
  const courses={CH3359:'Công nghệ lên men',CH3469:'Công nghệ gen',CH3399:'Sản xuất vaccine',CH2111:'Thí nghiệm Hóa hữu cơ',PH1007:'Thí nghiệm Vật lý',IM1023:'Quản lý sản xuất',SP1035:'CNXH khoa học',SP1007:'Pháp luật Việt Nam'};
  for(const [key,name] of [['c','Môn học'],['k','Chủ đề']]){
   const block=document.createElement('optgroup');block.label=name;
   for(const k of new Set(items.map(x=>x[key])))block.append(new Option(courses[k]||k,k));
   $('nhom').append(block)
  }
  $('tim').addEventListener('input',list);$('nhom').addEventListener('change',()=>{
   list();if(stack.length&&!stack.includes(cur))location.hash=stack[0].id
  });
  $('danhsach').addEventListener('click',e=>{if(e.target.closest('a')?.getAttribute('href')==='#'+cur.id){e.preventDefault();view(true)}});
  for(let [id,d] of [['truoc',-1],['sau',1]])$(id).onclick=()=>{let x=stack[stack.indexOf(cur)+d];if(x)location.hash=x.id};
  window.addEventListener('hashchange',()=>view(true));
  $('phieu').onclick=()=>save('text/html',phieuRieng(cur),cur.id+'-tu-hoc.html');
 }
 view()
}
khoVe(MAU);

function phieuRieng(cur){
 const root=document.getElementById('chinh').cloneNode(true);
 root.querySelectorAll('.contents,.around,#decal,#baihoc,#phim,#phieu,.help a,.help section:nth-child(2) .note').forEach(n=>n.remove());
 root.querySelector('#khunghinh').replaceChildren();
 root.querySelector('#loigiai').textContent='';
 root.querySelector('#goiy').open=false;
 root.querySelector('#mau').setAttribute('value','#b22324');
 const css=`
 :root{--ink:#362a24;--tint:#f8eada;--accent:#804322;--line:#d6beae;--paper:#fff5eb;--muted:#684d42;font:16px/1.55 'Segoe UI',system-ui,sans-serif;color:var(--ink);background:var(--paper)}
 *{box-sizing:border-box;min-width:0}main{width:min(100%,50rem);margin:auto;padding:1rem}
 article{display:block}h1,h2,.ask{font-family:Cambria,serif}h1{font-size:2.1rem;margin:.35rem 0}h2{margin-bottom:0}p{margin:.55rem auto}.ask{font-size:1.28rem}.eyebrow,.note{color:var(--muted);font-size:.93rem}
 button,input,.picker{font:inherit;accent-color:var(--accent);cursor:pointer}button,.picker{background:#fffaf5;border:1px solid var(--line);color:var(--accent);border-radius:.4rem;padding:.36rem .68rem}button[aria-pressed=true]{background:var(--ink);color:white}button:disabled{opacity:.5;cursor:auto}.level,.pen-tools,.picker{display:flex;align-items:center;gap:.46rem;flex-wrap:wrap;margin:.58rem 0}.level input{flex:1;max-width:20rem}.picker{margin:0}.picker input{width:2.2rem;max-height:1.5rem}details{margin:.45rem 0}summary{cursor:pointer;color:var(--accent);font-weight:600}
 figure{margin:.75rem 0}figcaption{margin-bottom:.6rem}.mk-pic,.mk-gridbox{width:100%;overflow:auto}.mk-pic{background:#fffefa;border:1px solid var(--line);border-radius:.48rem}.stage{position:relative;margin:auto;width:min(100%,var(--szer));aspect-ratio:var(--ar)}.stage svg{position:absolute;inset:0;width:100%!important;height:100%;display:block}.zoom .stage{width:max(100%,var(--lon))}table{border-collapse:collapse;width:100%}td,th{text-align:center;padding:.35rem .7rem;border:1px solid var(--line)}th{background:var(--tint)}#goiy{padding:1rem;background:var(--tint)}
 @media print{.level,.pen-tools,#trangthai,.help section:not(:first-child),.mk-alt{display:none}#khunghinh .stage{width:min(100%,var(--szer))!important}.mk-pic{overflow:visible}body{background:white}}`;
 const js=[esc.toString(),NetVe.toString(),mkVisual.toString(),khoVe.toString(),'khoVe(['+JSON.stringify(cur).replaceAll('<','\\u003c')+'],true)'].join('\n');
 return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(cur.t)+' · HK262</title><style>'+css+'</style></head><body>'+root.outerHTML+'<script>'+js.replace(/<\/script/gi,'<\\/script')+'<\/script></body></html>';
}
