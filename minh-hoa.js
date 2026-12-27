'use strict';
// Mỗi hình dùng dữ kiện minh họa độc lập. Khung 520 đơn vị, chiều cao riêng cho từng hình.
const PLATES=Object.create(null);
function plate(id,title,english,question,controls,calc,answer){
 if(Object.hasOwn(PLATES,id))throw Error('Trùng hình '+id);
 PLATES[id]={id,title,english,question,controls,calc,answer}
}
function startVals(v){return v.controls.map(a=>Array.isArray(a[1])?(a[2]||0):a[3])}
function vf(x,d=2){return Number(x).toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:0})}
function pc(x,d=1){return vf(100*x,d)+'%'}
function vt(x,y,s,k=0,size=17,anchor='middle',bold=true){return tx(x,y,s,size,bold,anchor,colors[k])}
function ring(x,y,r,k=0,f=washes[k],w=2){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+colors[k]+'" stroke-width="'+w+'"/>'}
function ink(d,k=0,w=2,fill='none',dash=false){return '<path d="'+d+'" stroke="'+colors[k]+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" fill="'+fill+'" '+(dash?'stroke-dasharray="6 5"':'')+'/>'}
function vplot(pts,k=0,w=2.5,dash=false){return ink('M'+pts.map(([x,y])=>x.toFixed(3)+' '+y.toFixed(3)).join('L'),k,w,'none',dash)}
function sampled(n,curve,k=0,w=2.5,dash=false){return vplot(Array.from({length:n+1},(_,i)=>curve(i/n)),k,w,dash)}
function ghost(content,active,fade=.28){return '<g opacity="'+(active?1:fade)+'">'+content+'</g>'}
function tagBox(x,y,w,h,label,k=0,size=16){
 let a=Array.isArray(label)?label:[label];
 return rect(x,y,w,h,k)+a.map((t,j)=>vt(x+w/2,y+h/2+(j-(a.length-1)/2)*(size+6)+size*.33,t,k,size,'middle',j===0)).join('')
}
function vstrip(x,y,w,h,values){
 let a=x,total=values.reduce((n,t)=>n+t[0],0)||1;
 return values.map(([q,k,lab])=>{let u=q*w/total,b=u>0?rect(a,y,u,h,k,washes[k],0):'';if(lab&&u>String(lab).length*9+12)b+=vt(a+u/2,y+h/2+5,lab,k,15);a+=u;return b}).join('')
}
function vchart(labels,values,unit,limit,fmt=null){
 let h=labels.length>3?43:54,m=limit||Math.max(...values,1);
 return labels.map((t,i)=>{let y=13+h*i,k=i%4,w=213*Math.max(0,values[i])/m;
 return tx(7,y+23,t,16,true,'start')+rect(155,y,213,32,k,washes[k],4)+(w?rect(155,y,w,32,k,colors[k],4):'')+vt(380,y+22,fmt?fmt(values[i],i):vf(values[i])+unit,k,16,'start')}).join('')
}
function pointField(x,y,n,cols,space,color,rad=4){
 return seq(n,i=>{let a=x+(i%cols)*space,b=y+Math.floor(i/cols)*space,k=typeof color==='function'?color(i):color;return k<0?ring(a,b,rad,1,'none',1.1):dot(a,b,rad,k)})
}
function panelDrawing(v,val){
 const [body,lead,desc,h=244]=v.calc(...val);
 return '<svg role="img" aria-label="'+esc(v.title+' · '+lead)+'" viewBox="0 0 520 '+h+'"><title>'+esc(v.title)+'</title><desc>'+esc(desc)+'</desc>'+body+'</svg>'
}
function plateContent(v,val){
 let [_,lead,desc]=v.calc(...val);
 return '<div class="plate-scroll" tabindex="0" role="region" aria-label="Hình tương tác">'+panelDrawing(v,val)+'</div><div class="plate-out" aria-live="polite" aria-atomic="true"><strong>'+esc(lead)+'</strong><p>'+str(desc)+'</p></div>'
}
function plateKnobs(v,val){
 return v.controls.map(([title,min,max,init,step=1,unit=''],j)=>{
  if(Array.isArray(min))return '<fieldset class="plate-toggles"><legend>'+esc(title)+'</legend><div class="vflex">'+min.map((s,k)=>btn('vchoose',esc(s),'tab','data-u="'+j+'" data-val="'+k+'" aria-pressed="'+(k===val[j])+'"')).join('')+'</div></fieldset>';
  return '<label class="sliderrow"><span>'+esc(title)+'</span><output>'+vf(val[j],5)+esc(unit)+'</output><input type="range" min="'+min+'" max="'+max+'" value="'+val[j]+'" step="'+step+'" data-u="'+j+'" aria-label="'+esc(title)+'" aria-valuetext="'+vf(val[j],5)+esc(unit)+'"><span class="sliderends" aria-hidden="true"><small>'+vf(min,5)+esc(unit)+'</small><small>'+vf(max,5)+esc(unit)+'</small></span></label>'
 }).join('')
}
function plateBody(id,collectionMode=false){
 let v=PLATES[id];if(!v)return '';
 let a=startVals(v),[c,s]=id.split('/');
 return '<figure data-plate="'+esc(id)+'" class="plate"><div class="mapline">'+tag('HỌC QUA HÌNH · '+s)+'<span class="enword" lang="en">'+esc(v.english)+'</span></div><h4>'+esc(v.title)+'</h4><p class="predict"><b>Thử đoán</b> · '+esc(v.question)+'</p><div class="plate-knobs">'+plateKnobs(v,a)+'</div><div class="plate-content">'+plateContent(v,a)+'</div><figcaption><details class="plate-why"><summary>Đối chiếu dự đoán theo đề ban đầu</summary><p>'+str(v.answer)+'</p></details></figcaption><div class="flex noprint">'+btn('vreset','Đặt lại')+zoomLink()+(collectionMode?link(id,'Đọc bài')+link('tap/'+id,'Luyện mục'):link('hinh/'+c+'/'+lessonNo(s),'Xem hình cả chương'))+'</div></figure>'
}
function liveVals(f){
 let v=PLATES[f.dataset.plate];
 return v.controls.map((c,j)=>Array.isArray(c[1])?+f.querySelector('button[data-u="'+j+'"][aria-pressed=true]').dataset.val:+f.querySelector('input[data-u="'+j+'"]').value)
}
function changePlate(b,act){
 let f=b.closest('[data-plate]');if(!f)return;
 let v=PLATES[f.dataset.plate];

 if(act==='vreset'){
  f.querySelector('.plate-knobs').innerHTML=plateKnobs(v,startVals(v));
  f.querySelector('details').open=false;
 }else if(act==='vchoose'){
  b.closest('fieldset').querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
 }else if(act==='vslide'){
  let t=vf(+b.value,5)+(v.controls[+b.dataset.u][5]||'');b.closest('label').querySelector('output').textContent=t;b.setAttribute('aria-valuetext',t)
 }else return;
 let [body,lead,desc,h=244]=v.calc(...liveVals(f)),svg=f.querySelector('.plate-content svg');
 svg.setAttribute('viewBox','0 0 520 '+h);svg.setAttribute('aria-label',v.title+' · '+lead);
 svg.innerHTML='<title>'+esc(v.title)+'</title><desc>'+esc(desc)+'</desc>'+body;
 f.querySelector('.plate-out strong').textContent=lead;f.querySelector('.plate-out p').textContent=desc
}
function gallery(c,n='1'){
 const pages=DATA[c].ch.filter(ch=>ch.sections.some(x=>PLATES[c+'/'+x.id]));
 let ch=pages.find(x=>x.n===+n)||pages[0],total=pages.reduce((t,z)=>t+z.sections.filter(x=>PLATES[c+'/'+x.id]).length,0);
 if(!ch)return course(c);
 const ix=pages.indexOf(ch);
 display('<div class="center gallery">'+crumb(c)+hero(c+' · '+total+' HÌNH THEO MỤC','Ôn bài bằng hình','Thử trả lời câu dự đoán, thay đổi lựa chọn trong hình rồi mở phần đối chiếu. Những số liệu trong hình dùng cho tình huống minh họa.')+
 (ch.sections.some(x=>artDeck(c+'/'+x.id).length)?'<p>'+link('tranh/'+c+'/'+ch.n,'Xem hình giáo trình và chú thích →')+'</p>':'')+'<div class="filter noprint"><select id="gallerypick" aria-label="Chọn chương">'+pages.map(z=>option(z.n,z.n+' · '+z.title,ch.n)).join('')+'</select>'+btn('print','In hình và giải thích')+'</div><h2>'+link(c+'/'+ch.n,ch.n+' · '+esc(ch.title))+'</h2>'+figure(c,ch)+ch.sections.map(x=>plateBody(c+'/'+x.id,true)).join('')+
 '<div class="flex">'+(ix>0?link('hinh/'+c+'/'+pages[ix-1].n,'← Chương trước'):'')+link('tap/'+c+'/'+ch.n,'Luyện chương','btn')+(ix+1<pages.length?link('hinh/'+c+'/'+pages[ix+1].n,'Chương sau →'):'')+'</div></div>','Học qua hình · '+c);
 el('gallerypick').onchange=e=>go('hinh/'+c+'/'+e.target.value)
}
