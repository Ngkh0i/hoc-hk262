'use strict';
const SoLieu=(()=>{
const esc=v=>String(v??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
const fm=(x,n=3)=>typeof x==='string'?x:(+x.toFixed(n)).toLocaleString('vi-VN',{maximumFractionDigits:n});
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const t=(x,y,z,c='ink',n=20,a='middle',w=600)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+n+'" font-weight="'+w+'" fill="var(--'+c+')">'+esc(z)+'</text>';
const rc=(x,y,w,h,c='white',r=5,b='none',lw=1.7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="var(--'+c+')" rx="'+r+'" stroke="'+(b==='none'?'none':'var(--'+b+')')+'" stroke-width="'+lw+'"/>';
const dot=(x,y,r,c='jade',b='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--'+c+')" stroke="'+(b==='none'?'none':'var(--'+b+')')+'" stroke-width="'+w+'"/>';
const ln=(x,y,a,b,c='rule',w=2,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="var(--'+c+')" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+d+'"/>';
const path=(pts,c='blue',w=3,d='',closed=false)=>'<path d="M'+pts.map(pt=>pt.join(',')).join(' L')+(closed?' Z':'')+'" stroke="var(--'+c+')" stroke-width="'+w+'" stroke-dasharray="'+d+'" fill="'+(closed?'var(--'+c+')':'none')+'" stroke-linecap="round" stroke-linejoin="round"/>';
const marker=(x,y,dir=1,c='rust')=>path([[x-7,y-dir*11],[x+7,y-dir*11],[x,y]],c,1,'',true);
const hl=(i,b)=>'<g data-sel="'+i+'">'+b+'</g>';
const focus=(n,x,z,w,h)=>'<g data-sel="'+n+'"><rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+h+'" rx="6" fill="var(--rust-t)" stroke="var(--rust)" stroke-dasharray="7 5" stroke-width="2.6" class="foc"/></g>';
const box=(x,y,w,h,label,c='blue',sz=20)=>rc(x,y,w,h,c+'-t',6,c)+t(x+w/2,y+h/2+sz*.34,label,c,sz);
const keys=(arr,y)=>arr.map(([x,s,c,shape])=>(shape==='dot'?dot(x,y-6,7,c):shape==='cross'?ln(x-6,y-12,x+6,y,c,3)+ln(x+6,y-12,x-6,y,c,3):shape==='line'?ln(x-8,y-6,x+8,y-6,c,4):rc(x-7,y-13,14,14,c,2))+t(x+16,y,s,'ink',18,'start')).join('');
function scope(rows){
 return {head:rows[0],rows:rows.slice(1)}
}
function ask(text,answer,why,hint,values,more){
 return {text,answer,why,hint,values,more}
}
function chart(title,descr,body,h=360,width=560){
 return '<svg viewBox="0 0 '+width+' '+h+'" aria-label="'+esc(title)+'" role="img" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto"><title>'+esc(title)+'</title><desc>'+esc(descr)+'</desc>'+rc(0,0,width,h,'white',10)+body+'</svg>'
}
function trail(a,b,c){return [a,b,c]}
const db={};
function add(id,make){
 if(db[id])throw Error(id);
 db[id]=make
}
const snum=(q,v,unit,why,hint,n=2)=>({text:q,value:+v.toFixed(n),unit,why,hint,dec:n});
function card(prompt,ans,wrong1,wrong2,explain,seed){
 const arr=[ans,wrong1,wrong2],offset=seed%3;
 const opts=[...arr.slice(offset),...arr.slice(0,offset)];
 if(Math.floor(seed/3)%2)opts.reverse();
 return ask(prompt,opts.indexOf(ans),explain,'',opts.map(x=>x[0]),opts.map(x=>x[1]))
}
function scenario(c,n,f){add(c+'-'+n,f)}
return {esc,fm,seq,t,rc,dot,ln,path,marker,hl,focus,box,keys,scope,ask,chart,trail,snum,card,db,scenario}
})();
