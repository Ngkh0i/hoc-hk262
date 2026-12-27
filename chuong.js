'use strict';
function chapterExtension(c,n){return CHUYENDE[c]?.find(k=>k.n===n)}
function courseNewPaths(c){return typeof mockPaths==='function'?mockPaths(c):''}
function chapterExtras(c,n,position){return (typeof scenesLink==='function'?scenesLink(c,n,position):'')+(typeof mockLink==='function'?mockLink(c,n,position):'')}
function subjectStamp(c,small=false){return typeof veTem==='function'?veTem(c,small):icon(c)}
function stampControl(){return '<label class="display-style">Trang trí <select data-sticker aria-label="Trang trí sổ tay">'+[['so','Sổ học'],['muc','Mực nét'],['giay','Tối giản']].map(x=>option(...x,load('hk262:style')||'so')).join('')+'</select></label>'}
function applyStyle(){if(!document.documentElement)return;document.documentElement.dataset.trangtri=load('hk262:style')||'so'}
document.addEventListener('change',e=>{if(e.target.matches('[data-sticker]')){put('hk262:style',e.target.value);applyStyle()}});
function recallChapter(c,ch,more){
 const p=c+'/'+ch.n;
 return '<section class="shelf" id="on-chuong"><p class="tag">Cuối chương '+ch.n+'</p><h2>Tự ôn cả chương</h2><p>Đóng bài đọc và thử giải thích bằng lời của bạn. Khi gặp câu chưa chắc, xem lại ví dụ, chỉ ra chỗ sai rồi thử với dữ kiện khác.</p>'+recallMeter(c,ch.n)+'<div class="actions noprint">'+(typeof recallPage==='function'?link('nho/'+p,'Ôn trí nhớ','btn'):'')+link('tap/'+p,'Trắc nghiệm','simple')+link('viet/'+p,'Tự luận','simple')+link('doi-hinh/'+p,'Đối chiếu hình','simple')+'</div>'+chapterExtras(c,ch.n,'after')+'</section>'
}
function extensionBody(c,ch,b){
 return '<section class="shelf chapter-advance" id="nang-cao"><p class="tag">Nâng cao · Liên chương</p><h2>'+esc(b.title)+'</h2><p>'+prose(b.story)+'</p><p class="cross-links">Kết nối '+b.links.map(s=>link(c+'/'+s,esc(s+' '+maps[c][s].title))).join(' · ')+'</p>'+b.steps.map(([name,q,a,k],i)=>'<article class="case-phase"><h3>'+(i+1)+'. '+esc(name)+'</h3><p>'+prose(q)+'</p><details><summary>Phân tích tình huống</summary><p>'+prose(a)+'</p><p class="under"><b>Tự kiểm</b> · '+prose(k)+'</p></details></article>').join('')+'<p class="close-case">'+prose(b.close)+'</p><p class="noprint">'+link('nho/'+c+'/'+ch.n+'/adv','Tự giải lại '+b.steps.length+' bước','btn')+'</p></section>'
}
function importRecall(x){
 state.recall??={};
 for(const [id,o] of Object.entries(x.recall||{})){
  if(/^[A-Z]{2}\d{4}\/\d+\.\d+\/[a-z]+\d*$/.test(id)&&Number.isSafeInteger(o?.at)&&Number.isSafeInteger(o?.next)&&Number.isSafeInteger(o?.n)&&[0,1,2,3,4].includes(o?.level)&&(!state.recall[id]||state.recall[id].at<o.at))state.recall[id]={at:o.at,next:o.next,n:o.n,level:o.level}
 }
}
function chapterCards(c,ch){
 const cards=[],more=chapterExtension(c,ch.n);
 for(const [idx,t]of ch.sections.entries()){
  const add=(tag,kind,q,a,what=null)=>cards.push({id:c+'/'+t.id+'/'+tag,s:t.id,kind,q,a,what});
  t.rows.forEach(([word,def,ex,wrong,right],i)=>{
   add('term'+i,'Giải thích',word+' được hiểu thế nào? Cho một ví dụ.',def+'. '+ex+'.');
   add('fix'+i,'Phản biện','Điều gì chưa ổn với nhận xét “'+wrong+'”?',right+'. '+word+' — '+def+'.')
  });
  if(t.more)add('ask','Tự nhớ',...t.more.ask);
  const example=docThem(c,t);
  if(example)cards.push({id:c+'/'+t.id+'/why',s:t.id,kind:'Vận dụng',q:example.ask[0],a:example.ask[1],example});
  artDeck(c+'/'+t.id).forEach((f,i)=>add('pic'+i,'Đọc hình',f[5],f[6],f));
  if(more)more.recall.filter(r=>r[0]===t.id).forEach(([,q,a],i)=>add('plus'+i,'Liên hệ',q,a))
 }
 if(more)more.steps.forEach(([name,q,a,ck],i)=>{
  cards.push({id:c+'/'+ch.n+'.0/step'+i,s:'adv',kind:'Lập luận liên chương',q,a:a+'\n\n'+ck,story:more.story,title:more.title,step:i+1,past:more.steps.slice(0,i).map(r=>r[1])});
 });
 return cards
}
function recallSummary(c,n){
 const items=(n?[DATA[c].ch[n-1]]:DATA[c].ch).flatMap(ch=>chapterCards(c,ch)),done=items.map(x=>state.recall?.[x.id]).filter(Boolean);
 return {total:items.length,done:done.length,passed:done.filter(x=>x.level>0).length,mature:done.filter(x=>x.level>=2).length,due:done.filter(x=>x.next<=Date.now()).length}
}
function recallMeter(c,n){
 const {total,done,passed,mature,due}=recallSummary(c,n);
 return '<p class="mini">'+link('nho/'+c+'/'+(n||1),'Tự nhớ')+' · Đã thử '+done+'/'+total+' thẻ · Đã nhớ '+passed+' · Nhớ qua hai ngày '+mature+' · Tới hạn '+due+'</p>'
}
function recallPage(c,n,mode){
 let ch=DATA[c].ch[Number(n)-1]||DATA[c].ch[0],p=c+'/'+ch.n,all=chapterCards(c,ch),current=mode||'all';
 state.recall??={};
 let filtered=all.filter(x=>current==='all'||(current==='due'&&state.recall[x.id]&&state.recall[x.id].next<=Date.now())||(current==='fresh'&&!state.recall[x.id])||(current==='pics'&&x.what)||current===x.s);
 const slot=state.recall,order=current==='adv'?filtered:filtered.slice().sort((a,b)=>((slot[a.id]?.next||1)-(slot[b.id]?.next||1))),worth=order.length;
 let i=0,missed=new Set(),book='';
 function paint(){
  const x=order[i],rows=recallSummary(c,ch.n),nav='<div class="row">'+link(p+'/on-chuong','← Cuối chương '+ch.n,'crumb')+link('tien-do/'+c,'Tiến độ')+'</div>';
  const selector='<div class="flex recall-choices"><label>Chương<select id="recallCh">'+DATA[c].ch.map(u=>option(u.n,u.n+'. '+u.title,ch.n)).join('')+'</select></label><label>Ôn theo<select id="recallMd">'+[['all','Cả chương'],['fresh','Chưa thử'],['due','Đến hạn'],['pics','Đọc hình'],...(all.some(u=>u.s==='adv')?[['adv','Tự giải tình huống nâng cao']]:[]),...ch.sections.map(u=>[u.id,u.id+' · '+u.title])].map(v=>option(v[0],v[1],current)).join('')+'</select></label></div>';
  let text=nav+selector+'<div class="row"><p class="tag">Tự nhớ · '+c+'</p><span class="mini">'+(x?'Thẻ '+(i+1):'Đã xem '+i)+' / '+worth+'</span></div>'+bar(i,worth);
  if(x){
    const meta=slot[x.id];
    text+='<article class="memory-task"><p class="mini">'+(x.story?'Bước '+x.step:x.s)+' · '+x.kind+(meta?' · '+meta.n+' lượt tự kiểm':'')+'</p>'+(x.story?'<h2>'+esc(x.title)+'</h2><div class="case-statement">'+prose(x.story)+(x.past.length?'<details><summary>Dữ kiện của các câu trước</summary><ol>'+x.past.map(t=>'<li>'+prose(t)+'</li>').join('')+'</ol></details>':'')+'</div>':'')+(x.example?'<div class="memo-context"><h2>'+esc(x.example.title)+'</h2>'+x.example.pages.map(t=>'<p>'+prose(t)+'</p>').join('')+'</div>':'')+'<h1>'+prose(x.q).replace(/\.\./g,'.')+'</h1>'+
     (x.what?'<div class="recall-pic">'+imgTag(x.what,false,true)+'</div>'+pictureCredit(x.what):'')+
     '<label>Tự trả lời trước khi mở đáp án<textarea id="try-recall" rows="2" placeholder="Viết nháp ở đây hoặc nói thành lời. Nháp sẽ xóa khi chuyển thẻ."></textarea></label>'+
     '<button class="btn" id="openRecall">Xem đáp án</button><div id="reply-recall" class="reply-memo" hidden><p>'+x.a.split('\n\n').map(prose).join('</p><p>').replace(/\.\./g,'.')+'</p><p class="mini">Tự đánh giá độ chính xác và khả năng giải thích. Một lần xem đáp án chưa đủ để tính là đã nhớ.</p><div class="flex"><button id="miss-recall" class="simple">Cần học lại</button><button id="pass-recall" class="btn">Đã tự trả lời đúng</button></div></div></article>'+(x.story?link(p+'/nang-cao','Xem bài nâng cao trong chương'):link(c+'/'+x.s,'Mở lại đoạn '+x.s+' trong chương'))
  }else{
   text+='<h1>'+(worth?'Đã hết lượt ôn':'Không còn thẻ thuộc nhóm này')+'</h1>'+recallMeter(c,ch.n)+'<p>'+ (missed.size?'Có '+missed.size+' thẻ cần tự giải thích lại. Mở nhóm đến hạn để xem chúng.':'Hãy tự giải thích lại sau một ngày để kiểm tra độ nhớ.')+'</p><div class="flex">'+link('nho/'+p+'/due','Đến hạn · '+rows.due,'simple')+link('nho/'+p,'Cả chương','simple')+link('tap/'+p,'Luyện chương','btn')+'</div>'
  }
  display('<div class="center memory-page">'+text+'</div>',c+' · Tự nhớ');el('recallCh').onchange=e=>go('nho/'+c+'/'+e.target.value);el('recallMd').onchange=e=>go('nho/'+p+'/'+e.target.value);
  if(!x)return;
  el('openRecall').onclick=e=>{e.target.hidden=true;el('reply-recall').hidden=false;el('reply-recall').scrollIntoView({block:'nearest'});el('miss-recall').focus({preventScroll:true})};
  function result(pass){
   const now=Date.now(),old=slot[x.id],different=!old||new Date(old.at).toDateString()!==new Date(now).toDateString(),level=!pass?0:Math.min(4,Math.max(1,(old?.level||0)+Number(different)));
   slot[x.id]={at:now,next:now+[0,1,3,7,14][level]*days,level,n:(old?.n||0)+1};
   if(!pass)missed.add(x.id);
   save();i++;paint()
  }
  el('miss-recall').onclick=()=>result(false);el('pass-recall').onclick=()=>result(true)
 }
 paint()
}
function veTem(c,small){
 if(!META[c])return '';
 return '<img class="ink-stamp" width="80" height="80" src="web-assets/nhan/'+c+'.svg" alt="">'+(small?icon(c):'')
}
