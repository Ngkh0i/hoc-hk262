'use strict';
const titleEnglish={
IM1023:'Production and operations management|Entrepreneurship and innovation|Forecasting techniques|Product and service design|Facility layout|Process selection, make-or-buy and break-even analysis|Aggregate planning|Inventory management|Material requirements planning|Production scheduling',
CH3469:'Nucleic acids · Molecules and data|PCR and electrophoresis · Interpreting a band|Molecular cloning · Terminology and evidence|Hybridization and blotting · Levels of evidence|Sequencing · Signals and base calls|Genetic information in microorganisms|Genetic information in plants and animals|Recombinant proteins · Abundance, structure and activity|Molecular detection and interpretation',
SP1035:'Introduction to scientific socialism|The historical mission of the working class|Socialism and the transition period|Democracy and the socialist state|Social structure and class alliances|National and religious issues|The family in the transition period',
SP1007:'General theory of the state|Fundamentals of law|Civil law and civil procedure|Labour law|Criminal law and criminal procedure',
CH3359:'Fermentation and its products|Modes of operation and time series|Industrial microorganisms · Identity and records|Media composition and variability|Bioreactors · Diagrams and signals|Cell immobilization|Solid-state fermentation|Disinfection and sterilization|Microbiological quality and risk|Recovery and purification · Mass balances|Bread · Gas and crumb structure|Beer · Composition and sensory properties',
PH1007:'Measurements, uncertainty and reporting|Measuring instruments and density|The reversible pendulum and gravity|Moment of inertia and friction|Thermocouples|Viscosity and Stokes’ law|Neon relaxation oscillations|DC and AC circuits|Refractive index of glass|Focal length of thin lenses|Diffraction gratings|Air tracks and Newton’s laws|RLC resonance|Electron charge-to-mass ratio|Thermal radiation',
CH2111:'Safety, glassware and laboratory records|Separation and purification|Aspirin and acetylation|Dibenzalacetone and the crossed aldol condensation|Ethyl acetate and esterification equilibrium|Terpineol, isomers and water of crystallization',
CH3399:'History, vaccination and immunity|Recognition and immune memory|Vaccine classification and traditional platforms|Adjuvants and vaccine components|Modern vaccine platforms|Vaccine profiles by disease endpoint|Quality assurance and life-cycle management|Clinical trials, safety and surveillance|Vaccine effectiveness and interpretation'
};
const chapterEn=(c,n)=>titleEnglish[c].split('|')[n-1];
let liveReader=null,oldTop=null;
function readerHeader(c){
 if(typeof document.querySelector!=='function'||!document.documentElement)return;
 const root=document.documentElement,nav=document.querySelector('.masthead-inner nav'),name=document.querySelector('.front-brand span');
 root.dataset.bioCourse=({CH3399:'sinh-hoc-te-bao',CH3469:'sinh-hoc-phan-tu-di-truyen',CH3359:'vi-sinh-vat',PH1007:'sinh-hoc-phan-tu-di-truyen',IM1023:'sinh-hoc-te-bao',CH2111:'vi-sinh-vat',SP1035:'sinh-hoc-te-bao',SP1007:'sinh-hoc-phan-tu-di-truyen'})[c]||'';
 if(!nav)return;
 oldTop??=nav.innerHTML;
 const item=(dst,full,short,css='')=>'<a href="#'+esc(dst)+'" class="course-nav-item '+css+'" aria-label="'+esc(full)+'" title="'+esc(full)+'"><span class="nav-full">'+esc(full)+'</span><span aria-hidden="true" class="nav-short">'+esc(short)+'</span></a>';
 nav.innerHTML=c?item(c,tname(c),c,'reader-title')+item('tay/'+c,'Sổ tay môn học','Sổ tay')+item('tra/'+c,'Kho kiến thức','Tra cứu')+'<a class="course-nav-item" href="on-cuoi-ky/#'+esc(c)+'">Ôn cuối kỳ</a>'+item('tien-do/'+c,'Tiến độ ôn tập','Tiến độ'):oldTop;
 if(name)name.textContent=c?'Hôm nay học gì?':'Sổ tay HK262'
}
function detachReader(){
 if(liveReader){liveReader.abort();liveReader=null}
}
function cleanReader(c){
 detachReader();readerHeader(c)
}
function pathGroup(title,paths){
 return '<section class="bio-route"><h2>'+title+'</h2>'+paths.filter(Boolean).map(([key,title,cl])=>link(key,title,'button '+(cl||''))).join('')+'</section>'
}
function chapterList(c){
 const d=DATA[c];
 return '<section class="allunits"><div class="row"><h2>Mục lục</h2><span class="mini">'+d.ch.length+' chương · '+sections[c].length+' tiểu mục</span></div>'+d.ch.map(ch=>{
  const n=ch.n,p=c+'/'+n,cnt=ch.sections.filter(t=>state.read[c+'/'+t.id]).length;
  const lines=ch.sections.map(s=>'<li>'+link(c+'/'+s.id,(state.read[c+'/'+s.id]?'✓ ':'')+s.id+' · '+esc(s.title))+'</li>').join('');
  return '<article class="chaprow"><div class="unitnum">'+String(n).padStart(2,'0')+'</div><div><h3>'+link(p,esc(ch.title)+'&nbsp;→')+'</h3><div class="unit-trans" lang="en">'+esc(chapterEn(c,n))+'</div><p>'+esc(ch.start.split(/(?<=[.?!]) /).slice(0,2).join(' '))+'</p><details><summary>'+ch.sections.length+' tiểu mục'+(cnt?' · Đã học '+cnt:'')+'</summary><ol>'+lines+'</ol></details></div><div class="unitmove">'+drillAction(c,String(n),'Luyện '+pool(c,String(n)).length+' câu','quick-chapter')+'</div></article>'
 }).join('')+'</section>'
}
function chapterStart(c){
 const ss=sections[c],t=ss.find(t=>!state.read[c+'/'+t.id])||ss[0],pos=getPlace(c),n=lessonNo(t.id),ch=DATA[c].ch[n-1],first=t===ch.sections[0];
 if(pos&&!state.read[c+'/'+pos.t.id])return [pos.p,'Đọc tiếp '+pos.t.id,pos.t.title];
 if(!ss.some(s=>!state.read[c+'/'+s.id]))return ['nho/'+c+'/1','Ôn từ chương 1',ch.title];
 if(first)return [c+'/'+n,n===1?'Bắt đầu chương 1':'Đọc chương '+n,ch.title];
 return [c+'/'+t.id,'Đọc tiếp '+t.id,t.title]
}
function course(c,show='course'){
 let d=DATA[c];
 if(show==='luyen')return practiceMenu(c);
 if(show==='chuong')return display('<div class="course-index only-chapters">'+link(c,'← '+tname(c),'crumb')+hero(c,tname(c),'Chọn tên chương để đọc từ đầu hoặc mở danh sách tiểu mục để tới đúng đoạn cần học.')+chapterList(c)+'</div>',c+' · Mục lục');
 const [dst,start,name]=chapterStart(c),si=sceneMenuItem(c);
 const paths=pathGroup('Trong bài',[['chuong/'+c,'Mục lục riêng'],['doc/'+c,'Học tập trung'],atlasCounts(c)[0]&&['tranh/'+c,'Hình và chú giải'],['doi-hinh/'+c,'Đối chiếu hai hình'],['hinh/'+c,'Hình tương tác']])+
 mockPaths(c,true)+pathGroup('Luyện tập',[['nho/'+c+'/1','Tự nhớ từng chương'],['tap/'+c+'/all/loop','Chế độ vô tận'],['viet/'+c,'Tự luận và tự chấm'],['thi/'+c,'Bộ đề ngắn']])+
 pathGroup('Tra cứu',[['tay/'+c,'Sổ tay môn học'],['tra/'+c,'Kho từ Việt – Anh'],['tien-do/'+c,'Ghi chú và tiến độ'],['nguon/'+c,'Đề cương và tài liệu']]);
 let choices='<nav class="course-strands" aria-label="Chọn hoạt động">'+link('luyen/'+c,'Luyện tập <span>'+d.qs.length+' câu</span>')+
 link('mock/'+c,'Thi thử <span>40 đề × 70 câu</span>')+(si?link(si[0],'Mô phỏng <span>'+LOP_MO_PHONG[c].items.length+' bài</span>'):'')+'</nav>';
 let activity='<div class="course-start">'+link(dst,start+'&nbsp;→','btn')+'<strong>'+esc(name)+'</strong></div>';
 let top='<header class="hero">'+subjectStamp(c)+'<p class="meta">'+c+' · '+META[c][1]+' tín chỉ · Học kỳ 262</p><h1>'+tname(c)+'</h1><p class="lead">'+META[c][2]+'</p></header>';
 let more='<details class="course-tools"><summary>Học liệu, cách ôn và lịch học</summary><div class="actions bio-routes">'+paths+'</div><div class="plan-guide">'+slotCard(c)+guideBox(c)+'</div></details>';
 display('<div class="course-index course-guide">'+link('mon','← Các môn học','crumb')+top+'<div class="course-open">'+activity+choices+'</div><div class="course-progress">'+stats(c)+'</div>'+more+chapterList(c)+'</div>',tname(c))
}
function practiceMenu(c){
 const d=DATA[c],url='tap/'+c+'/all/',need=d.qs.filter(q=>state.q[q.id]?.n&&!state.q[q.id].ok).length;
 const groups=pathGroup('Tự luyện',[[url+'cross','Liên chương'],[url+'loop','Vô tận'],['the/'+c+'/1','Thẻ tình huống']])+
 pathGroup('Ôn lại',[[url+'wrong','Làm lại câu sai'],[url+'star','Câu còn phân vân'],[url+'due','Câu đến hạn'],[url+'adaptive','Ưu tiên câu cần ôn']])+
 pathGroup('Tự kiểm tra',[['thi/'+c,'Bộ đề ngắn'],[url+'exam','Thi thử tùy chọn'],['viet/'+c,'Tự luận theo chương'],paperIndex(c).length&&['de-viet/'+c,c==='PH1007'?'Báo cáo thí nghiệm':'Đề tự luận']])+mockPaths(c,true);
 const top='<header class="hero"><p class="meta">'+c+' · '+d.qs.length+' câu trắc nghiệm</p><h1>Luyện tập</h1><p class="lead">Chọn một mục để luyện ngay và xem lời giải sau từng câu.</p></header>';
 const quick='<div class="direct-practice">'+link(url+'learn','Tự chọn chương và số câu','btn')+(need?link(url+'wrong','Ôn '+need+' câu còn sai'):'')+link('mock/'+c,'Thi thử · 40 đề')+'</div>';
 const menu='<details class="course-tools"><summary>Ôn câu sai, liên chương, vô tận và tự luận</summary><div class="actions bio-routes">'+groups+'</div></details>';
 const perChapter=d.ch.map(ch=>'<article class="practicechapter"><div class="row"><h3>'+ch.n+'. '+esc(ch.title)+'</h3>'+drillAction(c,String(ch.n),'Cả chương · '+pool(c,String(ch.n)).length+' câu','quick-chapter')+'</div><ol>'+ch.sections.map(s=>{
  const ids=pool(c,s.id),n=ids.length,seen=ids.filter(q=>state.q[q.id]?.n).length;
  return '<li>'+drillAction(c,s.id,s.id+' · '+esc(s.title)+' <small>'+(seen?'Đã làm '+seen+'/':'')+n+' câu</small>','quick-scope')+'</li>'
 }).join('')+'</ol></article>').join('');
 display('<div class="course-index course-guide practice-choosing">'+link(c,'← '+tname(c),'crumb')+top+activeBanner()+quick+menu+'<h2>Luyện theo chương và tiểu mục</h2>'+perChapter+'</div>',c+' · Luyện tập')
}
function reviewMeter(t,a,n){
 return '<div class="review-meter"><div class="review-meter-title"><span>'+t+'</span><strong>'+a+' / '+n+'</strong></div><progress aria-label="'+t+'" value="'+a+'" max="'+Math.max(n,1)+'"></progress></div>'
}
function reviewHeading(c,ch){
 let ss=ch.sections,qs=DATA[c].qs.filter(q=>ss.some(t=>q.s===t.id)&&!q.other),read=ss.filter(t=>state.read[c+'/'+t.id]).length,done=qs.filter(q=>state.q[q.id]?.n),bad=done.filter(q=>!state.q[q.id].ok).length;
 return '<div class="review-heading"><h2>Tiến độ và ôn lại</h2>'+link('tien-do/'+c,'Tiến độ môn →')+'</div><div class="review-meters">'+reviewMeter('Mục đã học',read,ss.length)+reviewMeter('Câu đã làm',done.length,qs.length)+'</div>'+(bad?'<div class="review-actions">'+link('tap/'+c+'/'+ch.n+'/wrong','Ôn lại '+bad+' câu còn sai')+'</div>':'')
}
function thumbFor(p,small=false){
 const v=PLATES[p];if(typeof atlasThumb==='function'){let img=atlasThumb(p,small);if(img)return img}
 return v?panelDrawing(v,startVals(v)):''
}
function openQuestion(t,ch,s,c){
 if(s)return t.more?.ask?.[0]||t.ex[0][0];
 const k=c||codes.find(k=>DATA[k].ch.includes(ch));
 return GOI_HINH[k]?.[ch.n-1]?.[0]||ch.start
}
function readerOpening(c,ch,s){
 let n=ch.n,t=s||ch.sections[0],p=c+'/'+t.id;
 let pictured=typeof atlasTitle==='function'?atlasTitle(p):'',caption=pictured||PLATES[p]?.title||t.title;
 return '<div class="chapter-opening"><header class="hero">'+subjectStamp(c)+'<p class="meta">'+esc(tname(c))+' · Chương '+n+'</p><h1>'+esc(ch.title)+'</h1><p class="unit-trans" lang="en">'+esc(chapterEn(c,n))+'</p><p class="bio-opening-question">'+esc(openQuestion(t,ch,s,c))+'</p><div class="actions noprint">'+goTo('reader-core','Đọc lời giải thích ↓','btn')+link('doc/'+c+'/'+n,'Học tập trung')+'</div></header>'+goTo((pictured?'album':'image')+t.id,'<span class="hero-art">'+thumbFor(p)+'</span><span>'+esc(caption)+' ↘</span>','opening-figure')+'</div>'
}
function focusBar(c,ch,p){
 return '<aside class="focus-bar noprint">'+nhResumeLink()+'<a class="exit-reading" href="#'+p+'">← Trở về bài</a><span id="focus-item">Chương '+ch.n+'</span><select id="reader-size" aria-label="Cỡ chữ bài đọc">'+[['small','Nhỏ'],['normal','Vừa'],['large','Lớn']].map(x=>option(...x,load('hk262:size')||'normal')).join('')+'</select><button type="button" id="narrow-note" class="notebook-toggle" data-reader="notes" aria-controls="reading-notes" aria-label="Tra từ và ghi chú">Tra &amp; ghi</button></aside>'
}
function goTo(id,text,cl=''){
 return '<button type="button" class="'+cl+(cl?'':' menu-jump')+'" data-jump="'+esc(id)+'">'+text+'</button>'
}
function dots(t){return esc(t).replace(/([.,;:!?…])$/,'$1').replace(/([^.!?…])$/,'$1.')}
function readerRail(c,ch){
 const n=ch.n,p=c+'/'+n,ss=ch.sections,more=chapterExtension(c,n);
 const first='<a class="notebook-toggle" href="#tay/'+p+'">Sổ tay <span id="unitdone">'+ss.filter(t=>state.read[c+'/'+t.id]).length+'/'+ss.length+'</span></a>';
 const toc='<details open class="reader-menu" id="reader-menu"><summary><span id="where-am-i">Chương '+n+' · Mục lục</span></summary><nav aria-label="Mục trong chương">'+
 '<label class="chapter-select">Đổi chương<select aria-label="Đổi chương" id="chapter-select">'+DATA[c].ch.map(d=>option(d.n,d.n+' · '+d.title,n)).join('')+'</select></label>'+
 goTo('reader-core','Mở chương')+'<ol class="long-toc">'+ss.map(t=>'<li data-navunit="'+t.id+'">'+goTo('s'+t.id,'<b>'+t.id+'</b> '+esc(t.title))+
 '<div class="inside-toc">'+goTo('s'+t.id,'Đọc bài giảng')+(artDeck(c+'/'+t.id).length?goTo('album'+t.id,'Đọc hình'):'')+goTo('example'+t.id,'Ví dụ vận dụng')+goTo('image'+t.id,'Mô hình')+goTo('case'+t.id,'Tự giải từng bước')+goTo('try'+t.id,'Cuối mục · '+t.keys.filter(i=>!DATA[c].qs[i].other).length+' câu')+'</div></li>').join('')+'</ol>'+
 '<div class="tail-nav">'+(ch.extra?.length?goTo('van-dung','Vận dụng tổng hợp'):'')+(more?goTo('nang-cao','Nâng cao liên chương'):'')+goTo('on-chuong','Ôn trọn chương')+'</div>'+
 '<details class="more-tools"><summary>Công cụ chương</summary><div class="reader-jumps">'+link('chuong/'+c,'Mục lục môn')+(ss.some(x=>artDeck(c+'/'+x.id).length)?link('tranh/'+p,'Hình và chú giải'):'')+link('hinh/'+p,'Hình tương tác')+link('the/'+p,'Thẻ tình huống')+link('nho/'+p,'Ôn trí nhớ')+link('tap/'+p,'Luyện chương')+link('viet/'+p,'Tự luận')+chapterExtras(c,n,'rail')+'<button type="button" class="printword" data-act="print">In bài đọc</button></div></details></nav></details>';
 return '<aside class="reader-rail noprint">'+nhResumeLink()+first+toc+'<div class="reader-font"><select id="reader-size" aria-label="Cỡ chữ bài đọc">'+[['small','Nhỏ'],['normal','Vừa'],['large','Lớn']].map(x=>option(...x,load('hk262:size')||'normal')).join('')+'</select></div><button type="button" id="narrow-note" class="notebook-toggle" data-reader="notes" aria-controls="reading-notes" aria-label="Tra từ và ghi chú">Tra &amp; ghi</button><div class="chapter-track" aria-hidden="true"><i id="chapter-trace"></i></div></aside>'
}
function nhCaseSection(c,ch,focus){
 const x=ch.turn;
 return ch.extra.map(([t,q,a],j)=>{
  const on=x&&j===x.pos;
  const ask=on?'<p class="nh-case-question"><strong>'+esc(x.tag)+'</strong> '+esc(x.ask)+'</p>':'';
  const answer=on?'<div class="nh-case-solution"><p><strong>'+esc(x.tag)+'</strong> '+esc(x.key)+'</p><p class="mini">'+link((focus?'doc/':'')+c+'/'+x.s,'Đọc lại mục '+esc(x.s)+' · '+esc(maps[c][x.s].title),'nh-case-ref')+'</p></div>':'';
  return '<article class="topic"><h4>'+esc(t)+'</h4><p>'+esc(q)+'</p>'+ask+'<details class="case"><summary>'+(on?'Đối chiếu cả hai tình huống':'Xem cách giải')+'</summary><div class="nh-first-case">'+prose(a)+'</div>'+answer+'</details></article>'
 }).join('')
}
function read(c,path,focus=false){
 const n=parseInt(path),ch=DATA[c].ch[n-1],target=maps[c][path];
 if(!ch||path.includes('.')&&!target)return course(c);
 const t=target||ch.sections[0],p=c+'/'+path,base=(focus?'doc/':'')+c+'/',v=c+'/'+n,more=chapterExtension(c,n);
 const anchor=location.hash.split('/')[focus?3:2];
 state.last=c+'/'+t.id;save();
 const jumpback='<div class="row noprint reader-back">'+link(c,'← Mục lục môn','crumb')+drillAction(c,String(n),'Luyện chương · '+pool(c,String(n)).length+' câu','quick-chapter')+'</div>';
 const hook=GOI_HINH[c][n-1],core='<h3>Từ hình mở chương</h3><p>'+prose(hook[1])+'</p><p class="chapter-situation">'+esc(ch.start)+'</p>';
 const intro='<section class="core-knowledge chapter-core" id="reader-core">'+core+chapterExtras(c,n,'before')+'</section>'+figure(c,ch)+(hook[2]?'<p class="bridge">'+prose(hook[2])+'</p>':'');
 let content=ch.sections.map((x,i)=>readingSection(c,x,null,focus)+(more?.bridge?.[i]?'<p class="bridge">'+prose(more.bridge[i])+'</p>':'')).join('');
 if(ch.extra?.length)content+='<section class="shelf" id="van-dung"><h2>Vận dụng tổng hợp</h2>'+nhCaseSection(c,ch,focus)+'</section>';
 content+=more?extensionBody(c,ch,more):'';
 content+=recallChapter(c,ch,more);
 const end='<p class="mini read-ref">'+esc(ch.ref)+' '+link('nguon/'+c,'Xem tài liệu')+'</p><div class="unit-next noprint">'+link('tap/'+v,'Luyện chương '+n)+(n<DATA[c].ch.length?link(base+(n+1),'Sang chương '+(n+1)+' →'):link('tap/'+c+'/all/cross','Luyện liên chương →'))+'</div>';
 const opening=focus?focusBar(c,ch,p)+'<header class="hero focus-heading"><p class="meta">'+tname(c)+' · Học tập trung · Chương '+n+'</p><h1>'+esc(ch.title)+'</h1><p class="lead">'+esc(hook[0])+'</p><div class="focus-figure">'+thumbFor(c+'/'+ch.sections[0].id)+'</div></header>':jumpback+readerOpening(c,ch,null)+'<section class="review-overview noprint" id="on-lai">'+reviewHeading(c,ch)+'</section>';
 const article='<article class="reader-content">'+intro+content+end+'</article>',asides=readingNotes(c,ch,t);
 display((focus?'<div class="focus-alone">':'')+opening+'<div class="reader-layout '+(focus?'focus-layout':'has-reading-notes')+'" id="read-layout" data-size="'+esc(load('hk262:size')||'normal')+'">'+(focus?'':readerRail(c,ch))+article+asides+'</div>'+(focus?'</div>':''),c+' · '+ch.title);
 if(typeof window.matchMedia==='function'){
  NOI_BAI.bind(main,c);
  if(c==='CH3399'&&typeof DU_LIEU_CH3399!=='undefined')DU_LIEU_CH3399.bind(main);
  bindReader(c,ch,target,focus,anchor)
 }
}

