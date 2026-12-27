'use strict';
/* Ví dụ liền bài. Dùng nhãn và đường viền để màu không phải kênh thông tin duy nhất. */
const VI_DU_HK262=(()=>{
 const {add,fig,art,p,rect,dot,rule,txt,left,right,tip,trace,ref,fmt,ink,dim,paper,green,wash,blue,fog,rust,tint,gold,wheat,line}=NOI_BAI;
 const join=(items,f)=>items.map(f).join('');
 const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const panel=(h,s,alt,cap='',w=460)=>fig(art(h,s,alt,w),cap);
 const bold=(x)=>'<strong>'+x+'</strong>';
 const para=(...parts)=>parts.filter(Boolean).map(p).join('');
 const answer=(q,a)=>'<details class="nb-check"><summary>'+q+'</summary>'+para(a)+'</details>';
 const choice=(label,choices,value=0)=>({label,choices,value});
 const slide=(label,low,high,value,step=1)=>({label,low,high,value,step});
 const tab=(cols,rows,cap='')=>'<div class="nb-tab"><table>'+(cap?'<caption>'+cap+'</caption>':'')+
  '<thead><tr>'+join(cols,s=>'<th scope="col">'+s+'</th>')+'</tr></thead><tbody>'+join(rows,row=>'<tr>'+join(row,(s,j)=>j?'<td>'+s+'</td>':'<th scope="row">'+s+'</th>')+'</tr>')+'</tbody></table></div>';
 const rgba=(content,alpha)=>'<g opacity="'+alpha+'">'+content+'</g>';
 const path=(pts,c=green,width=3,dash='')=>trace('M'+pts.map(([x,y])=>x+' '+y).join('L'),c,width,dash);
 const chip=(x,y,w,h,t,c=green,bg=wash,n=19)=>rect(x,y,w,h,bg,6,c,1.3)+txt(x+w/2,y+h/2+.34*n,t,c,n,630);
 const hbar=(x,y,w,name,v,m,label,c=green,bg=wash)=>left(x,y,name,ink)+right(x+w,y,label,c,19,650)+rect(x,y+9,w,13,bg,3)+rect(x,y+9,Math.max(0,Math.min(w,v*w/m)),13,c,3);
 const point=(x,y,r=6,c=ink)=>dot(x,y,r,paper,c,2.5);
 const tag=(s)=>'<span class="nb-nod">'+s+'</span>';
 const draw=(s)=>'<p class="nb-draw"><b>Vẽ lại</b> · '+s+'</p>';
 // Link có thể được tạo ngay lúc nạp tệp, trước phần tiện ích giao diện.
 const clean=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const link=(c,id,name)=>'<a href="#'+clean(c)+'/'+clean(id)+'">'+clean(name)+'</a>';
 const check=(code,id,t,intro,refs,ctrl,make,q,a,traceIt='')=>{
  let last,st;
  const state=v=>{if(st===undefined||v!==last){st=make(v);last=v}return st};
  add(code,id,t,Array.isArray(intro)?para(...intro):p(intro),v=>state(v)[0],v=>{
   const [,ex,...more]=state(v);
   return para(ex,...more)+(traceIt?draw(traceIt):'')+answer(q,a)
  },refs,ctrl)
 };
 const notebook=code=>({
   lesson:(id,...rest)=>check(code,id,...rest),
   see:(id,name)=>link(code,id,name),
   ...NOI_BAI,join,range,panel,para,bold,choice,slide,tab,rgba,path,chip,hbar,point,tag,draw
 });
 return {notebook}
})();
