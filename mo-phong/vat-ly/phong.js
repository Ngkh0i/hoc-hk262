'use strict';
VL.room=(()=>{
  const {labs,esc,f,compact,clamp,step,numeric,defaults,restrict,ok,sketch}=VL;
  const prefix='hk262:ph1007:ban-do:2:',settingsKey=prefix+'tuy-chon';
  const $=id=>document.getElementById(id),html=(id,body)=>{$(id).innerHTML=body};
  const say=text=>{$('live').textContent=text};
  const num=i=>String(i).padStart(2,'0');
  const bt=(jump,label,cls='quiet')=>`<button type="button" class="${cls}" data-jump="${jump}">${esc(label)}</button>`;
  const url=route=>'../../index.html#'+route;
  const link=(href,label)=>`<a href="${esc(href)}">${esc(label)}</a>`;
  let direct,lab,s,sim,p=0,anim=0,stamp=0,running=false,undo=null,plan=null,calc=null,readDraft=[],readFails=0,recorded=false;
  const sessions={},local={},lastEdit={};
  let origin='',review=-1;
  function sourceSection(id,query){
    const match=/^tu=([1-9]\d?)\.([1-3])$/.exec(query);
    const n=[1,7,9].includes(id)?3:2;
    return match&&Number(match[1])===id+1&&Number(match[2])<=n?match[1]+'.'+match[2]:'';
  }
  let followReadout=false;
  const stampOf=()=>JSON.stringify([sim.row.key,sim.row.cells,s.c]);
  function rememberRead(){
    if(!sim)return;
    s.probe={stamp:stampOf(),entries:readDraft.map(x=>String(x??'').slice(0,32)),saved:recorded};
    if(review>=0)s.probe.review=review;
  }
  function syncRead(){
    const key=stampOf();
    if(key!==s.probe?.stamp)return;
    if(Array.isArray(s.probe.entries))readDraft=s.probe.entries.slice(0,sim.read.length).map(x=>String(x??'').slice(0,32));
    recorded=!sim.issue&&!!s.probe.saved&&s.rows.some(q=>q.key===sim.row.key&&JSON.stringify(q.cells)===JSON.stringify(sim.row.cells));
    if(!recorded&&Number.isInteger(s.probe.review)&&s.rows[s.probe.review]?.key===sim.row.key)review=s.probe.review;
  }
  let storageWorks=true;
  function load(key){
    try {return window.HK262Luu.read(key)||local[key]||{}}
    catch {storageWorks=false;return local[key]||{}}
  }
  function persist(key,value){
    local[key]=value;
    try {window.HK262Luu.write(key,value)}
    catch {storageWorks=false}
  }
  const settings=load(settingsKey);
  const blank=L=>({c:defaults(L),rows:[],pre:null,first:null,post:null,notes:'',answers:[],checked:false,sk:null,p:0});
  const completeRows=(L,st)=>L.goals(st.rows).every(g=>g.done);
  function status(L,st){
    const done=completeRows(L,st);
    const drawn=done&&st.sk&&st.sk.reveal&&L.plan(st.rows).correct(st.sk.marks);
    const computed=done&&st.checked&&L.calc(st.rows).tasks.every((q,i)=>ok(q,st.answers[i]));
    const pre=st.pre!=null,post=st.post===L.post.correct;
    return {pre,done,drawn,computed,post,full:!!(pre&&done&&drawn&&computed&&post)};
  }
  // Sổ tạm chỉ giữ một lần bỏ hoặc thay dòng. Không nhân bản phần ghi chú cá nhân.
  const measurements=st=>JSON.parse(JSON.stringify({rows:st.rows,sk:st.sk,answers:st.answers,checked:st.checked,post:st.post,exercise:st.exercise??null}));
  function hydrate(L,saved){
    try{
      if(!Array.isArray(saved?.rows))return null;
      const restored={...blank(L),...saved};
      restored.c=Object.fromEntries(L.controls.map(c=>[c.key,restrict(c,saved.c?.[c.key])]));
      if(!restored.rows.every(r=>Array.isArray(r.cells)&&r.cells.length===L.columns.length&&r.c&&typeof r.key==='string'))throw Error();
      if(typeof restored.notes!=='string'||!Array.isArray(restored.answers))throw Error();
      restored.p=clamp(Number(restored.p)||0,0,1);
      L.test(restored.c,restored.rows);
      if(completeRows(L,restored)){
        const profile=L.plan(restored.rows);
        if(restored.sk?.marks?.length!==profile.targets.length||!restored.sk.cursor||restored.sk.selected>=profile.targets.length)restored.sk=null;
        else profile.draw(restored.sk);
        const out=L.calc(restored.rows);
        if(!out.tasks.every(q=>Number.isFinite(q.value)))throw Error();
      }
      status(L,restored);
      return restored;
    }catch{return null}
  }
  function session(L){
    if(sessions[L.id])return sessions[L.id];
    const state=hydrate(L,load(prefix+L.id))||blank(L);
    if(state.editedFrom){
      const prior=hydrate(L,state.editedFrom);
      if(prior)lastEdit[L.id]=measurements(prior);
      else delete state.editedFrom;
    }
    return sessions[L.id]=state;
  }
  function save(){
    s.p=p;
    persist(prefix+lab.id,s);
    $('storage').textContent=storageWorks?'Tự lưu trên trình duyệt này. Khi đổi máy, xuất tiến độ ở trang chính hoặc dùng Sao lưu cuối trang.':'Chưa lưu thay đổi vào sổ. Hãy giữ bản in và bảng số đo trước khi tải lại hoặc đóng trang.';
  }
  function jump(id){
    const dest=$(id);
    if(!dest)return;
    if(!dest.hasAttribute('tabindex')) dest.setAttribute('tabindex','-1');
    dest.focus({preventScroll:true});
    dest.scrollIntoView({block:'start'});
  }
  function rail(){
    let n=0,any=0;const items=labs.filter(Boolean).map(L=>{
      const st=session(L),done=status(L,st).full;
      if(done)n++;
      else if(st.rows.length)any++;
      const mark=done?'✓':st.rows.length?'•':'';
      return {L,mark,verb:done?'đã xong':st.rows.length?'đang làm':'chưa ghi số'};
    });
    html('lessons',items.map(({L,mark,verb})=>`<a href="#${L.id}" ${L===lab?'aria-current="page"':''} title="${esc(L.name)}"><span>${num(L.id)}</span><span>${esc(L.short)}</span><i aria-hidden="true">${mark}</i><span class="sr">${verb}</span></a>`).join(''));
    html('progress',`<div class="minor">${n}/${items.length} đã xong · ${any} đang đo</div><div class="progressTrack"><i style="width:${100*n/items.length}%"></i></div>`);
    html('selector',items.map(({L,mark})=>`<option value="${L.id}" ${L===lab?'selected':''}>${num(L.id)} · ${esc(L.short)} ${mark}</option>`).join(''));
  }
  function renderControls(){
    html('controls',lab.controls.map(c=>{
      const key=esc(c.key),name=esc(c.name),id='v-'+key,unit=esc(c.unit||'');
      if(c.values)return `<fieldset id="ctrl-${key}"><legend>${name}</legend><div class="choiceLine">${c.values.map((a,i)=>`<label><input name="${key}" data-ctrl="${key}" type="radio" value="${i}">${esc(a)}</label>`).join('')}</div></fieldset>`;
      return `<fieldset id="ctrl-${key}"><legend>${name} ${unit?'· '+unit:''}</legend>
        <div class="dial">
          <button type="button" class="minus" data-step="${key}" data-inc="-1" aria-label="Giảm ${name}">−</button>
          <input type="range" id="${id}" data-ctrl="${key}" min="${c.min}" max="${c.max}" step="${c.inc}" aria-label="${name} ${unit}">
          <button type="button" class="plus" data-step="${key}" data-inc="1" aria-label="Tăng ${name}">+</button>
          <input type="text" inputmode="decimal" id="num-${key}" aria-label="Nhập ${name} ${unit}" data-enter="${key}" autocomplete="off">
        </div></fieldset>`;
    }).join(''));
    syncControls();
  }
  function syncControls(){
    lab.controls.forEach(c=>{
      const v=s.c[c.key],fieldset=$('ctrl-'+c.key);
      fieldset.hidden=!!c.show&&!c.show(s.c,s.rows);
      if(c.values)fieldset.querySelectorAll('input').forEach(a=>{a.checked=+a.value===v});
      else {
        $('v-'+c.key).value=v;
        $('v-'+c.key).setAttribute('aria-valuetext',compact(v,6)+' '+c.unit);
        $('num-'+c.key).value=f(v,(String(c.inc).split('.')[1]||'').length);
        fieldset.querySelector('.minus').disabled=v<=c.min;
        fieldset.querySelector('.plus').disabled=v>=c.max;
      }
    });
  }
  function prepare(reset=true,restore=false,inspect=-1){
    pause();
    review=inspect;
    if(reset)p=0;
    sim=lab.test(s.c,s.rows);
    direct=VL.direct.bind(lab,s.c);
    $('pointerHint').textContent=direct.label;
    readDraft=[];readFails=0;recorded=false;
    if(restore)syncRead();
    rememberRead();
    const parts=VL.coach.checkpoints(lab,s.c,sim);
    html('breakpoints',parts.map(([t,label])=>`<button type="button" class="quiet" data-cue="${t}" aria-label="Dừng ở mốc ${esc(label)}">${esc(label)}</button>`).join(''));
    syncControls();
    html('tip',`<strong>${esc(sim.action)}.</strong> ${esc(sim.tip)}`);
    $('flowNotice').hidden=!sim.blocked;
    html('flowNotice',sim.blocked?`<strong>Đang xem thử.</strong> ${esc(sim.blocked)}`:'');
    frame();
    readBox();
    save();
  }
  function change(key,v,hold=false){
    const c=lab.controls.find(q=>q.key===key);
    if(!c)return;
    const was=s.c[key],x=restrict(c,v);
    if(was===x){syncControls();return}
    s.c[key]=x;
    if(lab.adjust)lab.adjust(s.c,key,was);
    prepare(!hold);
  }
  function frame(){
    const guided=$('guides').checked;
    const label=lab.caption(s.c,s.rows,sim,p,guided);
    const contents=lab.draw(s.c,s.rows,sim,p,guided);
    html('figure',VL.svg(contents+direct.layer,lab.name+'. '+label,lab.height||410));
    $('film').value=Math.round(1000*p);
    $('phase').textContent=p===0?'Sẵn sàng':p===1?'Đã dừng · 100%':(running?'Đang chạy':'Dừng hình')+' · '+Math.floor(p*100)+'%';
    $('play').textContent=running?'Tạm dừng':p===1?'Phát lại':p===0?'Chạy':'Tiếp tục';
    $('mobileRun').textContent=running?'Tạm dừng':p===1?'Phát lại':sim.action;
    $('back').disabled=p<=0;
    $('breakpoints').querySelectorAll('[data-cue]').forEach(e=>e.setAttribute('aria-pressed',Math.abs(p-Number(e.dataset.cue))<.00001?'true':'false'));
    $('next').disabled=p>=1;
    $('finish').disabled=p>=1;
    html('caption',`<strong>${esc(lab.watch||'Quan sát')}.</strong> ${esc(label)}`);
  }
  function pause(){
    if(anim)cancelAnimationFrame(anim);
    anim=0;running=false;followReadout=false;
  }
  function seek(v){
    const fromPlayback=running,offerReading=followReadout&&v>=1;
    pause();
    const wasEnd=p===1;
    p=clamp(+v,0,1);
    frame();
    if(fromPlayback||wasEnd!==(p===1)||p===0)readBox();
    save();
    if(p===1){
      if(offerReading&&!$('closeup').hidden&&document.activeElement===$('figureScroll')){
        const frameBox=$('figureScroll').getBoundingClientRect();
        if(frameBox.bottom>0&&frameBox.top<window.innerHeight){
          $('closeup').scrollIntoView({block:'nearest'});
          $('probeView').focus({preventScroll:true});
        }
      }
      say(sim.issue||'Đã đến cuối. Đọc và ghi kết quả.');
    }
  }
  function tick(now){
    if(!running)return;
    const elapsed=Math.min(100,Math.max(0,now-stamp));
    if(elapsed<1000/30){anim=requestAnimationFrame(tick);return}
    const next=clamp(p+elapsed*(+$('speed').value)/(sim.duration||lab.duration||3100),0,1);
    stamp=now;
    if(next>=1){seek(1);return}
    p=next;
    frame();anim=requestAnimationFrame(tick);
  }
  function play(offerReading=false){
    if(running){seek(p);return}
    followReadout=offerReading;
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){seek(1);return}
    if(p===1)p=0;
    running=true;stamp=performance.now();readBox();frame();
    anim=requestAnimationFrame(tick);
  }
  function advance(){
    const next=VL.coach.goal(lab,s.c,s.rows,sim);
    if(!next){jump(afterRead().id);return}
    if(running&&sim.blocked){pause();s.c={...next.start};prepare();jump('figureScroll');play(true);return}
    if(running){seek(1);return}
    if(next.fits&&!recorded){
      if(p===1){jump($('closeup').hidden?'reading':'probeView');return}
      jump('figureScroll');play(true);return;
    }
    if(next.tuning&&sim.issue&&!recorded&&VL.reader.make(lab,s.c,sim,next)){
      if(p===1)jump('probeView');
      else{jump('figureScroll');play(true)}
      return;
    }
    s.c={...next.start};prepare();
    jump('figureScroll');play(true);
  }
  function afterRead(){
    const a=status(lab,s);
    if(!a.drawn)return {id:'sketch',title:'Đã đủ số đo',hint:lab.sketchIntro,action:'Dựng hình'};
    if(!a.computed)return {id:'analysis',title:'Hình đã khớp',hint:'Dùng đúng đơn vị trong sổ. Chỉ làm tròn ở bước cuối.',action:'Tính từ sổ'};
    if(!a.post)return {id:'post',title:'Đã kiểm tra phép tính',hint:'Đối chiếu kết quả với điều bạn dự đoán và giải thích chỗ khác nhau.',action:'Tự kiểm tra'};
    if(!a.pre)return {id:'pre',title:'Còn một câu đầu bài',hint:'Bạn đã đo xong. Thử trả lời câu hỏi mở đầu bằng dữ liệu trong sổ.',action:'Xem câu hỏi'};
    return {id:'end',title:'Đã xong thao tác và tính số',hint:s.notes.trim()?'Bản in sẽ gồm số đo, kết quả và kết luận bạn đã viết.':'Thêm kết luận ngắn bằng lời của bạn trước khi in. Sổ và kết quả đã được giữ.',action:'Xem báo cáo'};
  }
  function renderCue(){
    const gs=lab.goals(s.rows),target=gs.find(a=>!a.done),n=gs.filter(a=>a.done).length;
    const next=VL.coach.goal(lab,s.c,s.rows,sim);
    const reviewing=review>=0&&!sim.issue;
    const follow=next||reviewing?null:afterRead();
    const action=reviewing?'Về dòng '+(review+1):next?(sim.blocked?'Đo Ω còn thiếu':running?'Đến cuối lượt này':next.fits&&!recorded?(p===1?'Đọc trên hình':p?'Tiếp tục đo':'Chạy lượt này'):
      next.tuning&&sim.issue&&p===1?'Chọn trên hình':next.search?'Tới vùng cần chỉnh':n?'Chạy lượt tiếp':'Chuẩn bị và chạy'):follow.action;
    const title=reviewing?'Xem lại dòng '+(review+1):next?next.header:follow.title;
    const hint=reviewing?'Đã khôi phục hình và nút chỉnh của dòng này. Sổ vẫn giữ số cũ cho tới khi bạn kiểm tra và ghi.':next?next.hint:follow.hint;
    const launch=`<button type="button" class="primary stageAction" data-stage="1">${esc(action)} →</button>`;
    const narrowHint=next&&!reviewing?VL.coach.prompt(lab,next.i):hint;
    html('narrowStep',`<span>${n}/${gs.length} · ${esc(title)}</span>${launch}<p>${recorded&&next?'<strong>Đã ghi.</strong> ':''}${esc(narrowHint)}</p>`);
    html('cue',`<div class="current">
      <span class="eyebrow">${n}/${gs.length} việc đo đã xong</span>
      <h2>${esc(title)}</h2>
      <p>${esc(hint)}</p>${launch}
      </div>`);
    $('planLabel').textContent='Các lượt đo · '+n+'/'+gs.length;
    html('goals',gs.map(q=>`<li class="${q.done?'complete':q===target?'target':''}">${q.done?'✓ ':''}${esc(q.name)}</li>`).join(''));
  }
  function mistake(q,str,strict){
    const x=numeric(str);
    if(!Number.isFinite(x))return 'Cần nhập một số theo đơn vị đã ghi.';
    if(q.value&&Math.abs(q.value+x)<=Math.abs(q.value)*.002)return 'Độ lớn gần khớp. Hãy kiểm tra quy ước dấu.';
    if(q.value&&x!==0){
      const k=Math.log10(Math.abs(x/q.value)),r=Math.round(k);
      if(r!==0&&Math.abs(k-r)<.018&&Math.abs(r)<13)return 'Giá trị lệch khoảng 10^'+r+' lần. Kiểm tra đổi đơn vị và dấu phẩy.';
    }
    return (strict?'Số nhập ':'Kết quả ')+(x>q.value?'lớn hơn':'nhỏ hơn')+(strict?' số đọc cần ghi.':' kết quả từ sổ đo.');
  }
  const answer=(q,k,prefix,value,failed)=>`<label for="${prefix}${k}" class="qTitle">${esc(q.label)}</label><div class="readInput">
    <input autocomplete="off" inputmode="decimal" id="${prefix}${k}" type="text" maxlength="32" aria-label="${esc(q.label+' '+q.unit)}" aria-invalid="${failed?'true':'false'}" data-${prefix}="${k}" value="${esc(value??'')}">
    ${q.value<0?'&nbsp;<button type="button" data-sign="'+prefix+k+'" aria-label="Đổi dấu số vừa nhập">±</button>':''}<span>${esc(q.unit)}</span></div>`;
  function readBox(){
    renderCue();
    const spec=p===1&&!recorded?VL.reader.make(lab,s.c,sim,VL.coach.goal(lab,s.c,s.rows,sim)):null;
    VL.probe.mount({spec,model:sim,draft:readDraft,say,
      change:(key,value)=>{change(key,value,true);return sim.issue},
      copy:entries=>{
        for(const [index,value] of entries){
          const input=$('read'+index);
          if(!input)continue;
          input.value=readDraft[index]=f(value,sim.read[index].d);
          input.setAttribute('aria-invalid','false');
        }
        if(readFails){$('reading').querySelectorAll('.feedback').forEach(x=>x.remove());readFails=0}
        rememberRead();save();
      }
    });
    if(p!==1){
      html('reading',`<div class="minor">${running?'Theo dõi chuyển động. Khi hình dừng, vùng này sẽ nhận số đọc.':'Chỉnh dụng cụ rồi bấm Chạy. Dùng Đến cuối để xem trực tiếp trạng thái cuối.'}</div>`);
      return;
    }
    if(sim.issue){html('reading',`<div class="notice problem"><strong>Chưa thể ghi.</strong> ${esc(sim.blocked?'Các số đang xem chỉ để quan sát. Bấm “Đo Ω còn thiếu” để trở về phép đo điện trở cần ghi.':sim.issue)}</div>`);return}
    if(recorded){html('reading',`<div class="notice"><strong>Đã ghi vào sổ.</strong><p>${esc(sim.row.cells.join(' · '))}</p>${bt('log','Xem dòng vừa ghi')} <button id="editRead" type="button" class="quiet">Đọc lại</button></div>`);return}
    const index=s.rows.findIndex(r=>r.key===sim.row.key),ready=readFails>0;
    html('reading',`<form id="readForm"><p class="eyebrow">Số đọc trực tiếp</p>
       ${sim.read.map((q,k)=>{
        const bad=ready&&!ok(q,readDraft[k],true);
        return answer(q,k,'read',readDraft[k],bad)+(bad?`<div class="feedback no"><strong>${esc(mistake(q,readDraft[k],true))}</strong> ${esc(q.hint)}</div>`:'')+`<details><summary>${bad?'Xem cách đọc':'Gợi ý đọc'}</summary><p>${esc(q.hint)}</p><details><summary>Đối chiếu số đọc</summary><p>${esc(q.why)} <strong>${f(q.value,q.d)} ${esc(q.unit)}</strong></p></details></details>`;
      }).join('')}
      ${index>=0?`<p class="minor">${JSON.stringify(sim.row.cells)===JSON.stringify(s.rows[index].cells)?'Số đọc trùng dòng '+(index+1)+'. Ghi lại giữ nguyên phần đã tính.':'Ghi lại sẽ thay dòng '+(index+1)+'. Nếu dữ kiện đổi, cần dựng hình và tính lại. Có thể hoàn tác ở sổ đo.'}</p>`:''}
      <button type="submit" class="primary">${index<0?'Kiểm tra và ghi':'Kiểm tra và thay dòng'}</button>
    </form>`);
    if(ready){
      const k=sim.read.findIndex((q,i)=>!ok(q,readDraft[i],true));
      if(k>=0)$('read'+k).focus({preventScroll:true});
    }
  }
  function record(){
    if(p!==1||recorded||sim.issue||!sim.read.length||lab.test(s.c,s.rows).issue)return;
    readDraft=sim.read.map((q,i)=>$('read'+i).value);
    if(!sim.read.every((q,i)=>ok(q,readDraft[i],true))){
      readFails++;readBox();say('Xem lại các số đọc đã đánh dấu.');return;
    }
    const row={...sim.row,c:{...s.c}},i=s.rows.findIndex(r=>r.key===row.key),rows=[...s.rows];
    if(i>=0)rows[i]=row;
    else rows.push(row);
    const recovered=(i<0||JSON.stringify(row)!==JSON.stringify(s.rows[i]))&&setRows(rows);
    const prev=sim;
    sim=lab.test(s.c,s.rows);
    recorded=true;review=-1;readFails=0;readDraft=[];
    rememberRead();save();syncControls();
    html('tip',`<strong>Đã ghi.</strong> ${esc(recovered?'Dữ kiện khớp với sổ trước khi sửa. Hình và phần tính trước đó đã được khôi phục.':prev.after||'Xem việc cần làm tiếp theo hoặc kiểm tra lại sổ đo.')}`);
    frame();readBox();
    $('coach').scrollTop=0;
    say('Đã ghi '+row.cells.join(', ')+'. '+(lab.goals(s.rows).find(g=>!g.done)?.name||'Đã đủ số liệu.'));
  }

  function quiz(where){
    const q=lab[where],selected=s[where],isPre=where==='pre',pass=q.correct===selected;
    const body=`<div class="quiz"><p>${esc(q.ask)}</p>
      ${q.answers.map((answer,i)=>`<button type="button" data-quiz="${where}" data-item="${i}" class="${i===q.correct&&i===selected?'yes':''}" aria-pressed="${i===selected}">${String.fromCharCode(65+i)}. ${esc(answer)}</button>`).join('')}
      ${selected==null?'':`<div class="quizResponse ${pass?'':'no'}"><strong>${pass?'Đúng.':isPre?'Cần điều chỉnh dự đoán.':'Xem lại giả thiết.'}</strong> ${esc(q.why)}</div>`}</div>`;
    const label=isPre?(s.rows.length?'Câu hỏi mở đầu':'Dự đoán trước khi đo'):'Tự kiểm tra kết luận';
    const initial=s.latePre?(pass?'✓ Đã trả lời câu mở đầu':'Xem lại câu mở đầu'):(pass?'✓ Dự đoán đã khớp':'Xem lại dự đoán');
    html(where,isPre&&selected!=null?`<details><summary>${initial}</summary>${body}</details>`:`<h3>${label}</h3>${body}`);
  }
  function table(print=false){
    const issue=lab.bookNotice?.(s.rows);
    const msg=issue?`<p class="notice problem" role="status">${esc(issue)}</p>`:'';
    if(!s.rows.length)return msg+'<p class="minor">Chưa có số đọc.</p>';
    return msg+`<table aria-label="Bảng số đọc giả lập"><thead><tr><th scope="col">STT</th>
      ${lab.columns.map(col=>`<th scope="col">${esc(col)}</th>`).join('')}
      ${print?'':'<th scope="col">Thao tác</th>'}</tr></thead>
      <tbody>${s.rows.map((r,i)=>`<tr${print?'':' id="entry-'+i+'"' }><th scope="row">${i+1}${lab.pending?.(r,s.rows)?' · Chờ Ω':''}</th>
        ${r.cells.map((a,j)=>`<td data-title="${esc(lab.columns[j])}"${a==='—'?' class="noRead"':''}>${esc(a)}</td>`).join('')}
        ${print?'':`<td><button type="button" data-restore="${i}" aria-label="Xem lại dòng ${i+1}">Xem lại</button><button type="button" data-delete="${i}" aria-label="Bỏ dòng ${i+1}">Bỏ</button></td>`}
      </tr>`).join('')}</tbody></table>`;
  }
  function reportStatus(){
    const a=status(lab,s);
    const st=[['pre',s.rows.length?'Câu mở đầu':'Dự đoán','pre'],['done','Ghi số đo','bench'],['drawn','Dựng hình','sketch'],['computed','Tính toán','analysis'],['post','Giải thích','post']];
    const missing=st.filter(([k])=>!a[k]);
    html('summary',`<div class="progressReport">
      <strong>${a.full?'Hoàn tất phần thao tác, tính số và câu tự kiểm.':(st.length-missing.length)+'/5 phần đã xong.'}</strong>
      ${missing.length?'<p>Tiếp tục với '+missing.map(([k,t,a])=>bt(a,t)).join(' ')+'</p>':''}
      <p>${s.notes.trim()?'Bản in có kết luận tự viết. Bạn tự đối chiếu phần này với sổ đo.':'Bạn chưa viết kết luận. Phần này do bạn tự đối chiếu, không chấm tự động.'} Bài này dùng số liệu mô phỏng để luyện tập.</p></div>`);
    html('toSketch',a.done&&!a.drawn?bt('sketch','Đủ số đo · Dựng lại hình →'):'');
    html('toCalc',a.drawn&&!a.computed?bt('analysis','Hình đã khớp · Tính từ sổ →'):'');
    html('toReport',a.computed?bt('end','Sang phần kết luận →'):'');
    if(a.done)renderCue();
    rail();
  }
  function lower(){
    const done=completeRows(lab,s);
    html('logActions',(undo?'<button type="button" id="undo" aria-label="Hoàn tác lần chỉnh sổ gần nhất">Hoàn tác</button>':'')+
      (s.rows.length?'<button type="button" id="csv">Tải CSV</button>':'')+bt('bench','↑ Bàn đo'));
    html('table',(s.rows.length?`<div class="tableScroll" tabindex="0">${table()}</div><p class="minor">${esc(lab.logHint||'Xem lại để khôi phục đúng hình và nút chỉnh của dòng đó. Khi số liệu cần dùng thay đổi, bạn sẽ dựng hình và tính lại.')} Có thể hoàn tác lần chỉnh sổ gần nhất.</p>`:table()));
    html('math',`<p>${esc(lab.bridge)}</p><div class="formulas">${lab.formulas.map(a=>`<div>${esc(a)}</div>`).join('')}</div>
      <details><summary>Giới hạn dụng cụ và quy ước tính</summary><p>${esc(lab.errors)}</p>
      <p>Giữ chữ số trung gian của các số đã ghi. Bàn đo dùng π của máy tính và coi g = 9,810 m/s² là hằng số, trừ bài đo g. Nếu đề lớp cho giá trị và sai số của π hoặc g thì dùng đúng dữ kiện đó.</p>
      <p>Với biên bậc nhất, mỗi đại lượng gốc x đóng góp |∂y/∂x| Δx. Cộng các đóng góp theo trị tuyệt đối. Nếu y phụ thuộc x qua nhiều bước, lấy đạo hàm của cả biểu thức theo x một lần.</p>
      <p>Biên này chỉ gồm các thành phần đã nêu. Khi đề bài yêu cầu độ không đảm bảo chuẩn, cần dùng mô hình riêng và xét tương quan. ${link(url('PH1007/1.4'),'Ôn phân biệt hai quy tắc')}</p></details>${done?VL.steps.figure(lab,s.rows):''}`);
    if(done){
      plan=lab.plan(s.rows);
      if(!s.sk)s.sk=plan.fresh();
      sketch.mount($('drawing'),plan,s.sk,()=>{save();reportStatus()},say);
      calc=lab.calc(s.rows);
      calculations();
    }else{
      plan=null;calc=null;
      html('drawing',`<p>${esc(lab.sketchIntro)}</p><p class="minor">Khi đủ số đo, hình sẽ dùng chính các dòng trong sổ. ${bt('bench','Tiếp tục đo')}</p>`);
      html('calcs',`<p class="minor">${esc(lab.goals(s.rows).find(g=>!g.done)?.hint||'')} ${bt('bench','Mở bàn đo')}</p>`);
    }
    VL.rays.mount($('rayPractice'),lab,s,save,say);
    VL.practice.mount($('practice'),lab,s,done,save,say);
    quiz('post');reportStatus();save();
  }
  function setRows(rows){
    // Một lượt xem thêm có thể tạo dòng mới nhưng không đổi bài cần giải.
    const profile=data=>JSON.stringify([lab.plan(data).positions,lab.calc(data),VL.practice.build(lab,data)]);
    const was=completeRows(lab,s),now=completeRows(lab,{rows});
    const keep=was&&now&&profile(s.rows)===profile(rows);
    // Nếu đo bù đúng dữ kiện vừa xóa, bài giải vẫn dùng được. Không suy từ số dòng.
    const prior=!was&&now&&undo&&completeRows(lab,undo)&&profile(undo.rows)===profile(rows)?measurements(undo):null;
    undo=lastEdit[lab.id]=measurements(s);
    if(rows.length<=s.rows.length)s.editedFrom=undo;
    else delete s.editedFrom;
    Object.assign(s,keep?{rows}:prior?{...prior,rows}:{rows,sk:null,answers:[],checked:false,post:null,exercise:null});
    if(s.pre==null)quiz('pre');
    lower();
    return !!prior;
  }
  function calculations(){
    if(!calc)return;
    let misses=0;
    html('calcs',`<div class="notice"><strong>Tính từ sổ đo</strong><p>${esc(calc.note)}</p><p class="minor">Nhập số theo đơn vị bên cạnh. Mỗi ô ghi số chữ số thập phân gợi ý. Giữ độ chính xác ở các bước trung gian. Có thể nhập thêm chữ số. Dùng dấu trừ cho đại lượng âm.</p></div>
      <form id="calcForm">${calc.tasks.map((q,i)=>{
        const pass=ok(q,s.answers[i]);
        if(!pass)misses++;
        const detail=calc.boundStep&&i===calc.tasks.length-1?'Bạn đã cộng đúng các phần đóng góp của từng số đo gốc.':q.why;
        const line=s.checked?`<div class="feedback ${pass?'':'no'}"><strong>${pass?'Khớp.':esc(mistake(q,s.answers[i],false))}</strong> ${esc(pass?detail:q.hint)}</div>`:'';
        return `${VL.steps.boundary(calc,i)}<div class="cell">${answer(q,i,'calc',s.answers[i],s.checked&&!pass)}
          <div class="minor">${q.d?'Làm tròn tới '+q.d+' chữ số sau dấu phẩy.':'Làm tròn tới đơn vị.'}</div>
          ${line}
          <details><summary>Gợi ý</summary><p>${esc(q.hint)}</p></details>
          <details><summary>Đối chiếu từng bước</summary><p>${esc(q.why)}</p><strong>${f(q.value,q.d)} ${esc(q.unit)}</strong></details></div>`;
      }).join('')}
      <div class="actions"><button class="primary" type="submit">Kiểm tra phép tính</button>
      ${s.checked&&misses?`<span class="minor">Còn ${misses} ô cần xem lại.</span>`:''}</div></form>
      ${s.checked&&!misses?`<div class="worked"><strong>${esc(calc.summary)}</strong><p>${esc(calc.check)}</p></div>`:''}`);
    return misses;
  }
  function report(){
    const a=status(lab,s),q=lab.pre,interpret=lab.post;
    const sk=plan&&s.sk?.reveal?`<h2>Hình dựng từ sổ đo</h2><div id="printSketch">${plan.draw(s.sk,true)}</div><p>${esc(plan.why)}</p>`:'';
    const results=calc?`<p>${esc(calc.note)}</p>${calc.tasks.map((t,i)=>{
      const checked=s.checked&&ok(t,s.answers[i]);
      return `<div class="pair"><p><strong>${esc(t.label)}</strong> · ${esc(s.answers[i]||'…')} ${esc(t.unit)} ${checked?'✓':'· chưa kiểm chứng'}</p>${checked?'<p>'+esc(t.why)+'</p>':''}</div>`;
    }).join('')}${a.computed?`<p><strong>${esc(calc.summary)}</strong> ${esc(calc.check)}</p>`:''}`:'<p>Chưa đủ dữ liệu.</p>';
    html('paper',`<p class="printtag">HK262 · PH1007 · Báo cáo mô phỏng · ${a.full?'Đã tự kiểm tra thao tác và tính số':'Bản nháp'} · ${s.notes.trim()?'Có kết luận tự viết':'Chưa viết kết luận'}</p>
      <h1>${num(lab.id)}. ${esc(lab.name)}</h1><p>${esc(lab.aim)}</p>
      <p><strong>Phạm vi.</strong> Dữ liệu giả lập để luyện tập. Số liệu thực hành cá nhân cần được ghi riêng tại lớp.</p>
      <p><strong>Thiết bị.</strong> ${esc(lab.kit)}</p><p><strong>Mô hình.</strong> ${esc(lab.caution)}</p>
      <h2>${s.latePre?'Câu hỏi mở đầu':'Dự đoán và quan sát'}</h2><p>${esc(q.ask)}</p>
      <p>${s.first!=null?(s.latePre?'Sau khi đã có số đo, tôi chọn ':'Dự đoán đầu tiên của tôi là ')+esc(q.answers[s.first])+'. '+esc(q.why):'Chưa trả lời câu mở đầu.'}</p>
      <h2>Sổ đo giả lập</h2>${table(true)}<p>${esc(lab.errors)}</p>
      ${sk}${VL.rays.report(lab,s)}<h2>Tính toán</h2><p>${esc(lab.formulas.join('   ·   '))}</p>${results}
      <h2>Kết luận</h2><p>${esc(interpret.ask)}</p>
      <p>${s.post!=null?esc(interpret.answers[s.post])+' · '+(a.post?esc(interpret.why):'Cần xem lại.'):'Chưa tự kiểm tra.'}</p>
      <p class="memo">${esc(s.notes.trim()||'Chưa viết kết luận cá nhân.')}</p>
      <h2>Đối chiếu</h2><p>${esc(VL.coach.source(lab))}</p><p>${esc([VL.coach.syllabus(lab),...lab.refs].map(([label])=>label).join(' · '))}</p>`);
  }
  function csv(){
    const quote=t=>'"'+String(t).replace(/"/g,'""')+'"';
    const content=[['PH1007 · Mô phỏng '+num(lab.id)+' · STT',...lab.columns],...s.rows.map((r,i)=>[lab.pending?.(r,s.rows)?(i+1)+' · Chờ Ω':i+1,...r.cells])].map(a=>a.map(quote).join(';')).join('\r\n');
    const anchor=document.createElement('a'),u=URL.createObjectURL(new Blob(['\uFEFF'+content],{type:'text/csv;charset=utf-8'}));
    anchor.href=u;anchor.download='PH1007-mo-phong-'+num(lab.id)+'.csv';
    document.body.append(anchor);anchor.click();anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(u),2000);
  }
  function enter(id){
    pause();
    lab=labs[id]||labs[1];
    s=session(lab);
    p=s.p;undo=lastEdit[lab.id]||null;
    const idx=lab.id,chapter=idx+1;
    const readingUrl=url('PH1007/'+(origin||chapter));
    $('courseLink').setAttribute('href',origin?readingUrl:url('PH1007'));
    $('courseLink').textContent=origin?'← Mục '+origin:'← PH1007';
    document.title=num(idx)+' · '+lab.name+' · PH1007';
    html('title',`<p class="eyebrow">PH1007 · Bài ${num(idx)}${idx>12?' · Phương án '+(idx===13?'A':'B'):''} · Mô phỏng</p><h1>${esc(lab.name)}</h1><p class="aim">${esc(lab.aim)}</p>`);
    html('related',`<details><summary>Thiết bị và giả thiết</summary><p>${esc(lab.kit)}</p><p>${esc(lab.caution)}</p><p>${esc(lab.errors)}</p></details>
        ${link(readingUrl,origin?'Trở lại mục '+origin:'Đọc chương '+chapter)}
        ${link(url('de-viet/PH1007/b'+idx),'Luyện báo cáo 50 phút')}`);
    html('limits',`<h2>Phạm vi và tài liệu</h2><p>${esc(lab.kit)}</p><p>${esc(lab.caution)}</p>
        <p>Chỉ dùng bàn đo này để học trên màn hình. Hình và thông số minh họa được dựng theo mô hình đã nêu. Khi học tại phòng thí nghiệm, hãy theo quy trình và yêu cầu an toàn do giảng viên hướng dẫn.</p>
        <p class="minor">${esc(VL.coach.source(lab))} Xem thêm ${link(url('nguon/PH1007'),'nguồn tra cứu PH1007')}. Các liên kết ngoài cần mạng.</p>
        <ul>${[VL.coach.syllabus(lab),...lab.refs,VL.refs.np].map(([t,u])=>`<li><a target="_blank" rel="noopener noreferrer" href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>`);
    html('following',(idx>1?link('#'+(idx-1),'← '+labs[idx-1].short):link(url('PH1007/1'),'← Ôn sai số'))+
      link(readingUrl,origin?'Trở lại mục '+origin:'Chương '+chapter)+(labs[idx+1]?link('#'+(idx+1),labs[idx+1].short+' →'):link(url('PH1007'),'Về môn học →')));
    $('journal').value=s.notes;
    $('figureScroll').scrollLeft=0;
    $('journalLabel').textContent=lab.journal;
    html('confirm','');
    $('coach').scrollTop=0;
    renderControls();prepare(false,true);quiz('pre');lower();
    window.scrollTo({top:0,left:0});
  }
  function click(e){
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const {jump:to,step:key,inc,quiz:q,item,restore:ix,delete:del}=b.dataset;
    if(to){jump(to);return}
    if(b.dataset.stage){
      if(review>=0&&!sim.issue){
        const row=review;
        review=-1;rememberRead();save();renderCue();jump('entry-'+row);
      }else advance();
      return;
    }
    if(b.dataset.cue!=null){seek(Number(b.dataset.cue));return}
    if(b.id==='probeSave'){
      record();
      if(recorded)jump(window.matchMedia?.('(max-width:820px)').matches?'narrowStep':'figureScroll');
      else $('reading').scrollIntoView({block:'center'});
      return;
    }
    if(b.dataset.sign){
      const el=$(b.dataset.sign);el.value=el.value.startsWith('-')?el.value.slice(1):'-'+el.value;
      el.dispatchEvent(new Event('input',{bubbles:true}));el.focus();return;
    }
    if(key){
      const ctl=lab.controls.find(c=>c.key===key);
      change(key,s.c[key]+Number(inc)*ctl.inc);return;
    }
    if(q){
      if(q==='pre'&&s.first==null){s.first=+item;s.latePre=!!s.rows.length}
      s[q]=+item;quiz(q);
      if(q==='pre'&&s[q]!==lab.pre.correct)$('pre').querySelector('details').open=true;
      say((s[q]===lab[q].correct?'Đúng. ':'Xem lại. ')+lab[q].why);
      save();reportStatus();return;
    }
    if(ix!=null){
      s.c={...s.rows[+ix].c};p=1;
      prepare(false,false,+ix);jump(window.matchMedia?.('(max-width:820px)').matches?'narrowStep':'apparatus');return;
    }
    if(del!=null){
      setRows(s.rows.filter((r,i)=>i!==+del));
      prepare();
      const gap=lab.bookNotice?.(s.rows)||'';
      if(gap)jump('log');
      say('Đã bỏ dòng. '+gap+' Nút Hoàn tác ở sổ đo sẽ khôi phục.');return;
    }
    switch(b.id){
      case 'play':play();break;
      case 'mobileRun':jump('figureScroll');play();break;
      case 'finish':seek(1);break;
      case 'back':seek(step(p-.05,.001));break;
      case 'next':seek(step(p+.05,.001));break;
      case 'zero':s.c=defaults(lab);prepare();say('Đã đặt lại nút chỉnh. Các dòng đã ghi vẫn giữ nguyên.');break;
      case 'leftHalf':case 'rightHalf':{
        const box=$('figureScroll');
        box.classList.add('big');
        $('enlarge').setAttribute('aria-pressed','true');
        $('enlarge').textContent='Thu gọn';
        box.scrollLeft=b.id==='leftHalf'?0:box.scrollWidth;
        break;
      }
      case 'enlarge':{
        const big=$('figureScroll').classList.toggle('big');
        b.setAttribute('aria-pressed',String(big));
        b.textContent=big?'Thu gọn':'Phóng to';
        break;
      }
      case 'editRead':recorded=false;readBox();rememberRead();save();break;
      case 'undo':
        if(undo){Object.assign(s,undo);undo=lastEdit[lab.id]=null;delete s.editedFrom;lower();prepare();say('Đã hoàn tác lần sửa sổ gần nhất.')}
        break;
      case 'csv':csv();break;
      case 'print':report();window.print();break;
      case 'reset':
        html('confirm',`<p>Làm lại sẽ xóa số đo, hình, phép tính, bài vận dụng và nhận xét của riêng bài ${num(lab.id)}. Bản đã in hay tải vẫn giữ nguyên.</p>
          <button type="button" id="cancel">Giữ bài</button> <button type="button" id="restart">Xóa và làm lại bài ${num(lab.id)}</button>`);
        $('cancel').focus();break;
      case 'cancel':html('confirm','');$('reset').focus();break;
      case 'restart':lastEdit[lab.id]=null;sessions[lab.id]=blank(lab);enter(lab.id);say('Đã mở sổ mới.');break;
    }
  }
  function route(){
    const [target,...rest]=location.hash.slice(1).split('?');
    const valid=/^(?:[1-9]|1[0-4])$/.test(target);
    const id=valid?Number(target):1;
    origin=valid&&rest.length===1?sourceSection(id,rest[0]):'';
    enter(id);
  }
  function start(){
    // Ở màn hình một cột, đặt câu dự đoán trước thao tác đầu tiên.
    const small=window.matchMedia?.('(max-width:820px)');
    const placeQuestion=()=>{
      if(small?.matches)$('bench').insertBefore($('pre'),$('apparatus'));
      else if($('pre').parentNode===$('bench'))$('coach').insertBefore($('pre'),$('planLabel').parentNode);
    };
    placeQuestion();
    small?.addEventListener?.('change',placeQuestion);
    VL.direct.mount($('figure'),()=>direct,change);
    $('skip').onclick=e=>{e.preventDefault();jump('bench')};
    $('selector').onchange=e=>{location.hash=e.target.value};
    $('guides').checked=settings.guides!==false;
    if(['0.3','0.6','1','2'].includes(settings.speed))$('speed').value=settings.speed;
    document.addEventListener('input',e=>{
      const el=e.target,d=el.dataset;
      if(d.ctrl){if(el.type!=='radio'||el.checked)change(d.ctrl,+el.value)}
      else if(el.id==='film')seek(+el.value/1000);
      else if(el.id==='journal'){const was=!!s.notes.trim();s.notes=el.value;save();if(was!==!!s.notes.trim())reportStatus()}
      else if(d.read!=null){
        readDraft[+d.read]=el.value;rememberRead();VL.probe.sync();save();
      }
      else if(d.calc!=null){
        s.answers[+d.calc]=el.value;
        if(s.checked){
          s.checked=false;
          $('calcs').querySelectorAll('.feedback,.worked,.actions .minor').forEach(a=>a.remove());
          $('calcs').querySelectorAll('input').forEach(a=>a.setAttribute('aria-invalid','false'));
          reportStatus();
        }
        save();
      }
    });
    document.addEventListener('change',e=>{
      const el=e.target,d=el.dataset;
      if(d.enter){
        const v=numeric(el.value);
        if(Number.isFinite(v))change(d.enter,v);
        else {syncControls();say('Cần nhập một số hợp lệ.')}
      }else if(el.id==='guides'||el.id==='speed'){
        settings.guides=$('guides').checked;settings.speed=$('speed').value;
        persist(settingsKey,settings);frame();
      }
    });
    document.addEventListener('keydown',e=>{
      if(e.target.dataset.enter&&e.key==='Enter'){e.preventDefault();e.target.blur();e.target.focus()}
    });
    document.addEventListener('click',click);
    document.addEventListener('submit',e=>{
      e.preventDefault();
      if(e.target.id==='readForm'){
        record();
        if(recorded&&small?.matches)jump('narrowStep');
      }
      if(e.target.id==='calcForm'&&calc){
        s.answers=calc.tasks.map((q,i)=>$('calc'+i).value);
        s.checked=true;
        const misses=calculations();
        save();reportStatus();
        say(misses?'Còn '+misses+' ô cần xem lại.':'Phép tính đã khớp.');
        if(misses)$('calcs').querySelector('[aria-invalid=true]').focus();
      }
    });
    window.addEventListener('hashchange',route);
    window.addEventListener('beforeprint',report);
    window.addEventListener('pagehide',pause);
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)seek(p)});
    route();
  }
  return {blank,completeRows,status,start};
})();
if(typeof document!=='undefined')VL.room.start();

