/* Vẽ trực tiếp trên SVG. Không cần thư viện hoặc mạng. */
'use strict';
class NetVe {
 constructor({board,w=840,h=504,stroke='#913c29',updated=()=>{},mark=()=>{},limit=120}){
  this.board=board;this.w=w;this.h=h;this.updated=updated;this.mark=mark;this.limit=limit;
  this.path=[];this.redoStack=[];this.color=stroke;
  this.pen=null;this.mode='move';this.cursor=[w/2,h/2];this.keyboard=false;
  this.ctrl=new AbortController();
  const add=(n,f)=>board.addEventListener(n,f,{signal:this.ctrl.signal});
  add('pointerdown',e=>this.down(e));add('pointermove',e=>this.move(e));
  for(const t of ['pointerup','pointercancel','lostpointercapture'])add(t,e=>this.end(e));
  add('keydown',e=>this.key(e));
  add('blur',()=>{if(this.keyboard)this.commit();this.keyboard=false;this.paint()});
  add('focus',()=>this.paint());
 }
 set(mode){
  this.commit();this.mode=mode;this.keyboard=false;
  this.board.style.touchAction=mode==='move'?'pan-y':'none';
  this.board.style.pointerEvents=mode==='move'?'none':'auto';
  this.board.style.cursor=mode==='move'?'default':'crosshair';
  this.board.setAttribute('tabindex',mode==='move'?'-1':'0');
  this.board.setAttribute('aria-label',mode==='mark'?'Đặt mốc. Di chuyển bằng phím mũi tên, Enter để đặt.':'Bảng vẽ. Di chuyển bằng mũi tên, phím cách để đặt và nhấc bút.');
  this.paint()
 }
 dispose(){this.ctrl.abort()}
 point(e){
  const m=this.board.getScreenCTM();
  if(!m)return [0,0];
  const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
  return this.clip(point.x,point.y)
 }
 clip(x,y){return [Math.round(Math.min(this.w,Math.max(0,x))),Math.round(Math.min(this.h,Math.max(0,y)))]}
 down(e){
  if(this.mode==='move'||e.button!==0||this.pen)return;
  e.preventDefault();this.board.focus({preventScroll:true});this.cursor=this.point(e);
  if(this.mode==='mark'){this.mark(this.cursor.slice());this.paint();return}
  if(this.path.length>=this.limit){this.updated(this.path,true);return}
  this.board.setPointerCapture(e.pointerId);this.pointer=e.pointerId;
  this.pen=[this.color,[this.cursor.slice()]];this.paint()
 }
 move(e){
  if(!this.pen||this.keyboard||e.pointerId!==this.pointer)return;
  this.cursor=this.point(e);this.pointTo()
 }
 pointTo(){
  const a=this.pen[1],last=a[a.length-1];
  if(this.mode==='line'){a[1]=this.cursor.slice();this.paint();return}
  if(Math.hypot(this.cursor[0]-last[0],this.cursor[1]-last[1])<1)return;
  if(a.length>=1100)this.commit();
  else{a.push(this.cursor.slice());this.paint()}
 }
 end(e){
  if(this.pen&&!this.keyboard&&this.pointer===e.pointerId){
   if(e.type==='pointerup'){this.cursor=this.point(e);this.pointTo()}
   this.commit()
  }
 }
 commit(){
  if(!this.pen)return;
  this.path.push(this.pen);this.pen=null;this.keyboard=false;this.redoStack=[];
  this.paint();this.updated(this.path)
 }
 key(e){
  if(this.mode==='move'||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key,d=e.shiftKey?15:3;
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Enter','Escape'].includes(k))return;
  e.preventDefault();e.stopPropagation();
  if(k==='Escape'){this.pen=null;this.keyboard=false;this.paint();return}
  if(k===' '||k==='Enter'){
   if(e.repeat)return;
   if(this.mode==='mark'){this.mark(this.cursor.slice());this.paint();return}
   if(this.pen){this.commit();return}
   if(this.path.length>=this.limit){this.updated(this.path,true);return}
   this.pen=[this.color,[this.cursor.slice()]];this.keyboard=true
  }else{
   this.cursor=this.clip(this.cursor[0]+d*((k==='ArrowRight')-(k==='ArrowLeft')),this.cursor[1]+d*((k==='ArrowDown')-(k==='ArrowUp')));
   if(this.pen)this.pointTo()
  }
  this.paint()
 }
 undo(redo=false){
  this.commit();const [a,b]=redo?[this.redoStack,this.path]:[this.path,this.redoStack];
  if(a.length){b.push(a.pop());this.paint();this.updated(this.path)}
 }
 clear(){
  if(!this.path.length)return;
  this.redoStack=[...this.path].reverse();this.path=[];this.pen=null;this.paint();this.updated(this.path)
 }
 load(strokes){
  this.pen=null;this.keyboard=false;this.redoStack=[];
  this.path=Array.isArray(strokes)?strokes.slice(0,this.limit).filter(x=>Array.isArray(x)&&/^#[0-9a-f]{6}$/i.test(x[0])&&Array.isArray(x[1])&&x[1].length&&x[1].every(v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite))).map(([c,a])=>[c,a.slice(0,1100).map(v=>this.clip(...v))]):[];
  this.paint()
 }
 static render(path){
  return path.map(([color,a])=>a.length===1?'<circle cx="'+a[0][0]+'" cy="'+a[0][1]+'" r="2.5" fill="'+color+'"/>':'<path d="M'+a.map(v=>v.join(',')).join(' L')+'" fill="none" stroke="'+color+'" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>').join('')
 }
 paint(){
  const b=this.board,[x,y]=this.cursor;
  const pin=document.activeElement===b&&this.mode!=='move'?'<g stroke="#302533" fill="none"><circle cx="'+x+'" cy="'+y+'" r="10" stroke-width="4" stroke="#fff"/><circle cx="'+x+'" cy="'+y+'" r="10" stroke-width="2"/><path d="M'+(x-16)+' '+y+'h32M'+x+' '+(y-16)+'v32" stroke-width="1.5"/></g>':'';
  b.innerHTML=NetVe.render(this.pen?[...this.path,this.pen]:this.path)+pin
 }
}
