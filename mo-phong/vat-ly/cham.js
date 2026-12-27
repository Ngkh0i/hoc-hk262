/* Bắt con trỏ tại khung cố định, không bắt vào SVG bị thay khi người học rê. */
'use strict';
VL.probe=(()=>{
  const {reader,esc,clamp,numeric,f}=VL;
  const $=key=>document.getElementById(key);
  let current=null;
  const findCell=(s,x,y)=>s.cells.findIndex(({box:[a,b,w,h]})=>x>=a&&x<=a+w&&y>=b&&y<=b+h);
  function mount({spec,model,draft,change,copy,say}){
    current=null;
    $('closeup').hidden=!spec;
    if(!spec){
      const node=$('probeView');
      node.innerHTML='';
      $('probeButton').innerHTML='';
      $('probePick').innerHTML='';
      $('probeText').textContent='';
      node.onpointerdown=node.onpointermove=node.onpointerup=node.onpointercancel=null;
      node.onkeydown=node.onblur=node.onfocus=node.onlostpointercapture=null;
      return;
    }
    $('scopeTitle').textContent=spec.title;
    $('scopeNote').textContent=spec.hint;
    const root=$('probeView');
    let index=spec.initial||0,held=null,chosen=[];
    const message=t=>{$('probeText').textContent=t};
    function data(){
      const count=model.read.filter((q,j)=>String(draft[j]??'').trim()).length;
      const all=count===model.read.length;
      let list=model.read.map((q,i)=>draft[i]?esc(draft[i])+' '+esc(q.unit):'… '+esc(q.unit)).join(' · ');
      $('probeButton').innerHTML=!model.issue?(all?'<button class="primary" type="button" id="probeSave">Kiểm tra và ghi vào sổ</button>':
        '<button class="quiet" data-jump="reading" type="button">Nhập bằng phím ↓</button>'):'';
      $('probePick').innerHTML=model.issue?'':count?'Đã chọn '+count+'/'+model.read.length+' ô · <strong>'+list+'</strong>':'';
    }
    function paint(hit=-1){
      root.innerHTML=reader.draw(spec,hit,chosen);
    }
    function sync(){
      chosen=spec.cells.flatMap((cell,i)=>cell.values?.every(([j,v])=>numeric(draft[j])===numeric(f(v,model.read[j].d)))?[i]:[]);
      paint();data();
    }
    function inspect(i,follow=false){
      if(i<0||i>=spec.cells.length)return;
      index=i;paint(i);
      if(follow&&root.scrollWidth>root.clientWidth){
        const [x,,w]=spec.cells[i].box;
        const scale=root.scrollWidth/760;
        const left=x*scale-8,right=(x+w)*scale+8;
        if(right>root.scrollLeft+root.clientWidth)root.scrollLeft=Math.min(left,right-root.clientWidth);
        else if(left<root.scrollLeft)root.scrollLeft=left;
      }
      const label=spec.cells[i].label;
      message(label);
    }
    function apply(i){
      const cell=spec.cells[i];
      if(!cell)return;
      if(cell.tune){
        const issue=change(...cell.tune);
        const reply=cell.label+'. '+(issue||'Đã chỉnh dụng cụ. So số đọc trên hình mới trước khi ghi.');
        message(reply);say(reply);
        return;
      }
      if(cell.values){
        chosen=chosen.filter(j=>!spec.cells[j].values?.some(([a])=>cell.values.some(([b])=>a===b)));
        chosen.push(i);copy(cell.values);
      }
      const text=cell.label+(cell.explain?' · '+cell.explain:'');
      paint();message(text);data();say(text);
    }
    function xy(ev){
      const r=root.querySelector('svg')?.getBoundingClientRect();
      if(!r?.width||!r?.height)return -1;
      return findCell(spec,(ev.clientX-r.left)*760/r.width,(ev.clientY-r.top)*spec.h/r.height);
    }
    root.onpointerdown=e=>{
      if(e.button!==0||held)return;
      const k=xy(e);
      if(k===-1)return;
      root.setPointerCapture?.(e.pointerId);
      held={id:e.pointerId,last:k};inspect(k);
    };
    root.onpointermove=e=>{
      if(!held||e.pointerId!==held.id)return;
      const k=xy(e);
      if(k!==-1&&k!==held.last){held.last=k;inspect(k)}
    };
    root.onpointerup=e=>{
      if(!held||e.pointerId!==held.id)return;
      const k=xy(e);
      held=null;
      if(k!==-1)apply(k);else paint();
    };
    root.onpointercancel=root.onlostpointercapture=e=>{
      if(held&&held.id===e.pointerId){held=null;paint()}
    };
    root.onkeydown=e=>{
      const map={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1};
      if(Object.hasOwn(map,e.key)||e.key==='Home'||e.key==='End'){
        e.preventDefault();
        inspect(e.key==='Home'?0:e.key==='End'?spec.cells.length-1:clamp(index+map[e.key],0,spec.cells.length-1),true);
        say(spec.cells[index].label);
      }else if(e.key==='Enter'||e.key===' '){
        e.preventDefault();apply(index);
      }
    };
    root.onfocus=()=>{if(!held)inspect(index,true)};
    root.onblur=()=>{if(!held)paint()};
    root.scrollLeft=0;
    message(spec.cells.some(q=>q.tune)?'Chọn một vị trí để chỉnh dụng cụ ảo.':'Có thể kéo trên hình hoặc dùng phím mũi tên và Enter.');
    sync();current={sync};
  }
  return {mount,findCell,sync:()=>current?.sync()};
})();
