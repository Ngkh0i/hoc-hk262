'use strict';
function hasUpdates(c){return sections[c].some(s=>s.more)}
function matchesPack(p,t){return t.ids?t.ids===p.order.join('|'):!hasUpdates(p.c)}
function priorRound(c,r=state.recent?.[c]){
 if(!r||!Array.isArray(r.items)||!r.items.every(h=>Object.hasOwn(allq,h[0])))return null;
 if(r.pack&&!fixedPacks(c).some(p=>p.key===r.pack&&p.order.length===r.items.length&&p.order.every((id,j)=>r.items[j][0]===id)))return null;
 return r
}
function cleanRound(r){
 if(!r||!codes.includes(r.c)||!Object.hasOwn(modes,r.mode)||r.ended||!Array.isArray(r.order)||!r.order.length||!r.order[r.i]||!r.picks||!r.pairs||!Array.isArray(r.history))return null;
 const valid=id=>typeof id==='string'&&id.startsWith(r.c+'-')&&Object.hasOwn(allq,id);
 if(!r.order.every(valid)||!r.history.every(h=>valid(h.id)&&isAnswer(h.ans))||r.mode==='loop'&&(!Array.isArray(r.ids)||!r.ids.every(valid)))return null;
 if(r.pack&&!fixedPacks(r.c).some(p=>p.key===r.pack&&p.order.join('|')===r.order.join('|')))return null;
 if(!r.rev&&r.c==='CH3359')return null;
 return r
}
function isAnswer(ans){return Number.isInteger(ans)&&ans>=-1&&ans<4}
function totals(r){return {n:r.history.length+(r.oldN||0),ok:r.history.reduce((a,h)=>a+Number(h.ok),r.oldOK||0)}}
function process(q,ans,slot=run.i){
 let st=state.q[q.id]||{},ok=ans===0,row={id:q.id,ans,ok};
 let now=Date.now(),passed=st.ok&&st.at&&new Date(st.at).toDateString()===new Date(now).toDateString();
 let streak=ok?Math.min(5,Math.max(1,(st.streak||0)+Number(!passed))):0;
 state.q[q.id]={...st,n:(st.n||0)+1,at:now,ok,ans,streak,due:now+[0,1,3,7,14,30][streak]*days};
 const order=run.pairs?.[slot];
 if(Array.isArray(order))row.order=order.slice();
 run.history.push(row);
 if(run.mode==='loop'&&run.history.length>1200){
  const oldest=run.history.splice(0,400);
  run.oldN=(run.oldN||0)+400;run.oldOK=(run.oldOK||0)+oldest.filter(x=>x.ok).length;
  run.oldMiss=[...new Set([...(run.oldMiss||[]),...oldest.filter(x=>!x.ok).map(x=>x.id)])]
 }
 if(run.mode!=='exam')save();return row
}
function refs(c,q){
 return [q.s,q.other].filter(Boolean).map(s=>link(c+'/'+s,'↗ '+s+' '+esc(maps[c][s].title))).join(' · ')
}
// Chỉ hiện sau khi trả lời. Dùng đúng thứ tự của lượt học, kể cả khi một mã lặp lại.
function nhPermutation(order){
 return Array.isArray(order)&&order.length===4&&[0,1,2,3].every(k=>order.includes(k))
}
function nhLoadOrder(r){
 const s=r.pairsText;
 if(r.pack||typeof s!=='string'||!s||s.length!==4*r.items.length)return;
 const rows=[];
 for(let i=0;i<s.length;i+=4){
  const raw=s.slice(i,i+4);
  if(raw==='....'){rows.push(undefined);continue}
  if(!/^[0-3]{4}$/.test(raw))return;
  const xs=Array.from(raw,Number);if(!nhPermutation(xs))return;
  rows.push(xs)
 }
 return rows
}
function nhWhy(q,ans,order){
 const why=q.detail||q.phanTich;
 if(!Array.isArray(why)||why.length!==4||!why.every(t=>typeof t==='string'&&t.trim()))return '';
 const real=nhPermutation(order);
 const list=(real?order:[0,1,2,3]).map((k,j)=>{
  const tag=k===0?(ans===0?'Đúng · Bạn chọn':'Đúng'):k===ans?'Bạn chọn':'';
  const lead=real?'<span class="nh-letter">'+'ABCD'[j]+'</span>':'';
  return '<li class="'+(k===0?'nh-pass':k===ans?'nh-pick':'')+'">'+lead+'<div><strong>'+prose(q.a[k])+'</strong>'+(tag?'<b>'+tag+'</b>':'')+'<p>'+prose(why[k])+'</p></div></li>'
 }).join('');
 return '<details class="nh-why"><summary>So sánh bốn lựa chọn</summary><ol>'+list+'</ol></details>'
}
function reason(q,ans){
 const id=q.id.split('-')[0],giaithich=q.detail||q.phanTich,hint=ans>0&&giaithich?.[ans]?'<p><b>Phương án bạn chọn</b> · '+esc(giaithich[ans])+'</p>':'';
 return '<p><b>'+(ans===0?'Đúng. ':ans===-1?'Chưa chọn. ':'Chưa đúng. ')+'</b>'+str(q.exp)+'</p>'+hint+'<div class="mini">'+refs(id,q)+'</div>'
}
function clocktick(){
 if(!el('clock')||!run?.deadline)return;
 let sec=Math.ceil((run.deadline-Date.now())/1000);
 if(sec<=0){finish(true);return}
 el('clock').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
 el('clock').classList.toggle('warn',sec<=300)
}
function examNav(r){
 let n=r.order.length,empty=r.order.filter((_,i)=>r.picks[i]==null).length,flags=r.order.filter(id=>state.q[id]?.star).length;
 return '<details class="examnav noprint"><summary>Phiếu trả lời · '+empty+' câu trống · '+flags+' đã đánh dấu</summary><div class="navlist">'+r.order.map((id,i)=>btn('gotoq',(i+1)+(state.q[id]?.star?' ★':''),'go-q '+(r.picks[i]!=null?'done':'')+(r.i===i?' current':''),'data-i="'+i+'" aria-label="Câu '+(i+1)+(r.picks[i]!=null?', đã chọn':', còn trống')+(state.q[id]?.star?', đã đánh dấu':'')+'"')).join('')+'</div><p class="mini">Ô có nền là câu đã chọn. Viền đậm là câu hiện tại. Dấu ★ là câu bạn muốn xem lại.</p></details>'
}
function quiz(){
 clearInterval(timer);
 if(!run||!DATA[run.c]||!allq[run.order[run.i]])return home();
 if(run.ended)return results(run);
 if(run.deadline&&Date.now()>=run.deadline)return finish(true);
 let {c,i,order,mode,round}=run,exam=mode==='exam',id=order[i],q=allq[id],n=order.length,ans=run.picks[i],checked=!exam&&ans!=null;
 let os=run.pairs[i]??=shuffle([0,1,2,3]);setRun(run);
 let actions=exam?'<div class="row examcontrols">'+btn('prev','← Trước','simple',i===0?'disabled':'')+'<label>Đến câu <select id="goto">'+order.map((_,k)=>option(k,(k+1)+(run.picks[k]!=null?' ✓':'')+(state.q[order[k]]?.star?' ★':''),i)).join('')+'</select></label>'+(i<n-1?btn('next','Tiếp →','btn'):btn('submit','Nộp bài','btn'))+'</div>':(checked?'<div class="answer" role="status">'+reason(q,ans)+'</div>'+nhWhy(q,ans,os)+btn('next',i===n-1&&mode!=='loop'?'Xem kết quả':'Câu tiếp →','btn'):'<span class="mini">Chọn một đáp án · Phím 1–4</span>');
 let st=state.q[id],t=totals(run),pack=run.pack?fixedPacks(c).find(p=>p.key===run.pack):null,picked=Object.keys(run.picks).length;
 let heading=pack?pack.title:modes[mode],info=exam?picked+' đã chọn':t.ok+' đúng / '+t.n+' đã làm';
 let notice=mode==='loop'?' · Vòng '+round:'';
 const here=!pack&&run.scope&&run.scope!=='all'&&(!run.scope.includes('.')||maps[c][run.scope])?scopeLabel(c,run.scope):'';
 display('<div class="study-quiz"><div class="row runhead"><div><h1>'+c+' · '+esc(heading)+'</h1>'+(here?'<p class="mini">'+esc(here)+'</p>':'')+'</div>'+link(pack?'thi/'+c+'/'+pack.key:'luyen/'+c,exam&&run.deadline?'Rời bài · giờ vẫn chạy':'Tạm dừng')+'</div>'+
 '<div class="qbox"><div class="row quizstrip">'+tag('Câu '+(i+1)+' / '+n+notice+' · '+q.kind)+'<div class="flex"><b class="mini">'+info+'</b>'+(exam&&run.deadline?'<b id="clock" role="timer"></b>':'')+'</div></div>'+bar(exam?picked:i+(ans!=null?1:0),n)+(exam?examNav(run):'')+
 stem(q)+'<div class="question">'+str(q.q)+'</div>'+os.map((k,j)=>'<button type="button" data-act="pick" data-k="'+k+'" class="option '+(checked?(k===0?'right':k===ans?'wrong':''):k===ans?'pick':'')+'" '+(checked?'disabled':'')+' aria-pressed="'+(k===ans)+'"><span>'+'ABCD'[j]+'</span><span>'+(checked&&k===0?'✓ ':checked&&k===ans?'✗ ':'')+esc(q.a[k])+'</span></button>').join('')+actions+'</div>'+
 '<div class="row"><div class="flex">'+btn('star',st?.star?'★ Đã đánh dấu':'☆ Còn phân vân','simple','aria-pressed="'+!!st?.star+'"')+(exam&&ans!=null?btn('unpick','Bỏ lựa chọn'):'')+(exam?btn('nextblank','Câu trống tiếp','simple',picked===n?'disabled':''):'')+'</div>'+btn(exam?'submit':'finish',exam?'Nộp bài sớm':'Kết thúc và xem lại')+'</div><div id="confirm" role="status"></div></div>',c+' · Câu '+(i+1));
 nhWakeQuiz(run);
 if(exam){el('goto').onchange=e=>{run.i=+e.target.value;quiz()};if(run.deadline){timer=setInterval(clocktick,500);clocktick()}}
}
function pick(k){
 if(!run||run.ended||run.mode!=='exam'&&run.picks[run.i]!=null)return;
 if(run.deadline&&Date.now()>=run.deadline)return finish(true);
 run.picks[run.i]=k;
 if(run.mode!=='exam')process(allq[run.order[run.i]],k);
 quiz();let reveal=main.querySelector('.answer');
 if(reveal){let dest=main.querySelector('[data-act="next"]');(dest||reveal).scrollIntoView({block:'nearest'});if(reveal.getBoundingClientRect().top<0)reveal.scrollIntoView({block:'start'})}
 else if(el('goto')){main.querySelector('.examcontrols').scrollIntoView({block:'nearest'})}
}
function next(){
 if(!run||run.ended)return;
 if(run.i+1===run.order.length){
  if(run.mode!=='loop')return finish();
  run.order=mixIds(run.ids,run.ids.length,Math.random,false,run.order.at(-1));
  run.round++;run.i=0;run.pairs={};run.picks={};
 }else run.i++;
 quiz()
}
function quizEvent(b){
 if(!run||run.ended||!b||location.hash!=='#phien')return;
 let {act,i,k}=b.dataset;
 if(run.deadline&&Date.now()>=run.deadline)return finish(true);
 if(act==='pick')return pick(+k);
 if(act==='next')return next();
 if(act==='prev'&&run.i>0){run.i--;return quiz()}
 if(act==='finish')return finish();
 if(act==='submit'){el('confirm').innerHTML='<div class="note">Còn '+(run.order.length-Object.keys(run.picks).length)+' câu chưa chọn. Câu bỏ trống tính sai. '+btn('finish','Xác nhận nộp','btn')+' '+btn('cancel','Làm tiếp')+'</div>';el('confirm').scrollIntoView({block:'nearest'});return}
 if(act==='cancel'){el('confirm').innerHTML='';return}
 if(act==='star'){let st=state.q[run.order[run.i]]??={};st.star=!st.star;st.starAt=Date.now();save();b.textContent=st.star?'★ Đã đánh dấu':'☆ Còn phân vân';b.setAttribute('aria-pressed',String(st.star));if(run.mode==='exam'){
  let old=main.querySelector('.examnav'),open=old.open;old.outerHTML=examNav(run);main.querySelector('.examnav').open=open;
  el('goto').options[run.i].textContent=(run.i+1)+(run.picks[run.i]!=null?' ✓':'')+(st.star?' ★':'')
 }return}
 if(act==='gotoq'){run.i=+i;return quiz()}
 if(act==='unpick'){delete run.picks[run.i];return quiz()}
 if(act==='nextblank'){let n=run.order.length;for(let j=1;j<=n;j++){let index=(run.i+j)%n;if(run.picks[index]==null){run.i=index;return quiz()}}}
}
function replay(c,key){
 if(!key){
  let last=priorRound(c);if(!last)return progress(c);
  const orders=nhLoadOrder(last);
  let history=last.items.map(([id,ans],i)=>({id,ans,ok:ans===0,order:orders?.[i]}));
  run={...last,c,history,ended:true};return results(run)
 }
 let p=fixedPacks(c).find(p=>p.key===key),last=p&&testStatus(p);
 if(!last)return packMenu(c);
 let history=p.order.map((id,j)=>({id,ans:last.answers[j],ok:last.answers[j]===0}));
 run={c,mode:'exam',at:last.at,history,seconds:last.seconds,expired:last.expired,pack:p.key,ended:true};return results(run)
}
function finish(expired=false){
 clearInterval(timer);if(!run||run.ended)return;
 if(run.mode==='exam')run.order.forEach((id,i)=>process(allq[id],run.picks[i]??-1,i));
 const now=Date.now(),r=run,c=r.c,t=totals(r);
 r.ended=true;r.expired=expired;r.at=now;r.seconds=r.started?Math.max(0,Math.round(((expired&&r.deadline?r.deadline:now)-r.started)/1000)):null;
 if(t.n){
  (state.recent??={})[c]={at:now,mode:r.mode,scope:r.scope,round:r.round,expired,pack:r.pack,oldN:r.oldN,oldOK:r.oldOK,oldMiss:r.oldMiss,seconds:r.seconds,items:r.history.map(x=>[x.id,x.ans]),
   pairsText:r.pack?undefined:r.history.map(h=>nhPermutation(h.order)?h.order.join(''):'....').join('')};
  if(r.pack)(state.tests??={})[c+'/'+r.pack]={ids:r.order.join('|'),at:now,answers:r.history.map(x=>x.ans),ok:t.ok,seconds:r.seconds,expired};
  let records=(state.scores??={})[c]??=[];records.push({at:now,n:t.n,ok:t.ok,mode:r.mode,pack:r.pack,seconds:r.seconds,expired});
  if(records.length>32)records.splice(0,records.length-32);
  try{window.history.replaceState(null,'','#ket-qua/'+c+(r.pack?'/'+r.pack:''))}catch{}
 }
 save();saved=null;put(timeKey,null);results(r)
}
function durationText(s){
 if(!Number.isFinite(s))return '';
 return (s>3599?Math.floor(s/3600)+' giờ ':'')+Math.floor((s%3600)/60)+' phút '+s%60+' giây'
}
function chapterPerformance(c,history){
 let stats={};
 for(let h of history){
  let n=lessonNo(allq[h.id].s),e=stats[n]??={ok:0,all:0};e.all++;if(h.ok)e.ok++
 }
 return '<details class="logbox"><summary>Điểm theo chương</summary><p class="mini">Câu liên chương được tính một lần ở mục chính. Mở tên chương để đọc lại.</p>'+Object.entries(stats).map(([k,x])=>'<div class="mapline"><span>'+link(c+'/'+k,k+' · '+esc(DATA[c].ch[k-1].title))+'</span><span>'+x.ok+'/'+x.all+' đúng</span></div>'+bar(x.ok,x.all)).join('')+'</details>'
}
function results(r){
 const c=r.c,{n,ok}=totals(r),miss=r.history.filter(x=>!x.ok),missIds=[...new Set([...(r.oldMiss||[]),...miss.map(x=>x.id)])],by={};
 for(let x of miss){let q=allq[x.id];for(let id of [q.s,q.other].filter(Boolean))by[id]=(by[id]||0)+1}
 let pack=r.pack?fixedPacks(c).find(p=>p.key===r.pack):null,blank=miss.filter(x=>x.ans===-1).length,score=n?ok+' / '+n+' câu đúng':'Chưa làm câu nào';
 let sub=n?'Điểm quy đổi '+(10*ok/n).toFixed(2).replace('.',',')+'/10 · '+(n-ok)+' câu sai hoặc bỏ trống.'+(blank?' Có '+blank+' câu trống.':''):'';
 let body='<div class="center">'+crumb(c)+hero(c+' · '+(pack?esc(pack.title):modes[r.mode]),score,sub)+(r.expired?'<p class="warn">Đã hết giờ, hệ thống chấm các lựa chọn lưu trước hạn.</p>':'')+
 '<p class="mini">'+(r.at?new Date(r.at).toLocaleString('vi-VN'):'')+(r.seconds!=null?' · Thời gian từ lúc bắt đầu, kể cả khi rời trang · '+durationText(r.seconds):'')+'</p>'+
 afterPractice(r)+'<div class="flex">'+(missIds.length?btn('retry','Luyện lại lỗi của phiên này','btn','id="miss-only"'):'')+(pack?link('thi/'+c+'/'+r.pack,'Xem đề','simple'):'')+link('tap/'+c,'Tạo phiên khác','simple')+link('tien-do/'+c,'Tiến độ')+btn('print','In kết quả')+'</div><div id="new-run" role="status"></div>'+
 (r.oldN?'<div class="note">Điểm tính cả '+n+' lượt. Vô tận lưu lời giải chi tiết và thống kê chương của '+r.history.length+' lượt gần nhất, cùng danh sách mã câu từng sai trong cả phiên.</div>':'')+
 (miss.length?'<div class="note"><h3>Đọc lại trước khi làm tiếp</h3>'+Object.keys(by).sort((a,b)=>by[b]-by[a]).slice(0,5).map(id=>'<div>'+link(c+'/'+id,id+' · '+esc(maps[c][id].title))+' ('+by[id]+')</div>').join('')+'</div>':'')+(r.history.length?chapterPerformance(c,r.history):'')+
 (r.history.length?'<div class="filter noprint"><label>Lời giải <select id="review-filter">'+[['all','Tất cả'],['miss','Sai hoặc trống'],['blank','Bỏ trống'],['star','Đã đánh dấu']].map(x=>option(...x)).join('')+'</select></label><span class="mini" id="review-num" aria-live="polite"></span></div>':'')+'<div id="review-list"></div></div>';
 display(body,'Kết quả '+c);
 if(missIds.length)el('miss-only').onclick=()=>beforeRun(()=>launch({c,mode:'learn',ids:missIds,scope:r.scope||'all',minutes:0,count:missIds.length},mixIds(missIds)));
 if(!r.history.length)return;
 function filter(){
  let f=el('review-filter').value,num=0;
  el('review-list').innerHTML=r.history.map(({id,ans,ok},j)=>{
   if(f==='miss'&&ok||f==='blank'&&ans!==-1||f==='star'&&!state.q[id]?.star)return '';
   num++;let q=allq[id];
   return '<details class="reviewitem" '+(!ok?'open':'')+'><summary class="'+(ok?'rightword':'warn')+'">'+(ok?'✓ ':ans===-1?'○ ':'✗ ')+(j+1+(r.oldN||0))+'. '+str(q.q)+'</summary>'+stem(q)+(ans>0?'<p>Bạn chọn · '+esc(q.a[ans])+'</p>':'')+'<p><b>Đáp án · '+(pack?'ABCD'[pack.pairs[j].indexOf(0)]+'. ':'')+esc(q.a[0])+'</b></p>'+reason(q,ans)+nhWhy(q,ans,r.history[j].order||pack?.pairs[j])+'</details>'
  }).join('');
  el('review-num').textContent=num+' câu'
 }
 el('review-filter').onchange=filter;filter();nhWakeResults(r,filter)
}
function mergePractice(x){
 function validDate(v){return Number.isSafeInteger(v)&&v>0&&v<8.64e15}
 function elapsed(v){return Number.isFinite(v)&&v>=0?v:null}
 for(let c of codes){
  for(let p of fixedPacks(c)){
   let k=c+'/'+p.key,t=x.tests?.[k];
   if(!validDate(t?.at)||!matchesPack(p,t)||!Array.isArray(t.answers)||t.answers.length!==p.n||!t.answers.every(isAnswer)||t.at<=(state.tests?.[k]?.at||0))continue;
   (state.tests??={})[k]={ids:p.order.join('|'),at:t.at,answers:t.answers,seconds:elapsed(t.seconds),ok:t.answers.filter(a=>a===0).length,expired:!!t.expired}
  }
  let log=x.scores?.[c];
  let known=Object.fromEntries(fixedPacks(c).map(p=>[p.key,p]));
  if(Array.isArray(log)){
   let all=(state.scores??={})[c]??=[];
   for(let v of log){
    if(!validDate(v?.at)||!Object.hasOwn(modes,v.mode)||!Number.isSafeInteger(v.n)||!Number.isSafeInteger(v.ok)||v.ok<0||v.ok>v.n||v.n<1||all.some(u=>u.at===v.at))continue;
    all.push({at:v.at,n:v.n,ok:v.ok,mode:v.mode,pack:Object.hasOwn(known,v.pack)?v.pack:undefined,expired:!!v.expired,seconds:elapsed(v.seconds)})
   }
   state.scores[c]=all.sort((a,b)=>a.at-b.at).slice(-32)
  }
  let recent=x.recent?.[c];
  if(!validDate(recent?.at)||!Object.hasOwn(modes,recent.mode)||!Array.isArray(recent.items)||recent.items.length>1200||recent.at<=(state.recent?.[c]?.at||0))continue;
  let valid=id=>typeof id==='string'&&id.startsWith(c+'-')&&Object.hasOwn(allq,id);
  if(!recent.items.every(h=>Array.isArray(h)&&valid(h[0])&&isAnswer(h[1])))continue;
  let pack=known[recent.pack];
  if(recent.pack&&(!Object.hasOwn(known,recent.pack)||pack.order.length!==recent.items.length||pack.order.some((id,i)=>id!==recent.items[i][0])))continue;
  const oldN=Number.isSafeInteger(recent.oldN)&&recent.oldN>0?recent.oldN:0;
  (state.recent??={})[c]={at:recent.at,items:recent.items.map(([id,ans])=>[id,ans]),pairsText:nhLoadOrder(recent)?recent.pairsText:undefined,mode:recent.mode,seconds:elapsed(recent.seconds),pack:pack?.key,expired:!!recent.expired,oldN,oldOK:Number.isSafeInteger(recent.oldOK)&&recent.oldOK>=0&&recent.oldOK<=oldN?recent.oldOK:0,oldMiss:Array.isArray(recent.oldMiss)?recent.oldMiss.filter(valid).slice(0,600):[]}
 }
}
function scoreHistory(c){
 let a=(state.scores?.[c]||[]).slice(-10).reverse();
 if(!a.length)return '';
 return '<details class="logbox"><summary>Nhật ký trắc nghiệm · '+a.length+' phiên gần đây</summary>'+deepTable({title:'Nhật ký làm bài',tab:[['Ngày','Chế độ','Đúng','Điểm /10'],...a.map(x=>[new Date(x.at).toLocaleDateString('vi-VN'),x.pack?fixedPacks(c).find(p=>p.key===x.pack)?.title:modes[x.mode],x.ok+'/'+x.n,paperPts(10*x.ok/x.n)])]})+'</details>'
}