let pendingFigure=null;
const sidemap={"CH3399/1.1":"ABD.","CH3399/1.2":"AB..","CH3399/1.3":"CABB","CH3399/2.1":"ECAA","CH3399/2.2":"AACB","CH3399/2.3":"IFIG","CH3399/2.4":"CACD","CH3399/3.4":"ABBB","CH3399/5.2":"AB.B","CH3399/5.3":"AAB.","CH3399/5.4":"ABAA","CH3399/8.2":"A.B.","CH3399/9.1":"BBAA","CH3399/9.4":".A.B","CH2111/1.1":"A.BC","CH2111/1.2":"BAAA","CH2111/1.4":"EDFG","CH2111/1.5":"CBAB","CH2111/1.6":"BAAA","CH2111/2.1":"EBDB","CH2111/2.2":"DFC.","CH2111/2.3":"BAAB","CH2111/2.4":"BAA.","CH2111/2.5":"BAA.","CH2111/2.6":"AB.A","CH2111/2.7":"AABB","CH2111/2.8":"ABEE","CH2111/3.1":"CBAC","CH2111/3.2":"BAAA","CH2111/3.4":"AABA","CH2111/4.1":"AABB","CH2111/4.2":"AABB","CH2111/4.3":"AAB.","CH2111/4.4":"BBAA","CH2111/4.5":"BAAC","CH2111/5.1":"AABB","CH2111/5.2":"AAAB","CH2111/5.4":"AB.A","CH2111/6.1":"BAAA","CH2111/6.4":"CABB","IM1023/1.1":"AAAB","IM1023/1.2":"A.AA","IM1023/1.3":"ABBA","IM1023/2.1":"ABBB","IM1023/2.2":"..AB","IM1023/3.1":"AAAB","IM1023/3.2":".AAB","IM1023/3.4":"BAAA","IM1023/3.5":"AAAB","IM1023/4.2":"BBAA","IM1023/4.3":"AA.B","IM1023/5.1":"AAAB","IM1023/5.3":"AABB","IM1023/6.1":"BA.B","IM1023/6.3":"BCAA","IM1023/7.1":"BAAB","IM1023/8.1":"AAB.","IM1023/8.2":"BBAA","IM1023/8.3":"AABB","IM1023/10.1":"BAAA","IM1023/10.3":"AABB","CH3469/1.1":"DABB","CH3469/1.2":".A..","CH3469/1.3":"BABA","CH3469/1.4":"ABBA","CH3469/2.1":"A..B","CH3469/3.1":".BA.","CH3469/3.2":"AABB","CH3469/3.4":".BBA","CH3469/4.1":"AAB.","CH3469/6.1":"ABAA","CH3469/6.3":"ABBB","CH3469/7.1":"BA..","CH3469/7.2":"AA.B","CH3469/7.3":"ABBA","CH3469/8.1":".BAB","CH3469/8.2":"BAAA","CH3469/8.3":".ABC","CH3469/9.1":"BAA.","CH3469/2.3":"BAAB","CH3469/3.3":"ABAA","CH3469/2.2":"B.A.","CH3469/2.4":"BBA.","CH3469/4.2":"AAAB","CH3469/4.3":"AAAB","CH3469/4.4":"BBBA","CH3469/5.1":"AAAB","CH3469/5.2":"ABAB","CH3469/5.3":"AABB","CH3469/5.4":"ABBA","PH1007/1.1":"A.AC","PH1007/1.2":"ABAB","PH1007/1.4":"...A","PH1007/2.1":"BAGD","PH1007/2.2":"C.A.","PH1007/2.3":"BAA.","PH1007/3.1":"BBCA","PH1007/3.2":"BA.A","PH1007/4.1":"ABBB","PH1007/4.2":"AAAB","PH1007/5.2":"BAA.","PH1007/6.1":"BBAA","PH1007/6.2":"BBAC","PH1007/7.1":"BAAA","PH1007/7.2":"BAAA","PH1007/8.1":".EBD","PH1007/8.2":"CBAC","PH1007/8.3":"ABAB","PH1007/9.1":"AABB","PH1007/9.2":"BAAA","PH1007/10.1":"AACB","PH1007/10.2":"CABA","PH1007/10.3":"AABB","PH1007/11.1":"BACA","PH1007/11.2":"ABCA","PH1007/12.1":"AB.A","PH1007/12.2":"AA.B","PH1007/13.1":"ABAA","PH1007/13.2":"AABB","PH1007/14.1":"A.AB","PH1007/14.2":"ABAA","PH1007/15.1":"CABC","PH1007/15.2":"AA.B","CH3359/1.1":"AB..","CH3359/1.2":"AABB","CH3359/1.3":"AB.B","CH3359/2.2":"BAAB","CH3359/3.1":"ABC.","CH3359/4.1":"B.AA","CH3359/4.2":"BAAB","CH3359/5.2":"A..B","CH3359/5.3":"AABA","CH3359/7.1":"ABAB","CH3359/8.2":"ABBB","CH3359/11.1":".AAB","CH3359/11.2":"B.AB","CH3359/11.3":"A.BB","CH3359/12.1":"EF..","CH3359/12.2":".BA.","CH3359/12.3":"ACBA","CH3359/10.2":"BBAB","CH3359/10.1":"BABA","CH3359/10.3":"BBBA","SP1007/1.1":"BCAC","SP1007/1.3":"BABB","SP1007/1.4":"BAAA","SP1007/1.5":"..AA","SP1007/2.1":"ABAA","SP1007/2.2":"ABAA","SP1007/2.7":"AABA","SP1007/3.1":"BAAB","SP1007/3.3":"AAAB","SP1007/3.4":"BAAA","SP1007/3.5":"ABAA","SP1007/3.7":"ABCA","SP1007/3.8":"BABA","SP1007/3.9":"ABAB","SP1007/3.10":"AABA","SP1007/3.11":".BAA","SP1007/4.1":"AAAB","SP1007/4.2":"BAAA","SP1007/4.4":"AAAB","SP1007/4.5":"AAAB","SP1007/4.6":"AABA","SP1007/4.7":"AABA","SP1007/4.8":"AA.B","SP1007/5.7":"BB.A","SP1007/5.9":"AB.A","SP1035/1.2":"AAAC","SP1035/1.3":"CBAA","SP1035/1.4":"BBAA","SP1035/1.5":".ABA","SP1035/2.1":"BAA.","SP1035/2.2":"BAAA","SP1035/2.3":"AABA","SP1035/2.4":"BAAA","SP1035/2.5":"A.AB","SP1035/3.1":"AAAB","SP1035/3.2":"BBAA","SP1035/3.5":"BBAA","SP1035/4.2":"ABAA","SP1035/4.3":"ABAA","SP1035/4.4":"BAAA","SP1035/4.5":"ABAA","SP1035/5.1":"ABAA","SP1035/5.2":"BAAA","SP1035/5.3":"BAAA","SP1035/6.1":"ABA.","SP1035/6.2":".B..","SP1035/6.3":"AABA","SP1035/6.4":"AB..","SP1035/6.6":"ABAA","SP1035/7.1":"BBAA","SP1035/7.2":"ABAA","SP1035/7.3":"ABCB","SP1035/7.5":"B..C"};
function termFigure(p,t,i){
 let slides=artDeck(p),code=sidemap[p]?.[i]||(slides.length?'A':'.');
 let j=code==='.'?-1:code.charCodeAt(0)-65,f=slides[j],caption=f?f[2]:PLATES[p]?.title;
 if(!caption)return '';
 const img=f?imgTag(f,true):panelDrawing(PLATES[p],startVals(PLATES[p]));
 const head=f?'Hình '+t.id+code.toLowerCase():'Đề gốc · Mô hình '+t.id;
 return '<button class="side-image" type="button" aria-haspopup="dialog" data-reader="take" data-t="'+t.id+'" data-at="'+j+'" data-term="'+i+'" aria-label="Xem '+esc(head)+' · '+esc(caption)+'"><span class="side-pic-wrap">'+img+'</span><span class="side-image-title">'+esc(head)+' · '+esc(caption)+' ↗</span></button>'
}
function termPanel(c,t,i){
 let r=t.rows[i],p=c+'/'+t.id;
 return '<div class="term-card"><h3>'+esc(r[0])+'</h3>'+extraName(t.more?.gloss[i],r)+'<p>'+dots(r[1])+'</p>'+termFigure(p,t,i)+'<p class="term-example"><b>Ví dụ</b> · '+dots(r[2])+'</p><details><summary>Dễ nhầm ở đâu?</summary><p><s>'+dots(r[3])+'</s></p><p>'+dots(r[4])+'</p></details><p class="term-origin">'+link(p,'Xem mục '+t.id+' →')+'</p></div>'
}
function readingNotes(c,ch,t){
 return '<aside class="reading-notes noprint" id="reading-notes" aria-label="Ghi chú khi đọc"><div class="row"><h2>Ghi chú khi đọc</h2><button type="button" id="narrow-close" data-reader="close" class="simple">Đóng ×</button></div><div class="term-controls"><label for="sel-term">Tra từ trong chương</label><select id="sel-term">'+ch.sections.map(s=>'<optgroup label="'+esc(s.id+' '+s.title)+'">'+s.rows.map((r,i)=>option(s.id+'-'+i,r[0].replace(' · a_w',''),t.id+'-0')).join('')+'</optgroup>').join('')+'</select></div><div id="term-show" aria-live="polite">'+termPanel(c,t,0)+'</div><div id="note-pad">'+notePad(c,t)+'</div></aside>'
}
function notePad(c,t){
 let id=c+'/'+t.id;
 return '<label for="my-pad">Ghi chép mục '+t.id+'</label><textarea rows="3" id="my-pad" data-note="'+id+'" placeholder="Viết lại theo cách hiểu của bạn…">'+esc(state.notes[id])+'</textarea><div class="mini">Tự lưu trên trình duyệt này</div>'
}
function termList(c,t){
 return '<details class="quick-terms noprint"><summary>Tra nhanh các khái niệm</summary><div class="term-tray">'+t.rows.map((r,i)=>'<button type="button" data-reader="term" data-t="'+t.id+'" data-i="'+i+'" aria-controls="reading-notes">'+esc(r[0])+'</button>').join(' ')+'</div></details>'
}
function bangTuVe(c,s){
 const links=typeof BANVE_LINKS==='undefined'?[]:BANVE_LINKS[c+'.'+s];
 return !links?.length?'':'<div class="ban-hinh-tu-ve noprint"><strong>Tự vẽ để nhớ</strong> '+links.map(([key,name])=>'<a href="kho-chung/index.html#'+key+'">'+esc(name)+' ↗</a>').join(' ')+'</div>';
}
function readingLecture(c,t){
 if(!t.more)return '<div class="begin-terms">'+t.rows.map((r,i)=>'<p><b>'+esc(r[0])+'</b> · '+dots(r[1])+' '+dots(r[2])+'</p>').join('')+'</div>';
 let result=lessonText(t);
 const words=t.rows.map((r,i)=>[r[0],i]).sort((a,b)=>b[0].length-a[0].length);
 let seen=new Set();
 const body=result.split(/(<[^>]*>)/).map((txt,j)=>{
   if(j%2)return txt;
   const hits=[];
   for(const [word,i] of words){
     if(word.length<3||seen.has(i))continue;
     const k=txt.toLocaleLowerCase('vi').indexOf(esc(word).toLocaleLowerCase('vi'));
     if(k<0||/[\p{L}\d]/u.test(txt[k-1]||'')||/[\p{L}\d]/u.test(txt[k+esc(word).length]||'')||hits.some(a=>k<a.end&&k+esc(word).length>a.pos))continue;
     hits.push({pos:k,end:k+esc(word).length,i});seen.add(i)
   }
   for(const a of hits.sort((a,b)=>b.pos-a.pos))txt=txt.slice(0,a.pos)+'<button type="button" class="inline-term" data-reader="term" data-t="'+t.id+'" data-i="'+a.i+'">'+txt.slice(a.pos,a.end)+'</button>'+txt.slice(a.end);
   return txt
 }).join('')
 return c==='CH3399'&&typeof DU_LIEU_CH3399!=='undefined'?DU_LIEU_CH3399.insert(t.id,body):body
}
// Cùng một lớp học, giữ thứ tự cố định khi mở lại. Rải vị trí đúng
// đều theo môn, độc lập với thứ tự và lịch sử các phiên luyện.
const checkLayout262=new Map();
function shortOrder(c,id){
 if(!checkLayout262.has(c)){
  let r=Array.from(c).reduce((n,z)=>31*n+z.charCodeAt(0),673)>>>0;
  function deal(a){
   for(let k=a.length-1;k>0;k--){
    r=(Math.imul(1664525,r)+1013904223)>>>0;
    const j=Math.floor((k+1)*r/4294967296);[a[k],a[j]]=[a[j],a[k]]
   }
   return a
  }
  const ids=DATA[c].ch.flatMap(ch=>ch.sections.map(t=>t.id));
  const slots=deal(ids.map((_,i)=>i%4)),map=new Map();
  ids.forEach((s,i)=>{const row=deal([2,3,4]);row.splice(slots[i],0,1);map.set(s,row)});
  checkLayout262.set(c,map)
 }
 return checkLayout262.get(c).get(id)
}
function endCheck262(c,t){
 const asset=typeof NH_SELF_ASSET!=='undefined'&&NH_SELF_ASSET[t.selfQ],figure=asset?mkVisual(asset):'';
 const e=t.ex[0],order=shortOrder(c,t.id),name='check-'+c+'-'+t.id,answer='ABCD'[order.indexOf(1)];
 const labels=order.map((n,k)=>'<label><input autocomplete="off" type="radio" name="'+name+'" value="'+k+'"><b>'+'ABCD'[k]+'</b><span>'+esc(e[n])+'</span></label>').join('');
 return '<div class="end-question" id="try'+t.id+'" data-key="'+answer+'" data-self="'+esc(t.selfQ)+'">'+
  '<h4>Tự kiểm cuối mục '+t.id+'</h4><p id="'+name+'-q">'+esc(e[0])+'</p>'+figure+
  '<div class="quick-options" role="radiogroup" aria-labelledby="'+name+'-q">'+labels+'</div>'+
  '<span class="quick-feedback" role="status"></span><details class="quick-reason"><summary>Đối chiếu lời giải</summary>'+
  '<p><b>'+answer+' · '+dots(e[1])+'</b> '+esc(e[5])+'</p><p class="quick-why" hidden></p></details></div>'
}
function revealCheck262(e){
 const item=e.target;
 if(!item.matches?.('.quick-options input[type="radio"]')||!item.checked)return;
 const box=item.closest('.end-question'),chosen='ABCD'[Number(item.value)];
 const right=box.dataset.key===chosen,why=box.querySelector('.quick-reason');
 const q=allq[box.dataset.self],hint=why.querySelector('.quick-why');
 const key=shortOrder(q.id.split('-')[0],q.s)[Number(item.value)]-1;
 const note=(q.detail||q.phanTich)?.[key];
 hint.hidden=right||!note;
 hint.textContent=hint.hidden?'':'Vì sao '+chosen+' chưa đúng? '+note;
 box.dataset.result=right?'yes':'no';
 box.querySelector('.quick-feedback').textContent=right?'Đúng · '+chosen:'Bạn chọn '+chosen+'. Đáp án đúng là '+box.dataset.key+'.';
 why.open=true
}
function readingSection(c,t,s,focus=false){
 let id=c+'/'+t.id,done=state.read[id],available=t.keys.filter(i=>!DATA[c].qs[i].other).length;
 let album=typeof atlasLesson==='function'?atlasLesson(id):'';
return '<section class="chapter-subsection" id="s'+t.id+'" data-lesson="'+t.id+'">'+'<h3>'+t.id+' · '+esc(t.title)+'</h3><p class="section-lead">'+esc(t.intro)+'</p>'+
  readingLecture(c,t)+NOI_BAI.render(c,t)+termList(c,t)+'<div id="album'+t.id+'">'+album+'</div>'+docTinhHuong(c,t)+
  phieuTrongMuc(c,t.id)+(typeof sectionScene==='function'?sectionScene(c,t.id):'')+
  '<details class="in-gloss"'+(focus?' open':'')+'><summary>Ôn bốn ý bằng ví dụ</summary>'+t.rows.map((r,i)=>topic(r,i,t)).join('')+'</details>'+
  '<div id="image'+t.id+'">'+plateBody(id)+'</div>'+bangTuVe(c,t.id)+'<div id="case'+t.id+'">'+puzzle(t)+oralText(t)+'</div>'+
  endCheck262(c,t)+
  '<div class="reading-end noprint">'+drillAction(c,t.id,'Luyện '+available+' câu')+btn('done',done?'✓ Đã học':'Đánh dấu đã học','simple','data-p="'+id+'" aria-pressed="'+!!done+'"')+
  '<details class="practice-more"><summary>Cách ôn khác</summary><div>'+link('tap/'+id,'Chọn số câu và chế độ')+link('nho/'+c+'/'+parseInt(t.id),'Tự nhớ chương '+parseInt(t.id))+link('viet/'+c+'/'+parseInt(t.id)+'/@'+t.id,'Tự luận')+(focus?'':link('doc/'+id,'Học tập trung'))+'</div>'+moreFromTests(c,t.id)+'</details></div></section>'
}
function bindReader(c,ch,s,focus,anchor){
 let control=liveReader=new AbortController(),signal=control.signal;
 main.addEventListener('change',revealCheck262,{signal});
 const small=window.matchMedia('(max-width: 49.99rem)'),narrow=window.matchMedia('(max-width: 67.99rem)'),layout=el('read-layout'),menu=el('reader-menu'),term=el('sel-term'),side=el('reading-notes'),units=[...main.querySelectorAll('.reader-content [data-lesson]')],rail=[...main.querySelectorAll('.reader-menu [data-jump]')];
 let active=s||ch.sections[0],key='',back=null,selected=active.id,queued=false,syncAfterEntry=false;
 if(menu)menu.querySelector('nav').id='chapter-links';
 if(menu)menu.open=!small.matches;
 function mobile(){return focus||narrow.matches}
 function closeNote(){
  side.classList.remove('show-notes');side.removeAttribute('role');side.removeAttribute('aria-modal');
  if(back&&back.isConnected)back.focus({preventScroll:true});back=null;
  if(syncAfterEntry)setTerm(active)
 }
 function openNote(){
  if(!mobile())return;
  if(!side.classList.contains('show-notes'))back=document.activeElement;
  if(menu&&small.matches)menu.open=false;
  side.classList.add('show-notes');side.setAttribute('role','dialog');side.setAttribute('aria-modal','true');el('narrow-close').focus({preventScroll:true})
 }
 function setTerm(t,i=0){
   if(signal.aborted||!layout.isConnected||!t||!t.rows[i])return;
   selected=t.id;syncAfterEntry=false;
   if(term.value!==t.id+'-'+i)term.value=t.id+'-'+i;
   el('term-show').innerHTML=termPanel(c,t,i);side.scrollTop=0;el('term-show').scrollTop=0;
   layout.toggleAttribute('data-same-term',t.id===active?.id);
   if(el('my-pad').dataset.note!==c+'/'+t.id)el('note-pad').innerHTML=notePad(c,t);
   main.querySelectorAll('[data-reader=term]').forEach(b=>b.classList.toggle('picked',b.dataset.t===t.id&&+b.dataset.i===i))
 }
 function jumpToFigure(id,j,termIndex){
  const dest=el((j<0?'image':'album')+id);
  if(!dest){
    pendingFigure={course:c,id,j,termIndex};
    go((focus?'doc/':'')+c+'/'+id);
    return
  }
  const holder=dest.querySelector('.art-sequence');
  if(j>=0&&holder)showSpecificArt(holder,j);
  jump(dest.id);
  setTerm(maps[c][id],termIndex)
 }
 const markers=[...main.querySelectorAll('.reader-content :is([data-lesson],[id^="vd"],[id^="album"],[id^="example"],[id^="try"],[id^="case"],[id^="image"],#reader-core,#van-dung,#nang-cao,#on-chuong)')].filter(x=>x.id&&x.id.match(/^(?:(?:s|vd|album|case|example|try|image)\d+\.\d+|reader-core|van-dung|nang-cao|on-chuong)$/));
 const sectionOf=x=>x?.closest('[data-lesson]')?.dataset.lesson||'';
 const railEl=menu;
 function alignReadingMenu(){
  if(small.matches||!menu?.open||signal.aborted||!layout.isConnected||menu.contains(document.activeElement))return;
  const item=menu.querySelector('[aria-current=location]');
  if(!item)return;
  const top=menu.querySelector('summary').getBoundingClientRect().bottom+10,btm=Math.min(innerHeight,menu.getBoundingClientRect().bottom)-12;
  const unit=item.closest('.active-chunk')||item.closest('.tail-nav')||item;
  const area=unit.getBoundingClientRect(),mine=area.height<=btm-top?area:item.getBoundingClientRect();
  if(mine.top<top-1||mine.bottom>btm+1){
   const space=btm-top-mine.height;
   menu.scrollTop+=mine.top-top-Math.max(0,space*.37)
  }
 }
 if(!focus){
  layout.toggleAttribute('data-same-term',true);
  if(typeof ResizeObserver==='function'){
    const ro=new ResizeObserver(alignReadingMenu);
    ro.observe(menu);ro.observe(menu.querySelector('nav'));
    signal.addEventListener('abort',()=>ro.disconnect(),{once:true})
  }
  menu.addEventListener('toggle',()=>{if(!small.matches)requestAnimationFrame(alignReadingMenu)},{signal})
 }
 const trace=el('chapter-trace');
 function colorRail(mark){
   if(!mark||key===mark.id)return;key=mark.id;
   if(!s||mark.id!=='reader-core'||active!==s)savePlace(c,ch,key);
   const id=sectionOf(mark),ind=el('where-am-i');
   if(c==='PH1007'||c==='CH2111'){
    for(const link of layout.querySelectorAll('.scene-go[href^="mo-phong/vat-ly/"],.scene-go[href^="mo-phong/hoa-huu-co/"]')){
     const base=link.getAttribute('href').split('?tu=')[0],next=id?base+'?tu='+id:base;
     if(next!==link.getAttribute('href'))link.setAttribute('href',next)
    }
   }
   if(ind)ind.textContent=id?'Mục '+id+' · Mục lục':'Chương '+ch.n+' · Mục lục';
   if(menu&&small.matches&&menu.open&&mark.id==='reader-core'&&window.scrollY<8)menu.open=false;
   if(!menu){
    const item=el('focus-item'),home=main.querySelector('.exit-reading');
    if(item)item.textContent=id?'Mục '+id:'Chương '+ch.n;
    if(home)home.href='#'+c+'/'+(id||ch.n)+'/'+mark.id;
    return
   }
   for(const li of menu.querySelectorAll('[data-navunit]'))li.classList.toggle('active-chunk',li.dataset.navunit===id);
   for(const a of rail){
    if(a.dataset.jump===key&&(a.closest('.inside-toc')||!a.closest('[data-navunit]')||!a.closest('[data-navunit]').querySelector('.inside-toc [data-jump="'+key+'"]')))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
   }
   alignReadingMenu()
 }
 function sync(){
  queued=false;
  if(signal.aborted||!layout.isConnected||main.querySelector('dialog[open]'))return;
  const line=Math.min(window.innerHeight*.31,218),article=layout.querySelector('.reader-content').getBoundingClientRect();
  const mark=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2?markers.at(-1):markers.filter(x=>x.getBoundingClientRect().top<=line).at(-1)||markers[0];
  const here=maps[c][sectionOf(mark)]||(mark?.id==='reader-core'?ch.sections[0]:ch.sections.at(-1));
  if(trace)trace.style.width=Math.max(0,Math.min(100,100*(line-article.top)/Math.max(1,article.height-window.innerHeight+line)))+'%';
  colorRail(mark);
  if(active!==here){
    active=here;layout.toggleAttribute('data-same-term',selected===active.id);
    if(!side.contains(document.activeElement)&&!side.classList.contains('show-notes'))setTerm(here);
    else syncAfterEntry=true;
    state.last=c+'/'+here.id;save()
  }
 }
 if(!focus)el('chapter-select').addEventListener('change',e=>go(c+'/'+e.target.value),{signal});

 function request(){if(!queued){queued=true;window.requestAnimationFrame(sync)}}
 function jump(id){
  let dest=el(id);if(!dest)return;
  if(menu&&small.matches)menu.open=false;
  if(side.classList.contains('show-notes'))closeNote();
  const collapsed=dest.closest('details:not([open])');if(collapsed)collapsed.open=true;
  dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true});dest.scrollIntoView({block:'start',behavior:'instant'});
  let st=maps[c][dest.dataset.lesson];if(st)setTerm(st);
  sync()
 }
 term.addEventListener('change',()=>{let [id,i]=term.value.split('-');setTerm(maps[c][id],+i)},{signal});
 side.addEventListener('focusout',()=>window.requestAnimationFrame(()=>{
  if(!signal.aborted&&syncAfterEntry&&!side.contains(document.activeElement)&&!side.classList.contains('show-notes'))setTerm(active)
 }),{signal});
 menu?.addEventListener('toggle',()=>{
   if(signal.aborted||!small.matches||!menu.open)return;
   const box=menu.querySelector('nav'),now=box.querySelector('[aria-current=location]');
   if(now)box.scrollTop+=now.getBoundingClientRect().top-box.getBoundingClientRect().top-.38*box.clientHeight
 },{signal});
 window.hkThemeMount?.();
 el('reader-size')?.addEventListener('change',e=>{
  const keep=keepPassage(layout);
  layout.dataset.size=e.target.value;put('hk262:size',e.target.value);
  keep();sync();window.requestAnimationFrame(()=>{if(!signal.aborted){keep();sync()}})
 },{signal});
 main.addEventListener('click',e=>{
  let b=e.target.closest('[data-reader],[data-jump],[data-act="done"]');if(!b)return;
  let {reader,jump:where,t,i,act}=b.dataset;
  if(where){
   e.preventDefault();
   const target=markers.find(m=>m.id===where);
   if(target){
    const sid=sectionOf(target),path=(focus?'doc/':'')+c+'/'+(sid||ch.n)+(where==='s'+sid?'':'/'+where);
    nhReadAnchor('#'+path);
   }
   jump(where);return
  }
  if(reader==='close')return closeNote();
  if(reader==='notes'){setTerm(active);return openNote()}
  if(reader==='term'){setTerm(maps[c][t],+i);openNote();return}
  if(reader==='take'){
    const {at,term:termIndex}=b.dataset;
    const node=+at<0?el('image'+t)?.querySelector('figure.plate'):el('album'+t)?.querySelectorAll('figure.artwork')[+at];
    if(node)return openVisual(b,node);
    return jumpToFigure(t,+at,+termIndex)
  }
  if(act==='done'&&!focus){el('on-lai').innerHTML=reviewHeading(c,ch);el('unitdone').textContent=ch.sections.filter(t=>state.read[c+'/'+t.id]).length+'/'+ch.sections.length}
 },{signal});
 window.addEventListener('keydown',e=>{if(main.querySelector('dialog[open]'))return;if(e.key==='Escape'&&side.classList.contains('show-notes'))return closeNote();
   if(e.key==='Escape'&&menu?.open&&small.matches){menu.open=false;menu.querySelector('summary').focus({preventScroll:true})}
   if(e.key==='Tab'&&side.classList.contains('show-notes')){
    const nodes=[...side.querySelectorAll('a,textarea,button,summary,select')].filter(x=>x.getClientRects().length);
    if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1)?.focus()}
    else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0]?.focus()}
   }},{signal});
 document.addEventListener('pointerdown',e=>{if(menu&&small.matches&&menu.open&&!menu.contains(e.target))menu.open=false},{signal});
 small.addEventListener('change',()=>{if(menu)menu.open=!small.matches},{signal});
 narrow.addEventListener('change',()=>{if(!mobile())closeNote()},{signal});
 window.addEventListener('scroll',request,{passive:true,signal});window.addEventListener('resize',request,{passive:true,signal});sync();
 if(pendingFigure){
   const {course,id,j,termIndex}=pendingFigure;pendingFigure=null;
   if(c===course&&el('s'+id))window.requestAnimationFrame(()=>{if(!signal.aborted)jumpToFigure(id,j,termIndex)})
 }else{
   const back=nhPoint()?.caseAt,ref=layout.querySelector('#van-dung .nh-case-ref');
   if(ref&&Number.isFinite(back)){
    nhSave({caseAt:null});ref.closest('details').open=true;
    ref.focus({preventScroll:true});nhScroll(ref,back);
    return
   }
   const dest=markers.find(x=>x.id===anchor)||markers.find(x=>x.id==='s'+s?.id);
   if(dest){jump(dest.id);window.requestAnimationFrame(()=>{if(!signal.aborted&&dest.getBoundingClientRect().top<0)jump(dest.id)})}
 }
}
function flashReader(c,n){
 let ch=DATA[c].ch[Number(n||1)-1]||DATA[c].ch[0],p=c+'/'+ch.n;
 let ss=ch.sections;
 display('<div class="course-index">'+link(p,'← Đọc chương '+ch.n,'crumb')+hero(tname(c)+' · Chương '+ch.n,'Thẻ tình huống','Đọc ví dụ trên thẻ. Thử gọi tên khái niệm rồi lật thẻ để so với định nghĩa.')+'<label>Chọn chương <select id="cardchapter">'+DATA[c].ch.map(x=>option(x.n,x.n+'. '+x.title,ch.n)).join('')+'</select></label>'+ss.map(t=>'<section class="shelf"><h2>'+link(c+'/'+t.id,t.id+' · '+esc(t.title))+'</h2><div class="steps">'+t.rows.map((r,i)=>'<button class="simple" data-act="flip" data-p="'+c+'/'+t.id+'" data-i="'+i+'" aria-pressed="false"><small>Thẻ '+(i+1)+'</small>'+esc(r[2])+'</button>').join('')+'</div></section>').join('')+'<div class="unit-next">'+link(p,'← Bài đọc')+link('tap/'+p,'Luyện chương →')+'</div></div>',c+' · Thẻ tình huống');
 el('cardchapter').onchange=e=>go('the/'+c+'/'+e.target.value)
}
