'use strict';
const Ve=(()=>{
 const lessons={},W=840,H=520;
 function bai(spec){
  if(lessons[spec.id]||!spec.steps||spec.steps.length<3)throw Error(spec.id);
  lessons[spec.id]=spec
 }
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const prose=s=>esc(s).replace(/\*\*([^*]+?)\*\*/g,'<strong>$1</strong>').replace(/{{([^{}]+?)}}/g,'<span class="expression">$1</span>');
 const cap=(x,a=0,b=1)=>Math.max(a,Math.min(x,b)),mix=(a,b,u)=>a+(b-a)*u;
 const delta=(u,a,b)=>cap((u-a)/(b-a)),ease=t=>cap(t)**2*(3-2*cap(t));
 const map=(u,a,b)=>ease(delta(u,a,b));
 const dec=(n,d=1)=>Number(n).toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:d});
 const txt=(x,y,s,size=20,col='#2e303a',weight=500,anchor='middle',other='')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+col+'" font-weight="'+weight+'" '+other+'>'+esc(s)+'</text>';
 const row=(x,y,w,h,r=10,bg='none',ink='none',t=1,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+bg+'" stroke="'+ink+'" stroke-width="'+t+'" '+k+'/>';
 const dot=(x,y,r=6,fill='#21706e',stroke='none',t=1,k='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+stroke+'" stroke-width="'+t+'" fill="'+fill+'" '+k+'/>';
 const path=(d,col='#343036',w=2,fill='none',other='')=>'<path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" fill="'+fill+'" stroke-linejoin="round" stroke-linecap="round" '+other+'/>';
 const line=(x1,y1,x2,y2,col,w=2,o='')=>path('M'+x1+' '+y1+' L'+x2+' '+y2,col,w,'none',o);
 const poly=(points,col,w=2,o='')=>points.length?path('M'+points.map(p=>p.join(' ')).join(' L'),col,w,'none',o):'';
 const group=(body,transform='',opacity=1,extra='')=>'<g transform="'+transform+'" opacity="'+opacity+'" '+extra+'>'+body+'</g>';
 function arr(x0,y0,x1,y1,col='#286e6c',width=3,len=10,extra=''){
  let a=Math.atan2(y1-y0,x1-x0),p=r=>(x1-len*Math.cos(a+r))+','+(y1-len*Math.sin(a+r));
  return line(x0,y0,x1,y1,col,width,extra)+path('M'+p(-.48)+'L'+x1+','+y1+'L'+p(.48),col,width,'none')
 }
 function num(x,y,n,c='#97461f',r=15){return dot(x,y,r,c,'#fff6e8',2)+txt(x,y+r*.4,n,Math.min(17,r*1.2),'#ffffff',750)}
 const tap=(key,n='')=>'data-change="'+esc(key)+'" data-next="'+esc(String(n))+'" style="cursor:pointer"';
 const dash='stroke-dasharray="6 6"';
 const pal={ink:'#2b343b',stone:'#58636a',mint:'#d6f0e4',teal:'#106761',brick:'#a3422a',sun:'#e9ad48',sea:'#22558a',plum:'#71558a',sky:'#dcebfa',orange:'#c95630',milk:'#fffaf2',line:'#d0c8b8'};
 const pct=(x,d=0)=>dec(x*100,d)+'%';
 const band=(x,y,w,h,text,fill=pal.teal,color='#fff',size=20)=>row(x,y,w,h,9,fill)+txt(x+w/2,y+h/2+size*.35,text,size,color,660);
 const at=(v,i,a)=>typeof v==='function'?v(i,a):v;
 const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const colors=['#a03321','#1b5991','#176c51','#6a467e','#24252e','#f6e477'];
 function quiz(q,ans,b,c,why,first='',second=''){return {q,choices:[ans,b,c],why,wrong:[first,second]}}
 function number(q,ans,unit,tol,why){return {q,ans,unit,tol,why}}
 function move(q,key,value,why,tol=0){return {q,key,value,why,tol}}
 return {lessons,W,H,bai,txt,dot,line,arr,path,row,poly,group,num,tap,band,dash,pal,range,cap,delta,ease,map,mix,pct,dec,colors,esc,prose,at,quiz,number,move}
})();
